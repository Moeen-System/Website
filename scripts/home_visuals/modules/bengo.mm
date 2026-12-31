// The bengo close-up in a square frame: one subject low in the picture, a bright blurred room above it.
// Adapted from Studio 08's Bengo.mm. Reads bengo.json in the current folder.
// Bengo bengo. Project the glass before integrating the aperture in sensor space.
#import <Foundation/Foundation.h>
#import <CoreGraphics/CoreGraphics.h>
#import <ImageIO/ImageIO.h>
#include <simd/simd.h>
#include <algorithm>
#include <cstdio>
#include <cmath>
#include <vector>
using namespace std;
using Color = simd_float3;
using SensorXY = simd_float2;
using Byte = unsigned char;
Color rgbRoot(Color c){return Color{sqrtf(c.x),sqrtf(c.y),sqrtf(c.z)};}
float clamp1(float x){return min(1.f,max(0.f,x));}
float ramp(float a,float b,float x){float t=clamp1((x-a)/(b-a));return t*t*(3.f-2.f*t);}
struct Frame{
 int w,h;
 vector<Byte> px;
 Frame(int x,int y):w(x),h(y),px(x*y*4){}
 Frame(NSString *path){
   auto src=CGImageSourceCreateWithURL((__bridge CFURLRef)[NSURL fileURLWithPath:path],nullptr);
   if(!src){fprintf(stderr,"Missing %s\n",[path UTF8String]);exit(1);}
   auto pic=CGImageSourceCreateImageAtIndex(src,0,nullptr);
   w=CGImageGetWidth(pic);h=CGImageGetHeight(pic);px.resize(w*h*4);
   auto ctx=context();CGContextDrawImage(ctx,CGRectMake(0,0,w,h),pic);
   CGContextRelease(ctx); CGImageRelease(pic); CFRelease(src);
 }
 CGContextRef context(){
   auto rgb=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
   auto c=CGBitmapContextCreate(px.data(),w,h,8,w*4,rgb,kCGImageAlphaNoneSkipLast|kCGBitmapByteOrder32Big);
   CGColorSpaceRelease(rgb);return c;
 }
 void save(NSString *file){
    NSError *err=nil;
    [[NSFileManager defaultManager]createDirectoryAtPath:file.stringByDeletingLastPathComponent withIntermediateDirectories:YES attributes:nil error:&err];
    auto ctx=context();auto image=CGBitmapContextCreateImage(ctx);
    auto out=CGImageDestinationCreateWithURL((__bridge CFURLRef)[NSURL fileURLWithPath:file],[file hasSuffix:@".png"]?CFSTR("public.png"):CFSTR("public.jpeg"),1,nullptr);
    CGImageDestinationAddImage(out,image,(__bridge CFDictionaryRef)@{(__bridge NSString *)kCGImageDestinationLossyCompressionQuality:@0.976});
    if(!CGImageDestinationFinalize(out))exit(2);
    CFRelease(out);CGImageRelease(image);CGContextRelease(ctx);
 }
 Color get(int x,int y) const{const Byte *b=&px[(y*w+x)*4];return Color{float(b[0]),float(b[1]),float(b[2])};}
 Color filter(float u,float v) const{
    float x=clamp(u-.5f,0.f,w-1.001f),y=clamp(v-.5f,0.f,h-1.001f);
    int i=int(x),j=int(y);
    auto up=get(i,j)*(1-(x-i))+get(i+1,j)*(x-i);
    auto dn=get(i,j+1)*(1-(x-i))+get(i+1,j+1)*(x-i);
    return up*(1-(y-j))+dn*(y-j);
 }
 void put(int x,int y,Color c){
    auto b=&px[4*(y*w+x)];for(int k=0;k<3;k++)b[k]=Byte(clamp(c[k]+.5f,0.f,255.f));
 }
};
float hash1(unsigned k){
 k ^= k >> 16; k *= 0x7feb352d; k ^= k >> 15;k *= 0x846ca68b;k ^= k >> 16;
 return float(k&65535)/65535-.5f;
}
// Orthographic camera. World coordinates are in 1600 x 900 print units.
float rounded(SensorXY p,SensorXY size,float r){
 auto d=simd_abs(p-size*.5f)-size*.5f+r;
 return simd_length(simd_max(d,SensorXY{0,0}))+min(0.f,max(d.x,d.y))-r;
}
struct Layer{
 int w,h;
 vector<Color> a;
 Layer(int x,int y):w(x),h(y),a(x*y){}
 Color get(int x,int y)const{return a[clamp(x,0,w-1)+clamp(y,0,h-1)*w];}
 Color sample(SensorXY p)const{
   float x=clamp(p.x-.5f,0.f,w-1.001f),y=clamp(p.y-.5f,0.f,h-1.001f);
   int i=int(x),j=int(y);
   return ((1-(x-i))*get(i,j)+(x-i)*get(i+1,j))*(1-(y-j))+((1-(x-i))*get(i,j+1)+(x-i)*get(i+1,j+1))*(y-j);
 }
};
float sq(float x){return x*x;}
const float FOCUS=.7f; // The subject sits low in the frame. The card text goes above it.
template<typename F>void parallelRows(int count,F f){
 dispatch_apply(count,dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^(size_t y){f(y);});
}
// A small patch of the workspace photograph, out of focus behind the display.
Layer room(){
 Frame src(@"room.png");
 Layer a(src.w,src.h);
 for(int y=0;y<a.h;y++)for(int x=0;x<a.w;x++)a.a[x+y*a.w]=src.get(x,y);
 return a;
}
void render(NSDictionary *job){
 const bool light=[job[@"light"] boolValue],phone=[job[@"kind"] isEqual:@"phone"];
 // "surface": the screen fills the frame and its own background continues above. "card": one card on a bright table.
 const bool surface=[job[@"kind"] isEqual:@"surface"],card=[job[@"kind"] isEqual:@"card"];
 const int W=[job[@"w"] intValue],H=W;
 Frame img(job[@"src"]),out(W,H);
 // Trim the window to the part shown: "top" is a fraction of its height.
 {int cut=int(img.h*[job[@"top"] floatValue]);img.px.erase(img.px.begin(),img.px.begin()+size_t(cut)*img.w*4);img.h-=cut;}
 static Layer studio=room();
 NSArray *a=job[@"at"];
 const float ar=float(img.h)/img.w;
 SensorXY center={[a[0] floatValue],[a[1] floatValue]*ar},size={1.f,ar};
 float span=[a[2] floatValue], angle=[a[3] floatValue]*.017453293f;
 float ca=cosf(angle),sa=sinf(angle),X=[a[4] floatValue],Y=[a[5] floatValue];
 float u=[a[6] floatValue],v=[a[7] floatValue],power=[a[8] floatValue];
 float side=center.x>.5f?-1:1;
 const Color blank=img.get(img.w/200,6);
 float radius=card?.045f:phone?.14f:.009f,lip=phone?.035f:.017f;
 vector<Layer> levels;
 levels.reserve(8);levels.emplace_back(W,H);
 parallelRows(H,[&](int y){
   for(int x=0;x<W;x++){
     SensorXY p=SensorXY{x+.5f,y+.5f}/float(W)-SensorXY{.5f,FOCUS};
     SensorXY r={p.x*ca+p.y*sa,p.y*ca-p.x*sa};
     float f=span/(1+u*r.x+v*r.y);
     SensorXY s=center+f*r*SensorXY{X,Y};
     float edge=rounded(s,size,radius),d=edge/lip;
     float key=1-ramp(-.62f,.48f,p.x+.56f*p.y);
     float glint=expf(-sq(6*(r.x+.32f*r.y+.45f)));
     float reflection=(.8f+4*key+6*glint);
     Color c;
     float top=1-ramp(.05f,.62f,y/float(H));
     if(card&&edge>0){
       float soft=1-ramp(-.05f,.26f,rounded(s-SensorXY{.02f,.075f},size,radius+.02f)),close=1-ramp(-.01f,.035f,rounded(s-SensorXY{.003f,.012f},size,radius));
       c=Color{238,238,238}+key*9.f;
       c*=1-.17f*soft-.10f*close;
     }else if(edge>0&&!surface){
       float t=side*p.x+.22f*p.y;
       auto b=studio.sample(SensorXY{clamp1(.52f+.95f*t)*studio.w,clamp1(.45f+1.12f*p.y-.11f*p.x)*studio.h});
       float ambient=light?.93f:.8f;
       b=light?Color{250,250,249}-(Color{255,255,255}-b)*(.20f+.16f*(1-top)):Color{30,30,31}+b*(.10f+.12f*(1-top));
       Color roomColor=b*ambient+Color{10,10,10}+key*(light?20.f:4.f);
       float shift=phone?.021f:.007f;
       float wall=rounded(s+SensorXY{side*shift,.32f*shift},size,radius)-lip;
       float shine=expf(-sq(5.5f*(r.y+.27f+r.x*.2f)))+.38f*expf(-sq(6*(r.y-.36f)));
       float highlight=phone?1.f:.58f;
       float metal=(20+25*key+78*shine+58*expf(-sq((d-.92f)*14)))*highlight;
       metal*=1-.7f*ramp(.99f,1.37f,d);
       Color aluminum=Color{.95f,.99f,1.06f}*metal;
       c=(d>1&&wall>0)?roomColor:d>(phone?.79f:.94f)?aluminum:Color{1.4f,1.6f,2.f}+reflection*.48f;
     }else{
       Color raw=edge>0?blank:img.filter(s.x*img.w,s.y*img.w);
       float black=light?2.5f:6.f;
       c=raw*(light?.934f:.968f)+Color{.94f,1,1.04f}*(black+reflection);
       if(phone && s.y<.12f){
         SensorXY pill={.30f,.084f};
         if(rounded(s-SensorXY{.5f,.073f}+.5f*pill,pill,.042f)<0)
           c=Color{1,1,2}+reflection*.48f+Color{10,14,21}*expf(-sq(simd_length(s-SensorXY{.604f,.073f})/.009f));
       }
     }
     levels.front().a[x+y*W]=c*c;
   }
 });
 for(int m=1;m<7;m++){
   auto& b=levels.back();levels.emplace_back(b.w/2,b.h/2);auto& h=levels.back();
   parallelRows(h.h,[&](int y){for(int x=0;x<h.w;x++){
    auto j=2*(y*b.w+x);
    h.a[y*h.w+x]=(b.a[j]+b.a[j+1]+b.a[j+b.w]+b.a[j+b.w+1])*.25f;
   }});
 }
 SensorXY taps[16];
 for(int j=0;j<16;j++) taps[j]=sqrtf((j+.5f)/16)*SensorXY{cosf(2.4f*j),sinf(2.4f*j)};
 int nearLevel=W>=1600?3:2;
 parallelRows(H,[&](int y){
  for(int x=0;x<W;x++){
   unsigned i=x+y*W;SensorXY z={x+.5f,y+.5f},p=z/float(W)-SensorXY{.5f,FOCUS};
   SensorXY r={p.x*ca+p.y*sa,p.y*ca-p.x*sa};
   float depth=fabsf(r.x*u+r.y*v)/sqrtf(u*u+v*v);
   float blur=W*(.00103f+power*powf(max(0.f,depth-.042f),1.32f)*.032f);
   int level=clamp(int(log2f(blur*.53f)),0,5);
   float scale=1.f/(1<<level);
   Color sum={};
   for(int k=0;k<16;k++)sum+=levels[level].sample((z+blur*taps[k])*scale);
   Color b=rgbRoot(sum*.0625f);
   Color halo=rgbRoot(levels[nearLevel].sample(z/float(1<<nearLevel)));
   Color haze=rgbRoot(levels[nearLevel+2].sample(z/float(4<<nearLevel)));
   Color c=light?b*.96f+halo*.03f+haze*.01f:b*.88f+halo*.147f+haze*.086f;
   if(!light)for(int ch=0;ch<3;ch++) if(c[ch]>218.f)c[ch]=218.f+36.f*(1-expf(-(c[ch]-218.f)/41.f));
   SensorXY q=z/float(W)-SensorXY{.5f,.5f};
   float vignette=simd_dot(q,q)*(.25f+.75f*ramp(.2f,.7f,z.y/H));
   c*=1.f-vignette*.62f;
   float n=hash1(i)+hash1(i*331+442)+hash1(i+74912);
   c+=n*(2.1f+3.6f*ramp(1,49,c.y));
   out.put(x,y,c);
  }
 });
 out.save(job[@"path"]);puts([job[@"path"] UTF8String]);fflush(stdout);
}
int main(int argc,char**argv){
 @autoreleasepool{
  NSArray *jobs=[NSJSONSerialization JSONObjectWithData:[NSData dataWithContentsOfFile:@"bengo.json"] options:0 error:nullptr];
  if(!jobs.count)return 1;
  for(NSDictionary *j in jobs)@autoreleasepool{
   if(argc>1&&[j[@"path"] rangeOfString:@(argv[1]) options:NSRegularExpressionSearch].location==NSNotFound)continue;
   render(j);
  }
 }
}

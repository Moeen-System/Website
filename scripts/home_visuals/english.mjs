// The demo keeps user-authored records in their original language when the
// interface switches. Localize the visible sample data in the capture only.
export function englishSamples(selector) {
  const root = document.querySelector(selector);
  const words = new Map(Object.entries({
    'مواصفات: تسجيل الدخول بالجوال': 'Mobile sign-in spec',
    'دليل الموظفين': 'Employee handbook',
    'محضر: تخطيط دورة العمل 18': 'Sprint 18 planning notes',
    'مسودة: تسعير الخطط': 'Draft plan pricing',
    'قرارات التصميم': 'Design decisions',
    'أفكار للربع القادم': 'Ideas for next quarter',
    'الإجازات والعطل': 'Time off and holidays',
    'كيف نعمل': 'How we work',
    'المشكلة': 'Problem',
    'يترك ٣٠٪ من العملاء التطبيق في خطوة رمز التحقق، لأن الرسالة تصل متأخرة أو لا تصل.':
      '30% of customers leave the app at verification because the code arrives late or never arrives.',
    'المقترح': 'Proposed changes',
    'رمز تحقق عبر واتساب مع الرسائل النصية بديلًا.': 'Send the code by WhatsApp, with SMS as a fallback.',
    'تسجيل الدخول بالبصمة بعد أول دخول.': 'Offer fingerprint sign-in after the first login.',
    'إعادة إرسال الرمز بعد': 'Resend the code after',
    '٣٠ ثانية': '30 seconds',
    'بدلًا من دقيقتين.': 'instead of two minutes.',
    'خارج النطاق': 'Out of scope',
    'تسجيل الدخول بحسابات التواصل الاجتماعي.': 'Social sign-in.',
    'الأسئلة المفتوحة': 'Open questions',
    'هل نحتاج موافقة قانونية لإرسال الرموز عبر واتساب؟': 'Does Legal need to approve WhatsApp verification?',
    'تكلفة الرسالة لكل مزوّد': 'Cost per message by provider',
    'النسخة المعدّلة من العقد': 'Revised contract',
    'أرسلت لك النسخة المعدّلة من العقد بعد ملاحظات الفريق القانوني.': 'I sent the revised contract after Legal reviewed it.',
    'سارة العتيبي': 'Sara Al-Otaibi',
    'س': 'S', 'أ': 'O', 'ن': 'N', 'ب': 'D', 'م': 'O',
    'أفق للطاقة': 'Ofuq Energy',
    'نخيل للتجزئة': 'Nakheel Retail',
    'بيت التمويل الرقمي': 'Digital Finance House',
    'مجموعة الواحة الطبية': 'Oasis Medical Group',
    'سحابة الرمال': 'Sandcloud',
    'الدمام': 'Dammam', 'الرياض': 'Riyadh', 'عمّان': 'Amman', 'جدة': 'Jeddah',
    'مسار الربع': 'Quarterly pipeline',
    'صفقاتي المفتوحة': 'My open deals',
    'منصة إدارة الفروع': 'Branch management',
    'خطة المؤسسات، 50 مستخدمًا': 'Enterprise plan, 50 seats',
    'تكامل البيانات المالية': 'Financial data integration',
    'أتمتة تقارير المواقع': 'Site report automation',
    'اشتراك سنوي، 200 مستخدم': 'Annual plan, 200 seats',
    'تجديد العقد السنوي': 'Annual contract renewal',
    'بوابة المرضى': 'Patient portal',
  }));
  const nodes = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = nodes.nextNode())) {
    const text = node.data.trim().replace(/^Task item checkbox for /, '');
    const replacement = words.get(text);
    if (replacement) node.data = node.data.replace(text, replacement);
    if (node.parentElement instanceof HTMLTextAreaElement && replacement) {
      node.parentElement.value = replacement;
    }
  }
  const sample = root.innerText + [...root.querySelectorAll('textarea,input')].map(el => el.value).join(' ');
  const missed = sample.match(/.*\p{Script=Arabic}.*/gu);
  if (missed) throw Error('Untranslated English screenshot text: ' + missed.join(' / '));
}

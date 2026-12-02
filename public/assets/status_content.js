// System status copy, shared by the status page (status_page.js), its browser script (status_client.js)
// and the footer indicator (status_pill.js). The App's GET /api/public/status sends ids only; the words
// for each group, service and state live here, in Arabic and English.
const pair = (ar, en) => ({ ar, en });

export const STATUS_GROUPS = [
  { id: 'core', label: pair('التطبيق الأساسي', 'Core app'), components: ['web_app', 'api', 'sign_in', 'realtime', 'database'] },
  { id: 'ai', label: pair('الذكاء الاصطناعي', 'AI'), components: ['ai_assistant', 'ai_provider'] },
  { id: 'work', label: pair('العمل والتكاملات', 'Work and integrations'), components: ['mail_calendar_sync', 'reminders', 'integrations', 'calls', 'email_delivery', 'mcp'] },
  { id: 'public', label: pair('الموقع والتنزيلات', 'Website and downloads'), components: ['website', 'docs', 'desktop_updates'] },
];

export const STATUS_COMPONENTS = {
  web_app: { label: pair('تطبيق الويب', 'Web app'), note: pair('صفحات دير في المتصفح', 'Deer in the browser') },
  api: { label: pair('خادم API', 'API'), note: pair('تنفيذ الإجراءات والوصول إلى البيانات', 'Runs actions and serves data') },
  sign_in: { label: pair('تسجيل الدخول', 'Sign-in'), note: pair('الحسابات والجلسات', 'Accounts and sessions') },
  realtime: { label: pair('التحديثات الفورية', 'Real-time updates'), note: pair('وصول التغييرات إلى الأعضاء فوراً', 'Changes reaching members as they happen') },
  database: { label: pair('قاعدة البيانات', 'Database'), note: pair('حفظ بيانات مساحات العمل', 'Workspace data storage') },
  ai_assistant: { label: pair('طلبات AI', 'AI requests'), note: pair('معالجة ما يُطلب من AI في وقته', 'Requests to AI handled on time') },
  ai_provider: { label: pair('مزوّد النموذج', 'Model provider'), note: pair('الوصول إلى مزوّد نموذج AI', 'Reaching the AI model provider') },
  mail_calendar_sync: { label: pair('مزامنة البريد والتقويم', 'Mail and calendar sync'), note: pair('مهام Gmail وOutlook والتقويمات', 'Gmail, Outlook and calendar jobs') },
  reminders: { label: pair('التذكيرات', 'Reminders'), note: pair('وصول التذكيرات في موعدها', 'Reminders delivered on time') },
  integrations: { label: pair('ربط التطبيقات', 'App connections'), note: pair('خدمة ربط الحسابات الخارجية', 'The service that connects outside accounts') },
  calls: { label: pair('المكالمات', 'Calls'), note: pair('الصوت والفيديو ومشاركة الشاشة', 'Audio, video and screen sharing') },
  email_delivery: { label: pair('رسائل دير بالبريد', 'Email from Deer'), note: pair('روابط الدخول والدعوات', 'Sign-in links and invitations') },
  mcp: { label: pair('خادم MCP', 'MCP server'), note: pair('اتصال وكلاء الذكاء الاصطناعي الخارجيين', 'External AI agents connecting to Deer') },
  website: { label: pair('الموقع', 'Website'), note: pair('deerapp.co', 'deerapp.co') },
  docs: { label: pair('الدليل', 'Docs'), note: pair('docs.deerapp.co', 'docs.deerapp.co') },
  desktop_updates: { label: pair('تحديثات سطح المكتب', 'Desktop updates'), note: pair('تنزيل التحديثات الموقّعة', 'Signed update downloads') },
};

export const STATUS_STATES = {
  operational: pair('يعمل', 'Operational'),
  degraded: pair('أداء متأثر', 'Degraded'),
  outage: pair('متوقف', 'Outage'),
  unknown: pair('لا توجد نتيجة حديثة', 'No recent result'),
  not_configured: pair('غير مفعّل', 'Not enabled'),
  none: pair('لا توجد بيانات', 'No data'),
};

export const STATUS_OVERALL = {
  operational: pair('جميع الأنظمة تعمل', 'All systems operational'),
  degraded: pair('بعض الخدمات متأثرة', 'Some services are affected'),
  outage: pair('انقطاع في الخدمة', 'Service outage'),
  unknown: pair('تعذّر جلب حالة النظام', 'Couldn’t load system status'),
  loading: pair('حالة النظام', 'System status'),
};

export const STATUS_RANGES = [
  { id: '24h', label: pair('24 ساعة', '24 hours'), span: pair('آخر 24 ساعة', 'the last 24 hours') },
  { id: '7d', label: pair('7 أيام', '7 days'), span: pair('آخر 7 أيام', 'the last 7 days') },
  { id: '30d', label: pair('30 يوماً', '30 days'), span: pair('آخر 30 يوماً', 'the last 30 days') },
  { id: '90d', label: pair('90 يوماً', '90 days'), span: pair('آخر 90 يوماً', 'the last 90 days') },
];

/** The status feed for a page served from `origin`, the App this site builds against. */
export const statusFeedUrl = origin => `${origin}/api/public/status`;

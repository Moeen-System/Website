// Direct checks use the App's public feed IDs. Other rows show the shared checks
// they depend on. They have no separate history until an independent check exists.
const pair = (ar, en) => ({ ar, en });
const service = (ar, en, noteAr, noteEn) => ({ label: pair(ar, en), note: pair(noteAr, noteEn) });
const shared = (ar, en, noteAr, noteEn, ...checks) => ({ ...service(ar, en, noteAr, noteEn), checks });
const workspace = (ar, en, noteAr, noteEn, ...checks) => shared(ar, en, noteAr, noteEn, 'api', 'database', ...checks);
const client = (ar, en, noteAr, noteEn) => shared(ar, en, noteAr, noteEn, 'api', 'sign_in', 'realtime', 'database');

export const STATUS_GROUPS = [
  { id: 'apps', label: pair('تطبيقات دير', 'Deer apps'), components: ['web_app', 'ios', 'android', 'macos', 'windows', 'desktop_updates'] },
  { id: 'core', label: pair('البنية الأساسية', 'Core services'), components: ['api', 'sign_in', 'realtime', 'database', 'file_storage', 'email_delivery'] },
  { id: 'workspace', label: pair('مساحة العمل', 'Workspace'), components: ['home', 'inbox', 'projects', 'chat', 'tasks', 'documents', 'files', 'meetings', 'mail', 'calls', 'reminders'] },
  { id: 'operations', label: pair('إدارة الفريق والعملاء', 'Team and business'), components: ['profiles', 'crm', 'people', 'engineering', 'settings', 'approvals'] },
  { id: 'ai', label: pair('الذكاء الاصطناعي', 'AI'), components: ['ai_assistant', 'ai_provider', 'agents', 'skills', 'knowledge_base', 'local_agents', 'mcp'] },
  { id: 'connections', label: pair('التكاملات والمزامنة', 'Integrations and sync'), components: ['integrations', 'mail_calendar_sync', 'push'] },
  { id: 'public', label: pair('الموقع والدليل', 'Website and docs'), components: ['website', 'docs'] },
];

export const STATUS_COMPONENTS = {
  web_app: service('تطبيق الويب', 'Web app', 'وصول المتصفح إلى تطبيق دير', 'Availability of the Deer web app'),
  ios: client('تطبيق iPhone وiPad', 'iPhone and iPad app', 'اتصال التطبيق بخدمات دير', 'Shared cloud services used by the iOS app'),
  android: client('تطبيق Android', 'Android app', 'اتصال التطبيق بخدمات دير', 'Shared cloud services used by the Android app'),
  macos: client('تطبيق macOS', 'macOS app', 'اتصال التطبيق بخدمات دير', 'Shared cloud services used by the Mac app'),
  windows: client('تطبيق Windows', 'Windows app', 'اتصال التطبيق بخدمات دير', 'Shared cloud services used by the Windows app'),
  desktop_updates: service('تحديثات سطح المكتب', 'Desktop updates', 'توفر تحديثات تطبيق Mac الموقّعة', 'Availability of signed Mac updates'),
  api: service('خادم API', 'API', 'تنفيذ الإجراءات والوصول إلى البيانات', 'Runs actions and serves data'),
  sign_in: service('تسجيل الدخول', 'Sign-in', 'خدمة الحسابات والجلسات', 'Account and session service'),
  realtime: service('التحديثات الفورية', 'Real-time updates', 'وصول التغييرات إلى الأعضاء فوراً', 'Changes reaching members as they happen'),
  database: service('قاعدة البيانات', 'Database', 'الاتصال بقاعدة بيانات مساحات العمل', 'Connection to the workspace database'),
  file_storage: service('تخزين الملفات', 'File storage', 'حفظ الملفات المرفوعة وتنزيلها', 'Saving and downloading uploaded files'),
  email_delivery: service('رسائل دير بالبريد', 'Email from Deer', 'الوصول إلى مزوّد إرسال روابط الدخول والدعوات', 'Reachability of the provider for sign-in links and invitations'),
  home: workspace('الرئيسية', 'Home', 'ملخص يومك وما يحتاج إلى انتباهك', 'Daily overview and items that need attention', 'realtime'),
  inbox: workspace('الوارد والإشعارات', 'Inbox and notifications', 'الرسائل والتنبيهات داخل دير', 'Messages and in-app notifications', 'realtime'),
  projects: workspace('المشاريع', 'Projects', 'فرق المشاريع وبياناتها', 'Project membership and records'),
  chat: workspace('المحادثات', 'Chat', 'القنوات والرسائل المباشرة', 'Channels and direct messages', 'realtime', 'file_storage'),
  tasks: workspace('المهام', 'Tasks', 'المهام واللوحات وتتبع العمل', 'Tasks, boards and work tracking', 'realtime'),
  documents: workspace('المستندات', 'Documents', 'الصفحات والتعليقات والمشاركة', 'Pages, comments and sharing', 'realtime'),
  files: workspace('الملفات', 'Files', 'الملفات والمجلدات وصلاحياتها', 'Files, folders and access', 'file_storage'),
  meetings: workspace('الاجتماعات', 'Meetings', 'المواعيد وروابط الحجز والتقويمات', 'Scheduling, booking links and calendars', 'mail_calendar_sync'),
  mail: workspace('البريد', 'Mail', 'البريد المرتبط من Gmail وOutlook', 'Connected Gmail and Outlook accounts', 'mail_calendar_sync'),
  calls: service('المكالمات', 'Calls', 'الوصول إلى مزوّد الصوت والفيديو', 'Reachability of the audio and video provider'),
  reminders: service('التذكيرات', 'Reminders', 'معالجة التذكيرات في موعدها', 'Reminders processed on time'),
  profiles: workspace('الملفات الشخصية', 'Profiles', 'بيانات الأعضاء وملفاتهم الشخصية', 'Member details and profiles'),
  crm: workspace('إدارة العملاء', 'CRM', 'العملاء والشركات والصفقات', 'Contacts, companies and deals'),
  people: workspace('الموارد البشرية', 'People and HR', 'الموظفون والإجازات والتوظيف', 'Employees, time off and hiring'),
  engineering: workspace('الهندسة', 'Engineering', 'المستودعات وطلبات الدمج وعمليات النشر', 'Repositories, pull requests and deployments', 'integrations'),
  settings: workspace('الإعدادات والصلاحيات', 'Settings and permissions', 'إعدادات مساحة العمل والأدوار والمقاعد والفوترة', 'Workspace settings, roles, seats and billing', 'sign_in'),
  approvals: workspace('الإجراءات والموافقات', 'Actions and approvals', 'الموافقات وسجل التدقيق', 'Approvals and audit log', 'realtime'),
  ai_assistant: service('طلبات الذكاء الاصطناعي', 'AI requests', 'وقت معالجة الطلبات في قائمة الانتظار', 'Processing time for queued AI requests'),
  ai_provider: service('مزوّد النموذج', 'Model provider', 'الوصول إلى مزوّد نموذج الذكاء الاصطناعي', 'Reachability of the AI model provider'),
  agents: workspace('وكلاء الذكاء الاصطناعي', 'AI agents', 'الوكلاء ومهامهم داخل دير', 'Agents and their work in Deer', 'ai_assistant', 'ai_provider'),
  skills: workspace('المهارات', 'Skills', 'تعليمات الفريق القابلة لإعادة الاستخدام', 'Reusable team instructions'),
  knowledge_base: workspace('قاعدة المعرفة', 'Knowledge base', 'مصادر الشركة التي يستخدمها الذكاء الاصطناعي في إجاباته', 'Company sources used in AI answers', 'ai_assistant', 'ai_provider'),
  local_agents: shared('Claude Code وCodex على Mac', 'Claude Code and Codex on Mac', 'يعملان على جهازك ويتصلان بدير', 'Run on your Mac and connect to Deer', 'api', 'sign_in', 'realtime'),
  mcp: service('خادم MCP', 'MCP server', 'الوصول إلى نقطة اتصال الوكلاء الخارجيين', 'Reachability of the endpoint for external agents'),
  integrations: service('ربط التطبيقات', 'App connections', 'الوصول إلى مزوّد ربط الحسابات الخارجية', 'Reachability of the account connection provider'),
  mail_calendar_sync: service('مزامنة البريد والتقويم', 'Mail and calendar sync', 'وقت معالجة مهام المزامنة في قائمة الانتظار', 'Processing time for queued sync jobs'),
  push: service('إشعارات الجوال', 'Mobile push notifications', 'الوصول إلى خدمات إشعارات iPhone وAndroid', 'Reachability of the iPhone and Android notification services'),
  website: service('الموقع', 'Website', 'deerapp.co', 'deerapp.co'),
  docs: service('الدليل', 'Docs', 'docs.deerapp.co', 'docs.deerapp.co'),
};

export const STATUS_STATES = {
  operational: pair('يعمل', 'Operational'),
  degraded: pair('أداء متأثر', 'Degraded'),
  outage: pair('متوقف', 'Outage'),
  unknown: pair('لا توجد نتيجة حديثة', 'No recent result'),
  not_configured: pair('غير مفعّل', 'Not enabled'),
  unmonitored: pair('لا يُراقب مباشرةً', 'No direct check'),
  none: pair('لا توجد بيانات', 'No data'),
};

export const STATUS_OVERALL = {
  operational: pair('كل الأنظمة تعمل', 'All systems operational'),
  degraded: pair('بعض الخدمات متأثرة', 'Some services are affected'),
  outage: pair('انقطاع في الخدمة', 'Service outage'),
  unknown: pair('لا تتوفر حالة حديثة للنظام', 'Current system status unavailable'),
  loading: pair('حالة النظام', 'System status'),
};

export const STATUS_RANGES = [
  { id: '24h', label: pair('24 ساعة', '24 hours'), interval: pair('30 دقيقة لكل شريط', '30 minutes per bar') },
  { id: '7d', label: pair('7 أيام', '7 days'), interval: pair('3 ساعات لكل شريط', '3 hours per bar') },
  { id: '30d', label: pair('30 يوماً', '30 days'), interval: pair('12 ساعة لكل شريط', '12 hours per bar') },
  { id: '90d', label: pair('90 يوماً', '90 days'), interval: pair('يوم لكل شريط', '1 day per bar') },
];

export const statusFeedUrl = origin => `${origin}/api/public/status`;

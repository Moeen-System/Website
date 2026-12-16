// Short display copy for a shared link. A bar is an intentional line break.
// Use a focused light capture where the complete page would be illegible at thumbnail size.
const covers = {
  product_chat: ['Turn chat|into tasks.', 'حوّل الرسائل|إلى مهام', 'chat'],
  product_tasks: ['What’s the|priority?', 'أيّ مهمة|أولًا؟', 'high_class/priority'],
  product_projects: ['Track the|launch.', 'أين وصل|المشروع؟', 'high_class/launch_project'],
  product_crm: ['Follow every|deal.', 'تابع كل|صفقة', 'blocks/crm'],
  product_docs: ['Write with|your team.', 'اكتب مع|فريقك', 'blocks/doc_folders'],
  product_engineering: ['Ready to|deploy?', 'هل التعديل|جاهز للنشر؟', 'blocks/deployments'],
  product_files: ['Share the|right files.', 'شارك ملفاتك|مع فريقك', 'products/storage_explorer'],
  product_mail: ['From email|to task.', 'من البريد|إلى المهام', 'home/email'],
  product_meetings: ['Pick a time|to meet.', 'اختر موعدًا|للقاء', 'blocks/booking'],
  product_mobile: ['Deer on|the go.', 'دير على|جوّالك', 'mobile'],
  product_people: ['Who’s away|this week?', 'من في إجازة|هذا الأسبوع؟', 'home/time_off'],
  ai_assistant: ['Give AI|a task.', 'اطلب من AI|تنفيذ مهمة', 'products/plan'],
  ai_integrations: ['Connect|your tools.', 'اربط أدواتك|بدير', 'blocks/integrations'],
  ai_knowledge_base: ['Ask about|your files.', 'اسأل عن|محتوى ملفاتك', 'home/ai_library'],
  ai_mac: ['Run agents|on your Mac.', 'شغّل وكيلك|على جهاز Mac', 'blocks/mac_agents'],
  ai_mcp: ['Use Deer|through MCP.', 'استخدم دير|عبر MCP', 'products/arch_mcp'],
  ai_skills: ['Save the|steps.', 'احفظ خطوات|العمل', 'products/skills'],
  company_about: ['Why we|built Deer.', 'لماذا بنينا|دير؟', 'high_class/modules'],
  company_affiliate: ['Refer a team.|Earn $100.', 'عرّف فريقًا بدير|واكسب 100 دولار', 'high_class/invitation'],
  company_join_us: ['Build Deer|with us.', 'شاركنا في|بناء دير', 'blocks/hiring'],
  company_support: ['How can|we help?', 'كيف يمكننا|مساعدتك؟'],
  blog: ['Inside|Deer.', 'من داخل|دير'],
  changelog: ['What’s new|in Deer?', 'ما الجديد|في دير؟'],
  pricing: ['Pick your|plan.', 'اختر خطتك'],
  roadmap: ['What’s|next?', 'ما القادم|في دير؟'],
  privacy: ['Your data|in Deer.', 'بياناتك|في دير'],
  terms: ['Terms of|use.', 'شروط|الاستخدام'],
  refund: ['Request|a refund.', 'استرداد|المدفوعات'],
  status: ['Service|status.', 'حالة|الخدمات'],
  use_cases_customer_support: ['Resolve the|request.', 'تابع طلب|العميل'],
  use_cases_engineering: ['From bug|to fix.', 'من البلاغ|إلى الإصلاح'],
  use_cases_finance: ['Check the|numbers.', 'راجع أرقام|الفاتورة'],
  use_cases_founders: ['Set weekly|priorities.', 'تابع أولويّات|الأسبوع'],
  use_cases_human_resources: ['Welcome a|new hire.', 'جهّز أول يوم|لزميلك الجديد'],
  use_cases_legal: ['Review the|contract.', 'راجع بنود|العقد'],
  use_cases_marketing: ['Plan your|launch.', 'خطّط لحملة|الإطلاق'],
  use_cases_operations: ['Handle a|delay.', 'تابع أسباب|التأخير'],
  use_cases_procurement: ['Compare|supplier bids.', 'قارن عروض|المورّدين'],
  use_cases_product: ['Prioritize|feedback.', 'رتّب ملاحظات|العملاء'],
  use_cases_sales: ['Follow up|on a quote.', 'تابع عرض|السعر'],
  docs: ['Explore|Deer.', 'تعرّف|على دير', 'high_class/modules'],
  docs_admin_audit_log: ['Audit log', 'سجل التدقيق', 'home/audit'],
  docs_admin_billing: ['Plans and|billing', 'الخطط|والفوترة'],
  docs_admin_data_and_privacy: ['Data and|privacy', 'البيانات|والخصوصية'],
  docs_admin_members_and_teams: ['Members|and projects', 'الأعضاء|والمشاريع', 'high_class/invitation'],
  docs_admin_move_from_pumble: ['Move from|Pumble', 'نقل القنوات|من Pumble', 'products/chat_channel'],
  docs_admin_roles_and_permissions: ['Roles and|permissions', 'الأدوار|والصلاحيات', 'blocks/owner_rules'],
  docs_admin_security: ['Security', 'الأمان'],
  docs_ai_agents: ['AI agents', 'وكلاء الذكاء|الاصطناعي', 'high_class/assistant'],
  docs_ai_approvals: ['Approvals|and trust', 'الموافقات|والثقة', 'high_class/approval'],
  docs_ai_knowledge_base: ['Knowledge|base', 'قاعدة|المعرفة', 'products/library'],
  docs_ai_overview: ['AI in Deer', 'AI في دير', 'products/plan'],
  docs_ai_skills: ['Skills', 'المهارات', 'products/skills'],
  docs_ai_usage: ['Usage|and limits', 'الاستخدام|والحدود'],
  docs_connect_integrations: ['Integrations', 'التكاملات', 'blocks/integrations'],
  docs_connect_mcp: ['Connect|with MCP', 'الاتصال|عبر MCP', 'products/arch_mcp'],
  docs_connect_mcp_tools: ['MCP tools', 'أدوات MCP'],
  docs_developers_actions_reference: ['Actions|reference', 'مرجع|الإجراءات'],
  docs_developers_api: ['Deer API', 'واجهة دير|البرمجية'],
  docs_developers_errors_and_approvals: ['Errors and|approvals', 'الأخطاء|والموافقات'],
  docs_developers_hybrid_model: ['The hybrid|model', 'النموذج|الهجين'],
  docs_get_started_core_concepts: ['Core|concepts', 'المفاهيم|الأساسية', 'high_class/modules'],
  docs_get_started_desktop_app: ['Desktop|app', 'تطبيق|سطح المكتب'],
  docs_get_started_introduction: ['Meet Deer', 'مقدمة عن دير', 'home/hero_compact'],
  docs_get_started_navigation: ['Find your|way around', 'التنقّل|في دير', 'blocks/command_search'],
  docs_get_started_quickstart: ['Get started', 'أول خطواتك|في دير', 'high_class/company'],
  docs_resources_faq: ['Common|questions', 'أسئلة|شائعة'],
  docs_resources_glossary: ['Glossary', 'المصطلحات'],
  docs_resources_keyboard_shortcuts: ['Keyboard|shortcuts', 'اختصارات|لوحة المفاتيح', 'blocks/command_search'],
  docs_resources_releases: ['Releases', 'الإصدارات'],
  docs_resources_support: ['Get help', 'طلب الدعم'],
  docs_workspace_actions: ['Actions', 'الإجراءات', 'high_class/approval'],
  docs_workspace_chat: ['Chat', 'المحادثات', 'products/chat_channel'],
  docs_workspace_crm: ['CRM', 'العملاء', 'blocks/crm'],
  docs_workspace_docs: ['Documents', 'المستندات', 'blocks/doc_folders'],
  docs_workspace_engineering: ['Engineering', 'الهندسة', 'blocks/deployments'],
  docs_workspace_files: ['Files', 'الملفات', 'products/storage_explorer'],
  docs_workspace_home: ['Home', 'الرئيسية', 'home/hero_compact'],
  docs_workspace_mail: ['Mail', 'البريد', 'home/email'],
  docs_workspace_meetings: ['Meetings', 'الاجتماعات', 'blocks/booking'],
  docs_workspace_people: ['People', 'الموارد البشرية', 'blocks/hiring'],
  docs_workspace_projects: ['Projects', 'المشاريع', 'high_class/launch_project'],
  docs_workspace_reminders: ['Reminders|and alerts', 'التذكيرات|والإشعارات'],
  docs_workspace_tasks: ['Tasks', 'المهام', 'high_class/board'],
};

function capture(name, locale) {
  if (name === 'mobile' || name === 'chat') return `scripts/preview_art/${name}_${locale}.png`;
  const extension = ['blocks/mac_agents', 'blocks/integrations'].includes(name) ? 'png' : 'webp';
  return `public/assets/app_shots/${name}_${locale}_light.${extension}`;
}

export function coverFor({ key, locale, title, eyebrow, visual }) {
  const ar = locale === 'ar';
  if (key === 'home') return { design: 'home', title: ar ? 'دير' : 'Deer' };
  if (key === 'product_architecture') {
    return { design: 'architecture', title: ar ? 'بنية دير|الهجينة' : 'Hybrid agentic|architecture' };
  }
  const docs = key === 'docs' || key.startsWith('docs_');
  const compare = key.startsWith('compare_');
  const label = docs || compare ? eyebrow[1] : eyebrow.at(-1);
  const cover = covers[key];
  if (compare) {
    const name = eyebrow.at(-1).replace(/^(Deer vs\. |دير مقابل )/, '');
    title = (ar ? 'دير مقابل|' : 'Deer vs.|') + name.replace('Google Workspace', 'Google|Workspace');
  } else if (cover) {
    title = cover[ar ? 1 : 0];
  }
  if (cover?.[2]) visual = { type: 'shot', src: capture(cover[2], locale) };
  return { design: 'standard', title, label, visual };
}

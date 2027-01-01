// Covers use the name of the page, shortened where needed for a small link preview.
const titles = {
  ai_assistant: ['Deer AI', 'الذكاء الاصطناعي'],
  ai_knowledge_base: ['Knowledge|base', 'قاعدة المعرفة'],
  ai_mac: ['AI on Mac', 'الذكاء الاصطناعي|على Mac'],
  product_architecture: ['Hybrid|architecture', 'بنية دير الهجينة'],
  product_docs: ['Documents', 'المستندات'],
  product_mobile: ['Deer Mobile', 'دير على الجوّال'],
  use_cases_product: ['For product teams', 'لفرق المنتجات'],
  own_deer: ['Own your Deer', 'امتلك نسختك|من دير'],
  company_about: ['About Deer', 'من نحن'],
  company_affiliate: ['Affiliate program', 'التسويق بالعمولة'],
  company_join_us: ['Join Deer', 'انضم إلينا'],
  company_support: ['Support', 'الدعم'],
  docs: ['Documentation', 'دليل دير'],
  docs_admin_audit_log: ['Audit log', 'سجل التدقيق'],
  docs_admin_billing: ['Plans and billing', 'الخطط والفوترة'],
  docs_admin_data_and_privacy: ['Data and privacy', 'البيانات والخصوصية'],
  docs_admin_members_and_teams: ['Members and projects', 'الأعضاء والمشاريع'],
  docs_admin_move_from_pumble: ['Move from Pumble', 'نقل القنوات من Pumble'],
  docs_admin_roles_and_permissions: ['Roles and permissions', 'الأدوار والصلاحيات'],
  docs_admin_security: ['Security', 'الأمان'],
  docs_ai_agents: ['AI agents', 'وكلاء الذكاء الاصطناعي'],
  docs_ai_approvals: ['Approvals and trust', 'الموافقات والثقة'],
  docs_ai_knowledge_base: ['Knowledge base', 'قاعدة المعرفة'],
  docs_ai_overview: ['AI in Deer', 'الذكاء الاصطناعي في دير'],
  docs_ai_skills: ['Skills', 'المهارات'],
  docs_ai_usage: ['Usage and limits', 'الاستخدام والحدود'],
  docs_connect_integrations: ['Integrations', 'التكاملات'],
  docs_connect_mcp: ['Connect with MCP', 'الاتصال عبر MCP'],
  docs_connect_mcp_tools: ['MCP tools', 'أدوات MCP'],
  docs_developers_actions_reference: ['Actions reference', 'مرجع الإجراءات'],
  docs_developers_api: ['Deer API', 'واجهة دير البرمجية'],
  docs_developers_errors_and_approvals: ['Errors and approvals', 'الأخطاء والموافقات'],
  docs_developers_hybrid_model: ['The hybrid model', 'النموذج الهجين'],
  docs_get_started_core_concepts: ['Core concepts', 'المفاهيم الأساسية'],
  docs_get_started_desktop_app: ['Desktop app', 'تطبيق سطح المكتب'],
  docs_get_started_introduction: ['Meet Deer', 'مقدمة عن دير'],
  docs_get_started_navigation: ['Find your way around', 'التنقّل في دير'],
  docs_get_started_quickstart: ['Get started', 'أول خطواتك في دير'],
  docs_resources_faq: ['Common questions', 'أسئلة شائعة'],
  docs_resources_glossary: ['Glossary', 'المصطلحات'],
  docs_resources_keyboard_shortcuts: ['Keyboard shortcuts', 'اختصارات لوحة المفاتيح'],
  docs_resources_releases: ['Releases', 'الإصدارات'],
  docs_resources_support: ['Get help', 'طلب الدعم'],
  docs_workspace_actions: ['Actions', 'الإجراءات'],
  docs_workspace_chat: ['Chat', 'المحادثات'],
  docs_workspace_crm: ['CRM', 'العملاء'],
  docs_workspace_docs: ['Documents', 'المستندات'],
  docs_workspace_engineering: ['Engineering', 'الهندسة'],
  docs_workspace_files: ['Files', 'الملفات'],
  docs_workspace_home: ['Home', 'الرئيسية'],
  docs_workspace_mail: ['Mail', 'البريد'],
  docs_workspace_meetings: ['Meetings', 'الاجتماعات'],
  docs_workspace_people: ['People', 'الموارد البشرية'],
  docs_workspace_projects: ['Projects', 'المشاريع'],
  docs_workspace_reminders: ['Reminders and alerts', 'التذكيرات والإشعارات'],
  docs_workspace_tasks: ['Tasks', 'المهام'],
};

// Use the existing localized dark captures. Only the additional Brand masters
// needed for these covers live in scripts/preview_art/noir.
const captures = {
  product_tasks: 'noir/priority',
  product_chat: 'blocks/chat_to_task',
  product_projects: 'high_class/launch_project',
  product_crm: 'noir/deal',
  product_engineering: 'high_class/environments',
  product_meetings: 'high_class/huddle',
  product_people: 'noir/departments',
  product_files: 'products/storage_explorer',
  product_docs: 'home/writing',
  product_mail: 'mobile/mail',
  product_mobile: 'mobile/hand',
  ai_assistant: 'noir/agents',
  ai_skills: 'noir/skills',
  ai_integrations: 'noir/connections',
  ai_knowledge_base: 'high_class/company',
  ai_mac: 'blocks/mac_agents',
  use_cases_customer_support: 'mobile/reply',
  use_cases_engineering: 'high_class/reviews',
  use_cases_finance: 'high_class/billable',
  use_cases_founders: 'high_class/modules',
  use_cases_human_resources: 'high_class/hiring',
  use_cases_legal: 'home/email',
  use_cases_marketing: 'high_class/calendar',
  use_cases_operations: 'high_class/followups',
  use_cases_procurement: 'high_class/properties',
  use_cases_product: 'noir/status',
  use_cases_sales: 'high_class/pipeline',
  company_join_us: 'high_class/invitation',
};

function capture(name, locale) {
  if (name.startsWith('noir/')) return `scripts/preview_art/${name}_${locale}.webp`;
  if (name.startsWith('mobile/')) return `public/assets/${name}-${locale}.webp`;
  const extension = name === 'blocks/mac_agents' ? 'png' : 'webp';
  return `public/assets/app_shots/${name}_${locale}_dark.${extension}`;
}

export function coverFor({ key, locale, title, eyebrow }) {
  const ar = locale === 'ar';
  if (key === 'home') return { design: 'home', title: ar ? 'دير' : 'Deer' };
  const heading = titles[key]?.[ar ? 1 : 0];
  if (key === 'docs' || key.startsWith('docs_')) {
    return { design: 'docs', label: key === 'docs' ? '' : eyebrow[1], title: heading ?? title };
  }
  if (key.startsWith('compare_')) {
    const name = eyebrow.at(-1).replace(/^(Deer vs\. |دير مقابل )/, '');
    return { design: 'compare', title: (ar ? 'دير مقابل|' : 'Deer vs.|') + name };
  }
  const team = key.startsWith('use_cases_');
  const pageLabel = team
    ? (ar ? title.replace(/^دير /, '') : title.replace(/^Deer for /, 'For ').replace(/ teams$/, ''))
    : eyebrow.at(-1);
  const cover = { title: heading ?? pageLabel };
  if (captures[key]) {
    return { ...cover, design: 'product', visual: { type: 'shot', src: capture(captures[key], locale) } };
  }
  return { ...cover, design: 'editorial' };
}

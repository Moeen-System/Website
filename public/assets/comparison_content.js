const pair = (ar, en) => ({ ar, en });

function comparison(id, name, plan, cents, source, lead, differences) {
  return {
    name, path: `/compare/${id}/`, plan, cents, source, lead, differences,
    label: pair(`دير مقابل ${name}`, `Deer vs. ${name}`),
  };
}

// First paid tier, USD cents per seat per month with yearly billing. Checked 29 November 2026.
export const comparisonPages = {
  slack: comparison('slack', 'Slack', 'Pro', 725, 'https://slack.com/pricing',
    pair('في دير، يجتمع النقاش والمهام والاجتماعات في مساحة عمل واحدة. تابع ما اتفق عليه الفريق من القناة نفسها.',
      'Deer brings chat, tasks, and meetings into one workspace so your team can follow through from the channel where the work started.'),
    [
      {
        topic: pair('من المحادثة إلى المهمة', 'From conversation to task'),
        deer: pair('أنشئ مهمة من المحادثة، وتابع تعليقاتها في القنوات المرتبطة بها.',
          'Create a task from chat and follow its comments in linked channels.'),
        other: pair('نظّم النقاش في القنوات والردود، وتابع بنود العمل في قوائم Slack.',
          'Organize conversations in channels and threads, and track action items with Slack Lists.'),
      },
      {
        topic: pair('أدوات العمل', 'Workspace tools'),
        deer: pair('لكل فريق قناة ومهام وملفات في دير، وفي مساحة العمل نفسها تجتمع الاجتماعات والبريد.',
          'Each Deer team has a channel, tasks, and files, with meetings and email in the same workspace.'),
        other: pair('اجمع المحادثات والمكالمات والتحديثات من تطبيقات فريقك في Slack.',
          'Bring messages, huddles, and updates from your team’s connected apps into Slack.'),
      },
    ]),
  pumble: comparison('pumble', 'Pumble', 'Pro', 249, 'https://pumble.com/pricing',
    pair('تبدأ خطط Pumble المدفوعة بسعر أقل للمقعد. ويجمع دير المحادثات والمكالمات مع مهام الفريق وملفاته وبريده في مساحة واحدة.',
      'Pumble’s first paid plan has a lower seat price. Deer brings chat and calls together with team tasks, files, and email in one workspace.'),
    [
      {
        topic: pair('المحادثات والمكالمات', 'Chat and calls'),
        deer: pair('تضم مساحة العمل القنوات والرسائل المباشرة والاجتماعات والملفات.',
          'Channels, direct messages, meetings, and files are part of the workspace.'),
        other: pair('تتيح الخطة المجانية سجل رسائل بلا حد ومكالمات فردية. وتضيف خطة Pro الاجتماعات الجماعية ومشاركة الشاشة.',
          'Free includes unlimited message history and one-on-one calls. Pro adds group meetings and screen sharing.'),
      },
      {
        topic: pair('متابعة عمل الفريق', 'Following up on team work'),
        deer: pair('تجتمع مهام الفريق وقناته وملفاته في دير. وتظهر تعليقات المهام في القنوات المرتبطة بها.',
          'A team’s tasks, channel, and files live together in Deer. Task comments can appear in linked channels.'),
        other: pair('يتكامل Pumble مع Plaky لإدارة المشاريع ومع Clockify لتتبّع الوقت.',
          'Pumble integrates with Plaky for project management and Clockify for time tracking.'),
      },
    ]),
  linear: comparison('linear', 'Linear', 'Basic', 1000, 'https://linear.app/pricing',
    pair('ينظّم Linear عمل فرق تطوير البرمجيات. وفي دير تتابع الفرق مهامها ومحادثاتها وملفاتها في مساحة العمل نفسها.',
      'Linear organizes software development work. Deer gives teams a shared workspace for tasks, conversations, and files.'),
    [
      {
        topic: pair('متابعة المهام', 'Tracking work'),
        deer: pair('اعرض المهام في قائمة أو لوحة، وأسند المهمة إلى أكثر من عضو عند الحاجة.',
          'View tasks in a list or board and assign a task to multiple team members when needed.'),
        other: pair('تابع مسائل التطوير والمشاريع ودورات العمل، وافرز الطلبات الواردة في Linear.',
          'Track software issues, projects, and cycles, and triage incoming requests in Linear.'),
      },
      {
        topic: pair('النقاش حول المهمة', 'Discussing work'),
        deer: pair('اربط المهمة بفريق له قناته وملفاته. وتابع التعليقات في المهمة أو في القنوات المرتبطة بها.',
          'Keep tasks with their team’s channel and files. Follow comments on the task or in its linked channels.'),
        other: pair('يجمع Linear النقاش المتعلق بكل مسألة في تعليقاتها، ويتكامل مع Slack لإرسال التحديثات.',
          'Linear keeps discussion on the issue and can send updates through its Slack integration.'),
      },
    ]),
  notion: comparison('notion', 'Notion', 'Plus', 1000, 'https://www.notion.com/pricing',
    pair('ينظّم Notion المعرفة في صفحات وقواعد بيانات مرنة. وفي دير تجتمع المهام والمحادثات والاجتماعات والبريد والملفات في مساحة عمل واحدة.',
      'Notion organizes knowledge in flexible pages and databases. Deer brings tasks, chat, meetings, email, and files into one workspace.'),
    [
      {
        topic: pair('مكان حفظ المعرفة', 'Organizing knowledge'),
        deer: pair('نظّم الملفات في مجلدات وشاركها مع فريقك. وتضيف خطة برو قاعدة معرفة يبحث فيها AI ضمن صلاحياتك. أما محرّرات المستندات والجداول والعروض فهي ضمن خريطة الطريق.',
          'Organize files in folders and share them with your team. Pro adds a knowledge base AI can search within your permissions. Dedicated document, spreadsheet, and presentation editors are on the roadmap.'),
        other: pair('اكتب المستندات وصفحات المعرفة، ونظّم بياناتك في قواعد بخصائص وطرق عرض تختارها.',
          'Write docs and wiki pages, and organize information in databases with customizable properties and views.'),
      },
      {
        topic: pair('تنسيق العمل اليومي', 'Coordinating day-to-day work'),
        deer: pair('لكل فريق قناة ومهام وملفات. ويمكن لأعضائه متابعة الاجتماعات والبريد من مساحة العمل نفسها.',
          'Give each team a channel, tasks, and files. Members can also use meetings and email in the same workspace.'),
        other: pair('تابع المشاريع والمهام في قواعد البيانات، ونسّق العمل بالتعليقات والإشارات داخل الصفحات.',
          'Track projects and tasks in databases and coordinate with comments and mentions on pages.'),
      },
    ]),
};

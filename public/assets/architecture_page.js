// The hybrid architecture page, always black. It explains how Deer runs every change as one action,
// whoever asks, and shows the engineering behind it: the action's steps, approvals, the AI runtime,
// the quality checks and the layers of the system.
// Every claim follows the App's own documents (docs/system_architecture.md and docs/actions.md):
// write actions run for everyone; external and destructive actions asked for by AI or MCP stop for a
// person. Regional hosting outside Frankfurt is still being prepared, and the page says so.
import { layout } from './workspace_pages.js';
import { infoPages } from './site_content.js';

const icon = (name) => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const code = (text) => `<code dir="ltr">${text}</code>`;

// One path for every change: three kinds of actor, one action, one check, then the records and the
// audit log. Drawn left to right in English and mirrored for Arabic; the blue dashes run along it.
function loopDiagram(t, ar) {
  const W = 1200, H = 470;
  const X = (x, w = 0) => (ar ? W - x - w : x);
  const node = (x, y, w, h, [title, sub], kind = '') => {
    const left = X(x, w), mid = left + w / 2;
    return `<g class="arch-node${kind ? ` arch-node--${kind}` : ''}"><rect x="${left}" y="${y}" width="${w}" height="${h}" rx="16"/>
      <text class="arch-node__t" x="${mid}" y="${y + h / 2 - 4}">${title}</text><text class="arch-node__s" x="${mid}" y="${y + h / 2 + 20}">${sub}</text></g>`;
  };
  const wire = (x1, y1, x2, y2) => {
    const a = X(x1), b = X(x2), m = (a + b) / 2;
    const d = `M${a} ${y1} C${m} ${y1} ${m} ${y2} ${b} ${y2}`;
    return `<path class="arch-wire" d="${d}"/><path class="arch-flow" d="${d}"/>`;
  };
  const actors = [
    [t('أنت في الواجهة', 'You, in the interface'), t('باسمك وضمن صلاحياتك', 'As you, within your access')],
    ['AI', t('لمن طلب منه', 'For the person who asked')],
    [t('عميل MCP', 'An MCP client'), t('باسم من ربطه', 'As the person who connected it')],
  ];
  const label = t('المسار: أنت في الواجهة، وAI، وعميل MCP يصلون إلى إجراء واحد، ثم الفحص، ثم السجلات وسجل التدقيق.',
    'The path: you in the interface, AI and an MCP client reach one action, then the check, then the records and the audit log.');
  return `<figure class="arch-loop"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${actors.map((_, i) => wire(290, 92 + i * 143, 380, 235)).join('')}
    ${wire(610, 235, 690, 235)}${wire(900, 235, 980, 142)}${wire(900, 235, 980, 328)}
    ${actors.map((text, i) => node(40, 50 + i * 143, 250, 84, text, i === 1 ? 'ai' : '')).join('')}
    ${node(380, 170, 230, 130, [t('إجراء واحد', 'One action'), t('تعريف واحد للجميع', 'One definition for all')], 'core')}
    ${node(690, 170, 210, 130, [t('الفحص', 'The check'), t('الصلاحية، والموافقة عند الحاجة', 'Access, and approval if needed')])}
    ${node(980, 100, 190, 84, [t('السجلات', 'Records'), t('تتغيّر داخل مساحة العمل', 'Change in the workspace')])}
    ${node(980, 286, 190, 84, [t('سجل التدقيق', 'Audit log'), t('من طلب، ومن نفّذ', 'Who asked, who ran it')])}
  </svg></figure>`;
}

export function architecturePage(locale) {
  const { t, L, split, wide, end } = layout(locale, 'dark');
  const ar = locale === 'ar';
  const page = infoPages.architecture;
  const runs = t('يُنفَّذ', 'Runs');
  const stops = t('يتوقّف حتى يوافق شخص', 'Stops for a person’s approval');
  const risks = [
    [t('قراءة', 'Read'), t('لا يغيّر شيئاً', 'Changes nothing'), runs, runs],
    [t('كتابة', 'Write'), t('ينشئ أو يعدّل داخل مساحة العمل', 'Creates or edits inside the workspace'), runs, runs],
    [t('خارجي', 'External'), t('يخرج من مساحة العمل، مثل إرسال بريد', 'Leaves the workspace, such as sending email'), t('يُنفَّذ بعد تنبيه', 'Runs, with a warning'), stops],
    [t('حذف', 'Destructive'), t('يحذف أو لا يمكن التراجع عنه', 'Deletes, or cannot be undone'), t('يطلب التأكيد', 'Asks to confirm'), stops],
  ];
  const actors = [
    ['person', t('الواجهة', 'The interface'), t('تضغط الزر، فيُنفَّذ الإجراء باسمك وضمن صلاحياتك.', 'You press a button and the action runs as you, within your permissions.')],
    ['ai', 'AI', t('ينفّذ لمن طلب منه، ضمن صلاحيات ذلك الشخص، ويظهر ما ينجزه باسمه وعلامته.', 'It acts for the person who asked, within that person’s permissions, and its work carries its own name and mark.')],
    ['mcp', 'MCP', t('يعمل العميل الخارجي باسم من ربطه، ولا تتجاوز صلاحياته صلاحيات ذلك الشخص.', 'An external client acts as the person who connected it, and never with more access than they have.')],
  ];
  const marks = {
    person: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 19.5c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/></svg>',
    ai: '<img src="/assets/brand/ai_bot.svg" alt="" width="22" height="22">',
    mcp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0V8ZM12 17v4"/></svg>',
  };
  const steps = [
    [t('الطلب', 'Request'), t('يصل اسم الإجراء ومدخلاته، ومعهما مفتاح يمنع تنفيذه مرتين.', 'The action’s name and input arrive with a key that stops it running twice.'), 'action · input · idempotency key'],
    [t('القفل', 'Lock'), t('تُقرأ العضوية الحالية، وتُقفل مساحة العمل حتى ينتهي التغيير.', 'Current membership is read and the workspace is locked until the change is done.'), 'membership · workspace lock'],
    [t('الفحص', 'Check'), t('تُراجَع المدخلات بحسب تعريف الإجراء، ثم صلاحية من طلبه.', 'The input is checked against the action’s definition, then the requester’s access.'), 'schema · scope'],
    [t('التنفيذ', 'Run'), t('يُحفظ التغيير، أو تُسجَّل مهمة دائمة إذا جرى العمل في خدمة خارجية.', 'The change is saved, or a durable job is recorded when the work happens in an outside service.'), 'mutation · durable job'],
    [t('الإيصال', 'Receipt'), t('يُكتب الإيصال وسجل التدقيق في المعاملة نفسها مع التغيير.', 'The receipt and the audit entry are written in the same transaction as the change.'), 'receipt · audit'],
    [t('التحديث', 'Refresh'), t('يعود الناتج، ويرى كل عضو ما يحق له رؤيته فقط.', 'The result comes back, and each member sees only what they may see.'), 'authorized refresh'],
  ];
  const approvalRules = [
    [t('مرتبطة بالطلب نفسه', 'Bound to the exact request'), t('تُحفظ بصمة الطلب، فإن تغيّر أي شيء فيه احتاج إلى موافقة جديدة.', 'A hash of the request is stored, so any change to it needs a new approval.')],
    [t('تُستخدم مرة واحدة', 'Used once'), t('يعيد العميل الطلب نفسه برقم الموافقة، ولا يصلح الرقم لطلب آخر.', 'The client resubmits the same request with the approval ID, which works for nothing else.')],
    [t('تُنفَّذ مع التغيير', 'Committed with the change'), t('تُستهلك الموافقة ويُحفظ التغيير معاً، أو لا يحدث أيٌّ منهما.', 'The approval is used and the change saved together, or neither happens.')],
  ];
  const runRows = [
    ['tasks.list', t('قراءة', 'Read'), t('اكتملت', 'Done'), 'done'],
    ['tasks.create', t('كتابة', 'Write'), t('اكتملت', 'Done'), 'done'],
    ['tasks.purge', t('حذف', 'Destructive'), t('بانتظار موافقة سارة', 'Waiting for Sara’s approval'), 'wait'],
  ];
  const runtime = [
    [t('خطوة بخطوة', 'Step by step'), t('تُحفظ كل خطوة مع إجرائها ومدخلاتها وبصمة الطلب.', 'Each step is stored with its action, input and request hash.')],
    [t('مؤلف واحد لكل رسالة', 'One author per message'), t('كل رسالة كتبها شخص أو كتبها AI، ولا تجمع بينهما.', 'Every message was written by a person or by AI, never both.')],
    [t('أدوات محدودة', 'Limited tools'), t('لا تدخل إجراءات البريد والتكاملات وتسجيل الدخول والوسائط ضمن أدواته.', 'Mail, integration, sign-in and media actions are not among its tools.')],
    [t('معرفة بمصادرها', 'Knowledge with sources'), t('تُفهرس الملفات داخل PostgreSQL نفسها، بلا قاعدة بيانات متجهات منفصلة، وتذكر الإجابات مصادرها.', 'Files are indexed inside PostgreSQL itself, with no separate vector database, and answers cite their sources.')],
  ];
  const quality = [
    ['bolt', t('إجراء واحد', 'One action'), t('تعريف واحد تستخدمه الواجهة وAI وعملاء MCP.', 'One definition used by the interface, AI and MCP clients.')],
    ['audit', t('معاملة واحدة', 'One transaction'), t('التغيير وإيصاله وسجل تدقيقه تُحفظ معاً.', 'The change, its receipt and its audit entry are saved together.')],
    ['check', t('إعادة بلا تكرار', 'Retries without duplicates'), t('المفتاح نفسه يعيد النتيجة نفسها، وتُرفض المدخلات المختلفة بالمفتاح نفسه.', 'The same key returns the same result, and different input under a reused key is rejected.')],
    ['shield', t('تحديثات بحسب الصلاحية', 'Updates by access'), t('يصل كل عضو عرضٌ جديد يناسب صلاحياته، لا التغيير الخام.', 'Each member receives a fresh view that matches their access, never the raw change.')],
    ['mail', t('بريد معزول', 'Isolated mail'), t('تُنقّى رسائل HTML وتُعرض معزولة، وتختار أنت تحميل الصور.', 'HTML mail is sanitized and shown in isolation, and you choose whether to load images.')],
    ['desktop', t('تحديثات موقّعة', 'Signed updates'), t('يتحقق تطبيق سطح المكتب من التوقيع قبل تثبيت أي تحديث.', 'The desktop app verifies the signature before installing any update.')],
    ['lang', t('العربية أولاً', 'Arabic first'), t('كل نص مكتوب باللغتين، والتخطيط باتجاهات منطقية، وبالمظهرين الفاتح والداكن.', 'Every string is written in both languages, with logical layout, in light and dark.')],
    ['docs', t('فحص قبل كل دمج', 'Checked before every merge'), t('النصوص والأنواع واختبارات API والرموز التصميمية وحدود التصميم والبناء النهائي، ومعها فحوص Rust لسطح المكتب.', 'Text, types, API tests, design tokens, design boundaries and the production build, plus Rust checks for the desktop.')],
  ];
  const layers = [
    [t('الرموز التصميمية', 'Design tokens'), t('مصدر واحد للألوان والخطوط والمقاسات والحركة، تُولَّد منه CSS وTypeScript وRust.', 'One source for colors, type, sizes and motion, generating CSS, TypeScript and Rust.'), ['tokens.json']],
    [t('النواة', 'Core'), t('الإجراءات والأدوار والصلاحيات والفاعلون، بلا واجهة ولا تخزين.', 'Actions, roles, permissions and actors, with no interface and no storage.'), ['TypeScript']],
    [t('الواجهة', 'Interface'), t('مكوّنات مشتركة، ولكل وحدة مجلدها.', 'Shared components, and one folder per module.'), ['React 19', 'Tailwind 4', 'Radix']],
    [t('سطح المكتب', 'Desktop'), t('الواجهة نفسها في تطبيق أصلي، وجلساته محفوظة في خزنة النظام.', 'The same interface in a native app, with sessions kept in the system vault.'), ['Rust', 'Tauri 2']],
    [t('الخادم', 'API'), t('ينفّذ الإجراءات بعد التحقق، ويصل إلى البيانات، ويدير مهام الخدمات الخارجية.', 'Runs actions after verification, reaches the data and manages outside-service jobs.'), ['Fastify 5', 'Zod 4', 'Better Auth']],
    [t('البيانات', 'Data'), t('قاعدة بيانات واحدة في منطقة التخزين، وفيها فهرس المعرفة أيضاً.', 'One database in the storage region, holding the knowledge index too.'), ['PostgreSQL 18']],
  ];

  return `<div class="lp lp--dark arch">
    <header class="lp-hero arch-hero">
      <canvas class="arch-hero__art" data-deer-art="ascii_mark" data-art-theme="dark" data-manual data-transparent aria-hidden="true"></canvas>
      <p class="lp-eyebrow">${L(page.label)}</p>
      <h1>${L(page.title)}</h1>
      <p class="lp-lead">${L(page.lead)}</p>
      <div class="lp-actions"><a class="btn btn--solid btn--lg" href="https://app.deerapp.co/signup"><span>${t('جرّب دير', 'Try Deer')}</span><span class="btn__arrow" aria-hidden="true"><svg class="i i--xs flip"><use href="#i-arrow"/></svg></span></a>
        <a class="btn btn--ghost btn--lg" href="#arch-anatomy">${t('ما يحدث داخل الإجراء', 'Inside an action')}</a></div>
    </header>

    <section class="lp-sec arch-sec">
      <div class="lp-text"><h2>${t('مسار واحد لكل تغيير', 'One path for every change')}</h2>
        <p>${t('سواء ضغطت زراً أو طلبت من AI أو اتصل عميل MCP، يصل الطلب إلى الإجراء نفسه. تفحصه القواعد نفسها، ثم يُحفظ التغيير ويُكتب في سجل التدقيق.', 'Whether you press a button, ask AI or an MCP client connects, the request reaches the same action. The same rules check it, then the change is saved and written to the audit log.')}</p></div>
      ${loopDiagram(t, ar)}
      <ul class="arch-actors">${actors.map(([mark, head, line]) => `<li><span class="arch-mark arch-mark--${mark}">${marks[mark]}</span><h3>${head}</h3><p>${line}</p></li>`).join('')}</ul>
    </section>

    <section class="lp-sec arch-sec" id="arch-anatomy">
      <div class="lp-text"><h2>${t('ما يحدث داخل الإجراء', 'Inside an action')}</h2>
        <p>${t('ست خطوات ثابتة، بالترتيب نفسه في كل مرة، أياً كان من طلب.', 'Six fixed steps, in the same order every time, whoever asked.')}</p></div>
      <ol class="arch-steps">${steps.map(([head, line, chip], i) => `<li><span class="arch-steps__n" dir="ltr">${String(i + 1).padStart(2, '0')}</span><h3>${head}</h3><p>${line}</p>${code(chip)}</li>`).join('')}</ol>
    </section>

    ${split(t('بعض الإجراءات تنتظر شخصاً', 'Some actions wait for a person'), t('حين يطلب AI أو عميل MCP حذف شيء، أو عملاً يخرج من مساحة العمل مثل إرسال بريد، يتوقّف الطلب حتى يوافق عليه شخص. وترتبط الموافقة بالمحتوى الذي رآه، فإن تغيّر قبلها احتاج الطلب إلى موافقة جديدة.', 'When AI or an MCP client asks to delete something, or to act outside the workspace such as sending email, the request stops until a person approves it. The approval is tied to the content they saw, so if it changes first, the request needs a new approval.'), 'products/arch_approval', t('رسالة صاغها AI بانتظار الموافقة', 'An email drafted by AI, waiting for approval'), 'tall')}

    <section class="lp-sec arch-sec">
      <div class="lp-text"><h2>${t('أربع درجات، وقاعدة واحدة', 'Four risk levels, one rule')}</h2>
        <p>${t('لكل إجراء درجة تحدّد ما يحدث قبل تنفيذه. يستطيع المشرف أن يطلب موافقة على كل تعديل، ولا يمكن تخفيف القاعدة للحذف والإجراءات الخارجية.', 'Each action has a level that decides what happens before it runs. An admin can require approval for every change. The rule can’t be loosened for deletes or external actions.')}</p></div>
      <table class="lp-table"><thead><tr><th scope="col">${t('الدرجة', 'Level')}</th><th scope="col">${t('حين يطلبه شخص', 'When a person asks')}</th><th scope="col">${t('حين يطلبه AI أو MCP', 'When AI or MCP asks')}</th></tr></thead>
        <tbody>${risks.map(([name, body, person, agent]) => `<tr><th scope="row"><b>${name}</b><small>${body}</small></th><td>${person}</td><td${agent === stops ? ' class="is-wait"' : ''}>${agent}</td></tr>`).join('')}</tbody></table>
      <ul class="arch-rules">${approvalRules.map(([head, line]) => `<li><h3>${head}</h3><p>${line}</p></li>`).join('')}</ul>
    </section>

    <section class="lp-sec lp-split arch-sec arch-runtime">
      <div class="lp-text"><h2>${t('يعمل AI باسمه، وفي حدود من طلب منه', 'AI works under its own name, within the requester’s limits')}</h2>
        <p>${t('كل طلب إلى AI جولة لها خطوات محفوظة، يتولّاها عامل خلفي على PostgreSQL. ولا يستخدم AI إلا إجراءات دير نفسها.', 'Every request to AI is a run with recorded steps, handled by a background worker on PostgreSQL. AI uses only Deer’s own actions.')}</p>
        <ul class="arch-points">${runtime.map(([head, line]) => `<li><h3>${head}</h3><p>${line}</p></li>`).join('')}</ul></div>
      <figure class="arch-run" aria-label="${t('مثال توضيحي لجولة AI', 'An illustrative AI run')}">
        <canvas class="arch-run__art" data-deer-art="flow_field" data-art-theme="dark" data-manual data-transparent aria-hidden="true"></canvas>
        <div class="arch-run__card">
          <header><span class="arch-mark arch-mark--ai">${marks.ai}</span><div><b>${t('جولة AI', 'AI run')}</b><small>${t('طلبت سارة: احذف المهام المكتملة، وأنشئ مهمة للمراجعة.', 'Sara asked: delete the finished tasks and add a review task.')}</small></div><em>${t('مثال', 'Example')}</em></header>
          <ol>${runRows.map(([action, risk, state, tone], i) => `<li class="is-${tone}"><span dir="ltr">${String(i + 1).padStart(2, '0')}</span>${code(action)}<small>${risk}</small><b>${state}</b></li>`).join('')}</ol>
          <footer>${code('run · step · request hash · actor_kind')}</footer>
        </div>
      </figure>
    </section>

    <section class="lp-sec arch-sec">
      <div class="lp-text"><h2>${t('هندسة تُفحص قبل كل دمج', 'Engineering checked before every merge')}</h2>
        <p>${t('نكتب القواعد في الكود نفسه، ونفحصها آلياً قبل أن يصل أي تغيير إليك.', 'We write the rules into the code itself and check them automatically before any change reaches you.')}</p></div>
      <ul class="arch-quality">${quality.map(([name, head, line]) => `<li>${icon(name)}<h3>${head}</h3><p>${line}</p></li>`).join('')}</ul>
    </section>

    <section class="lp-sec arch-sec">
      <div class="lp-text"><h2>${t('طبقات واضحة الحدود', 'Layers with clear boundaries')}</h2>
        <p>${t('لكل طبقة مسؤولية واحدة، ولا تتجاوز حدودها.', 'Each layer has one job and stays within its bounds.')}</p></div>
      <ol class="arch-layers">${layers.map(([head, line, chips]) => `<li><h3>${head}</h3><p>${line}</p><span class="arch-chips">${chips.map(code).join('')}</span></li>`).join('')}</ol>
      <p class="arch-region">${icon('globe')}${t('تُحفظ كل مساحة عمل في منطقة واحدة: فرانكفورت حالياً، والسعودية والإمارات قيد الإعداد.', 'Each workspace is stored in one region: Frankfurt today, with Saudi Arabia and the UAE being prepared.')}</p>
    </section>

    ${wide(t('اربط وكيلك الخارجي عبر MCP', 'Connect an external agent with MCP'), t('أضف عنوان دير إلى عميل يدعم MCP، مثل Claude Code أو Codex. يعمل كل اتصال باسم صاحبه ضمن نطاقه، من قراءة المهام إلى الوصول الكامل لإجراءات دير، وتُسجَّل أفعاله في سجل التدقيق.', 'Add the Deer endpoint to an MCP-capable client such as Claude Code or Codex. Each connection acts as its owner within its scope, from reading tasks to full access to Deer actions, and its actions are written to the audit log.'), 'products/arch_mcp', t('عنوان خادم MCP وإعداد العميل', 'The MCP server endpoint and client configuration'), 'strip')}

    ${wide(t('سجل لكل محاولة', 'A record of every attempt'), t('يذكر سجل التدقيق من طلب ومن نفّذ وما الذي تغيّر، ومنها الطلبات التي رُفضت أو ما زالت تنتظر.', 'The audit log shows who asked, who ran it and what changed, including requests that were denied or are still waiting.'), 'products/arch_audit', t('سجل التدقيق في مساحة عمل تجريبية', 'The audit log in a demo workspace'))}

    ${end(t('اعمل مع وكلاء الذكاء الاصطناعي ضمن قواعد فريقك.', 'Work with AI agents under your team’s rules.'))}
  </div>`;
}

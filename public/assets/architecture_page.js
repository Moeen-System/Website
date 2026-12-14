// One action contract for the UI, AI and MCP. See App docs/actions.md and docs/system_architecture.md.
// Native radios drive the diagrams so both localized pages work as static HTML.
const icon = (name) => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const code = (text) => `<code dir="ltr">${text}</code>`;
const number = (i) => `<span class="arch-no" dir="ltr">${String(i + 1).padStart(2, '0')}</span>`;
const art = (name) => `<canvas data-deer-art="${name}" data-art-theme="dark" data-manual data-transparent aria-hidden="true"></canvas>`;

// Two bundles of fine threads converge on the original ASCII mark. Keep the mark upright in RTL.
function masthead() {
  const paths = Array.from({ length: 39 }, (_, i) => {
    const k = (i - 19) / 19;
    const d = `M-4 ${170 + 138*k} C162 ${170 + 138*k} 182 ${170 - 138*k} 324 ${170 - 68*k} S408 ${170 + 25*k} 473 ${170 + 25*k}`;
    return `<path d="${d}" opacity="${(0.32 + 0.42 * k*k).toFixed(2)}" ${i % 3 ? '' : 'stroke-dasharray="1 3"'}/>
      ${i % 7 === 2 ? `<path class="arch-pulse" pathLength="1000" d="${d}" style="animation-delay:-${(i * .47).toFixed(2)}s"/>` : ''}`;
  });
  return `<div class="arch-field" aria-hidden="true">
    <svg viewBox="0 0 1104 340" fill="none" preserveAspectRatio="none">
      <defs>
        <linearGradient id="thread"><stop stop-color="#222"/><stop offset=".55" stop-color="#888"/><stop offset=".85" stop-color="#eee"/><stop offset="1" stop-color="#444" stop-opacity="0"/></linearGradient>
        <g id="bundle" stroke="url(#thread)" stroke-width=".8">${paths.join('')}</g>
      </defs>
      <use href="#bundle"/><use href="#bundle" transform="translate(1104 0) scale(-1 1)"/>
    </svg>
    <div class="arch-orbit">${art('ascii_mark')}</div>
  </div>`;
}

function trace(t, marks) {
  const actors = [
    ['person', t('أنت', 'You'), t('يُنفّذ دير طلبك ضمن صلاحياتك في مساحة العمل.', 'Deer checks your current workspace permissions.')],
    ['ai', t('وكيل دير', 'Deer AI'), t('يعمل وكيل دير ضمن صلاحياتك ويسجّل ما يُنجزه باسمه.', 'Deer AI acts within your permissions and appears in the audit log as the agent.')],
    ['mcp', 'MCP', t('يتحقّق دير من نطاق الاتصال وصلاحيات صاحبه معًا.', 'The action must fit the connection’s scope and its owner’s permissions.')],
  ];
  const options = [
    ['create', t('إنشاء مهمة', 'Create a task'), t('تُحفظ المهمة', 'Task saved'), t('يُحفظ التغيير وإيصاله وسجل التدقيق معًا.', 'The change, receipt and audit entry are saved together.')],
    ['delete', t('حذف مهمة', 'Delete a task'), t('بانتظار الموافقة', 'Approval required'), t('تبقى المهمة كما هي حتى توافق على حذفها.', 'The task stays in place until the requester approves.')],
  ];
  const choice = (group, key, label, selected) => `<label><input type="radio" name="${group}" value="${key}" ${selected ? 'checked' : ''}><span>${label}</span></label>`;
  const wires = (mobile) => actors.map(([key], i) => {
    const y = 26 + 64 * i;
    const x = (i + .5) * 200 / 3;
    const d = mobile ? `M${x} 0 C${x} 100 100 80 100 180` : `M0 ${y} C105 ${y} 95 90 200 90`;
    return `<g class="from-${key}"><path d="${d}"/><path class="arch-pulse" d="${d}" pathLength="1000"/></g>`;
  }).join('');
  return `<div class="arch-trace">
    <fieldset class="arch-options"><legend class="page-sr">${t('اختر إجراءً', 'Choose an action')}</legend>
      ${options.map(([key, label], i) => choice('action', key, label, i === 1)).join('')}
    </fieldset>
    <div class="arch-path">
      <fieldset class="arch-origins"><legend class="page-sr">${t('من يطلب الإجراء؟', 'Who asks?')}</legend>
        ${actors.map(([key, label], i) => choice('actor', key, marks[key] + label, i === 1)).join('')}
      </fieldset>
      <svg class="arch-wires" viewBox="0 0 200 180" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <g class="arch-desktop-lines">${wires(false)}</g>
        <g class="arch-mobile-lines">${wires(true)}</g>
      </svg>
      <div class="arch-core"><img src="/assets/brand/mark_white.svg" alt="" width="29" height="38">
        ${options.map(([key]) => `<div class="on-${key}">${code('tasks.' + key)}</div>`).join('')}
      </div>
      <div class="arch-link" aria-hidden="true"></div>
      <output class="arch-outcome" aria-live="polite">
        ${options.map(([key,, title, line]) => `<span class="on-${key}"><strong>${icon(key === 'delete' ? 'shield' : 'check')}${title}</strong>${line}</span>`).join('')}
        <span class="on-confirm"><strong>${icon('shield')}${t('بانتظار تأكيدك','Confirm deletion')}</strong>${t('يطلب منك دير تأكيد الحذف قبل نقل المهمة إلى المهملات.', 'Deer asks you to confirm before moving the task to trash.')}</span>
      </output>
    </div>
    <p class="arch-context" aria-live="polite">${actors.map(([key,, line]) => `<span class="from-${key}">${line}</span>`).join('')}</p>
  </div>`;
}

// A fingerprint built from the brand's solid and dashed strokes over the cipher tile.
function fingerprint() {
  return `<div class="arch-print" aria-hidden="true"><svg viewBox="0 0 320 320" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
    ${Array.from({length: 15}, (_, i) => {
      const r = 9 + i * 7.8;
      return `<path opacity="${(1 - i*.043).toFixed(2)}" pathLength="1000" stroke-dasharray="${i%3===1 ? '290 22 440 45 203 0' : '105 30 180 12 673 0'}" stroke-dashoffset="${(i % 4) * 235}"
        d="M${160 - r*1.1} ${293 - i*5} C${205-r*1.1} ${251-i*4} ${160-r} 190 ${160-r} 148 a${r} ${r} 0 1 1 ${r*2} 0 C${160+r} 195 ${190+r*1.1} ${248-i*4} ${155+r*1.1} ${295-i*5}"/>`;
    }).join('')}
  </svg></div>`;
}

export function architecturePage(locale) {
  const t = (ar, en) => locale === 'ar' ? ar : en;
  const runs = t('يُنفَّذ', 'Runs');
  const stops = t('ينتظر موافقتك', 'Waits for your approval');
  const risks = [
    [t('قراءة', 'Read'), t('لا يغيّر شيئاً', 'Changes nothing'), runs, runs],
    [t('كتابة', 'Write'), t('ينشئ أو يعدّل داخل مساحة العمل', 'Creates or edits inside the workspace'), runs, runs],
    [t('خارجي', 'External'), t('يؤثّر في خدمة خارجية', 'Affects a service outside the workspace'), t('يُنفَّذ بعد تنبيه', 'Runs, with a warning'), stops],
    [t('حذف', 'Destructive'), t('يحذف أو لا يمكن التراجع عنه', 'Deletes, or cannot be undone'), t('يطلب التأكيد', 'Asks to confirm'), stops],
  ];
  const marks = {
    person: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 19.5c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/></svg>',
    ai: '<img src="/assets/brand/ai_bot.svg" alt="" width="22" height="22">',
    mcp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0V8ZM12 17v4"/></svg>',
  };
  const steps = [
    [t('الطلب', 'Request'), t('يحمل الطلب اسم الإجراء ومدخلاته، ويمنع مفتاح التكرار تنفيذ التغيير مرتين.', 'The request names the action and supplies its input. An idempotency key prevents duplicate changes.'), 'action · input · idempotency key'],
    [t('القفل', 'Lock'), t('تُقرأ العضوية الحالية، وتُقفل مساحة العمل حتى ينتهي التغيير.', 'Current membership is read and the workspace is locked until the change is done.'), 'membership · workspace lock'],
    [t('الفحص', 'Check'), t('تُراجَع المدخلات بحسب تعريف الإجراء، ثم صلاحية من طلبه.', 'The input is checked against the action’s definition, then the requester’s access.'), 'schema · scope'],
    [t('التنفيذ', 'Run'), t('يُحفظ التغيير، أو تُسجَّل مهمة دائمة إذا جرى العمل في خدمة خارجية.', 'The change is saved, or a durable job is recorded when the work happens in an outside service.'), 'mutation · durable job'],
    [t('الإيصال', 'Receipt'), t('يُكتب الإيصال وسجل التدقيق في المعاملة نفسها مع التغيير.', 'The receipt and the audit entry are written in the same transaction as the change.'), 'receipt · audit'],
    [t('التحديث', 'Refresh'), t('يعود الناتج، ويرى كل عضو ما يحق له رؤيته فقط.', 'The result comes back, and each member sees only what they may see.'), 'authorized refresh'],
  ];
  const approvalRules = [
    [t('مرتبطة بالطلب نفسه', 'Bound to the exact request'), t('تُحفظ بصمة الطلب، فإن تغيّر أي شيء فيه احتاج إلى موافقة جديدة.', 'A hash of the request is stored, so any change to it needs a new approval.')],
    [t('تُستخدم مرة واحدة', 'Used once'), t('يعيد عميل MCP الطلب نفسه برقم الموافقة، ولا يصلح الرقم لطلب آخر.', 'The MCP client resubmits the same request with the approval ID, which works for nothing else.')],
    [t('تُنفَّذ مع التغيير', 'Committed with the change'), t('تُستهلك الموافقة ويُحفظ التغيير معاً، أو لا يحدث أيٌّ منهما.', 'The approval is used and the change saved together, or neither happens.')],
  ];
  const runRows = [
    ['tasks.list', t('قراءة', 'Read'), t('اكتملت', 'Done'), 'done'],
    ['tasks.create', t('كتابة', 'Write'), t('اكتملت', 'Done'), 'done'],
    ['tasks.delete', t('حذف', 'Destructive'), t('بانتظار موافقة سارة', 'Waiting for Sara’s approval'), 'wait'],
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

  const chapters = [
    ['arch-anatomy', t('مسار الإجراء', 'Action path')],
    ['approvals', t('الموافقات', 'Approvals')],
    ['agents', t('الوكلاء', 'Agents')],
    ['layers', t('طبقات النظام', 'System layers')],
  ];
  const chapter = (i) => `<p class="arch-kicker">${number(i)}${chapters[i][1]}</p>`;
  const fold = (title, content) => `<details class="arch-fold"><summary>${title}${icon('plus')}</summary>${content}</details>`;
  const signup = `<a class="btn btn--solid btn--lg" href="https://app.deerapp.co/signup">${t('جرّب دير', 'Try Deer')}<span class="btn__arrow" aria-hidden="true"><svg class="i i--xs flip"><use href="#i-arrow"/></svg></span></a>`;
  const list = (items) => `<ul class="arch-list">${items.map(([title, line]) => `<li><h3>${title}</h3><p>${line}</p></li>`).join('')}</ul>`;

  return `<div class="arch">
    <header class="arch-hero">
      ${masthead()}
      <p class="arch-title">${t('بنية دير الهجينة', 'Hybrid agentic architecture')}</p>
      <h1>${t('فريقك ووكلاؤك.', 'People and agents.')} <span>${t('نظام واحد.', 'One system.')}</span></h1>
      <p class="arch-intro">${t('سواء أنشأت مهمة بنفسك أو طلبت من وكيل إنشائها، يستخدم دير الإجراء نفسه، ويتحقّق من صلاحياتك ويسجّل من نفّذه.', 'Create a task yourself or ask an agent. Deer checks your permissions, runs the same action and records who did the work.')}</p>
      <div class="arch-actions"><a href="#arch-anatomy" class="btn btn--solid btn--lg">${t('تتبّع إجراءً', 'Trace an action')}${icon('arrow')}</a></div>
    </header>
    <nav class="arch-index" aria-label="${t('أقسام البنية الهجينة', 'Architecture chapters')}">
      ${chapters.map(([id, name], i) => `<a href="#${id}">${number(i)}${name}${icon('arrow')}</a>`).join('')}
    </nav>

    <section class="arch-chapter" id="arch-anatomy">
      ${chapter(0)}
      <div class="arch-head"><h2>${t('ثلاثة مداخل، مسار واحد.', 'Three ways in. <span class="arch-line">One path.</span>')}</h2>
        <p>${t('اختر إجراءً وغيّر من يطلبه لترى متى يتوقّف التنفيذ. يفترض هذا المثال أن لديك صلاحية إنشاء المهام وحذفها.', 'Choose an action and switch who requests it. This example assumes you have permission to create and delete tasks.')}</p>
      </div>
      ${trace(t, marks)}
      ${fold(t('كيف ينفّذ دير الإجراء في ست خطوات؟', 'Inside an action, step by step'), `<ol class="arch-steps">${steps.map(([head, line, chip], i) => `<li>${number(i)}<h3>${head}</h3><p>${line}</p>${code(chip)}</li>`).join('')}</ol>`)}
    </section>

    <section class="arch-chapter" id="approvals">
      <div class="arch-split">
        <div>${chapter(1)}
          <h2>${t('أنت صاحب القرار.', 'You have the final say.')}</h2>
          <p>${t('إذا طلب وكيلك حذف مهمة، فلك وحدك أن توافق أو ترفض. ترى الطلب في تبويب الموافقات، وأي تغيير في تفاصيله يحتاج إلى موافقة جديدة.', 'When your agent asks to delete a task, only you can approve or reject it. Review the exact request in Approvals. If the details change, Deer asks again.')}</p>
        </div>
        ${fingerprint()}
      </div>
      <table class="arch-table">
        <thead><tr><th scope="col">${t('نوع الإجراء', 'Action type')}</th><th scope="col">${t('أنت', 'You')}</th><th scope="col">${t('وكيل AI أو MCP', 'AI or MCP')}</th></tr></thead>
        <tbody>${risks.map(([name, body, person, agent]) => `<tr><th scope="row">${name}<small>${body}</small></th><td>${person}</td><td>${agent === stops ? icon('shield') : ''}${agent}</td></tr>`).join('')}</tbody>
      </table>
      <p class="arch-note">${t('هذه القواعد الافتراضية للإجراءات المتاحة لكل طرف. قد يطلب دير موافقات إضافية، منها تغيير صلاحيات الوصول.', 'These defaults apply to actions each actor can use. Some changes, including changes to access, require additional approval.')}</p>
      ${fold(t('كيف يحمي دير موافقتك؟', 'What keeps an approval secure?'), list(approvalRules))}
    </section>

    <section class="arch-chapter" id="agents">
      ${chapter(2)}
      <div class="arch-head"><h2>${t('لكل خطوة أثر.', 'Every step leaves a record.')}</h2>
        <p>${t('يُظهر سجل التدقيق من طلب الإجراء ومن نفّذه وما الذي تغيّر. ويشمل المحاولات المرفوضة والطلبات المعلّقة.', 'The audit log shows who asked, who acted and what changed. It includes denied attempts and requests still waiting for approval.')}</p>
      </div>
      <figure class="arch-run">
        <figcaption>
          <span class="arch-example">${t('مثال من محادثة سارة مع وكيل دير', 'Example request from Sara to Deer AI')}</span>
          <blockquote>${t('«اعرض مهام الإطلاق، وأنشئ مهمة للمراجعة، واحذف مهمة الاختبار القديمة.»', '“List the launch tasks, add a review task and delete the old test task.”')}</blockquote>
        </figcaption>
        ${art('flow_field')}
        <ol>${runRows.map(([action, risk, state, tone]) => `<li class="is-${tone}">${code(action)}<span>${risk}</span><strong>${icon(tone === 'done' ? 'check' : 'shield')}${state}</strong></li>`).join('')}</ol>
      </figure>
      <div class="arch-pair"><div><h3>${t('وكيل دير', 'Deer AI')}</h3><p>${t('ينفّذ وكيل دير الإجراءات باسمك، ويحفظ كل خطوة من الطلب في PostgreSQL لتعرف أين توقّف العمل ولماذا.', 'Deer AI uses Deer’s own actions. A background worker records each step in PostgreSQL so you can see where a run stopped and why.')}</p>
        ${fold(t('كيف يعمل الوكيل؟', 'How Deer AI works'), list(runtime))}
      </div>
      <div><h3>${t('الوكلاء عبر MCP', 'External agents via MCP')}</h3><p>${t('اربط أداة مثل Claude Code أو Codex بدير وحدّد نطاق الاتصال. لا يستطيع الوكيل تجاوز صلاحياتك، وتظهر إجراءاته في سجل التدقيق نفسه.', 'Connect Claude Code or Codex and choose what the connection can do. Your permissions still set the limit. Each action goes into the same audit log.')}</p>
        <a href="/ai/mcp/">${t('ربط وكيل خارجي', 'Connect an agent')}${icon('arrow')}</a>
      </div></div>
    </section>

    <section class="arch-chapter" id="layers">
      ${chapter(3)}
      <h2>${t('كيف بُني دير؟', 'Inside the stack.')}</h2>
      <fieldset class="arch-stack">
        <legend class="page-sr">${t('استكشف طبقات النظام', 'Explore each layer')}</legend>
        ${layers.map(([head, line, chips], i) => `<label style="--plane:${i}">
          <input type="radio" name="layer" value="${i}" ${i===1 ? 'checked' : ''}>
          <span class="arch-layer">${number(i)}<strong>${head}</strong><span>${chips.map(code).join('')}</span></span>
          <span class="arch-plane" aria-hidden="true"></span>
          <span class="arch-detail">${line}</span>
        </label>`).join('')}
      </fieldset>
      <p class="arch-region">${icon('globe')}${t('تُحفظ بيانات كل مساحة عمل في منطقة واحدة. فرانكفورت متاحة حاليًا، والسعودية والإمارات قيد الإعداد.', 'Each workspace stores its data in one region. Frankfurt is available today. Saudi Arabia and the UAE are in preparation.')}</p>
      ${fold(t('ما الذي نفحصه قبل دمج الكود؟','What we check before each merge'), `<ul class="arch-checks">${quality.map(([name, head, line]) => `<li>${icon(name)}<h3>${head}</h3><p>${line}</p></li>`).join('')}</ul>`)}
    </section>

    <section class="arch-end">
      ${art('dither_waves')}
      <h2>${t('وكلاؤك يعملون وفق قواعد فريقك.', 'Your agents, under your team’s rules.')}</h2>
      ${signup}
    </section>
  </div>`;
}

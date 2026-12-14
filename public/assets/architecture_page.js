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
    ['person', t('أنت', 'You'), t('ترسل الواجهة اسم الإجراء والقيم التي أدخلها المستخدم، ويتحقّق الخادم من صلاحياته الحالية.', 'The interface sends the action name and form values. The server checks the person’s current permissions.')],
    ['ai', t('وكيل دير', 'Deer AI'), t('يسجّل دير هويّة الوكيل واسم من فوّضه، ويتحقّق من صلاحيات ذلك الشخص.', 'Deer records both the agent and the person who delegated the work. The person’s permissions apply.')],
    ['mcp', 'MCP', t('لا ينفّذ دير الإجراء إلا إذا سمح به نطاق اتصال MCP وصلاحيات صاحبه معًا.', 'An MCP tool call must fall within both the connection’s scope and its owner’s current permissions.')],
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
    [t('القفل', 'Lock'), t('يتحقّق الخادم من العضوية الحالية ويقفل مساحة العمل حتى لا يتعارض تغييران متزامنان.', 'The server checks current membership and locks the workspace so concurrent changes cannot conflict.'), 'membership · workspace lock'],
    [t('الفحص', 'Check'), t('يتحقّق الخادم من المدخلات وصلاحيات صاحب الطلب وأي موافقة يتطلّبها الإجراء.', 'The server validates the inputs, checks access and verifies any required approval.'), 'schema · scope'],
    [t('التنفيذ', 'Run'), t('يُحفظ التغيير، أو تُسجَّل مهمة دائمة إذا جرى العمل في خدمة خارجية.', 'The change is saved, or a durable job is recorded when the work happens in an outside service.'), 'mutation · durable job'],
    [t('الإيصال', 'Receipt'), t('يحفظ دير التغيير وإيصال التنفيذ وقيد التدقيق في معاملة واحدة. إذا تعذّر حفظ أحدها، يتراجع عن المعاملة بأكملها.', 'Deer writes the change, its receipt and the audit entry in one transaction. If any write fails, all three roll back.'), 'receipt · audit'],
    [t('التحديث', 'Refresh'), t('يحدّث دير عرض كل عضو بحسب صلاحياته، فتظهر المهمة الجديدة لمن يحقّ له رؤيتها.', 'Deer refreshes each member’s view according to their access. The new task appears for everyone allowed to see it.'), 'authorized refresh'],
  ];
  const approvalRules = [
    [t('مرتبطة بالطلب نفسه', 'Bound to the exact request'), t('يحفظ دير بصمة لمدخلات الطلب. إذا تغيّر معرّف المهمة مثلًا، لم تعد الموافقة صالحة.', 'Deer stores a hash of the arguments. Changing the task ID, for example, invalidates the approval.')],
    [t('تُستخدم مرة واحدة', 'Used once'), t('يعيد عميل MCP الطلب نفسه برقم الموافقة، ولا يصلح الرقم لطلب آخر.', 'The MCP client resubmits the same request with the approval ID, which works for nothing else.')],
    [t('تُنفَّذ مع التغيير', 'Committed with the change'), t('تُستهلك الموافقة ويُحفظ التغيير معاً، أو لا يحدث أيٌّ منهما.', 'The approval is used and the change saved together, or neither happens.')],
  ];
  const runRows = [
    ['tasks.list', t('قراءة', 'Read'), t('اكتملت', 'Done'), 'done'],
    ['tasks.create', t('كتابة', 'Write'), t('اكتملت', 'Done'), 'done'],
    ['tasks.delete', t('حذف', 'Destructive'), t('بانتظار موافقة سارة', 'Waiting for Sara’s approval'), 'wait'],
  ];
  const runtime = [
    [t('حالة التنفيذ', 'Checkpoints'), t('يحفظ دير استدعاءات الأدوات ونتائجها ليتمكّن من استئناف العمل بعد انتظار الموافقة أو انقطاع التنفيذ.', 'Deer saves tool calls and results so a worker can resume after a pause or an interruption.')],
    [t('هوية المنفّذ', 'Attribution'), t('يربط سجل التدقيق كل محاولة بالوكيل ومن فوّضه، بما فيها المحاولات المرفوضة والطلبات المعلّقة.', 'The audit log ties each attempt to the agent and the requester, including denied attempts and pending approvals.')],
    [t('حدود السياق', 'Audience'), t('قبل نشر محتوى في قناة، يتحقّق دير من أن أعضاءها يستطيعون الاطّلاع على المصادر التي استند إليها الوكيل.', 'Before writing to a shared channel, Deer checks whether its members can access the sources the agent used.')],
    [t('التحقّق من النتيجة', 'Evidence of completion'), t('قبل أن يعلن الوكيل إتمام عمل، يقارن دير ما ورد في الرد بإيصالات الإجراءات الناجحة في الطلب نفسه.', 'Before the agent reports what it completed, Deer checks its claims against successful action receipts from this run.')],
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
    [t('الرموز التصميمية', 'Design tokens'), t('تستمدّ واجهتا الويب وسطح المكتب الألوان والخطوط والمقاسات من مصدر واحد.', 'Web and desktop share the same definitions for color, typography and spacing.'), ['tokens.json']],
    [t('النواة', 'Core'), t('تحدّد النواة من يطلب الإجراء وما يتطلّبه من صلاحيات ومتى يحتاج إلى موافقة.', 'The core defines who can request an action, what access it needs and when approval applies.'), ['TypeScript']],
    [t('الواجهة', 'Interface'), t('تستخدم النماذج تعريفات الإجراءات نفسها التي يعتمد عليها الوكيل لاختيار الأدوات.', 'Forms use the same action definitions that an agent uses to select tools.'), ['React 19', 'Tailwind 4', 'Radix']],
    [t('سطح المكتب', 'Desktop'), t('يعرض تطبيق سطح المكتب واجهة الويب نفسها ويحفظ بيانات الجلسة في خزنة النظام.', 'The native app hosts the same interface and keeps sessions in the operating system’s vault.'), ['Rust', 'Tauri 2']],
    [t('الخادم', 'API'), t('يتحقّق الخادم من كل طلب وينفّذ الإجراء المسموح به، سواء جاء من نموذج أو من وكيل.', 'The server checks and executes each action, whether the request came from a form or an agent.'), ['Fastify 5', 'Zod 4', 'Better Auth']],
    [t('البيانات', 'Data'), t('تجمع قاعدة البيانات سجلات العمل وحالة تنفيذ الوكيل وإيصالات الإجراءات.', 'PostgreSQL stores workspace records, agent checkpoints and action receipts together.'), ['PostgreSQL 18']],
  ];

  const chapters = [
    ['arch-anatomy', t('الإجراءات المشتركة', 'Shared actions')],
    ['approvals', t('قواعد التنفيذ', 'Execution rules')],
    ['agents', t('عمل الوكيل', 'Agent runs')],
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
      <h1>${t('من يستخدم', 'Who operates')} <span>${t('برمجيات اليوم؟', 'modern software?')}</span></h1>
      <p class="arch-intro">${t('في التطبيقات التقليدية، يختار الإنسان كل خطوة بنفسه. أمّا وكيل الذكاء الاصطناعي فيستطيع تحديد الخطوات انطلاقًا من هدف. تجمع بنية دير الهجينة الطريقتين، فيتابع كلّ منهما ما بدأه الآخر.', 'In a traditional app, a person chooses each step. An AI agent can work out the steps from a goal. Deer’s hybrid architecture lets people and agents take turns on the same work.')}</p>
      <div class="arch-actions"><a href="#arch-anatomy" class="btn btn--solid btn--lg">${t('استكشف البنية', 'Explore the architecture')}${icon('arrow')}</a></div>
    </header>
    <nav class="arch-index" aria-label="${t('أقسام البنية الهجينة', 'Architecture chapters')}">
      ${chapters.map(([id, name], i) => `<a href="#${id}">${number(i)}${name}${icon('arrow')}</a>`).join('')}
    </nav>

    <section class="arch-chapter" id="arch-anatomy">
      ${chapter(0)}
      <div class="arch-head"><h2>${t('إجراء واحد، واجهات متعددة.', 'One action, <span class="arch-line">many interfaces.</span>')}</h2>
        <p>${t('يشترك النموذج الذي يملؤه الشخص والأداة التي يستدعيها الوكيل في تعريف واحد للإجراء. يحدّد هذا التعريف المدخلات والصلاحية المطلوبة ودرجة الخطورة. غيّر مصدر الطلب أدناه لترى ما يظلّ ثابتًا.', 'In Deer, a form and an AI tool share an action definition. It specifies the inputs, the permission required and the risk of the change. Switch between callers below to see which parts of the request stay the same.')}</p>
      </div>
      ${trace(t, marks)}
      ${fold(t('من الطلب إلى حفظ التغيير', 'How the server commits a change'), `<ol class="arch-steps">${steps.map(([head, line, chip], i) => `<li>${number(i)}<h3>${head}</h3><p>${line}</p>${code(chip)}</li>`).join('')}</ol>`)}
    </section>

    <section class="arch-chapter" id="approvals">
      <div class="arch-split">
        <div>${chapter(1)}
          <h2>${t('من يقرّر ما يُنفَّذ؟', 'Who decides what runs?')}</h2>
          <p>${t('قد يقترح نموذج الذكاء الاصطناعي خططًا مختلفة للهدف نفسه. يطبّق الخادم القواعد ذاتها على كل خطة، فيتحقّق من هوية من فوّض العمل وصلاحياته، ويحدّد أيّ الخطوات تتطلّب موافقته.', 'A model can propose different plans for the same goal. The server applies the same rules to every plan. It checks who delegated the work, what they can do and whether a particular step needs their approval.')}</p>
        </div>
        ${fingerprint()}
      </div>
      <table class="arch-table">
        <thead><tr><th scope="col">${t('نوع الإجراء', 'Action type')}</th><th scope="col">${t('أنت', 'You')}</th><th scope="col">${t('وكيل AI أو MCP', 'AI or MCP')}</th></tr></thead>
        <tbody>${risks.map(([name, body, person, agent]) => `<tr><th scope="row">${name}<small>${body}</small></th><td>${person}</td><td>${agent === stops ? icon('shield') : ''}${agent}</td></tr>`).join('')}</tbody>
      </table>
      <p class="arch-note">${t('تطبّق هذه القواعد بعد التحقّق من الصلاحيات. وتتطلّب تغييرات الوصول موافقة إضافية، حتى لو كان الإجراء في الأصل تعديلًا عاديًا.', 'These defaults apply after the permission check. A change that grants access can require approval even when the underlying action is a routine edit.')}</p>
      ${fold(t('كيف ترتبط الموافقة بطلب واحد؟', 'How an approval binds to one request'), list(approvalRules))}
    </section>

    <section class="arch-chapter" id="agents">
      ${chapter(2)}
      <div class="arch-head"><h2>${t('كيف يتحوّل الهدف إلى خطوات؟', 'How agents choose the next step.')}</h2>
        <p>${t('يستخدم الوكيل نتيجة كل خطوة لاختيار الخطوة التالية. في طلب سارة، يقرأ مهام الإطلاق ثم ينشئ مهمة للمراجعة. وحين يتوقّف عند الحذف، تكون مهمة المراجعة قد ظهرت على لوحة الفريق.', 'An agent reads the result of each action before choosing the next. Deer saves each change as it happens. So when the agent pauses for Sara’s approval to delete the old task, her team can already work on the new one.')}</p>
      </div>
      <figure class="arch-run">
        <figcaption>
          <span class="arch-example">${t('مثال من محادثة سارة مع وكيل دير', 'Example request from Sara to Deer AI')}</span>
          <blockquote>${t('«اعرض مهام الإطلاق، وأنشئ مهمة للمراجعة، واحذف مهمة الاختبار القديمة.»', '“List the launch tasks, add a review task and delete the old test task.”')}</blockquote>
        </figcaption>
        ${art('flow_field')}
        <ol>${runRows.map(([action, risk, state, tone]) => `<li class="is-${tone}">${code(action)}<span>${risk}</span><strong>${icon(tone === 'done' ? 'check' : 'shield')}${state}</strong></li>`).join('')}</ol>
      </figure>
      <div class="arch-pair"><div><h3>${t('وكيل دير', 'Deer AI')}</h3><p>${t('يدير دير تسلسل الخطوات ويحفظ النتائج في PostgreSQL. بعد موافقة سارة، يستأنف الوكيل العمل من الخطوة المعلّقة دون إنشاء مهمة المراجعة مرة أخرى.', 'Deer manages the sequence and saves each result in PostgreSQL. Once Sara approves, the run can resume at the pending step without creating a second review task.')}</p>
        ${fold(t('كيف يحفظ دير حالة التنفيذ؟', 'What Deer remembers between steps'), list(runtime))}
      </div>
      <div><h3>${t('الوكلاء عبر MCP', 'External agents via MCP')}</h3><p>${t('يختار وكيل خارجي مثل Codex الخطوات ويتّصل بدير عبر بروتوكول سياق النموذج (MCP). يتيح دير الأدوات ويتحقّق من كل استدعاء ويسجّله في سجل التدقيق نفسه.', 'An external agent plans the steps and calls Deer through the Model Context Protocol (MCP). Deer checks each call and records it in the same audit log.')}</p>
        <a href="/ai/mcp/">${t('كيف يعمل اتصال MCP؟', 'How MCP connects to Deer')}${icon('arrow')}</a>
      </div></div>
    </section>

    <section class="arch-chapter" id="layers">
      ${chapter(3)}
      <h2>${t('كيف يفصل دير بين التخطيط والتنفيذ؟', 'How Deer separates planning from execution.')}</h2>
      <fieldset class="arch-stack">
        <legend class="page-sr">${t('استكشف طبقات النظام', 'Explore each layer')}</legend>
        ${layers.map(([head, line, chips], i) => `<label style="--plane:${i}">
          <input type="radio" name="layer" value="${i}" ${i===1 ? 'checked' : ''}>
          <span class="arch-layer">${number(i)}<strong>${head}</strong><span>${chips.map(code).join('')}</span></span>
          <span class="arch-plane" aria-hidden="true"></span>
          <span class="arch-detail">${line}</span>
        </label>`).join('')}
      </fieldset>
      <p class="arch-region">${icon('globe')}${t('تقرأ اللوحة والوكيل السجلات نفسها في مساحة العمل. يحفظ دير بيانات كل مساحة في منطقة واحدة. فرانكفورت متاحة حاليًا، والسعودية والإمارات قيد الإعداد.', 'The board and the agent read the same workspace records. Each workspace keeps its data in one region. Frankfurt is available today, with Saudi Arabia and the UAE in preparation.')}</p>
      ${fold(t('ما الذي تختبره فحوص البنية؟', 'How we test the architecture'), `<ul class="arch-checks">${quality.map(([name, head, line]) => `<li>${icon(name)}<h3>${head}</h3><p>${line}</p></li>`).join('')}</ul>`)}
    </section>

    <section class="arch-end">
      ${art('dither_waves')}
      <h2>${t('يبدأ العمل في محادثة ويتابعه الفريق على اللوحة.', 'A conversation can start the work. The team can finish it on the board.')}</h2>
      ${signup}
    </section>
  </div>`;
}

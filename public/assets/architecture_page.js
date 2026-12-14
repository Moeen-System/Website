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
    ['person', t('سارة', 'Sara'), t('تختار سارة الإجراء من اللوحة وتملأ الحقول بنفسها. ويسجّل دير التغيير باسمها.', 'On the board, Sara chooses the action and fills in the fields. Deer records her as the person making the change.')],
    ['ai', t('وكيل دير', 'Deer AI'), t('يستنتج وكيل دير القيم من طلب سارة. ويحفظ دير اسمها بصفتها صاحبة الطلب وهوية الوكيل الذي نفّذه.', 'Deer AI fills in the same fields from Sara’s request. The record distinguishes who asked from who acted.')],
    ['mcp', 'MCP', t('يستدعي وكيل خارجي الإجراء نفسه عبر MCP، في حدود صلاحيات سارة ونطاق الاتصال الذي منحته له.', 'An external agent calls the same action over MCP, within Sara’s permissions and the scope of her connection.')],
  ];
  const options = [
    ['create', t('إنشاء مهمة', 'Create a task'), t('تظهر على اللوحة', 'On the board'), t('يستطيع الفريق متابعة المهمة أيًّا كان من أنشأها.', 'The team can open the task as soon as Deer saves it.')],
    ['delete', t('حذف مهمة', 'Delete a task'), t('بانتظار الموافقة', 'Approval required'), t('تبقى المهمة على اللوحة إلى أن توافق سارة على حذفها.', 'The task stays on the board until Sara approves its deletion.')],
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
        <span class="on-confirm"><strong>${icon('shield')}${t('تأكيد الحذف', 'Confirm deletion')}</strong>${t('تؤكّد سارة الحذف قبل أن ينقل دير المهمة إلى المهملات.', 'Sara confirms the deletion before Deer moves the task to trash.')}</span>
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
  const stops = t('ينتظر موافقة صاحب الطلب', 'Waits for approval');
  const risks = [
    [t('قراءة', 'Read'), t('الاطّلاع على خطة الإطلاق', 'Read the launch plan'), runs, runs],
    [t('تعديل', 'Write'), t('إنشاء مهمة للمراجعة', 'Create a review task'), runs, runs],
    [t('إجراء خارجي', 'External'), t('إرسال الموعد الجديد إلى عميل', 'Email a customer the new date'), t('يظهر تنبيه قبل الإرسال', 'Shows a warning'), stops],
    [t('حذف', 'Destructive'), t('حذف مهمة مرتبطة بالموعد القديم', 'Delete a task from the old plan'), t('يطلب التأكيد', 'Asks for confirmation'), stops],
  ];
  const marks = {
    person: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 19.5c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/></svg>',
    ai: '<img src="/assets/brand/ai_bot.svg" alt="" width="22" height="22">',
    mcp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0V8ZM12 17v4"/></svg>',
  };
  const steps = [
    [t('الطلب', 'Request'), t('يحمل طلب إنشاء المهمة اسم الإجراء وحقوله. يميّز مفتاح خاص إعادة المحاولة من طلب إنشاء مهمة أخرى.', 'A task request carries an action name and field values. A unique key distinguishes a retry from a second task.'), 'action · input · idempotency key'],
    [t('العضوية', 'Membership'), t('يتحقّق الخادم من عضوية سارة الحالية ويقفل مساحة العمل أثناء التغيير لتفادي تعارض التعديلات.', 'The server checks Sara’s current membership and locks the workspace for the change to prevent conflicting writes.'), 'membership · workspace lock'],
    [t('الصلاحيات', 'Access'), t('يتأكّد دير من صحّة الحقول ومن حقّ سارة في إجراء التغيير، ويتحقّق من أيّ موافقة مطلوبة.', 'Deer validates the fields, checks Sara’s permission and verifies any approval the action requires.'), 'schema · scope'],
    [t('التنفيذ', 'Execution'), t('يحفظ دير المهمة في مساحة العمل. وإذا استلزم الإجراء خدمة خارجية، يسجّل طلبًا لتنفيذه في الخلفية.', 'Deer saves the task in the workspace. For work that involves an outside service, it records a job for a background worker.'), 'mutation · durable job'],
    [t('الإيصال', 'Receipt'), t('يحفظ دير التغيير وإيصال التنفيذ وقيد التدقيق في معاملة واحدة. إذا تعذّر حفظ أحدها، يتراجع عن المعاملة بأكملها.', 'Deer writes the change, its receipt and the audit entry in one transaction. If any write fails, all three roll back.'), 'receipt · audit'],
    [t('التحديث', 'Refresh'), t('تظهر المهمة لمن يستطيع فتح المشروع، ويستطيع الوكيل الرجوع إليها في طلب لاحق ضمن صلاحياته.', 'The task appears for everyone with access. An authorized agent can read the same record on its next request.'), 'authorized refresh'],
  ];
  const approvalRules = [
    [t('من يوافق؟', 'Who can approve?'), t('يعود القرار لمن طلب العمل من وكيل دير، أو لصاحب الاتصال إذا جاء الطلب من وكيل خارجي عبر MCP.', 'The decision belongs to the person who asked Deer AI, or the connection owner for an MCP request.')],
    [t('على ماذا وافق؟', 'What did they approve?'), t('يحفظ دير بصمة للطلب. إذا اقترح الوكيل حذف مهمة أخرى، اختلفت البصمة واحتاج إلى موافقة جديدة.', 'Deer stores a fingerprint of the request. Substituting a different task changes the fingerprint and requires a fresh decision.')],
    [t('متى تنتهي الموافقة؟', 'Can the agent reuse it?'), t('يستهلك دير الموافقة ويحفظ التغيير في معاملة واحدة. يحتاج أي طلب جديد إلى قرار مستقل.', 'Deer consumes the approval in the same transaction that saves the change. A later deletion needs its own approval.')],
  ];
  const runRows = [
    ['tasks.list', t('قراءة', 'Read'), t('اكتملت', 'Done'), 'done'],
    ['tasks.create', t('كتابة', 'Write'), t('اكتملت', 'Done'), 'done'],
    ['tasks.delete', t('حذف', 'Destructive'), t('بانتظار موافقة سارة', 'Waiting for Sara’s approval'), 'wait'],
  ];
  const runtime = [
    [t('سياق يتجدّد', 'Fresh context'), t('عند كل طلب، يبني دير ملخّصًا من سجلات مساحة العمل المتاحة لقرّاء المحادثة. هكذا ينعكس تغيير الفريق في الطلب التالي.', 'For each request, Deer builds a briefing from current workspace records visible to the conversation’s readers. Changes the team makes can inform the next run.')],
    [t('الجمهور يحدّد المصادر', 'Who can read the answer'), t('قد يُتاح لسارة في محادثتها الخاصة مستند لا يستطيع زملاؤها فتحه. قبل نشر ردّ في قناتهم، يفحص دير صلاحية القرّاء للوصول إلى مصادره.', 'A private document Sara can read may be off limits to her team. Before posting to their channel, Deer checks the audience’s access to the sources behind the answer.')],
    [t('مكان التوقّف', 'Where the work paused'), t('يحفظ دير نتائج الخطوات ليتمكّن من استئناف العمل بعد الموافقة. وإذا انقطع الاتصال أثناء إجراء خارجي، يتطلّب الأمر مراجعة قبل إعادة المحاولة.', 'Deer saves step results so a run can resume after approval. If an external operation is interrupted, it goes to review before any retry.')],
    [t('ما اكتمل بالفعل', 'What actually happened'), t('يقارن دير ما يذكره الوكيل في ردّه بإيصالات التنفيذ. في مثال سارة، للإجراء الذي أنشأ المهمة إيصال، والحذف ما زال معلّقًا.', 'Deer checks completion claims against successful action receipts. In Sara’s example, there is a receipt for the new task while deletion is still pending.')],
  ];
  const principles = [
    ['bolt', t('إجراء واحد لواجهات عدّة', 'One definition across interfaces'), t('يحدّد كل إجراء حقوله وصلاحياته ودرجة خطورته. ويستمدّ النموذج والأداة هذه المعلومات من التعريف نفسه.', 'An action declares its fields, scope and risk. The form a person sees and the tool an agent calls draw on that definition.')],
    ['audit', t('تاريخ يمكن تتبّعه', 'A history the team can trace'), t('يوثّق سجل التدقيق من طلب العمل ومن نفّذه ونتيجة كل محاولة، حتى لو رفضها الخادم.', 'The audit log records who requested the work, who performed it and how each attempt ended, including denials.')],
    ['check', t('إعادة المحاولة', 'Safe retries'), t('عند تكرار الطلب نفسه بمفتاحه، يعيد دير النتيجة المحفوظة. ويرفض استخدام المفتاح ذاته مع مدخلات مختلفة.', 'Repeating a request with its original key returns the saved result. Deer rejects different inputs sent with that key.')],
    ['shield', t('تغيّر الصلاحيات', 'Access can change'), t('يعيد دير فحص الصلاحيات عند استئناف العمل، فقد يفقد شخص حق الوصول إلى مشروع أثناء انتظار الموافقة.', 'Someone can lose project access while a run waits for approval. Deer checks permissions again before executing the action.')],
    ['mail', t('مصادر خاصة', 'Private sources'), t('يقتصر استخدام أدوات البريد على المحادثة الخاصة بصاحب الطلب، فحقّه في قراءة رسالة لا يمتدّ إلى كل أعضاء القناة.', 'Mail tools are available to Deer AI only in the requester’s private conversation. A channel can include people who cannot read that inbox.')],
    ['desktop', t('العمل من جهاز Mac', 'Agents on the Mac'), t('يمكن لوكيل يعمل على جهاز Mac استدعاء إجراءات دير برمز مخصّص لتلك الجولة، ويفحص الخادم كل طلب.', 'An agent running on a Mac can call Deer with a token issued for that run. The server checks each request.')],
    ['lang', t('لغتان للإجراء نفسه', 'Two languages, one action'), t('يستطيع شخص إنشاء مهمة من الواجهة العربية ومتابعتها من الواجهة الإنجليزية. يتغيّر اسم الإجراء المعروض ويظلّ معرّفه ثابتًا.', 'A task created in Arabic can be opened in English. The interface translates the action label while the underlying identifier stays the same.')],
    ['docs', t('المصدر مع الإجابة', 'Sources behind an answer'), t('يفهرس دير محتوى المستندات في PostgreSQL. وعند الاستعانة بقاعدة المعرفة، يستطيع الفريق الرجوع إلى المصادر التي استندت إليها الإجابة.', 'Deer indexes documents in PostgreSQL. Knowledge base answers cite their sources so readers can check the original material.')],
  ];
  const layers = [
    [t('الواجهات', 'Interfaces'), t('يعمل الفريق من الويب وسطح المكتب. ويتّصل الوكيل الخارجي بمساحة العمل نفسها عبر MCP.', 'People work on the web or desktop. External agents reach the same workspace through MCP.'), ['Web', 'Desktop', 'MCP']],
    [t('السياق', 'Context'), t('يجمع دير لكل طلب ما يُتاح لقرّاء المحادثة من معلومات الفرق والمشاريع والمستندات.', 'Deer builds a fresh briefing from the teams, projects and documents the audience can access.'), ['workspace_records']],
    [t('الإجراءات', 'Actions'), t('يحدّد تعريف الإجراء ما يمكن تغييره والحقول المطلوبة، سواء استدعاه شخص أو وكيل.', 'Each action defines what can change and which inputs a person or an agent must supply.'), ['TypeScript']],
    [t('الصلاحيات', 'Permissions'), t('يجمع الخادم بين صلاحيات صاحب الطلب ونطاق الاتصال وقواعد الموافقة قبل التنفيذ.', 'The server checks the requester’s access, connection scope and required approvals.'), ['scope', 'risk']],
    [t('التنفيذ', 'Execution'), t('ينفّذ الخادم كل خطوة على حدة، ويحفظ موضع التوقّف إذا احتاج الوكيل إلى قرار.', 'The server runs each step separately. A checkpoint lets Deer AI pause for a decision.'), ['Fastify', 'AI worker']],
    [t('السجلات', 'Records'), t('تجمع قاعدة البيانات سجلات مساحة العمل وإيصالات الإجراءات وحالة التنفيذ وفهرس المعرفة.', 'PostgreSQL holds the workspace records, action receipts, run state and knowledge index.'), ['PostgreSQL 18']],
  ];

  const chapters = [
    ['arch-anatomy', t('التحوّل', 'The shift')],
    ['approvals', t('التفويض', 'Delegation')],
    ['agents', t('السياق', 'Context')],
    ['layers', t('البنية الهجينة', 'Architecture')],
  ];
  const chapter = (i) => `<p class="arch-kicker">${number(i)}${chapters[i][1]}</p>`;
  const fold = (title, content) => `<details class="arch-fold"><summary>${title}${icon('plus')}</summary>${content}</details>`;
  const signup = `<a class="btn btn--solid btn--lg" href="https://app.deerapp.co/signup">${t('جرّب دير', 'Try Deer')}<span class="btn__arrow" aria-hidden="true"><svg class="i i--xs flip"><use href="#i-arrow"/></svg></span></a>`;
  const list = (items) => `<ul class="arch-list">${items.map(([title, line]) => `<li><h3>${title}</h3><p>${line}</p></li>`).join('')}</ul>`;

  return `<div class="arch">
    <header class="arch-hero">
      ${masthead()}
      <p class="arch-title">${t('بنية دير الهجينة', 'Hybrid agentic architecture')}</p>
      <h1>${t('للبرمجيات', 'Software has a')} <span>${t('مستخدم جديد.', 'new kind of user.')}</span></h1>
      <p class="arch-intro">${t('صُمّمت التطبيقات على افتراض أن شخصًا أمام الشاشة سيختار الخطوة التالية. اليوم، يستطيع وكيل ذكاء اصطناعي أن يخطّط للعمل وينفّذه قبل أن نفتح التطبيق مرّة أخرى. فكيف نبني برمجيات لكليهما؟', 'Most applications assume a person at a screen will decide what happens next. Today an AI agent can plan and carry out the work before anyone opens the app again. How do we build for both?')}</p>
      <div class="arch-actions"><a href="#arch-anatomy" class="btn btn--solid btn--lg">${t('اقرأ القصة', 'Read the story')}${icon('arrow')}</a></div>
    </header>
    <nav class="arch-index" aria-label="${t('أقسام البنية الهجينة', 'Architecture chapters')}">
      ${chapters.map(([id, name], i) => `<a href="#${id}">${number(i)}${name}${icon('arrow')}</a>`).join('')}
    </nav>

    <section class="arch-chapter" id="arch-anatomy">
      ${chapter(0)}
      <div class="arch-head">
        <h2>${t('كان الإنسان يربط بين التطبيقات.', 'People connected <span class="arch-line">the applications.</span>')}</h2>
        <div class="arch-prose">
          <p>${t('لطالما صمّمنا البرمجيات بطريقتين. حين نعرف الخطوات مسبقًا نكتب برنامجًا ينفّذها تلقائيًا. وحين تختلف الخطوات من حالة إلى أخرى، نصمّم واجهة ونترك القرار للإنسان.', 'For years we designed software around two kinds of work. When we knew the steps in advance, we could automate them. When the steps depended on the situation, we built an interface and left the judgment to a person.')}</p>
          <p>${t('«قدّمنا موعد الإطلاق إلى الخميس». من هذه الجملة، تعرف سارة ما يجب أن يتغيّر في المستند والتقويم ولوحة المهام. كانت سارة هي الصلة بين هذه التطبيقات.', '“We’ve moved the launch up to Thursday.” From that one sentence, Sara knows what has to change in the brief, on the calendar and across the task board. Sara was the link between those applications.')}</p>
          <p>${t('يجمع الوكيل بين الطريقتين. يقرأ النقاش ليستنتج الخطوات، ثم يستدعي أدوات لتنفيذها. في دير نعرّف كل إجراء مرّة واحدة، فيصبح نموذجًا تملؤه سارة وأداة يستدعيها الوكيل.', 'An agent can do both kinds of work. It can interpret a change of plan and call software to carry it out. In Deer, we define an action once. That definition gives Sara a form to fill in and the agent a tool to call.')}</p>
        </div>
      </div>
      ${trace(t, marks)}
      ${fold(t('كيف يصل الطلب من أيّ واجهة إلى اللوحة نفسها؟', 'How three interfaces reach the same record'), `<ol class="arch-steps">${steps.map(([head, line, chip], i) => `<li>${number(i)}<h3>${head}</h3><p>${line}</p>${code(chip)}</li>`).join('')}</ol>`)}
    </section>

    <section class="arch-chapter" id="approvals">
      <div class="arch-split">
        <div>${chapter(1)}
          <h2>${t('طلب واحد، وقرارات عديدة.', 'One request, many decisions.')}</h2>
          <p>${t('حين تضغط سارة زرّ الإرسال، تكون قد اختارت المستلم وراجعت الرسالة. لكن حين تطلب من وكيلها في محادثة خاصة تجهيز الفريق ليوم الخميس، هل يشمل ذلك إبلاغ العميل؟', 'When Sara presses Send, she has chosen the recipient and reviewed the email. If she privately asks her agent to get the team ready for Thursday, does that include telling the customer?')}</p>
          <p>${t('هنا تتغيّر وظيفة الصلاحيات. قد تملك سارة حقّ مراسلة العميل ويظلّ الموعد سرّيًا. لذلك يتحقّق دير من صلاحياتها عند كل خطوة، ويطلب موافقتها على الرسالة والمستلم قبل الإرسال.', 'Access alone can’t answer that question. Sara may be allowed to email the customer while the date is still confidential. Deer checks her permissions at each step and asks her to approve the exact message and recipient before it goes out.')}</p>
        </div>
        ${fingerprint()}
      </div>
      <table class="arch-table">
        <thead><tr><th scope="col">${t('نوع الإجراء', 'Action type')}</th><th scope="col">${t('تنفيذ مباشر', 'Direct action')}</th><th scope="col">${t('عبر وكيل', 'Delegated action')}</th></tr></thead>
        <tbody>${risks.map(([name, body, person, agent]) => `<tr><th scope="row">${name}<small>${body}</small></th><td>${person}</td><td>${agent === stops ? icon('shield') : ''}${agent}</td></tr>`).join('')}</tbody>
      </table>
      <p class="arch-note">${t('هذه القواعد الافتراضية بعد التحقّق من الصلاحيات. يمكن لمسؤول مساحة العمل اشتراط الموافقة على تعديلات وكيل دير أيضًا. وترتبط كل موافقة بتفاصيل الطلب الذي راجعه صاحبه.', 'These defaults apply after Deer checks access. A workspace admin can also require approval for Deer AI edits. Each approval covers the exact change the requester reviewed.')}</p>
      ${fold(t('لماذا يحتاج كل طلب إلى بصمة خاصة به؟', 'Why each request has a fingerprint'), list(approvalRules))}
    </section>

    <section class="arch-chapter" id="agents">
      ${chapter(2)}
      <div class="arch-head">
        <h2>${t('أين نحفظ أسباب القرار؟', 'Where does the context live?')}</h2>
        <div class="arch-prose">
          <p>${t('نحفظ عادةً نتيجة القرار في حقل، وتبقى أسبابه في مكان آخر. على اللوحة موعد الإطلاق الجديد. وفي نقاش الفريق اتّفاق على إبقاء المراجعة الأمنية يوم الأربعاء وإلغاء التجربة القديمة.', 'We tend to record the outcome of a decision in a field and leave the reasoning elsewhere. The board says Thursday. Only the discussion explains why Wednesday’s security review still matters and the old rehearsal can go.')}</p>
          <p>${t('ما تتذكّره سارة من النقاش يحتاج الوكيل إلى مصدر يقرأه. لذلك يجمع دير مع كل طلب سياقًا جديدًا من سجلات العمل، ويتيح للوكيل الرجوع إلى المحادثات والمستندات التي يستطيع قرّاء الردّ الاطّلاع عليها.', 'Sara remembers that conversation. An agent needs a way to find it. For each request, Deer builds fresh context from workspace records and lets the agent consult discussions and documents its audience can access.')}</p>
        </div>
      </div>
      <figure class="arch-run">
        <figcaption>
          <span class="arch-example">${t('سارة في قناة الإطلاق', 'Sara in the launch channel')}</span>
          <blockquote>${t('«راجع مهام الإطلاق، وأضف مراجعة الأربعاء، واحذف مهمة التجربة القديمة.»', '“Check the launch board, add Wednesday’s review and remove the old rehearsal.”')}</blockquote>
        </figcaption>
        ${art('flow_field')}
        <ol>${runRows.map(([action, risk, state, tone]) => `<li class="is-${tone}">${code(action)}<span>${risk}</span><strong>${icon(tone === 'done' ? 'check' : 'shield')}${state}</strong></li>`).join('')}</ol>
      </figure>
      <div class="arch-pair">
        <div><h3>${t('يتوقّف الوكيل ويواصل الفريق', 'The agent pauses. The team keeps going.')}</h3>
          <p>${t('تظهر مهمة الأربعاء على اللوحة بينما ينتظر الوكيل موافقة سارة على الحذف. يستطيع زميل لها بدء المراجعة في هذه الأثناء. وعندما تعود سارة، يستأنف الوكيل عمله من الخطوة التي توقّف عندها.', 'Wednesday’s review is already on the board while the deletion waits for Sara. A teammate can start work. When Sara approves, Deer AI resumes at the pending step.')}</p>
          ${fold(t('ما الذي يحفظه دير بين الخطوات؟', 'What survives a pause'), list(runtime))}
        </div>
        <div><h3>${t('وكيل آخر يتابع العمل', 'Another agent can continue the work.')}</h3>
          <p>${t('يمكن لمهندس أن يطلب من وكيله في محرّر الكود إضافة نتائج الاختبار إلى مهمة الأربعاء عبر بروتوكول سياق النموذج (MCP). يراها الفريق على اللوحة، ويظهر في سجل التدقيق من طلب التعديل ومن نفّذه.', 'An engineer can ask a coding agent to add test results to the task through the Model Context Protocol (MCP). The team sees the comment on the board. The audit log identifies both the engineer and the agent.')}</p>
          <a href="/ai/mcp/">${t('كيف يتّصل وكيل خارجي بدير؟', 'How external agents reach Deer')}${icon('arrow')}</a>
        </div>
      </div>
    </section>

    <section class="arch-chapter" id="layers">
      ${chapter(3)}
      <div class="arch-head">
        <h2>${t('بنية دير الهجينة.', 'Deer’s hybrid architecture.')}</h2>
        <div class="arch-prose">
          <p>${t('لو انتهت المحادثة الآن، هل يستطيع الفريق إكمال ما بدأه الوكيل؟ وهل يستطيع وكيل آخر غدًا أن يتابع من حيث توقّف الفريق؟', 'If the conversation ended right now, could the team finish what the agent started? Could another agent come back tomorrow and pick up where the team left off?')}</p>
          <p>${t('هذا ما نعنيه بالبنية الهجينة. تمنح الواجهة الإنسان مساحة للمراجعة والتعديل. وتتيح الأدوات للوكيل تنفيذ سلسلة من الإجراءات برمجيًا. ويشترك الاثنان في السجلات وقواعد التنفيذ وتاريخ التغييرات.', 'That is what we mean by hybrid. People get an interface where they can inspect and revise the work. Agents get tools they can combine into a sequence. Underneath, both use the same records, execution rules and history.')}</p>
          <p>${t('في صباح اليوم التالي، يستطيع وكيل دير ضمن روتين يومي أن يقرأ حالة المراجعة ويذكر ما تبقّى قبل الإطلاق. ما أنجزه الفريق بالأمس أصبح جزءًا من سياق اليوم.', 'The next morning, a scheduled Deer AI routine can check the review status and report what still stands between the team and launch. Yesterday’s work becomes today’s context.')}</p>
        </div>
      </div>
      <fieldset class="arch-stack">
        <legend class="page-sr">${t('استكشف طبقات النظام', 'Explore each layer')}</legend>
        ${layers.map(([head, line, chips], i) => `<label style="--plane:${i}">
          <input type="radio" name="layer" value="${i}" ${i===1 ? 'checked' : ''}>
          <span class="arch-layer">${number(i)}<strong>${head}</strong><span>${chips.map(code).join('')}</span></span>
          <span class="arch-plane" aria-hidden="true"></span>
          <span class="arch-detail">${line}</span>
        </label>`).join('')}
      </fieldset>
      <p class="arch-region">${icon('globe')}${t('تُحفظ سجلات مساحة العمل وفهرس المعرفة في منطقة واحدة. فرانكفورت متاحة حاليًا، والسعودية والإمارات قيد الإعداد.', 'Each workspace keeps its records and knowledge index in one region. Frankfurt is available today. Saudi Arabia and the UAE are in preparation.')}</p>
      ${fold(t('كيف تعمل هذه الطبقات معًا؟', 'How the layers work together'), `<ul class="arch-checks">${principles.map(([name, head, line]) => `<li>${icon(name)}<h3>${head}</h3><p>${line}</p></li>`).join('')}</ul>`)}
    </section>

    <section class="arch-end">
      ${art('dither_waves')}
      <h2>${t('مساحة واحدة لما تنجزه بنفسك وما توكله إلى غيرك.', 'One workspace for the work you do and the work you delegate.')}</h2>
      ${signup}
    </section>
  </div>`;
}

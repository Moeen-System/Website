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
    [t('قراءة', 'Read'), t('قراءة موجز المشروع', 'Read a project brief'), runs, runs],
    [t('تعديل', 'Write'), t('إسناد مهمة إلى زميل', 'Assign a task'), runs, runs],
    [t('إجراء خارجي', 'External'), t('مراسلة عميل', 'Email a customer'), t('يظهر تنبيه قبل الإرسال', 'Shows a warning'), stops],
    [t('حذف', 'Destructive'), t('حذف مهمة', 'Delete a task'), t('يطلب التأكيد', 'Asks for confirmation'), stops],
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
    [t('الواجهات', 'Interfaces'), t('تعرض اللوحة ما يستطيع الشخص تعديله، وتصف أدوات MCP للوكيل الخارجي ما يمكنه طلبه والبيانات اللازمة له.', 'People see editable fields on a board. External agents get those fields through MCP tools.'), ['Web', 'Desktop', 'MCP']],
    [t('السياق', 'Context'), t('يتغيّر العمل بين طلب وآخر. لذلك يُعدّ دير لكل طلب ملخّصًا من السجلات الحالية المتاحة لقرّاء الردّ.', 'Each request gets fresh context from the records its audience can read.'), ['workspace_records']],
    [t('الإجراءات', 'Actions'), t('تستمدّ النماذج وأدوات الوكيل حقولها من التعريف نفسه، فيتّفق الاثنان على ما يتطلّبه الإجراء.', 'Forms and agent tools draw their fields from one definition, so they agree on what an action requires.'), ['TypeScript']],
    [t('الصلاحيات', 'Permissions'), t('قد تتغيّر الصلاحيات أثناء انتظار الموافقة. لذلك يعيد الخادم التحقّق منها عند التنفيذ.', 'Access can change while an agent waits for approval. The server checks it again when the action runs.'), ['scope', 'risk']],
    [t('التنفيذ', 'Execution'), t('يحفظ دير نتيجة كل خطوة مكتملة، فيستأنف الوكيل عمله بعد الموافقة دون أن يكرّر التغييرات السابقة.', 'Deer saves completed steps so an agent can resume after approval without repeating earlier changes.'), ['Fastify', 'AI worker']],
    [t('السجلات', 'Records'), t('يحفظ دير التغيير وإيصاله معًا، فيستطيع التحقّق ممّا نُفّذ حتى لو انقطع الاتصال قبل وصول الردّ.', 'Deer saves a change and its receipt together, so it can verify what happened even if the reply never arrives.'), ['PostgreSQL 18']],
  ];

  const chapters = [
    ['arch-anatomy', t('التحوّل', 'The shift')],
    ['approvals', t('التفويض', 'Delegation')],
    ['agents', t('السياق', 'Context')],
    ['layers', t('البنية الهجينة', 'Architecture')],
  ];
  const chapter = (i) => `<p class="arch-kicker">${number(i)}${chapters[i][1]}</p>`;
  const fold = (title, content) => `<details class="arch-fold"><summary>${title}${icon('plus')}</summary>${content}</details>`;
  const signup = `<a class="btn btn--solid btn--lg" data-try-deer href="https://app.deerapp.co/signup">${t('جرّب دير', 'Try Deer')}<span class="btn__arrow" aria-hidden="true"><svg class="i i--xs flip"><use href="#i-arrow"/></svg></span></a>`;
  const list = (items) => `<ul class="arch-list">${items.map(([title, line]) => `<li><h3>${title}</h3><p>${line}</p></li>`).join('')}</ul>`;

  return `<div class="arch">
    <header class="arch-hero">
      ${masthead()}
      <p class="arch-title">${t('بنية دير الهجينة', 'Hybrid agentic architecture')}</p>
      <h1>${t('بعد ثلاثين عاماً، صار للبرمجيات', 'Software has a')} <span>${t('طريقة إستخدام مختلفة', 'new kind of user.')}</span></h1>
      <p class="arch-intro">${t('صُمّمت معظم التطبيقات على افتراض أن شخصًا سيختار الخطوة التالية. واليوم يستطيع وكيل ذكاء اصطناعي أن يختارها أيضًا. لذلك بنينا دير بحيث يواصل الوكيل ما بدأته، وتستطيع أنت أن تتولّى العمل من حيث توقّف.', 'Most applications assume a person will choose the next step. Now an AI agent can choose it, too. We built Deer so an agent can pick up where you left off, and you can do the same.')}</p>
      <div class="arch-actions"><a href="#arch-anatomy" class="btn btn--solid btn--lg">${t('استكشف البنية', 'Explore the architecture')}${icon('arrow')}</a></div>
    </header>
    <nav class="arch-index" aria-label="${t('أقسام البنية الهجينة', 'Architecture chapters')}">
      ${chapters.map(([id, name], i) => `<a href="#${id}">${number(i)}${name}${icon('arrow')}</a>`).join('')}
    </nav>

    <section class="arch-chapter" id="arch-anatomy">
      ${chapter(0)}
      <div class="arch-head">
        <h2>${t('من يختار الخطوة التالية؟', 'Who chooses <span class="arch-line">the next step?</span>')}</h2>
        <div class="arch-prose">
          <p>${t('اعتدنا أن نحدّد خطوات العمل بإحدى طريقتين. في التطبيق، يطّلع الشخص على ما أمامه ويختار خطوته التالية. وفي الأتمتة، يحدّد أحدهم الخطوات مسبقًا ليتكرّر تنفيذها كلّما تحقّقت شروطها.', 'Software has traditionally given us two ways to get work done. In an application, a person decides what to do at each step. In an automation, someone makes those decisions in advance and encodes them as rules.')}</p>
          <p>${t('مع وكيل الذكاء الاصطناعي، يمكن أن تترك للبرنامج اختيار خطواته أثناء العمل. يكفي أن تحدّد له الهدف. وقد يراجع الوكيل عشرات المشاريع ويختار لكلّ منها خطوة مختلفة بحسب ما يجده فيها.', 'With an AI agent, you can set the goal in advance and leave the sequence open. An agent reviewing a dozen projects can choose a different next step in each one, based on what it finds.')}</p>
          <p>${t('لكي يختار الوكيل، عليه أن يعرف ما يتيحه التطبيق وما يتطلّبه كل خيار. لذلك نعرّف كل إجراء في دير مرّة واحدة، بمدخلاته وصلاحياته. ومن هذا التعريف نبني النموذج الذي تملؤه، والأداة التي يستدعيها الوكيل، والخطوة التي تضيفها إلى الأتمتة.', 'To choose well, an agent needs to know what’s possible and what each choice requires. So we define each action in Deer once, including its inputs and permissions. That definition gives us a form for a person, a tool for an agent and a step in an automation.')}</p>
        </div>
      </div>
      ${trace(t, marks)}
      ${fold(t('كيف يصل الطلب من أيّ واجهة إلى اللوحة نفسها؟', 'How three interfaces reach the same record'), `<ol class="arch-steps">${steps.map(([head, line, chip], i) => `<li>${number(i)}<h3>${head}</h3><p>${line}</p>${code(chip)}</li>`).join('')}</ol>`)}
    </section>

    <section class="arch-chapter" id="approvals">
      <div class="arch-split">
        <div>${chapter(1)}
          <h2>${t('ما حدود التفويض؟', 'How far does a request go?')}</h2>
          <p>${t('يحقّ لك أن تراسل عملاءك، لكن متى يعرف التطبيق أنك قرّرت إرسال رسالة بعينها؟ عادةً ما تكفي ضغطة على «إرسال». أمّا حين تفوّض الوكيل بمتابعة حساب عميل، فقد يختار الوكيل من يراسله وماذا يكتب له بعد أن تغادر التطبيق.', 'A click on Send tells an application something a permission check never could. You chose to send this particular message. Delegate a customer follow-up and the agent may choose the recipient and write the message long after you close the app.')}</p>
          <p>${t('لذلك نفصل في دير بين صلاحية الشخص وموافقته على ما اختاره الوكيل. يتحقّق الخادم في كل خطوة ممّا يحقّ لصاحب الطلب فعله. وإذا اقترح الوكيل إرسال رسالة، يعرض دير نصّها واسم المستلم على صاحب الطلب. وأيّ تغيير في أحدهما يستدعي موافقة جديدة.', 'We built two separate checks into Deer. At each step the server verifies what the person can do. For actions like sending email, Deer also asks that person to approve what the agent chose. Change the recipient or the message and the approval no longer applies.')}</p>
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
        <h2>${t('ما الذي يغيب عن اللوحة؟', 'What’s missing from the board?')}</h2>
        <div class="arch-prose">
          <p>${t('قد تبقى مهمّة بلا تحديث لأسبوعين لأنّ الفريق اتّفق مع العميل على تأجيلها. يعرف زملاؤك ذلك من نقاش دار في قناة المشروع. أمّا الوكيل الذي لا يرى سوى تاريخ آخر تعديل، فقد يعدّها أولى المهام بالمتابعة.', 'A task untouched for two weeks could be the most urgent thing on the board. It could also be on hold by agreement with the customer. The difference may come down to a single exchange in the project channel.')}</p>
          <p>${t('لهذا جمعنا نقاشات المشروع ومستنداته ومهامه في مساحة عمل واحدة. ومع كل طلب، يرجع وكيل دير إلى السجلات الحالية ويراعي من سيقرأ الردّ. فقد يستعين بمستند في محادثتك الخاصة ويستبعده في قناة الفريق إذا لم يكن متاحًا لجميع أعضائها.', 'That’s why we keep project discussions, documents and tasks together. Deer AI builds context from current records for each request. Who will read the answer matters, too. A document you can consult in a private conversation may be off limits in a shared channel.')}</p>
        </div>
      </div>
      <figure class="arch-run">
        <figcaption>
          <span class="arch-example">${t('سارة في قناة المشروع', 'Sara in a project channel')}</span>
          <blockquote>${t('«راجع المهام، وأضف ما اتّفقنا عليه هنا، واحذف المهمة المكرّرة.»', '“Check the board, add the follow-up we agreed on here and remove the duplicate task.”')}</blockquote>
        </figcaption>
        ${art('flow_field')}
        <ol>${runRows.map(([action, risk, state, tone]) => `<li class="is-${tone}">${code(action)}<span>${risk}</span><strong>${icon(tone === 'done' ? 'check' : 'shield')}${state}</strong></li>`).join('')}</ol>
      </figure>
      <div class="arch-pair">
        <div><h3>${t('العمل مستمرّ حتى لو توقّف الوكيل', 'Work can outlast a conversation.')}</h3>
          <p>${t('قد يتوقّف الوكيل ساعات بانتظار قرار فيما يواصل الفريق عمله. يحفظ دير نتيجة كل خطوة فور اكتمالها، فيستطيع الفريق متابعة العمل على اللوحة، ويستأنف الوكيل من موضع توقّفه دون تكرار ما أنجزه.', 'An agent can wait hours for a decision while the team keeps working. Deer saves the result of each completed step. People can act on it immediately, and the agent can resume without repeating work.')}</p>
          ${fold(t('ما الذي يحفظه دير بين الخطوات؟', 'What survives a pause'), list(runtime))}
        </div>
        <div><h3>${t('لكلّ شخص أن يختار وكيله', 'Each person can choose their agent.')}</h3>
          <p>${t('يستطيع وكيل خارجي العمل على السجلات نفسها عبر بروتوكول سياق النموذج (MCP)، ضمن الصلاحيات الممنوحة له. ويستطيع الفريق متابعة ما تغيّر دون أن يطّلع على محادثات زملائه الخاصة.', 'Through the Model Context Protocol (MCP), an external agent can work on the same records as Deer AI, within the permissions it has been granted. Teammates can see the resulting changes without needing anyone’s private chat history.')}</p>
          <a href="/ai/mcp/">${t('كيف يتّصل وكيل خارجي بدير؟', 'How external agents reach Deer')}${icon('arrow')}</a>
        </div>
      </div>
    </section>

    <section class="arch-chapter" id="layers">
      ${chapter(3)}
      <div class="arch-head">
        <h2>${t('لماذا اخترنا بنية هجينة؟', 'Why we chose a hybrid architecture.')}</h2>
        <div class="arch-prose">
          <p>${t('مقارنة عشرات المهام على لوحة أسهل من وصف كل واحدة منها في محادثة. وفي المقابل، قد تختصر جملة واحدة عملًا يتطلّب فتح عشرات اللوحات. كثيرًا ما نحتاج إلى الطريقتين في العمل نفسه.', 'Comparing a dozen tasks is easier on a board than in a conversation. Finding every overdue commitment across a dozen boards might take a single sentence. Most teams need both ways of working, often within the same piece of work.')}</p>
          <p>${t('لو كتبنا قواعد العمل مرّتين، مرّة للوحة ومرّة للوكيل، فقد نضيف قيدًا يمنع تغييرًا من اللوحة ويظلّ الوكيل قادرًا على إجرائه. لهذا تستدعي كل الواجهات الإجراءات نفسها، ويتولّى الخادم تطبيق القواعد.', 'If we wrote the rules twice, once for the board and once for the agent, the two could drift apart. A new restriction might apply to a button while an agent could still make the same change. So every interface calls the same actions, and the server enforces the rules.')}</p>
          <p>${t('هذا ما نعنيه بالبنية الهجينة في دير. قد تختار أنت الخطوة التالية أو يختارها وكيلك، وفي الحالتين يتحقّق دير من الصلاحيات ويسجّل ما تغيّر ومن غيّره. وهكذا يستطيع الفريق الانتقال إلى نموذج آخر ويحتفظ بصلاحياته وسجلّ عمله.', 'That’s what hybrid means in Deer. People and agents can each decide what to do next. The workspace checks and records what they do. Even as the models change, the team keeps its permissions, its records and a history of who changed what.')}</p>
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

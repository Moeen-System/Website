// The hybrid architecture page, always black. It explains in plain words how Deer runs every
// change as one action, whoever asks, and shows it with dark captures of the demo workspace.
// The rules are the App's own (docs/actions.md): write actions run for everyone; external and
// destructive actions asked for by AI, MCP or an automation stop for a person.
import { layout } from './workspace_pages.js';
import { infoPages } from './site_content.js';

export function architecturePage(locale) {
  const { t, L, split, wide, end, shot } = layout(locale, 'dark');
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
    [t('الواجهة', 'The interface'), t('تضغط الزر، فيُنفَّذ الإجراء باسمك وضمن صلاحياتك.', 'You press a button and the action runs as you, within your permissions.')],
    ['AI', t('ينفّذ لمن طلب منه، ضمن صلاحيات ذلك الشخص، ويظهر ما ينجزه باسمه وعلامته.', 'It acts for the person who asked, within that person’s permissions, and its work carries its own name and mark.')],
    ['MCP', t('يعمل العميل الخارجي باسم من ربطه، ولا تتجاوز صلاحياته صلاحيات ذلك الشخص.', 'An external client acts as the person who connected it, and never with more access than they have.')],
  ];
  return `<div class="lp lp--dark">
    <header class="lp-hero">
      <p class="lp-eyebrow">${L(page.label)}</p>
      <h1 data-plain>${L(page.title)}</h1>
      <p class="lp-lead">${L(page.lead)}</p>
      <div class="lp-actions"><a class="btn btn--solid btn--lg" href="https://app.deerapp.co/signup"><span>${t('جرّب دير', 'Try Deer')}</span><span class="btn__arrow" aria-hidden="true"><svg class="i i--xs flip"><use href="#i-arrow"/></svg></span></a></div>
      <figure class="lp-frame">${shot('chat_channel', t('قناة يطلب فيها خالد من AI إنشاء المهام الناقصة', 'A channel where Khalid asks AI to create the missing tasks'), true)}</figure>
    </header>

    <section class="lp-sec">
      <div class="lp-text"><h2 data-plain>${t('إجراء واحد لكل تغيير', 'One action for every change')}</h2>
        <p>${t('كل إنشاء وتعديل وحذف وإرسال في دير إجراءٌ له تعريف واحد. تنفّذه الواجهة وAI وعملاء MCP بالطريقة نفسها، ويمرّ بفحص الصلاحيات نفسه، ويُكتب في سجل التدقيق.', 'Every create, edit, delete and send in Deer is an action with one definition. The interface, AI and MCP clients run it the same way, through the same permission check, and every run is written to the audit log.')}</p></div>
      <ul class="lp-list lp-list--3">${actors.map(([head, line]) => `<li><h3>${head}</h3><p>${line}</p></li>`).join('')}</ul>
    </section>

    ${split(t('بعض الإجراءات تنتظر شخصاً', 'Some actions wait for a person'), t('حين يطلب AI أو عميل MCP حذف شيء، أو عملاً يخرج من مساحة العمل مثل إرسال بريد، يتوقّف الطلب حتى يوافق عليه شخص. وترتبط الموافقة بالمحتوى الذي رآه، فإن تغيّر قبلها احتاج الطلب إلى موافقة جديدة.', 'When AI or an MCP client asks to delete something, or to act outside the workspace such as sending email, the request stops until a person approves it. The approval is tied to the content they saw, so if it changes first, the request needs a new approval.'), 'arch_approval', t('رسالة صاغها AI بانتظار الموافقة', 'An email drafted by AI, waiting for approval'), 'tall')}

    <section class="lp-sec">
      <div class="lp-text"><h2 data-plain>${t('أربع درجات، وقاعدة واحدة', 'Four risk levels, one rule')}</h2>
        <p>${t('لكل إجراء درجة تحدّد ما يحدث قبل تنفيذه. يستطيع المشرف أن يطلب موافقة على كل تعديل، ولا يمكن تخفيف القاعدة للحذف والإجراءات الخارجية.', 'Each action has a level that decides what happens before it runs. An admin can require approval for every change. The rule can’t be loosened for deletes or external actions.')}</p></div>
      <table class="lp-table"><thead><tr><th scope="col">${t('الدرجة', 'Level')}</th><th scope="col">${t('حين يطلبه شخص', 'When a person asks')}</th><th scope="col">${t('حين يطلبه AI أو MCP', 'When AI or MCP asks')}</th></tr></thead>
        <tbody>${risks.map(([name, body, person, agent]) => `<tr><th scope="row"><b>${name}</b><small>${body}</small></th><td>${person}</td><td${agent === stops ? ' class="is-wait"' : ''}>${agent}</td></tr>`).join('')}</tbody></table>
    </section>

    ${wide(t('اربط وكيلك الخارجي عبر MCP', 'Connect an external agent with MCP'), t('أضف عنوان دير إلى عميل يدعم MCP. يعمل كل اتصال باسم صاحبه، وتُسجَّل أفعاله في سجل التدقيق. يتيح MCP حالياً أدوات المهام.', 'Add the Deer endpoint to an MCP-capable client. Each connection acts as its owner and its actions are written to the audit log. MCP currently offers task tools.'), 'arch_mcp', t('عنوان خادم MCP وإعداد العميل', 'The MCP server endpoint and client configuration'), 'strip')}

    ${wide(t('سجل لكل محاولة', 'A record of every attempt'), t('يذكر سجل التدقيق من طلب ومن نفّذ وما الذي تغيّر، ومنها الطلبات التي رُفضت أو ما زالت تنتظر.', 'The audit log shows who asked, who ran it and what changed, including requests that were denied or are still waiting.'), 'arch_audit', t('سجل التدقيق في مساحة عمل تجريبية', 'The audit log in a demo workspace'))}

    ${end(t('اعمل مع وكلاء الذكاء الاصطناعي ضمن قواعد فريقك.', 'Work with AI agents under your team’s rules.'))}
  </div>`;
}

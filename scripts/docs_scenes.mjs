// The docs visuals. Each one is drawn for what its page explains, from real pieces of the App's
// demo workspace: parts() copies the pieces, html() arranges them and css styles the arrangement.
// Every scene is drawn twice, at 744px and at 350px for phones (@container art (max-width: 500px)).
// Scene CSS uses logical directions, so Arabic mirrors by itself. --s is 1 in English, -1 in Arabic.
const rowOf = ({ page }, title) => page.locator('main button', { has: page.getByText(title, { exact: true }) }).first();
// A task row without the columns a narrow card has no room for. subject and id make a new task of it.
const taskCard = (locator, change = {}) => locator.evaluate((node, { subject, id }) => {
  const copy = node.cloneNode(true), at = [...copy.children].findIndex(el => /[A-Z]+-\d+/.test(el.textContent) && el.querySelector('svg'));
  [...copy.children].slice(at + 1).forEach(el => el.remove());
  if (subject) { copy.children[1].textContent = subject; copy.children[at].querySelector('span').textContent = id; }
  return copy.outerHTML;
}, change);
const html = locator => locator.evaluate(node => node.outerHTML);
const line = (d, extra = '') => `<path d="${d}" fill="none" stroke="#5a5a5a" stroke-width="1.25" ${extra}/>`;

export const SCENES = {
  // Anatomy: one task, taken apart, with a name for each part.
  tasks: {
    async parts(ctx) {
      await ctx.visit('/tasks');
      const row = rowOf(ctx, ctx.t('إعداد خطة الإطلاق التجريبي', 'Prepare beta launch plan'));
      return row.evaluate(node => {
        const spans = [...node.children];
        const [status, title, code, , team, due, owner] = spans;
        return { status: status.outerHTML, title: title.textContent, priority: code.querySelector('svg').outerHTML, id: code.textContent.trim(), team: team.textContent, due: due.textContent, owner: owner.innerHTML };
      });
    },
    html: (p, t) => `<div class="anatomy">
      <div class="part up"><b>${p.status}</b><i>${t('الحالة', 'Status')}</i></div>
      <div class="part down title"><b>${p.title}</b><i>${t('عنوان المهمة', 'Task name')}</i></div>
      <div class="part up"><b>${p.priority}</b><i>${t('الأولوية', 'Priority')}</i></div>
      <div class="part down team"><b>${p.team}</b><i>${t('الفريق', 'Team')}</i></div>
      <div class="part up due"><b>${p.due}</b><i>${t('الاستحقاق', 'Due date')}</i></div>
      <div class="part down"><b>${p.owner}</b><i>${t('المسؤول', 'Assignee')}</i></div></div>`,
    css: `
      .anatomy { position: absolute; inset-inline: 32px; top: 50%; translate: 0 -50%; display: flex; align-items: center; gap: 20px; height: 72px; padding-inline: 22px; border: 1px solid #3a3a3a; border-radius: 16px; background: #1b1b1b; box-shadow: 0 30px 60px -20px #000; }
      .part { position: relative; display: flex; align-items: center; height: 100%; }
      .part b { display: flex; align-items: center; font-weight: 500; font-size: 15px; white-space: nowrap; color: #c9c9c9; }
      .title { flex: 1; } .title b { font-size: 17px; color: #fff; }
      .part b > svg { width: 20px; height: 20px; } .part b > span { scale: 1.35; }
      .part i { position: absolute; left: 50%; translate: -50% 0; font-style: normal; font-size: 13px; white-space: nowrap; color: #a3a3a3; }
      .part::after { content: ''; position: absolute; left: 50%; width: 1px; height: 52px; background: linear-gradient(#6a6a6a, #6a6a6a); }
      .up i { bottom: calc(100% + 60px); } .up::after { bottom: calc(100% - 14px); height: 66px; }
      .down i { top: calc(100% + 60px); } .down::after { top: calc(100% - 14px); height: 66px; }
      .title i { left: auto; translate: none; inset-inline-start: 0; } .title::after { left: auto; inset-inline-start: 26px; }
      @container art (max-width: 500px) {
        .anatomy { flex-direction: column; align-items: stretch; gap: 0; height: auto; inset-inline: 24px; padding: 6px 18px; }
        .part { height: 48px; justify-content: space-between; flex: none; } .part + .part { border-top: 1px solid #2c2c2c; }
        .part b { order: 2; } .title b { font-size: 15px; } .part::after { display: none; }
        .part i, .title i { position: static; translate: none; }
      }`,
  },

  // Conversation: the messages themselves, close up, ending in the task they created.
  chat: {
    phone: 470,
    async parts(ctx) {
      await ctx.visit('/chat?channel=c_product');
      const message = id => html(ctx.page.locator(`[data-message-id="${id}"]`));
      const parts = { ask: await message('m4'), answer: await message('m5') };
      await ctx.visit('/tasks');
      parts.task = await taskCard(rowOf(ctx, ctx.t('كتابة نصوص شاشات الترحيب', 'Write onboarding screen copy')));
      return parts;
    },
    html: p => `<div class="talk"><div class="bubble ask">${p.ask}</div><div class="bubble answer">${p.answer}</div><div class="made">${p.task}</div></div>`,
    css: `
      .talk { position: absolute; inset-inline: 56px; top: 50%; translate: 0 -50%; display: flex; flex-direction: column; gap: 14px; }
      .bubble { border-radius: 18px; padding: 14px 18px; background: #1d1d1d; border: 1px solid #303030; }
      .bubble > div { margin: 0 !important; padding: 0 !important; background: none !important; }
      .ask { align-self: flex-end; width: 78%; border-end-end-radius: 5px; }
      .answer { align-self: flex-start; width: 86%; border-end-start-radius: 5px; background: #101010; }
      .made { position: relative; align-self: flex-start; width: 66%; margin-inline-start: 44px; border: 1px solid #3d3d3d; border-radius: 12px; background: #1d1d1d; overflow: visible; box-shadow: 0 20px 40px -18px #000; }
      .made::before { content: ''; position: absolute; inset-inline-start: -24px; top: -15px; width: 24px; height: 36px; border: 1.25px solid #5a5a5a; border-top: 0; border-inline-end: 0; border-end-start-radius: 12px; }
      .made > button { border: 0 !important; height: 46px; padding-inline: 16px; }
      @container art (max-width: 500px) { .talk { inset-inline: 16px; gap: 10px; } .ask, .answer { width: 94%; padding: 12px; } .made { width: 84%; margin-inline-start: 30px; } #docs-art .made > button > :nth-child(n+3) { display: none !important; } }`,
  },

  // Flow: an email becomes a task.
  mail: {
    async parts(ctx) {
      await ctx.visit('/mail');
      const subject = ctx.t('ملاحظات على عرض الاشتراك السنوي', 'Notes on the annual plan proposal');
      const mail = await html(ctx.page.locator('[aria-label="Email messages"] > div, [aria-label="رسائل البريد"] > div, main ~ * a[href*="/mail?open"], a[href*="/mail?open"]').filter({ hasText: subject }).last());
      await ctx.visit('/tasks');
      const task = await taskCard(rowOf(ctx, ctx.t('إعداد خطة الإطلاق التجريبي', 'Prepare beta launch plan')), { subject, id: 'APP-151' });
      return { mail, task };
    },
    html: (p, t) => `<svg class="flow wide" viewBox="0 0 744 400">${line('M372 180 L 372 280', 'stroke-dasharray="4 5"')}</svg>
      <div class="letter">${p.mail}</div><span class="step">${t('إلى مهمة', 'To task')}</span><div class="task">${p.task}</div>`,
    css: `
      .flow { position: absolute; inset: 0; scale: var(--s) 1; }
      .letter { position: absolute; inset-inline-start: 48px; top: 56px; width: 350px; padding: 8px; rotate: calc(var(--s) * -2.5deg); border: 1px solid #383838; border-radius: 16px; background: #1b1b1b; box-shadow: 0 30px 60px -20px #000; }
      .letter a { background: none !important; }
      .step { position: absolute; left: 50%; top: 222px; translate: -50% -50%; padding: 7px 15px; border-radius: 99px; background: #fff; color: #000; font-size: 14px; font-weight: 500; box-shadow: 0 0 0 7px #141414; }
      .task { position: absolute; inset-inline-end: 48px; top: 272px; width: 410px; border: 1px solid #454545; border-radius: 14px; background: #1f1f1f; box-shadow: 0 30px 60px -20px #000; }
      .task > button { border: 0 !important; height: 62px; padding-inline: 18px; font-size: 15px; }
      @container art (max-width: 500px) {
        .wide { display: none; } .letter { inset-inline: 24px; width: auto; top: 44px; }
        .step { top: 224px; } .step::before, .step::after { content: ''; position: absolute; left: 50%; height: 22px; border-inline-start: 1.25px dashed #5a5a5a; } .step::before { bottom: calc(100% + 7px); } .step::after { top: calc(100% + 7px); }
        .task { inset-inline: 24px; width: auto; top: 276px; } #docs-art .task > button > :nth-child(n+3) { display: none !important; }
      }`,
  },

  // Motion: a deal on its way to the next column.
  crm: {
    async parts(ctx) {
      await ctx.visit('/crm/deals');
      return ctx.page.evaluate(() => {
        const columns = [...document.querySelectorAll('main section[aria-label]')].filter(node => node.querySelector('article')).slice(0, 3);
        return { heads: columns.map(node => node.querySelector('header').outerHTML), cards: columns.map(node => [...node.querySelectorAll('article')].map(card => card.outerHTML)) };
      });
    },
    html: p => `<div class="board">${p.heads.map((head, i) => `<div class="lane">${head}${i === 1 ? '<div class="slot"></div>' : ''}${p.cards[i].slice(i === 0 ? 1 : 0).join('')}</div>`).join('')}</div>
      <div class="held">${p.cards[0][0]}<svg class="hand" viewBox="0 0 24 24" width="26" height="26"><path d="M5 3l14 8.5-6.2 1.3L9.6 19z" fill="#fff" stroke="#000" stroke-width="1.4" stroke-linejoin="round"/></svg></div>`,
    css: `
      .board { position: absolute; inset-inline-start: 50%; top: 34px; width: 900px; margin-inline-start: -450px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
      .lane { display: flex; flex-direction: column; gap: 10px; min-height: 420px; padding: 8px; border-radius: 16px; background: #1a1a1a; }
      .lane article { background: #111 !important; }
      .slot { height: 150px; border: 1.5px dashed #5e5e5e; border-radius: 12px; }
      .held { position: absolute; inset-inline-start: 218px; top: 112px; width: 268px; rotate: calc(var(--s) * 4deg); }
      .held article { background: #262626 !important; border-color: #555 !important; box-shadow: 0 34px 60px -14px #000 !important; }
      .hand { position: absolute; bottom: -12px; left: 62%; }
      @container art (max-width: 500px) { .board { width: 620px; margin: 0; inset-inline-start: -70px; } .held { inset-inline-start: 62px; width: 210px; top: 120px; } }`,
  },

  // Tree: the real org chart.
  people: {
    async parts(ctx) {
      await ctx.visit('/hr/employees');
      await ctx.page.getByText(ctx.t('الهيكل التنظيمي', 'Org chart'), { exact: true }).first().click();
      const chart = ctx.page.locator('main ul', { hasText: ctx.t('هند السالم', 'Hind Al-Salem') }).first();
      await chart.waitFor();
      return { chart: await html(chart) };
    },
    html: p => `<div class="tree">${p.chart}</div>`,
    css: `
      .tree { position: absolute; left: 50%; top: 32px; width: 1024px; margin-left: -512px; scale: .74; transform-origin: top; }
      .tree button { background: #1d1d1d !important; } .tree .bg-border { background: #4a4a4a !important; }
      @container art (max-width: 500px) { .tree { scale: .7; top: 36px; } }
      .scene::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#0000 80%, #141414); }
      @container art (max-width: 500px) { .scene::after { background: linear-gradient(#0000 80%, #141414), linear-gradient(to right, #141414, #0000 12% 88%, #141414); } }`,
  },

  // Network: the apps around Deer.
  integrations: {
    async parts(ctx) {
      await ctx.visit('/integrations');
      const logos = await ctx.page.evaluate(() => Object.fromEntries([...document.querySelectorAll('main img[alt], main img')].map(img => [(img.alt || img.closest('button,a,li,article')?.innerText || '').trim().split('\n')[0], img.src])));
      return { logos };
    },
    html(p, t, { logo }) {
      const find = name => Object.entries(p.logos).find(([key]) => key.startsWith(name))?.[1];
      const left = ['Gmail', 'Google Calendar', 'Google Drive', 'Outlook'], right = ['GitHub', 'Slack', 'Notion', 'Google Meet'];
      const ys = [58, 152, 248, 342], x = i => (i % 3 ? 108 : 172);
      const missing = [...left, ...right].filter(name => !find(name));
      if (missing.length) throw Error(`Integrations without a logo: ${missing.join(', ')} (found ${Object.keys(p.logos).join(', ')})`);
      const wire = ys.map((y, i) => line(`M${x(i)} ${y} C ${x(i) + 110} ${y}, 250 200, 372 200`) + line(`M${744 - x(i)} ${y} C ${634 - x(i)} ${y}, 494 200, 372 200`)).join('');
      const app = (name, i, side) => `<span class="app ${side}" style="--x:${x(i)}px;--y:${ys[i]}px;--i:${i}"><img src="${find(name)}"></span>`;
      const near = ys.map(y => line(`M52 ${y} C 120 ${y}, 110 200, 175 200`) + line(`M298 ${y} C 230 ${y}, 240 200, 175 200`)).join('');
      return `<svg class="wires wide" viewBox="0 0 744 400">${wire}</svg><svg class="wires near" viewBox="0 0 350 400">${near}</svg>${left.map((n, i) => app(n, i, 'l')).join('')}${right.map((n, i) => app(n, i, 'r')).join('')}<span class="deer">${logo}</span>`;
    },
    css: `
      .wires { position: absolute; inset: 0; } .near { display: none; }
      .app { position: absolute; top: var(--y); width: 62px; height: 62px; translate: -50% -50%; display: grid; place-items: center; border: 1px solid #363636; border-radius: 17px; background: #1d1d1d; box-shadow: 0 16px 30px -14px #000; }
      .app.l { left: var(--x); } .app.r { left: calc(744px - var(--x)); } .app img { width: 30px; height: 30px; object-fit: contain; }
      .app img[src*="161614"], .app img[src*="181717"] { filter: invert(1); }
      .deer { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 112px; height: 112px; display: grid; place-items: center; border-radius: 30px; background: #fff; box-shadow: 0 0 0 10px #ffffff0d, 0 0 0 24px #ffffff08; }
      .deer svg, .deer img { width: 56px; height: 56px; }
      @container art (max-width: 500px) {
        .wires.wide { display: none; } .wires.near { display: block; }
        .app.l { left: 52px; } .app.r { left: calc(100% - 52px); } .deer { width: 92px; height: 92px; border-radius: 25px; }
      }`,
  },
};

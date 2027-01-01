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
// The App's own avatars (by person), module icons (by route), AI mark and automation icon.
const kits = new WeakMap();
async function kit({ page, visit }) {
  if (kits.has(page)) return kits.get(page);
  await visit('/settings/audit');
  const auto = await page.evaluate(() => [...document.querySelectorAll('main button')].find(node => /أتمتة|Automation/.test(node.innerText))?.querySelector('svg').outerHTML);
  await visit('/settings/members');
  const found = await page.evaluate(() => ({
    face: Object.fromEntries([...document.querySelectorAll('main [data-avatar-seed]')].map(node => [node.dataset.avatarSeed, `<span class="face">${node.parentElement.outerHTML}</span>`])),
    icon: Object.fromEntries([...document.querySelectorAll('[data-sidebar-surface] nav a')].reverse().map(node => [node.getAttribute('href').split('?')[0], node.querySelector('svg')?.outerHTML])),
    ai: document.querySelector('header [role="img"][aria-label="AI"]').innerHTML,
  }));
  kits.set(page, { ...found, auto });
  return kits.get(page);
}
const KIT = `
      .face, .ai, .ic { display: inline-flex; flex: none; } .face { zoom: 1.25; border-radius: 6px; } .ai, .ic { width: 30px; height: 30px; place-content: center; align-items: center; }
      .ai svg { width: 26px; height: 26px; } .ic { border-radius: 8px; background: #303030; } .ic svg { width: 17px; height: 17px; }`;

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

  // Convergence: a person, AI and an outside client all work on the same task.
  hybrid: {
    phone: 430,
    parts: kit,
    html: (k, t) => `<svg class="join wide" viewBox="0 0 744 400">${[88, 200, 312].map(y => line(`M210 ${y} C 300 ${y}, 290 200, 372 200`)).join('')}</svg>
      <svg class="join near" viewBox="0 0 350 430">${[64, 175, 286].map(x => line(`M${x} 112 C ${x} 160, 175 140, 175 196`)).join('')}</svg>
      <div class="who" style="--i:0">${k.face.u2}<b>${t('سارة', 'Sara')}</b></div><div class="who" style="--i:1"><span class="ai">${k.ai}</span><b>AI</b></div><div class="who" style="--i:2"><span class="ic">${k.icon['/settings/mcp']}</span><b dir="ltr">Claude Code</b></div>
      <div class="shared"><header><span class="ring"></span><b>${t('إعداد خطة الإطلاق التجريبي', 'Prepare beta launch plan')}</b></header>
        <p>${k.face.u2}<span>${t('أنشأت سارة المهمة', 'Sara created the task')}</span></p><p><span class="ai">${k.ai}</span><span>${t('كتب AI الوصف', 'AI wrote the description')}</span></p><p><span class="ic">${k.icon['/settings/mcp']}</span><span>${t('غيّر Claude Code الحالة', 'Claude Code changed the status')}</span></p></div>`,
    css: `${KIT}
      .join { position: absolute; inset: 0; scale: var(--s) 1; } .near { display: none; }
      .who { position: absolute; inset-inline-start: 48px; top: calc(88px + var(--i) * 112px); translate: 0 -50%; width: 162px; height: 58px; display: flex; align-items: center; gap: 11px; padding-inline: 15px; border: 1px solid #363636; border-radius: 99px; background: #1d1d1d; font-size: 15px; }
      .who b { font-weight: 500; white-space: nowrap; }
      .shared { position: absolute; inset-inline-end: 48px; top: 50%; translate: 0 -50%; width: 326px; padding: 20px 20px 10px; border: 1px solid #454545; border-radius: 18px; background: #1f1f1f; box-shadow: 0 30px 60px -20px #000; }
      .shared header { display: flex; align-items: center; gap: 11px; padding-bottom: 16px; font-size: 17px; } .shared b { font-weight: 600; white-space: nowrap; }
      .ring { width: 17px; height: 17px; flex: none; border: 3px solid #eab308; border-radius: 50%; border-inline-start-color: #eab30855; }
      .shared p { display: flex; align-items: center; gap: 11px; height: 48px; border-top: 1px solid #333; font-size: 14px; color: #c9c9c9; }
      @container art (max-width: 500px) {
        .wide { display: none; } .near { display: block; }
        .who { inset-inline-start: calc(64px + var(--i) * 111px); margin-inline-start: -50px; top: 74px; width: 100px; height: 76px; flex-direction: column; justify-content: center; gap: 7px; padding: 0; border-radius: 18px; font-size: 13px; }
        .shared { inset-inline: 24px; width: auto; top: 196px; translate: none; } .shared header { font-size: 15px; }
      }`,
  },

  // Keys: the shortcut itself, in front of what it opens.
  palette: {
    async parts(ctx) {
      await ctx.visit('/');
      await ctx.page.keyboard.press('Control+k');
      const root = ctx.page.locator('[cmdk-root]');
      await root.waitFor();
      return root.evaluate((node, keep) => {
        const copy = node.cloneNode(true);
        copy.querySelectorAll('label').forEach(el => el.remove());
        const groups = [...copy.querySelectorAll('[cmdk-group]')];
        groups.forEach((group, i) => {
          if (!keep[i]) return group.remove();
          [...group.querySelectorAll('[cmdk-item]')].slice(keep[i]).forEach(el => el.remove());
        });
        copy.querySelectorAll('[cmdk-item]').forEach((el, i) => el.setAttribute('data-selected', String(i === 0)));
        copy.querySelector('footer')?.remove();
        copy.querySelector('input')?.nextElementSibling?.remove();
        return { box: copy.outerHTML };
      }, [0, 5, 4]);
    },
    html: p => `<div class="box">${p.box}</div><div class="keys" dir="ltr"><kbd>⌘</kbd><kbd>K</kbd></div>`,
    css: `
      .box { position: absolute; left: 50%; top: 36px; width: 520px; translate: -50% 0; border: 1px solid #383838; border-radius: 18px; background: #1b1b1b; overflow: hidden; }
      .box [cmdk-list] { max-height: none; } .box [cmdk-item] { height: 38px; font-size: 14px; }
      .scene::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#14141400 35%, #141414 88%); }
      .keys { position: absolute; z-index: 2; left: 50%; bottom: 40px; translate: -50% 0; display: flex; gap: 16px; }
      .keys kbd { width: 116px; height: 112px; display: grid; place-items: center; border: 1px solid #4b4b4b; border-radius: 26px; background: linear-gradient(#333, #222); box-shadow: inset 0 1px 0 #ffffff26, 0 7px 0 #101010, 0 8px 0 #3a3a3a, 0 40px 50px -12px #000; font: 500 50px Inter, system-ui, sans-serif; color: #fff; }
      @container art (max-width: 500px) { .box { width: 306px; top: 28px; } .keys kbd { width: 96px; height: 94px; border-radius: 22px; font-size: 42px; } }`,
  },

  // Mosaic: the parts of Home as loose tiles.
  home: {
    phone: 496,
    async parts(ctx) {
      await ctx.visit('/');
      const section = (ar, en) => ctx.page.locator('main section', { has: ctx.page.getByRole('heading', { name: ctx.t(ar, en), exact: true }) }).last();
      const hello = await ctx.page.locator('main h1').first().innerText();
      return { hello, tasks: await html(section('مهامي', 'My tasks')), meetings: await html(section('اجتماعات اليوم', 'Today’s meetings')) };
    },
    html: (p, t) => `<div class="hello">${p.hello}<i>${t('السبت، 21 نوفمبر', 'Saturday 21 November')}</i></div><div class="tile mine">${p.tasks}</div><div class="tile meet">${p.meetings}</div>`,
    css: `
      .hello { position: absolute; inset-inline-start: 48px; top: 40px; font-size: 34px; font-weight: 600; letter-spacing: -.02em; line-height: 1.3; } .hello:dir(rtl) { letter-spacing: 0; }
      .hello i { display: block; margin-top: 4px; font-style: normal; font-size: 14px; font-weight: 400; letter-spacing: 0; color: #a3a3a3; }
      .tile { position: absolute; padding: 12px 12px 14px; border: 1px solid #383838; border-radius: 20px; background: #1b1b1b; box-shadow: 0 30px 60px -20px #000; }
      .tile header > a { display: none; } .tile header { padding-inline: 6px; } .tile section > div { background: none !important; border: 0 !important; } .tile a svg.flip-rtl, .mine [class*="border-t"]:last-child, .meet a > span:nth-last-of-type(1):not(.flex-1) { display: none !important; }
      .mine { inset-inline-start: 48px; top: 150px; width: 372px; } .meet { inset-inline-end: 40px; top: 64px; width: 300px; background: #222; border-color: #484848; }
      @container art (max-width: 500px) { .hello { inset-inline-start: 24px; top: 28px; font-size: 27px; } .mine { inset-inline: 24px 40px; width: auto; top: 112px; } .meet { inset-inline: 56px 16px; width: auto; top: 304px; } .tile li:nth-child(n+3) { display: none; } }`,
  },

  // Timeline: updates on both sides of one line, newest first.
  activity: {
    parts: kit,
    html: (k, t) => {
      const code = text => `<bdi class="code">${text}</bdi>`;
      const rows = [
        [k.face.u8, t('هند السالم', 'Hind Al-Salem'), t('شغّلت فحوص «بوابة الموردين»', 'ran checks on Supplier Portal'), t('قبل 4 دقائق', '4 min ago')],
        [k.face.u7, t('يوسف الحداد', 'Yousef Haddad'), t(`علّق على ${code('APP-145')}`, `commented on ${code('APP-145')}`), t('قبل 9 دقائق', '9 min ago')],
        [k.face.u2, t('سارة العتيبي', 'Sara Al-Otaibi'), t('ذكرتك في #المنتج', 'mentioned you in #product'), t('قبل 14 دقيقة', '14 min ago'), 1],
        [`<span class="ai">${k.ai}</span>`, 'AI', t('يطلب موافقتك على إرسال بريد', 'asks you to approve an email'), t('قبل 20 دقيقة', '20 min ago')],
        [k.face.u3, t('عمر الزهراني', 'Omar Al-Zahrani'), t('بدأ العمل على «إصلاح بطء التحميل»', 'started work on Fix slow loading'), t('قبل 26 دقيقة', '26 min ago')],
      ];
      return `<div class="spine"></div>${rows.map(([who, name, what, when, on], i) => `<div class="event ${i % 2 ? 'after' : 'before'} ${on ? 'on' : ''}" style="--i:${i}"><div><b>${name}</b> ${what}<i>${when}</i></div><span class="at">${who}</span></div>`).join('')}`;
    },
    css: `${KIT}
      .spine { position: absolute; left: 50%; top: 0; bottom: 0; width: 1.25px; background: #4a4a4a; }
      .event { position: absolute; inset-inline: 0; top: calc(200px + (var(--i) - 2) * 84px); height: 0; } .event > div { position: absolute; top: 0; translate: 0 -50%; width: 282px; font-size: 15px; line-height: 1.5; color: #a3a3a3; }
      .event b { font-weight: 600; color: #fff; } .event i { display: block; font-style: normal; font-size: 12.5px; color: #8a8a8a; } .code { color: #d4d4d4; white-space: nowrap; }
      .before > div { inset-inline-end: calc(50% + 42px); text-align: end; } .after > div { inset-inline-start: calc(50% + 42px); }
      .at { position: absolute; left: 50%; top: 0; translate: -50% -50%; display: grid; place-items: center; border-radius: 12px; box-shadow: 0 0 0 8px #141414; }
      .on > div { color: #d4d4d4; } .on .at { scale: 1.25; box-shadow: 0 0 0 2px #141414, 0 0 0 3.5px #fff, 0 0 0 9px #141414; border-radius: 9px; }
      .scene::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#141414, #14141400 26% 74%, #141414); }
      @container art (max-width: 500px) { .spine { left: auto; inset-inline-start: 44px; } .at { left: auto; inset-inline-start: 44px; translate: calc(var(--s) * -50%) -50%; } .event > div { inset-inline: 78px 20px !important; width: auto; text-align: start; font-size: 14px; } }`,
  },

  // Orbit: the team in the middle, its people around it, then everything they share.
  teams: {
    phone: 370,
    async parts(ctx) {
      const k = await kit(ctx);
      await ctx.visit('/projects/p_app');
      return { ...k, mark: await html(ctx.page.locator('main h1 span.inline-flex > span').first()) };
    },
    html: (k, t) => {
      const ring = (items, kind) => items.map((item, i) => `<span class="${kind}" style="--a:${(180 / (items.length - 1)) * i * (kind === 'person' ? .72 : .8) + (kind === 'person' ? 25 : 18)}deg">${item}</span>`).join('');
      const shared = [['/tasks', t('المهام', 'Tasks')], ['/docs', t('المستندات', 'Docs')], ['/chat', t('القناة', 'Channel')], ['/data', t('الملفات', 'Files')], ['/inbox', t('النشاط', 'Activity')]];
      return `<i class="orbit in"></i><i class="orbit out"></i>${ring(['u2', 'u3', 'u7', 'u8'].map(id => k.face[id]), 'person')}${ring(shared.map(([href, label]) => `<u>${k.icon[href]}</u><em>${label}</em>`), 'share')}
        <div class="core">${k.mark}<b>${t('إطلاق تطبيق العملاء', 'Customer App Launch')}</b></div>`;
    },
    css: `${KIT}
      .scene { --cx: 372px; --cy: 300px; --in: 138px; --out: 246px; }
      .orbit { position: absolute; left: var(--cx); top: var(--cy); translate: -50% -50%; border: 1.25px solid #3c3c3c; border-radius: 50%; } .in { width: calc(var(--in) * 2); height: calc(var(--in) * 2); background: #191919; } .out { width: calc(var(--out) * 2); height: calc(var(--out) * 2); border-style: dashed; }
      .person, .share { --r: var(--in); position: absolute; left: calc(var(--cx) - var(--s) * cos(var(--a)) * var(--r)); top: calc(var(--cy) - sin(var(--a)) * var(--r)); translate: -50% -50%; } .share { --r: var(--out); }
      .person { box-shadow: 0 0 0 5px #141414; border-radius: 10px; background: #141414; }
      .share u { display: grid; place-items: center; width: 58px; height: 58px; border: 1px solid #3a3a3a; border-radius: 17px; background: #1f1f1f; box-shadow: 0 0 0 7px #141414; text-decoration: none; } .share u svg { width: 23px; height: 23px; }
      .share em { position: absolute; top: calc(100% + 10px); left: 50%; translate: -50% 0; font-style: normal; font-size: 13px; color: #a3a3a3; white-space: nowrap; background: #141414; padding-inline: 5px; }
      .core { position: absolute; left: var(--cx); top: var(--cy); translate: -50% -36px; display: flex; flex-direction: column; align-items: center; gap: 15px; } .core > span { width: 72px; height: 72px; border-radius: 21px; } .core > span svg { width: 36px; height: 36px; } .core b { font-size: 17px; font-weight: 600; white-space: nowrap; }
      .scene::after { content: ''; position: absolute; inset: auto 0 0; height: 40px; background: linear-gradient(#14141400, #141414); }
      @container art (max-width: 500px) { .scene { --cx: 175px; --cy: 266px; --in: 92px; --out: 148px; } .share u { width: 46px; height: 46px; border-radius: 14px; } .share u svg { width: 19px; height: 19px; } .share em { font-size: 12px; top: calc(100% + 6px); } .share em { top: auto; bottom: calc(100% + 8px); } .core > span { width: 60px; height: 60px; } .core { translate: -50% -26px; gap: 12px; } .core b { font-size: 15px; } .person .face { zoom: 1; } }`,
  },

  // Hours: one day, with the time that is now.
  calendar: {
    async parts(ctx) {
      const k = await kit(ctx);
      await ctx.visit('/integrations');
      return { ...k, google: await ctx.page.locator('main img[alt*="Google Calendar"], main img').evaluateAll(all => (all.find(img => (img.alt || img.closest('button,a,li,article')?.innerText || '').trim().startsWith('Google Calendar')) ?? {}).src) };
    },
    html: (k, t) => {
      const hour = h => t(`${h > 12 ? h - 12 : h} ${h < 12 ? 'ص' : 'م'}`, `${String(h).padStart(2, '0')}:00`);
      const block = (from, to, cls, body) => `<div class="block ${cls}" style="--from:${from - 10};--len:${to - from}">${body}</div>`;
      return `<div class="now"><span>${t('11:10 ص', '11:10')}</span></div>${[10, 11, 12, 13, 14, 15].map(h => `<span class="hour" style="--at:${h - 10}">${h === 11 ? '&nbsp;' : hour(h)}</span>`).join('')}<div class="day">
        ${block(10.8, 11.55, 'live', `<b>${t('مكالمة سريعة - #المنتج', 'Huddle - #product')}</b><span class="faces">${k.face.u2}${k.face.u7}${k.face.u3}</span>`)}
        ${block(12, 13, 'other', `<img src="${k.google}"><b>${t('غداء مع هدى القحطاني', 'Lunch with Huda Al-Qahtani')}</b>`)}
        ${block(14, 15.2, '', `<b>${t('مراجعة الإطلاق التجريبي', 'Beta launch review')}</b><i>${t('2:00 م', '14:00')}</i><span class="faces">${k.face.u1}${k.face.u2}</span>`)}
        ${block(13.5, 14.6, 'hold', `<b>${t('وقت تركيز', 'Focus time')}</b>`)}</div>`;
    },
    css: `${KIT}
      .scene { --h: 68px; --top: 30px; --gut: 104px; }
      .hour { position: absolute; inset-inline-start: 36px; top: calc(var(--top) + var(--at) * var(--h)); translate: 0 -50%; font-size: 13px; color: #8f8f8f; font-variant-numeric: tabular-nums; }
      .hour::after { content: ''; position: absolute; inset-inline-start: calc(var(--gut) - 36px); top: 50%; width: 900px; height: 1px; background: #292929; }
      .day { position: absolute; inset-inline: var(--gut) 40px; top: var(--top); bottom: 0; }
      .block { position: absolute; inset-inline: 10px 34%; top: calc(var(--from) * var(--h) + 3px); height: calc(var(--len) * var(--h) - 6px); display: flex; align-items: center; gap: 12px; padding-inline: 18px 14px; border: 1px solid #424242; border-radius: 13px; background: #232323; font-size: 15px; overflow: hidden; box-shadow: 0 16px 30px -18px #000; }
      .block::before { content: ''; position: absolute; inset-inline-start: 6px; top: 8px; bottom: 8px; width: 3px; border-radius: 3px; background: #d4d4d4; } .block b { font-weight: 500; white-space: nowrap; } .block i { font-style: normal; font-size: 13px; color: #a3a3a3; } .block img { width: 22px; height: 22px; }
      .live::before { background: #4ade80; } .other { inset-inline: 10px 20%; background: #1b1b1b; } .other::before { display: none; } .hold { inset-inline: 68% 0; background: repeating-linear-gradient(-45deg, #1d1d1d 0 7px, #252525 7px 14px); } .hold::before { display: none; } .hold b { color: #c9c9c9; }
      .faces { display: flex; margin-inline-start: auto; } .faces > * + * { margin-inline-start: -7px; } .faces > * { box-shadow: 0 0 0 2px #232323; }
      .now { position: absolute; inset-inline: var(--gut) 0; top: calc(var(--top) + 1.17 * var(--h)); height: 1.5px; background: #ef4444; } .now span { position: absolute; inset-inline-end: calc(100% - 4px); top: 50%; translate: 0 -50%; padding: 3px 9px; border-radius: 99px; background: #ef4444; color: #fff; font-size: 12.5px; font-weight: 600; white-space: nowrap; }
      .scene::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#14141400 84%, #141414); }
      @container art (max-width: 500px) { .scene { --gut: 84px; } .hour { inset-inline-start: 18px; } .hour::after { inset-inline-start: 66px; } .day { inset-inline-end: 16px; } .block { inset-inline: 6px 0; font-size: 13.5px; gap: 9px; } .hold { display: none; } .block i { display: none; } .faces > :nth-child(3) { display: none; } .block img { width: 18px; height: 18px; } }`,
  },

  // Steps: a guest picks a day, then a time, and it is booked.
  booking_links: {
    phone: 440,
    async parts(ctx) {
      const k = await kit(ctx);
      await ctx.page.goto(new URL('/book/khalid-intro', ctx.page.url()).href, { waitUntil: 'domcontentloaded' });
      const pick = ctx.page.getByText(ctx.t('اختر يومًا', 'Pick a day'), { exact: true });
      await pick.waitFor();
      return { ...k, month: await pick.evaluate(node => { const copy = node.parentElement.cloneNode(true); copy.firstElementChild.remove(); return copy.outerHTML; }) };
    },
    html: (k, t) => `<div class="month">${k.month}</div>
      <div class="times"><small>${t('الأحد، 22 نوفمبر', 'Sunday 22 November')}</small>${[t('11:30 ص', '11:30'), t('12:00 م', '12:00'), t('2:00 م', '14:00')].map((time, i) => `<span class="${i === 1 ? 'pick' : ''}">${time}</span>`).join('')}</div>
      <div class="done"><svg viewBox="0 0 24 24" width="40" height="40"><circle cx="12" cy="12" r="12" fill="#22c55e"/><path d="M7 12.4l3.4 3.3L17 9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>${t('حُجز الموعد', 'Booked')}</b><i>${t('مكالمة تعارف مع خالد، 30 دقيقة', 'Intro call with Khalid, 30 minutes')}</i></div>${k.face.u1}</div>`,
    css: `${KIT}
      .month { position: absolute; inset-inline-start: 44px; top: 34px; width: 330px; } .month > div { background: #191919 !important; border-color: #333 !important; border-radius: 20px !important; padding: 16px !important; }
      .times { position: absolute; inset-inline-start: 388px; top: 62px; width: 184px; display: flex; flex-direction: column; gap: 9px; padding: 15px; border: 1px solid #454545; border-radius: 20px; background: #202020; box-shadow: 0 30px 60px -16px #000; }
      .times small { font-size: 13px; color: #a3a3a3; text-align: center; } .times span { height: 38px; display: grid; place-items: center; border: 1px solid #3d3d3d; border-radius: 11px; font-size: 14.5px; font-variant-numeric: tabular-nums; } .times .pick { background: #fff; color: #000; font-weight: 600; border-color: #fff; }
      .done { position: absolute; inset-inline-end: 40px; top: 276px; display: flex; align-items: center; gap: 14px; padding: 16px 18px; border: 1px solid #525252; border-radius: 20px; background: #272727; box-shadow: 0 34px 60px -14px #000; } .done b { display: block; font-size: 17px; font-weight: 600; } .done i { font-style: normal; font-size: 13.5px; color: #b5b5b5; white-space: nowrap; } .done .face { margin-inline-start: 8px; }
      @container art (max-width: 500px) { .month { inset-inline-start: 18px; top: 22px; width: 272px; } .times { inset-inline: auto 18px; top: 158px; width: 136px; padding: 11px; gap: 7px; } .times span { height: 36px; } .times small { font-size: 11.5px; white-space: nowrap; } .month [role="columnheader"], .month th, .month .grid > span { font-size: 9.5px !important; } .done { inset-inline: 18px; top: 350px; padding: 13px 14px; gap: 11px; } .done .face { display: none; } .done i { font-size: 13px; } }`,
  },

  // Fan: docs held like a hand of cards.
  docs: {
    html: (p, t) => {
      const pages = [
        ['💡', t('أفكار للربع القادم', 'Ideas for next quarter')],
        ['🗓️', t('محضر: تخطيط دورة العمل 18', 'Sprint 18 planning notes')],
        ['📱', t('مواصفات: تسجيل الدخول بالجوال', 'Mobile sign-in spec')],
        ['📘', t('دليل الموظفين', 'Employee handbook')],
        ['🧭', t('كيف نعمل', 'How we work')],
      ];
      const main = `<h6>${t('المشكلة', 'Problem')}</h6><p>${t('يترك 30% من العملاء التطبيق عند رمز التحقق، لأن الرسالة تتأخر أو لا تصل.', '30% of customers leave at verification because the code is late or never arrives.')}</p><h6>${t('المقترح', 'Proposal')}</h6><ul><li class="ok">${t('إرسال الرمز عبر واتساب', 'Send the code by WhatsApp')}</li><li class="ok">${t('الدخول بالبصمة', 'Fingerprint sign-in')}</li><li>${t('إعادة الإرسال بعد 30 ثانية', 'Resend after 30 seconds')}</li></ul>`;
      return pages.map(([mark, title], i) => `<div class="sheet" style="--i:${i - 2};--z:${5 - Math.abs(i - 2)}"><span>${mark}</span><b>${title}</b>${i === 2 ? main : '<hr><hr><hr><hr><hr>'}</div>`).join('');
    },
    css: `
      .sheet { position: absolute; left: 50%; top: 58px; width: 236px; height: 400px; margin-left: -118px; padding: 20px; z-index: var(--z); transform-origin: 50% 620px; rotate: calc(var(--i) * var(--s) * 13deg); border: 1px solid #3a3a3a; border-radius: 18px; background: #1b1b1b; box-shadow: 0 20px 50px -14px #000; font-size: 13.5px; line-height: 1.65; color: #b0b0b0; }
      .sheet > span { display: block; font-size: 25px; line-height: 1.2; margin-bottom: 9px; } .sheet b { display: block; margin-bottom: 9px; font-size: 16.5px; line-height: 1.4; font-weight: 600; color: #fff; }
      .sheet[style*="--i:-"] { padding-inline-end: 124px; font-size: 12px; } .sheet[style*="--i:1"], .sheet[style*="--i:2"] { padding-inline-start: 122px; padding-inline-end: 12px; font-size: 12px; } .sheet:not([style*="--i:0"]) b { font-size: 14px; }
      .sheet[style*="--i:0"] { top: 40px; background: #242424; border-color: #505050; } .sheet hr { height: 6px; margin: 11px 0; border: 0; border-radius: 6px; background: #363636; } .sheet hr:nth-of-type(3n) { width: 70%; } .sheet h6 { margin: 10px 0 3px; font-size: 13px; font-weight: 600; color: #e5e5e5; }
      .sheet li { position: relative; padding-inline-start: 23px; } .sheet li::before { content: ''; position: absolute; inset-inline-start: 0; top: 5px; width: 14px; height: 14px; border: 1.5px solid #6b6b6b; border-radius: 4px; } .sheet .ok::before { background: #fff; border-color: #fff; } .sheet .ok::after { content: ''; position: absolute; inset-inline-start: 5px; top: 7px; width: 4px; height: 8px; border: solid #000; border-width: 0 1.75px 1.75px 0; rotate: 42deg; }
      .scene::after { content: ''; position: absolute; z-index: 9; inset: 0; background: linear-gradient(#14141400 72%, #141414); }
      @container art (max-width: 500px) { .sheet { width: 214px; margin-left: -107px; rotate: calc(var(--i) * var(--s) * 9deg); } .sheet:not([style*="--i:0"]) { font-size: 11px; } .sheet:not([style*="--i:0"]) b { display: none; } .sheet[style*="--i:-"] { padding-inline: 14px 118px; } .sheet[style*="--i:1"], .sheet[style*="--i:2"] { padding-inline: 126px 10px; } }`,
  },

  // Folder: files rising out of one folder.
  files: {
    async parts(ctx) {
      await ctx.visit('/data');
      const folder = ctx.page.locator('.library-folder', { hasText: ctx.t('ملفات الإطلاق', 'Launch assets') }).first();
      return folder.evaluate(node => { const art = [...node.querySelectorAll('.library-folder-art > svg')]; return { back: art[0].outerHTML, front: art.at(-1).outerHTML }; });
    },
    html: (p, t) => {
      const shot = `<div class="thumb photo"><i></i><i></i><i></i></div>`, sheet = `<div class="thumb grid">${'<i></i>'.repeat(20)}</div>`, text = `<div class="thumb text">${'<i></i>'.repeat(7)}</div>`, film = '<div class="thumb film"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M8 5.5v13l11-6.5z" fill="#fff"/></svg></div>';
      const files = [[sheet, 'XLSX'], [text, 'PDF'], [shot, 'PNG'], [film, 'MP4']];
      return `<div class="folder"><div class="back">${p.back}</div>${files.map(([thumb, name], i) => `<div class="file" style="--i:${i}">${thumb}<span>${name}</span></div>`).join('')}<div class="front">${p.front}<b>${t('ملفات الإطلاق', 'Launch assets')}</b><em>${t('4 ملفات', '4 files')}</em></div></div>`;
    },
    css: `
      .folder { --fw: 320px; position: absolute; left: 50%; top: 82px; width: var(--fw); height: calc(var(--fw) * 264 / 236); margin-left: calc(var(--fw) / -2); } .back, .front { position: absolute; inset: 0; } .folder svg.library-folder-back, .folder svg.library-folder-front { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; } .back svg { filter: brightness(1.3); } .front { z-index: 4; } .front svg { filter: brightness(1.35) drop-shadow(0 -8px 14px #0008); }
      .front b { position: absolute; inset-inline-start: 26px; top: 58%; z-index: 5; font-size: 20px; font-weight: 600; } .front em { position: absolute; inset-inline-start: 26px; top: 67%; z-index: 5; font-style: normal; font-size: 14px; color: #b5b5b5; }
      .file { position: absolute; z-index: 2; left: 50%; top: -34px; width: 168px; margin-left: -84px; display: flex; flex-direction: column-reverse; rotate: calc((var(--i) - 1.5) * var(--s) * 19deg); transform-origin: 50% 330px; padding: 10px 8px 8px; border: 1px solid #4b4b4b; border-radius: 15px; background: #282828; box-shadow: 0 16px 34px -12px #000; }
      .file span { display: block; margin: 0 5px 9px; font-size: 12.5px; font-weight: 600; letter-spacing: .03em; color: #d4d4d4; }
      .thumb { height: 190px; border-radius: 9px; overflow: hidden; background: #151515; } .text { background: #f2f2f2; padding: 15px 14px; display: flex; flex-direction: column; gap: 8px; } .text i { height: 4px; border-radius: 4px; background: #c4c4c4; } .text i:first-child { width: 55%; height: 8px; background: #333; } .text i:nth-child(4) { width: 80%; } .text i:last-child { width: 62%; }
      .grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 1px; background: #3a3a3a; } .grid i { background: #1c1c1c; } .grid i:nth-child(-n+4) { background: #1f5f3a; } .grid i:nth-child(11), .grid i:nth-child(8) { background: #2b2b2b; }
      .photo { display: flex; justify-content: center; align-items: flex-end; gap: 7px; padding-top: 20px; background: linear-gradient(140deg, #b4552d, #5b2a4f); } .photo i { width: 40px; height: 130px; border: 2px solid #0c0c0c; border-bottom: 0; border-radius: 8px 8px 0 0; background: linear-gradient(#fff 22%, #e4e4e4 22%); } .photo i:nth-child(2) { height: 152px; background: linear-gradient(#222 30%, #333 30%); }
      .film { display: grid; place-items: center; background: radial-gradient(circle at 30% 20%, #4b4b4b, #161616); }
      .film svg { rotate: calc(var(--s) * -28deg); }
      .scene::after { content: ''; position: absolute; z-index: 9; inset: auto 0 0; height: 46px; background: linear-gradient(#14141400, #141414); }
      @container art (max-width: 500px) { .folder { --fw: 262px; top: 112px; } .front b { font-size: 17px; } .file { width: 126px; margin-left: -63px; top: -28px; rotate: calc((var(--i) - 1.5) * var(--s) * 17deg); transform-origin: 50% 300px; } .thumb { height: 150px; } .photo i { width: 26px; } .text { gap: 6px; padding: 11px; } }`,
  },

  // Path: a pull request on its way to a finished task.
  engineering: {
    phone: 440,
    async parts(ctx) {
      const k = await kit(ctx);
      await ctx.visit('/engineering/pulls');
      const pull = ctx.page.locator('main tr', { hasText: 'madar-api#217' }).first();
      return { ...k, pull: await pull.locator('td > div').first().evaluate(node => { const copy = node.cloneNode(true); copy.querySelector('span.rounded-full')?.remove(); return copy.outerHTML; }) };
    },
    html: (k, t) => {
      const check = '<path d="M7 12.4l3.4 3.3L17 9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
      const merge = '<g fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="7" cy="5.5" r="2.3"/><circle cx="7" cy="18.5" r="2.3"/><circle cx="17" cy="13" r="2.3"/><path d="M7 7.8v8.4M7 8c.5 3.3 3.5 5 7.7 5"/></g>';
      const stop = (cls, art, label, note) => `<div class="stop ${cls}"><svg viewBox="0 0 24 24" width="26" height="26">${art}</svg><b>${label}</b><i>${note}</i></div>`;
      return `<svg class="road wide" viewBox="0 0 744 400"><path d="M120 92 H 600 Q 664 92 664 146 T 600 200 H 144 Q 80 200 80 254 T 144 308 H 420" fill="none" stroke="#3a3a3a" stroke-width="10" stroke-linecap="round"/><path d="M120 92 H 600 Q 664 92 664 146 T 600 200 H 144 Q 80 200 80 254 T 144 308 H 420" fill="none" stroke="#8a8a8a" stroke-width="1.5" stroke-dasharray="1 9" stroke-linecap="round"/></svg>
        <div class="pr">${k.pull}</div>${stop('s1', check, t('نجحت الفحوص', 'Checks passed'), t('7 من 7', '7 of 7'))}${stop('s2', check, t('وافق خالد', 'Khalid approved'), t('مراجعة واحدة', '1 review'))}${stop('s3', merge, t('دُمج', 'Merged'), 'main')}
        <div class="fin"><svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="11" fill="#22c55e"/><path d="M7 12.4l3.4 3.3L17 9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${t('إصلاح بطء تحميل قائمة الشحنات', 'Fix slow loading of shipments list')}</b><i>APP-145</i></div>`;
    },
    css: `
      .road { position: absolute; inset: 0; scale: var(--s) 1; }
      .pr { position: absolute; inset-inline-start: 48px; top: 92px; translate: 0 -50%; padding: 13px 20px 13px 16px; border: 1px solid #454545; border-radius: 15px; background: #1f1f1f; zoom: 1.12; top: 82px; inset-inline-start: 42px; }
      .stop { position: absolute; display: flex; align-items: center; gap: 10px; translate: 0 -50%; padding: 9px; padding-inline-end: 18px; border-radius: 99px; background: #262626; border: 1px solid #454545; white-space: nowrap; font-size: 14.5px; } .stop svg { padding: 3px; border-radius: 50%; background: #16a34a; color: #fff; width: 30px; height: 30px; } .stop b { font-weight: 500; } .stop i { font-style: normal; font-size: 13px; color: #a3a3a3; }
      .s1 { inset-inline-end: 128px; top: 200px; } .s2 { inset-inline-start: 128px; top: 200px; } .s3 { inset-inline-start: 104px; top: 308px; } .s3 svg { background: #7c3aed; }
      .fin { position: absolute; inset-inline-end: 48px; top: 308px; translate: 0 -50%; display: flex; align-items: center; gap: 12px; height: 62px; padding-inline: 18px; border: 1px solid #525252; border-radius: 16px; background: #242424; box-shadow: 0 24px 50px -16px #000; font-size: 15px; white-space: nowrap; } .fin b { font-weight: 500; } .fin i { font-style: normal; font-size: 13px; color: #a3a3a3; }
      @container art (max-width: 500px) { .wide { display: none; } .scene::before { content: ''; position: absolute; inset-inline-start: 62px; top: 70px; bottom: 70px; width: 9px; border-radius: 9px; background: #333; } .pr { inset-inline: 18px; top: 58px; zoom: 1; } .stop { inset-inline: 44px auto; } .s1 { top: 146px; } .s2 { top: 218px; } .s3 { top: 290px; } .fin { inset-inline: 18px; top: 378px; padding-inline: 15px; font-size: 13.5px; gap: 9px; } .fin b { flex: 1; overflow: hidden; text-overflow: ellipsis; } }`,
  },

  // Steps: what AI did by itself, and the one step it stops at.
  ai_request: {
    phone: 450,
    parts: kit,
    html: (k, t) => `<div class="asked">${t('اشكر هشاماً على ملاحظاته، واقترح عليه موعداً يوم الأحد', 'Thank Hisham for the notes and suggest a time on Sunday')}</div>
      <div class="steps"><span class="ai big">${k.ai}</span><ol><li>${t('قرأ رسالة هشام', 'Read Hisham’s email')}</li><li>${t('وجد وقتاً مناسباً: الأحد 11:00 ص', 'Found a free time: Sunday 11:00')}</li><li>${t('كتب الرد', 'Wrote the reply')}</li></ol></div>
      <div class="gate"><div><b>${t('إرسال البريد إلى هشام البلوي', 'Send the email to Hisham Al-Balawi')}</b><i>${t('بانتظار موافقتك', 'Waiting for your approval')}</i></div><span class="no">${t('رفض', 'Reject')}</span><span class="yes">${t('موافقة', 'Approve')}</span></div>`,
    css: `${KIT}
      .asked { position: absolute; inset-inline-end: 72px; top: 36px; padding: 13px 19px; border-radius: 20px; border-end-end-radius: 5px; background: #2b2b2b; font-size: 15.5px; }
      .steps { position: absolute; inset-inline-start: 72px; top: 116px; display: flex; gap: 18px; } .big { zoom: 1.25; align-self: flex-start; }
      ol { position: relative; display: flex; flex-direction: column; gap: 17px; padding-top: 3px; font-size: 15.5px; color: #c4c4c4; } li { position: relative; padding-inline-start: 34px; line-height: 24px; } li::before { content: ''; position: absolute; inset-inline-start: 0; top: 1px; width: 21px; height: 21px; border-radius: 50%; background: #2f2f2f; } li::after { content: ''; position: absolute; inset-inline-start: 8px; top: 6px; width: 5px; height: 9px; border: solid #4ade80; border-width: 0 2px 2px 0; rotate: 42deg; }
      ol::after { content: ''; position: absolute; inset-inline-start: 10px; top: 130px; height: 22px; border-inline-start: 1.5px dashed #6b6b6b; }
      .gate { position: absolute; inset-inline: 72px; top: 276px; display: flex; align-items: center; gap: 10px; padding: 18px 20px; border: 1px solid #8a6416; border-radius: 20px; background: #221d12; box-shadow: 0 0 0 7px #eab3080f, 0 34px 60px -20px #000; } .gate div { flex: 1; } .gate b { display: block; font-size: 16.5px; font-weight: 600; } .gate i { font-style: normal; font-size: 13.5px; color: #eab94d; } .gate span { padding: 9px 20px; border-radius: 11px; font-size: 14.5px; font-weight: 500; white-space: nowrap; } .no { border: 1px solid #4d4636; } .yes { background: #fff; color: #000; }
      @container art (max-width: 500px) { .asked { inset-inline: 54px 18px; top: 26px; font-size: 14px; line-height: 1.55; padding: 11px 15px; } .steps { inset-inline: 18px; top: 122px; gap: 12px; } ol { font-size: 14px; } .big { zoom: 1; } .gate { inset-inline: 18px; top: 284px; flex-wrap: wrap; padding: 16px; } .gate div { flex: 1 0 100%; margin-bottom: 6px; } .gate b { font-size: 15px; } .gate span { flex: 1; text-align: center; } }`,
  },

  // Close-up: the message box, with ideas floating around it.
  ai_chats: {
    phone: 440,
    async parts(ctx) {
      await ctx.visit('/ai');
      const main = ctx.page.locator('main');
      const box = await main.locator('.composer-card').first().evaluate((node, text) => { const copy = node.cloneNode(true); copy.querySelector('textarea').remove(); const ghost = copy.querySelector('.mention-text'); ghost.className = 'typed'; ghost.textContent = text; copy.querySelectorAll('input').forEach(el => el.remove()); return copy.outerHTML; }, ctx.t('جهّز لي ملخصاً لاجتماع «أرامكس الخليج»', 'Prepare a brief for the Aramex meeting'));
      const ideas = await main.locator('button:has(svg)').evaluateAll(all => all.filter(node => /[?؟]|أنشئ|لخّص|What shipped|Create a task/.test(node.innerText)).map(node => node.innerHTML));
      return { box, ideas };
    },
    html: p => `${p.ideas.map((idea, i) => `<span class="idea" style="--i:${i}" data-i="${i}">${idea}</span>`).join('')}<div class="type">${p.box}</div>`,
    css: `
      .type { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 540px; } .type .composer-card { background: #1f1f1f !important; border-color: #4c4c4c !important; border-radius: 24px !important; padding: 10px !important; box-shadow: 0 40px 70px -20px #000, 0 0 0 9px #ffffff08 !important; }
      .typed { position: static; padding: 12px 12px 26px; font-size: 19px; line-height: 1.55; } .typed::after { content: ''; display: inline-block; width: 2px; height: 21px; margin-inline-start: 3px; vertical-align: -4px; background: #fff; }
      .type button svg { scale: 1.2; } .type button:last-of-type { opacity: 1 !important; }
      .idea { position: absolute; display: flex; align-items: center; gap: 9px; height: 42px; padding-inline: 16px; border: 1px solid #343434; border-radius: 99px; background: #1a1a1a; font-size: 13.5px; color: #c4c4c4; white-space: nowrap; } .idea * { font-size: 13.5px !important; }
      .idea[data-i="0"] { inset-inline-start: 30px; top: 42px; rotate: calc(var(--s) * -4deg); } .idea[data-i="1"] { inset-inline-end: 26px; top: 64px; rotate: calc(var(--s) * 4deg); } .idea[data-i="2"] { inset-inline-start: 54px; top: 322px; rotate: calc(var(--s) * 3deg); } .idea[data-i="3"] { inset-inline-end: 62px; top: 314px; rotate: calc(var(--s) * -3deg); }
      @container art (max-width: 500px) { .type { width: 314px; } .typed { font-size: 16px; padding: 8px 8px 18px; } .idea { height: 36px; padding-inline: 12px; gap: 7px; } .idea * { font-size: 11.5px !important; } .idea[data-i="0"] { inset-inline-start: 14px; top: 28px; } .idea[data-i="1"] { inset-inline-end: 14px; top: 84px; } .idea[data-i="2"] { inset-inline-start: 14px; top: 322px; } .idea[data-i="3"] { inset-inline-end: 18px; top: 376px; } }`,
  },

  // Terminal: a request typed elsewhere, and the task it makes in Deer.
  mcp: {
    async parts(ctx) {
      const k = await kit(ctx);
      await ctx.visit('/tasks');
      return { ...k, task: await taskCard(rowOf(ctx, ctx.t('إعداد خطة الإطلاق التجريبي', 'Prepare beta launch plan')), { subject: ctx.t('إصلاح رسالة خطأ رمز التحقق', 'Fix the sign-in code error'), id: 'APP-152' }) };
    },
    html: (k, t) => `<div class="term"><div dir="ltr"><div class="bar"><i></i><i></i><i></i><span>Claude Code</span></div>
      <pre><u>$</u> claude mcp add --transport http deer …
<s>Added HTTP MCP server deer</s>

<u>&gt;</u> <bdi style="font-family:${t('var(--mn-font-sans)', 'inherit')}">${t('أنشئ مهمة لإصلاح رسالة خطأ رمز التحقق', 'Create a task to fix the sign-in code error')}</bdi>

<em>●</em> deer <s>create task</s></pre></div></div>
      <div class="made2"><small><span class="ic">${k.icon['/settings/mcp']}</span>Claude Code<q>MCP</q></small>${k.task}</div>`,
    css: `${KIT}
      .term { position: absolute; inset-inline-start: 44px; top: 34px; width: 560px; height: 264px; border: 1px solid #343434; border-radius: 16px; background: #0a0a0a; overflow: hidden; } .bar { height: 38px; display: flex; align-items: center; gap: 7px; padding-inline: 15px; background: #191919; } .bar i { width: 11px; height: 11px; border-radius: 50%; background: #3d3d3d; } .bar span { margin-inline-start: 8px; font-size: 12.5px; color: #8f8f8f; }
      pre { padding: 18px 20px; font: 400 14.5px/1.75 "Geist Mono", ui-monospace, "DejaVu Sans Mono", monospace; color: #ededed; text-align: left; white-space: pre-wrap; } u { text-decoration: none; color: #7a7a7a; } s { text-decoration: none; color: #7f7f7f; } em { font-style: normal; color: #4ade80; }
      .made2 { position: absolute; inset-inline-end: 40px; top: 262px; width: 400px; padding: 12px 8px 8px; border: 1px solid #505050; border-radius: 18px; background: #242424; box-shadow: 0 34px 60px -14px #000; } .made2 small { display: flex; align-items: center; gap: 8px; padding-inline: 9px; font-size: 13px; color: #c4c4c4; } .made2 .ic { zoom: .8; } .made2 q { quotes: none; padding: 1px 8px; border-radius: 99px; background: #2e1d4a; color: #c9a7ff; font-size: 11.5px; }
      .made2 button { border: 0 !important; height: 50px; padding-inline: 10px; font-size: 15px; }
      @container art (max-width: 500px) { .term { inset-inline: 18px; width: auto; top: 24px; height: 270px; } pre { font-size: 12.5px; padding: 14px; } .made2 { inset-inline: 30px 14px; width: auto; top: 272px; } #docs-art .made2 button > :nth-child(n+3) { display: none !important; } }`,
  },

  // Stairs: each role stands one step higher than the last.
  members: {
    parts: kit,
    html: (k, t) => [
      [['u9'], t('ضيف', 'Guest'), t('يقرأ المحادثات والمهام', 'Reads chats and tasks')], [['u4', 'u5', 'u7'], t('عضو', 'Member'), t('يعمل مع الفريق كل يوم', 'Works with the team')],
      [['u2', 'u3'], t('مشرف', 'Admin'), t('يدير الأعضاء والإعدادات', 'Manages people and settings')], [['u1'], t('مالك', 'Owner'), t('يقرر كل شيء', 'Decides everything')],
    ].map(([who, role, can], i) => `<div class="stair" style="--i:${i}"><span class="crew">${who.map(id => k.face[id]).join('')}</span><b>${role}</b><i>${can}</i></div>`).join(''),
    css: `${KIT}
      .stair { position: absolute; bottom: 0; inset-inline-start: calc(40px + var(--i) * 166px); width: 166px; height: calc(134px + var(--i) * 58px); padding: 18px 16px; border: 1px solid #3a3a3a; border-bottom: 0; border-inline-end: 0; border-start-start-radius: 16px; background: linear-gradient(hsl(0 0% calc(11% + var(--i) * 2.2%)), #161616); } .stair:last-child { border-inline-end: 1px solid #3a3a3a; border-start-end-radius: 16px; }
      .stair b { display: block; font-size: 18px; font-weight: 600; } .stair i { display: block; margin-top: 5px; font-style: normal; font-size: 13px; line-height: 1.5; color: #a3a3a3; }
      .crew { position: absolute; inset-inline-start: 14px; bottom: calc(100% + 1px); display: flex; gap: 5px; } .crew .face { zoom: 1.5; border-radius: 7px 7px 0 0; } .stair:last-child .crew .face { zoom: 2; }
      .scene::after { content: ''; position: absolute; inset: auto 0 0; height: 60px; background: linear-gradient(#14141400, #141414); }
      @container art (max-width: 500px) { .stair { inset-inline-start: calc(15px + var(--i) * 80px); width: 80px; padding: 13px 9px; height: calc(146px + var(--i) * 54px); } .stair b { font-size: 15px; } .stair i { font-size: 11.5px; } .crew { inset-inline-start: 7px; gap: 2px; } .crew .face { zoom: .88; } .stair:last-child .crew .face { zoom: 1.6; } }`,
  },

  // Lanes: who did what across one morning.
  audit_log: {
    phone: 430,
    parts: kit,
    html: (k, t) => {
      const lanes = [
        [`<span class="ic">${k.icon['/hr']}</span>`, t('أشخاص', 'People'), [[7.5], [7.97], [10.32], [10.77]]],
        [`<span class="ai">${k.ai}</span>`, 'AI', [[8.67, 'wait'], [9.95, 'pick']]],
        [`<span class="ic">${k.icon['/settings/mcp']}</span>`, 'MCP', [[7.4, 'no'], [9.2], [10.57]]],
        [`<span class="ic">${k.auto}</span>`, t('أتمتة', 'Automation'), [[8.1], [9.42], [10.27]]],
      ];
      return `${[7, 8, 9, 10, 11].map(h => `<span class="tick" style="--t:${h}">${t(`${h} ص`, `${h}:00`)}</span>`).join('')}${lanes.map(([mark, name, dots], i) => `<div class="lane l${i}" style="--i:${i}"><span class="name">${mark}<b>${name}</b></span><div class="rail">${dots.map(([at, kind = '']) => `<i class="${kind}" style="--t:${at}"></i>`).join('')}</div></div>`).join('')}
        <div class="tip"><small>AI<span>${t('9:57 ص', '9:57')}</span></small><b>${t('أنشأ مهمة «كتابة نصوص شاشات الترحيب»', 'Created “Write onboarding screen copy”')}</b><em>${t('نجح', 'Success')}</em></div>`;
    },
    css: `${KIT}
      .scene { --gut: 176px; --end: 52px; --w: calc(744px - var(--gut) - var(--end)); --row: 76px; --y: 88px; } .l3 { margin-top: 26px; }
      .tick { position: absolute; top: 24px; inset-inline-start: calc(var(--gut) + (var(--t) - 7) / 4 * var(--w)); font-size: 12.5px; color: #8f8f8f; } .tick::after { content: ''; position: absolute; inset-inline-start: 0; top: 28px; width: 1px; height: 340px; background: #262626; }
      .lane { position: absolute; inset-inline: 0; top: calc(var(--y) + var(--i) * var(--row)); height: 0; } .name { position: absolute; inset-inline-start: 36px; translate: 0 -50%; display: flex; align-items: center; gap: 10px; font-size: 14.5px; } .name b { font-weight: 500; white-space: nowrap; }
      .rail { position: absolute; inset-inline: var(--gut) 0; height: 1.25px; background: #444; } .rail i { position: absolute; inset-inline-start: calc((var(--t) - 7) / 4 * var(--w)); top: 50%; width: 15px; height: 15px; margin: -7.5px; border-radius: 50%; background: #d4d4d4; box-shadow: 0 0 0 5px #141414; }
      .rail .wait { background: #eab308; } .rail .no { background: #ef4444; } .rail .pick { width: 21px; height: 21px; margin: -10.5px; background: #fff; box-shadow: 0 0 0 4px #141414, 0 0 0 5.5px #fff; }
      .tip { position: absolute; z-index: 3; inset-inline-start: calc(var(--gut) + 2.95 / 4 * var(--w) - 190px); top: calc(var(--y) + var(--row) + 28px); width: 350px; padding: 13px 17px; border: 1px solid #555; border-radius: 16px; background: #282828; box-shadow: 0 30px 50px -10px #000; } .tip::before { content: ''; position: absolute; inset-inline-start: 183px; top: -7px; width: 13px; height: 13px; rotate: 45deg; border: solid #555; border-width: 1px 0 0 1px; background: #282828; }
      .tip small { display: flex; gap: 8px; font-size: 13px; color: #b5b5b5; } .tip small span { margin-inline-start: auto; } .tip b { display: block; margin: 5px 0 9px; font-size: 15px; font-weight: 600; line-height: 1.45; } .tip em { display: inline-block; padding: 2px 10px; border-radius: 99px; background: #0f2e1b; color: #4ade80; font-style: normal; font-size: 12.5px; }
      @container art (max-width: 500px) { .scene { --gut: 66px; --end: 34px; --w: calc(350px - var(--gut) - var(--end)); } .name { inset-inline-start: 18px; } .name b { display: none; } .tip { inset-inline: auto 16px; width: 262px; } .tip::before { inset-inline-start: auto; inset-inline-end: calc(18px + 1.05 / 4 * var(--w) - 7px); } .l3 { margin-top: 44px; } .tick::after { height: 400px; } .rail i { width: 12px; height: 12px; margin: -6px; } .tick { font-size: 11.5px; } }`,
  },
};

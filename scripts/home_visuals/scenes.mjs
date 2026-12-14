// All coordinates run from the reading edge. Mirror the camera for Arabic,
// leaving the direction of the demo's own controls and text untouched.
export function makeScenes({ parts: s, locale }) {
  const sign = locale === 'ar' ? -1 : 1;
  const scenes = {};
  const wrap = (classes, content) => '<div class="' + classes + '">' + content + '</div>';
  const read = html => {
    const template = document.createElement('template');
    template.innerHTML = html;
    return template.content.firstElementChild;
  };
  function place(classes, html, x, y, width, scale = 1, roll = 0, pitch = 0, yaw = 0) {
    const style = 'inset-inline-start:' + x + 'px;top:' + y + 'px;width:' + width +
      'px;transform:perspective(2600px) rotateX(' + pitch + 'deg) rotateY(' + sign * yaw +
      'deg) rotateZ(' + sign * roll + 'deg) scale(' + scale + ')';
    return '<div class="plate ' + classes + '" style="' + style + '">' + html + '</div>';
  }
  const scene = (key, html, width = 640, height = 400) => {
    scenes[key] = { width, height, html: wrap('scene', html) };
  };
  const stage = (key, html) => scene(key, html, 1200, 750);
  function table(source, columns, limit, start = 0) {
    const list = read(source);
    list.querySelectorAll('colgroup').forEach(node => node.remove());
    for (const row of [...list.rows]) {
      for (const cell of [...row.cells].reverse()) {
        if (!columns.includes(cell.cellIndex + 1)) cell.remove();
      }
    }
    [...list.tBodies[0].rows].forEach((row, i) => {
      if (i < start || i >= start + limit) row.remove();
    });
    return list.outerHTML;
  }

  // Hero. Give the task board room, and bring the actual AI receipt forward.
  const tasks = read(s.tasks);
  tasks.querySelector('section').remove();
  const reply = read(s.created);
  for (const child of [...reply.children]) {
    if (!child.matches('header, .grid')) child.remove();
  }
  const workspace = wrap('paper sidebar', s.rail) + wrap('paper board', tasks.outerHTML);
  scene('hero',
    place('workspace deep', workspace, 76, 165, 1500, 1.10, -6, 15, -9) +
    place('paper question', s.request, 680, 355, 349, 1.54, -7, 12, -6) +
    place('paper answer', reply.outerHTML, 504, 474, 420, 1.63, -7, 12, -6),
    1440, 900);

  // Phones need the result at reading size, with fewer background columns.
  scene('hero_compact',
    place('workspace deep', wrap('paper board', tasks.outerHTML), 30, 72, 1200, 1.08, -6, 14, -10) +
    place('paper question', s.request, 156, 138, 340, 1.18, -5, 8, -5) +
    place('paper answer', reply.outerHTML, 60, 211, 420, 1.14, -5, 8, -5));

  // Getting started, three complete controls that remain legible in small cards.
  const invite = wrap('flexline', wrap('invite', s.invite));
  scene('invite', place('table-card', invite + table(s.members, [1, 3], 3), 67, 61, 405, 1.25));
  scene('knowledge',
    place('editor', '<img style="width:100%" src="data:image/png;base64,' + s.company + '">', 96, 40, 448));
  const project = read(s.project);
  project.children[4].remove();
  project.lastElementChild.querySelector('dd > button:last-child')?.remove();
  scene('project', place('project column', s.projectTitle + project.outerHTML, 96, 53, 352, 1.27));

  // The conversation, email and the action beside the open message.
  stage('conversation',
    place('conversation', wrap('title', s.chatTitle) + s.message1 + s.message3, 130, 100, 550, 1.69) +
    place('composer', s.compose, 146, 509, 532, 1.7));
  scene('email',
    place('mail', s.mailTitle + read(s.mail).querySelector('header').outerHTML, 52, 87, 430, 1.25) +
    place('paper', s.mailButtons, 166, 234, 270, 1.21));

  // A document library with a real page open over it.
  const page = read(s.docPage);
  page.querySelector('textarea')?.setAttribute('rows', '1');
  stage('writing',
    place('table-card soft', s.docNav + table(s.docs, [1, 2], 8), 66, 72, 525, 1.29) +
    place('paper soft writing', page.outerHTML + s.docBody, 480, 163, 480, 1.34));
  scene('recent', place('table-card', s.docNav + table(s.docs, [1, 2], 4), 45, 43, 444, 1.24));
  const deals = [...read(s.pipeline).querySelectorAll('section')].slice(0, 3);
  stage('pipeline', place('deals', deals.map(el => el.outerHTML).join(''), 52, 117, 888, 1.23));
  scene('companies', place('table-card', table(s.companies, [1, 2, 3], 4), 32, 58, 505, 1.14));
  scene('time_off', place('decision', s.leave, 53, 76, 382, 1.4));

  const sections = source => [...read(source).querySelectorAll('section')].map(el => el.outerHTML);
  const [attention, interviews, departments, , funnel] = sections(s.people);
  stage('people',
    place('tall soft', attention + interviews, 48, 70, 440, 1.4) +
    place('tall', departments + funnel, 720, 70, 303, 1.4));
  const [reviews, , chart, , repos] = sections(s.engineering);
  stage('engineering',
    place('tall soft', chart + repos, 243, 155, 602, 1.28, -7, 16, -7) +
    place('paper', reviews, 78, 381, 480, 1.46, -7, 16, -7));
  scene('audit', place('table-card', table(s.audit, [2, 3, 6], 4), 36, 61, 475, 1.2));

  // Keep the three separate responsive panels of the AI section.
  scenes.ai_library = { width: 530, height: 360, html:
    wrap('table-card document soft', s.docNav + table(s.docs, [1, 2], 5)) };
  for (const [key, message, height] of [['ai_question', s.message4, 110], ['ai_answer', s.message5, 200]]) {
    scenes[key] = { width: 408, height, html: wrap('flat conversation', message) };
  }

  // Show real client names, scopes and project fields without the rest of the settings page.
  scene('clients', place('table-card', table(s.mcp, [1, 3], 3), 49, 37, 538, 1.2), 744, 334);
  const rows = [...project.children];
  const link = wrap('project', '<dl>' + [rows[1], rows[2], rows[4]].map(row => row.outerHTML).join('') + '</dl>');
  scene('team',
    place('column team', s.projectTitle + link, 130, 42, 348, 1.4), 744, 334);
  return scenes;
}

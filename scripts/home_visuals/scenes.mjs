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
  scene('invite',
    place('paper table-card', invite + table(s.members, [1, 3], 3), 65, 85, 404, 1.21, -5, 12, -6));
  scene('knowledge',
    place('paper plain', '<img style="width:100%" src="data:image/png;base64,' + s.company + '">', 118, 72, 429, 1, -6, 15, -6));
  const project = read(s.project);
  project.children[4].remove();
  project.lastElementChild.querySelector('dd > button:last-child')?.remove();
  scene('project',
    place('paper soft distant', s.activity, 205, 46, 375, 1, 5, 10, 7) +
    place('paper project column', s.projectTitle + project.outerHTML, 71, 107, 366, 1.1, -6, 16, -6));

  // The conversation, email and the action beside the open message.
  stage('conversation',
    place('paper conversation soft', wrap('title', s.chatTitle) + s.message1 + s.message3, 89, 156, 536, 1.53, -7, 13, -8) +
    place('paper', s.compose, 340, 536, 488, 1.4, -7, 13, -8));
  scene('email',
    place('paper mail', s.mailTitle + read(s.mail).querySelector('header').outerHTML, 55, 139, 387, 1.21, -7, 13, -8) +
    place('paper', s.mailButtons, 224, 243, 265, 1.21, -7, 13, -8));

  // A document library with a real page open over it.
  const page = read(s.docPage);
  page.querySelector('textarea')?.setAttribute('rows', '1');
  stage('writing',
    place('paper table-card soft', s.docNav + table(s.docs, [1, 2], 8), 100, 95, 545, 1.29, 0, 0, 0) +
    place('paper soft writing', page.outerHTML + s.docBody, 490, 180, 450, 1.33, -5, 11, -4));
  scene('companies', place('paper table-card',
    table(s.companies, [1, 2, 3], 3), 43, 113, 485, 1.08, -7, 17, -7));
  scene('time_off',
    place('paper table-card soft distant', table(s.members, [1, 3], 3), 204, 49, 362, 1, 5, 15, 8) +
    place('floating', s.leave, 66, 126, 360, 1.32, -6, 14, -5));

  const sections = source => [...read(source).querySelectorAll('section')].map(el => el.outerHTML);
  const [attention, interviews, departments, , funnel] = sections(s.people);
  stage('people',
    place('paper tall soft', attention + interviews, 100, 152, 440, 1.36, -6, 12, -6) +
    place('paper tall', departments + funnel, 699, 186, 303, 1.35, -6, 12, -6));
  const [reviews, , chart, , repos] = sections(s.engineering);
  stage('engineering',
    place('paper tall soft', chart + repos, 243, 155, 602, 1.28, -7, 16, -7) +
    place('paper', reviews, 78, 381, 480, 1.46, -7, 16, -7));
  scene('audit', place('paper table-card', table(s.audit, [2, 3, 6], 4), 45, 111, 474, 1.1, -6, 13, -6));

  // Keep the three separate responsive panels of the AI section.
  scenes.ai_library = { width: 530, height: 360, html:
    wrap('table-card document soft', s.docNav + table(s.docs, [1, 2], 5)) };
  for (const [key, message, height] of [['ai_question', s.message4, 110], ['ai_answer', s.message5, 200]]) {
    scenes[key] = { width: 408, height, html: wrap('flat conversation', message) };
  }

  // Show real client names, scopes and project fields without the rest of the settings page.
  scene('clients', place('paper table-card', table(s.mcp, [1, 3], 3), 57, 63, 540, 1.15, -4, 12, -4), 744, 334);
  const rows = [...project.children];
  const link = wrap('project', '<dl>' + [rows[1], rows[2], rows[4]].map(row => row.outerHTML).join('') + '</dl>');
  scene('team',
    place('paper', s.projectTitle, 44, 111, 251, 1.12, -5, 8, -4) +
    place('paper', link, 333, 106, 304, 1.16, -5, 8, -4), 744, 334);
  return scenes;
}

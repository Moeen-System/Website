// All coordinates run from the reading edge. Mirror the camera for Arabic,
// leaving the direction of the demo's own controls and text untouched.
export function makeScenes({ parts: s, locale, products }) {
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

  if (products) {
    // Keep the same reading edge in both languages. Only context recedes.
    const tile = (key, html) => scene(key, html, 960, 600);
    const strip = (key, html) => scene(key, html, 1000, 440);
    const first = (html, selector) => read(html).querySelector(selector).outerHTML;
    const children = html => Array.from(read(html).children, el => el.outerHTML);
    const stack = (...items) => wrap('column', items.join(''));
    const dialog = (html, count) => {
      const form = read(html);
      form.removeAttribute('style');
      form.className = 'dialog';
      if (count) [...form.querySelector('form').children].slice(count).forEach(el => el.remove());
      return form.outerHTML;
    };
    const section = html => Array.from(read(html).querySelectorAll('section'), el => el.outerHTML);

    // The app sizes its charts once against the live viewport. Preserve all bars
    // and their labels when the chart moves to a narrower composition.
    function chartAtWidth(html) {
      const node = read(html);
      for (const chart of node.querySelectorAll('svg[role="img"][width][height]')) {
        chart.parentElement.style.height = 'auto';
        chart.setAttribute('viewBox', '0 0 ' + chart.getAttribute('width') + ' ' + chart.getAttribute('height'));
        chart.setAttribute('width', '100%');
        chart.setAttribute('height', 'auto');
      }
      return node.outerHTML;
    }

    // A full list, then the corresponding record at reading size.
    const record = read(s.record).querySelector('aside > div > div');
    const fields = record.children[0].outerHTML + record.children[1].outerHTML;
    stage('tasks_list',
      place('task-list soft', s.listTabs + s.list, 66, 148, 975, 1.01, -5, 8, -4) +
      place('paper task-fields', fields, 594, 208, 355, 1.31, -5, 8, -4));
    const month = read(s.calendar);
    // Keep the two weeks containing the launch and their weekday headings.
    const dates = month.querySelectorAll('.grid-cols-7')[1];
    [...dates.children].filter((_, i) => i < 14 || i >= 28).forEach(el => el.remove());
    tile('tasks_calendar', place('month', month.outerHTML, 55, 79, 884, .96));
    tile('tasks_detail', place('task-fields', fields, 80, 72, 385, 1.24) +
      place('paper', record.querySelectorAll('section')[1].outerHTML, 501, 185, 319, 1.18));

    // Large conversation, separate live huddle, then the channel's AI response.
    stage('chat_channel',
      place('conversation column', wrap('title', s.chatTitle) + s.message1 + s.message3 + s.compose, 118, 160, 604, 1.5) +
      place('paper slim', s.huddle, 357, 79, 526, 1.37));
    strip('chat_ai', place('conversation', s.message4, 67, 43, 512, 1.27) +
      place('conversation paper', s.message5, 204, 161, 583, 1.18));
    tile('chat_dm', place('conversation column', s.direct1 + s.direct2 + s.directCompose, 92, 80, 493, 1.56));

    const [properties, brief, activity] = children(s.summary);
    stage('team_summary',
      place('column project', s.projectTitle + s.projectTabs + properties + brief, 86, 77, 474, 1.14) +
      place('paper soft activity', activity, 655, 119, 390, 1.17));
    tile('team_tasks', place('task-list soft', stack(s.projectTitle, s.taskTabs, first(s.projectTasks, '[class*="@container/task-list"]')), 70, 69, 730, 1.13));
    strip('teams_list', place('table-card large', table(s.projects, [1, 2, 3, 4], 4), 64, 39, 694, 1.25));

    const files = read(s.files);
    const folders = [...files.children].slice(0, 2).map(el => el.outerHTML).join('');
    const documents = [...files.children].slice(2).map(el => el.outerHTML).join('');
    stage('storage_explorer',
      place('folders', stack(s.fileTabs, wrap('library-grid', folders)), 103, 123, 512, 1.24) +
      place('file-stack', documents, 736, 226, 236, 1.28));
    strip('storage_list', place('table-card', table(s.fileList, [1, 2, 3, 4], 5), 62, 53, 778, 1.13));

    const [live, upcoming] = children(s.agenda);
    stage('meetings_upcoming', place('column soft agenda', s.meetingTabs + live + upcoming, 95, 81, 695, 1.45));
    tile('meetings_new', place('agenda soft', upcoming, 65, 115, 524, 1.24) +
      place('paper', dialog(s.schedule, 2), 409, 60, 434, 1.08));

    const letter = read(s.letter);
    letter.querySelector('iframe')?.remove();
    letter.querySelector(':scope > div > button')?.remove();
    const note = letter.cloneNode(true);
    if (locale === 'en') {
      const body = note.querySelector('.whitespace-pre-wrap');
      // Focus on the three numbered requests in the customer email.
      for (const line of [...body.children]) if (!line.matches('div.flex')) line.remove();
    }
    stage('mail_read', place('column letter', s.subject + s.mailButtons + note.outerHTML + s.respond, 139, locale === 'ar' ? 185 : 121, 660, 1.39));
    tile('mail_totask', place('letter soft column', s.subject + s.mailButtons + letter.outerHTML, 58, 66, 475, 1.12) +
      place('paper', dialog(s.toTask), 382, 84, 502, .95));
    tile('arch_approval', place('approval', s.approval, 174, 80, 526, 1.16));

    const deals = section(s.pipeline);
    const lanes = deals.slice(0, 3).join('');
    stage('crm_board', place('deals', lanes, 77, 182, 898, 1.105, -5, 11, -3));
    tile('crm_record', place('deals soft', deals[0], 91, 106, 300, 1.19) +
      place('paper soft deal-record', s.deal, 428, 57, 396, 1.12));
    strip('crm_companies', place('table-card large', table(s.companies, [1, 2, 3], 4), 72, 39, 667, 1.28));

    const [attention, interviews, departments, , funnel] = section(s.people);
    stage('people_overview', place('tall soft', attention + interviews, 90, 97, 433, 1.38) +
      place('paper tall', departments + funnel, 690, 99, 342, 1.19));
    tile('people_leave', place('requests', s.requests, 75, 145, 572, 1.42));
    const [run, , chart] = children(s.payroll);
    tile('people_payroll', place('column', run + chartAtWidth(chart), 69, 110, 623, 1.32));
    const [reviews, , trend, , repos] = section(s.engineering);
    stage('eng_overview',
      place('tall soft', chartAtWidth(trend) + repos, 85, 113, 691, 1.39) +
      place('paper', reviews, 465, 409, 496, 1.27));

    // Documents and AI features retain their own text and native controls.
    stage('docs_recent', place('table-card soft large', stack(s.docNav, table(s.docs, [1, 2, 3], 9)), 84, 97, 734, 1.4));
    strip('skills', place('table-card large', table(s.skills, [1, 2, 3], 3), 68, 51, 689, 1.25));
    strip('library', place('table-card', stack(s.docNav,table(s.docs, [1, 2], 4)), 72, 43, 644, 1.32));
    const result = read(s.created);
    result.querySelectorAll(':scope > :not(header, .grid)').forEach(el => el.remove());
    tile('plan', place('question paper', s.request, 95, 104, 371, 1.6) +
      place('answer paper', result.outerHTML, 139, 232, 439, 1.63));
    strip('arch_mcp', place('endpoint', s.endpoint, 52, 62, 835, 1.07));
    strip('arch_audit', place('table-card', stack(s.metrics, table(s.audit, [2, 3, 6], 4)), 59, 41, 734, 1.2));
    return scenes;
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

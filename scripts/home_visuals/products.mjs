// Additional controls for the product pages. Only run against the local demo.
// Dialogs stay open for the capture. No invitation, approval or mail is sent.
export async function collectProducts({ page, visit, get, t, locale }) {
  const button = (ar, en) => page.locator('main').getByRole('button', { name: t(ar, en), exact: true }).first();
  const tab = (ar, en) => page.getByRole('tab', { name: t(ar, en), exact: true }).first();
  const section = 'main [data-page-section]';
  const content = 'main [data-page-content]';
  const tabs = 'main [data-page-toolbar]';
  await visit('/tasks');
  await page.getByRole('radio', { name: t('قائمة', 'List'), exact: true }).click();
  await get('list', page.locator(content + ' section').first().locator('..'));
  await get('listTabs', tabs);
  await page.getByRole('radio', { name: t('تقويم', 'Calendar'), exact: true }).first().click();
  await get('calendar', content);
  await page.getByRole('radio', { name: t('لوحة', 'Board'), exact: true }).click();
  await page.locator('main article').filter({ hasText: 'APP-144' }).first().click();
  await get('record', '[data-sheet-record="tasks:APP-144"]:visible');
  await page.keyboard.press('ControlOrMeta+j');
  const ai = page.locator('[data-sheet-view="ai"]:visible');
  const prompt = ai.getByRole('textbox');
  await prompt.fill(t('أرسل بريدًا إلى lama@alrajhi.example عن موعد الإطلاق', 'Email lama@alrajhi.example about the launch date'));
  await prompt.press('Enter');
  await ai.locator('[id^="approval-"]').first().waitFor();
  await get('approval', ai.getByRole('article', { name: 'AI', exact: true }).last());

  await visit('/chat?channel=c_product');
  await get('huddle', page.getByText(t('مكالمة جارية', 'Huddle in progress'), { exact: true }).first().locator('..'));
  await visit('/chat?channel=d_sara');
  await get('direct1', '[data-message-id="s1"]');
  await get('direct2', '[data-message-id="s2"]');
  await get('directCompose', content + ' form');

  await visit('/projects');
  await get('projects', 'main table');
  await visit('/projects/p_app');
  await get('summary', section);
  await get('projectTabs', tabs + ' > :first-child');
  await tab('المهام', 'Tasks').click();
  await page.getByText('APP-144', { exact: true }).first().waitFor();
  await get('taskTabs', tabs + ' > :first-child');
  await get('projectTasks', content);

  await visit('/data');
  const names = [t('خطة الإطلاق', 'Launch plan'), t('ملاحظات الفريق', 'Team notes'), t('متطلبات الشحن', 'Shipment requirements')];
  await page.locator('main input[type=file]:not([webkitdirectory])').setInputFiles(
    names.map(name => ({ name: name + '.md', mimeType: 'text/markdown', buffer: Buffer.from('# ' + name) }))
  );
  await page.getByText(names[2] + '.md', { exact: true }).first().waitFor();
  await get('files', '.library-grid');
  await get('fileTabs', tabs + ' > :first-child');
  await tab('قائمة', 'List').click();
  await get('fileList', 'main table');

  await visit('/meetings');
  await get('agenda', section);
  await get('meetingTabs', tabs);
  await button('اجتماع جديد', 'New meeting').click();
  const dialog = page.getByRole('dialog').last();
  await dialog.locator('input').first().fill(t('مراجعة خطة الإطلاق', 'Launch plan review'));
  await get('schedule', dialog);

  await visit('/hr/payroll');
  await get('payroll', section);
  await visit('/hr/leave');
  await get('requests', section + ' section');
  await visit('/skills');
  await get('skills', 'main table');
  await visit('/settings/mcp');
  await get('endpoint', section + ' > div');
  await visit('/settings/audit');
  await get('metrics', content + ' .grid');
  await visit('/crm/deals');
  await page.locator('main article').filter({ hasText: 'UAE expansion' }).first().click();
  await get('deal', '[data-sheet-record]:visible');
  await visit('/mail');
  if (locale === 'en') {
    const subject = 'Notes on the annual plan proposal';
    await page.getByText(subject, { exact: true }).first().click();
    await page.getByRole('heading', { name: subject, exact: true }).first().waitFor();
  }
  await get('subject', '[data-page-subject] h1');
  const plain = button('عرض كنص عادي', 'Show as plain text');
  if (await plain.isVisible()) await plain.click();
  await get('letter', content + ' article');
  await get('respond', content + ' footer');
  await button('إلى مهمة', 'To task').click();
  await get('toTask', page.getByRole('dialog').last());
}

// Demo deals and repository titles keep the language of their creator.
// Keep repository identifiers, URLs and filenames unchanged.
export function arabicSamples() {
  const labels = new Map(Object.entries({
    'UAE expansion': 'التوسّع في الإمارات',
    'Supplier portal pilot': 'تجربة بوابة الموردين',
    'Marsa Logistics': 'مرسى للخدمات اللوجستية',
    'Layla Haddad': 'ليلى حداد',
    'Dubai': 'دبي',
    'Supplier portal API notes': 'ملاحظات واجهة برمجة بوابة الموردين',
    'Paginate shipments list query': 'تقسيم قائمة الشحنات إلى صفحات',
    'Supplier invoice upload endpoint': 'رفع فواتير المورّدين',
    'Dark mode colors on the OTP screen': 'ألوان الوضع الداكن في شاشة رمز التحقق',
    'Allow PDF and image invoices': 'قبول الفواتير بصور أو ملفات PDF',
    'Move staging database to the new region': 'نقل قاعدة بيانات الاختبار إلى المنطقة الجديدة',
    'Upgrade to Go 1.25': 'الترقية إلى Go 1.25',
    'M': 'م', 'L': 'ل',
  }));
  const walker = document.createTreeWalker(document.querySelector('#home-art'), NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const label = node.data.trim();
    if (labels.has(label)) node.data = node.data.replace(label, labels.get(label));
  }
}

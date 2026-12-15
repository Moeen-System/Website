// Match App's integration_catalog.ts and web seed. Copy describes the public
// integration docs, since the app checks account availability at connection time.
export const integrationCategories = {
  mail: ['البريد', 'Mail'],
  calendar: ['التقويم والاجتماعات', 'Calendar & meetings'],
  files: ['الملفات والمستندات', 'Files & documents'],
  engineering: ['الهندسة', 'Engineering'],
};

export const integrationCatalog = [
  ['gmail', 'Gmail', 'mail', 'gmail', 'اقرأ بريد Gmail وأرسل الرسائل من دير.', 'Read and send Gmail in Deer Mail.'],
  ['outlook', 'Outlook', 'mail', 'outlook', 'اقرأ بريد Outlook وأرسل الرسائل من دير.', 'Read and send Outlook mail in Deer Mail.'],
  ['google-calendar', 'Google Calendar', 'calendar', 'google_calendar', 'زامن مواعيدك وجدول اجتماعاتك من تقويم Google.', 'Sync events and schedule meetings on Google Calendar.'],
  ['outlook-calendar', 'Outlook Calendar', 'calendar', 'outlook', 'زامن مواعيدك وجدول اجتماعاتك من تقويم Outlook.', 'Sync events and schedule meetings on Outlook Calendar.'],
  ['zoom', 'Zoom', 'calendar', 'zoom', 'أضف رابط Zoom عند جدولة اجتماع.', 'Add a Zoom link when you schedule a meeting.'],
  ['google-meet', 'Google Meet', 'calendar', 'google_meet', 'أضف رابط Meet عبر تقويم Google إذا أتاحه الحساب.', 'Add a Meet link through Google Calendar when your account supports it.'],
  ['calendly', 'Calendly', 'calendar', 'calendly', 'استعرض أدوات Calendly المتاحة للحساب المرتبط.', 'Explore Calendly tools for your connected account.'],
  ['cal-com', 'Cal.com', 'calendar', 'cal_com', 'استورد مواعيدك من ملف تقويم.', 'Import booking events from a calendar file.'],
  ['apple-calendar', 'Apple Calendar', 'calendar', 'apple', 'استورد المواعيد من ملف تقويم Apple.', 'Import events from an Apple Calendar export.'],
  ['yahoo-calendar', 'Yahoo Calendar', 'calendar', 'yahoo', 'استورد المواعيد من ملف تقويم Yahoo.', 'Import events from a Yahoo Calendar export.'],
  ['google-drive', 'Google Drive', 'files', 'google_drive', 'استخدم أدوات Google Drive المتاحة للحساب المرتبط.', 'Use Google Drive tools for your connected account.'],
  ['google-docs', 'Google Docs', 'files', 'google_docs', 'استخدم أدوات Google Docs المتاحة للحساب المرتبط.', 'Use Google Docs tools for your connected account.'],
  ['google-sheets', 'Google Sheets', 'files', 'google_sheets', 'استخدم أدوات Google Sheets المتاحة للحساب المرتبط.', 'Use Google Sheets tools for your connected account.'],
  ['one-drive', 'OneDrive', 'files', 'one_drive', 'استخدم أدوات OneDrive المتاحة للحساب المرتبط.', 'Use OneDrive tools for your connected account.'],
  ['github', 'GitHub', 'engineering', 'github', 'تابع المستودعات وطلبات الدمج في الهندسة.', 'Track repositories and pull requests in Engineering.'],
  ['gitlab', 'GitLab', 'engineering', 'gitlab', 'تابع المستودعات وطلبات الدمج وعمليات النشر في الهندسة.', 'Track repositories, merge requests and pipelines in Engineering.'],
];

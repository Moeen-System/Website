---
title: API
description: واجهات HTTP التي تستطيع استخدامها من خارج دير اليوم، أي عنوان MCP وعنوان الإجراءات العامة، بطلباتها وحدودها وما لم يتوفر بعد.
nav: API
---

## المتاح اليوم {#available-today}

يمر كل تغيير في دير عبر [الإجراءات](/docs/developers/hybrid_model/). ومن خارج التطبيق تصل إلى الإجراءات عبر واجهتين:

| الواجهة | العنوان | المصادقة | ما تشغّله |
| --- | --- | --- | --- |
| عنوان MCP | `https://app.deerapp.co/api/mcp/<workspace-id>` | رمز bearer من اتصال MCP | أدوات المهام والمستندات، أو معظم الإجراءات مع الوصول الكامل، باسم صاحب الاتصال |
| عنوان الإجراءات العامة | `https://app.deerapp.co/api/public/actions` | بلا مصادقة | إجراء واحد: `settings.join_waitlist` |

وتتواصل تطبيقات دير أيضاً مع API خاصة عبر جلسة متصفح مسجّلة الدخول. لا تقبل هذه الواجهة إلا الطلبات الصادرة من دير نفسه، وليست واجهة مدعومة للتكامل، فلا تبنِ عليها.

> [!NOTE]
> لم تتوفر بعد REST API عامة {{badge:قريباً}} ولا webhooks صادرة {{badge:قريباً}}. وللعمل على بقية الوحدات من خارج دير، استخدم اتصال MCP مع [وصول كامل](/docs/connect/mcp/#what-it-can-do). راجع [خريطة الطريق](/roadmap/).

## عنوان MCP {#mcp-endpoint}

يتحدث خادم MCP في مساحة العمل بروتوكول MCP عبر Streamable HTTP. أنشئ اتصالاً وانسخ العنوان من **الإعدادات** ثم **MCP**، كما في صفحة [MCP](/docs/connect/mcp/).

### الطلبات {#mcp-requests}

- أرسل كل رسالة JSON-RPC 2.0 في طلب `POST` مستقل إلى عنوان مساحة العمل. ولا تُقبل الرسائل المجمّعة.
- أرسل `Authorization: Bearer <token>` مع كل طلب. فدير لا يحتفظ بجلسة بين الطلبات ولا يصدر معرّف جلسة.
- يرد دير برد واحد من نوع `application/json`، ولا يبث النتائج عبر Server-Sent Events.
- الإشعار، أي الرسالة التي لا تحمل `id`، يتلقى `202 Accepted` بلا محتوى.
- يعيد `GET` و`DELETE` الرمز `405 Method Not Allowed`.

| الطريقة | النتيجة |
| --- | --- |
| `initialize` | إصدار البروتوكول، و`capabilities: { "tools": {} }`، و`serverInfo` باسم `Deer`. |
| `ping` | نتيجة فارغة. |
| `tools/list` | الأدوات المسموحة للاتصال الآن. راجع [أدوات MCP](/docs/connect/mcp_tools/). |
| `tools/call` | يشغّل أداة واحدة. |

### إصدارات البروتوكول {#protocol-versions}

يدعم دير إصداري MCP `2025-11-25` و`2025-06-18`. وإذا طلب `initialize` إصداراً آخر، رد دير بالإصدار `2025-11-25`. وإذا حمل الطلب الترويسة `MCP-Protocol-Version`، فيجب أن تكون أحد الإصدارين المدعومين.

```http
POST /api/mcp/<workspace-id> HTTP/1.1
Host: app.deerapp.co
Authorization: Bearer <token>
Content-Type: application/json
Accept: application/json, text/event-stream

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"my-client","version":"1.0.0"}}}
```

```json
{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":"2025-11-25","capabilities":{"tools":{}},"serverInfo":{"name":"Deer","version":"<deer-version>"}}}
```

### استدعاء أداة {#calling-a-tool}

```bash
curl -s <workspace-mcp-url> \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"tasks.list","arguments":{"status":"todo"}}}'
```

تحمل النتيجة عنصراً من نوع `text` فيه كائن JSON، وتخبرك `isError` هل نجح الإجراء. راجع [النتائج](/docs/connect/mcp_tools/#results).

## عنوان الإجراءات العامة {#public-actions}

يشغّل العنوان العام إجراءات لا تحتاج إلى حساب، وفيه اليوم إجراء واحد: `settings.join_waitlist`، الذي يحفظ بريداً إلكترونياً لتلقي أخبار إطلاق دير دون إنشاء حساب.

### عرض الإجراءات العامة {#list-public-actions}

أرسل `GET` إلى العنوان لتقرأ الإجراءات العامة المتاحة، ولكل منها `id` و`title` و`description` بالعربية والإنجليزية، و`risk` و`inputSchema`.

```bash
curl -s https://app.deerapp.co/api/public/actions
```

### الانضمام إلى قائمة الانتظار {#join-the-waitlist}

```http
POST /api/public/actions HTTP/1.1
Host: app.deerapp.co
Content-Type: application/json

{"action":"settings.join_waitlist","input":{"email":"name@example.com","locale":"en","consent":true}}
```

| الحقل | النوع | ملاحظات |
| --- | --- | --- |
| `email` | string | مطلوب: عنوان صحيح لا يتجاوز 254 حرفاً، ويُحفظ بأحرف صغيرة. |
| `locale` | string | مطلوب: `ar` أو `en`، وهي لغة الرسائل. |
| `consent` | boolean | مطلوب، ويجب أن تكون قيمته `true`. |

```json
{"ok":true,"message":{"ar":"أصبح بريدك في قائمة الانتظار.","en":"Your email is on the waitlist."}}
```

الرد واحد سواء كان العنوان جديداً أو مسجّلاً من قبل، فلا يكشف العنوان العام من سجّل.

> [!IMPORTANT]
> لا ترسل `consent: true` إلا إذا وافق صاحب البريد بنفسه على تلقي أخبار دير، ولا تسجّل عناوين أحد نيابة عنه.

### من يستطيع استدعاءه {#who-can-call-it}

- لا تستطيع المتصفحات استدعاء هذا العنوان إلا من مواقع دير نفسها، ويُرفض أي طلب `POST` من موقع آخر بالرمز `ORIGIN_NOT_ALLOWED`.
- لا يرسل العنوان ملفات تعريف ارتباط ولا يقرأ أي جلسة، ولا يستطيع اختيار مساحة عمل ولا منفّذ ولا أي إجراء خاص.

## موجز خريطة الطريق {#roadmap-feed}

يعيد `GET https://app.deerapp.co/roadmap.json` خريطة الطريق العامة، ويمكن قراءته من أي موقع. يحمل `schemaVersion` و`source` و`items`، ولكل عنصر `id` و`status`، وعنوان `title` وملخص `summary` بالعربية والإنجليزية. وهو للقراءة فقط.

## الحدود {#limits}

| الواجهة | معدل الطلبات | حجم الطلب |
| --- | --- | --- |
| عنوان MCP | 120 طلباً في الدقيقة من عنوان شبكة واحد | 15,029,592 بايت |
| `POST` إلى الإجراءات العامة | 10 طلبات في الدقيقة من عنوان شبكة واحد | 2 KB |

تحمل ردود MCP وردود `POST` العامة الترويسة `Cache-Control: no-store`. ويُرفض الطلب الذي يتجاوز الحد بالرمز `429` أو `413`. راجع [الأخطاء والموافقات](/docs/developers/errors_and_approvals/).

:::cards
- [MCP](/docs/connect/mcp/) أنشئ اتصالاً وأعدّ عميلك.
- [أدوات MCP](/docs/connect/mcp_tools/) كل أداة ومدخلاتها.
- [الأخطاء والموافقات](/docs/developers/errors_and_approvals/) رموز الأخطاء والموافقات وإعادة المحاولة.
:::

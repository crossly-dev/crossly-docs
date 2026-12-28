<!-- Synced from https://crossly.net/docs/ref-updateworldparentalchildren.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change a linked account's limits with your PIN: { pin, settings: { maxRating: everyone|teen, chat: on|friends|off, monthlySpendLimitCents (0 = no purchases, null = no limit) } }. Enforced server-side at join, chat, the purchase prompt and checkout.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldparentalchildren](https://crossly.net/docs/ref-updateworldparentalchildren)**, the always-current version.

## Change a linked account's limits with your PIN: { pin, settings: { maxRating: everyone|teen, chat: on|friends|off, monthlySpendLimitCents (0 = no purchases, null = no limit) } }. Enforced server-side at join, chat, the purchase prompt and checkout.

**`PATCH https://crossly.net/api/v1/worlds/parental/children/{childId}`** — Change a linked account's limits with your PIN: { pin, settings: { maxRating: everyone|teen, chat: on|friends|off, monthlySpendLimitCents (0 = no purchases, null = no limit) } }. Enforced server-side at join, chat, the purchase prompt and checkout.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `childId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `pin` | string | yes |  |
| `settings` | object | yes |  |
| `settings.maxRating` | string | no | One of: `everyone` \| `teen`. |
| `settings.chat` | string | no | One of: `off` \| `friends` \| `on`. |
| `settings.monthlySpendLimitCents` | number | no |  |

```json
{
  "pin": "string",
  "settings": {
    "maxRating": "everyone",
    "chat": "off",
    "monthlySpendLimitCents": 0
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/worlds/parental/accept`.

```json
{
  "data": {
    "userId": "string",
    "name": "string",
    "ageYears": 0,
    "applies": true,
    "linkedAt": "string",
    "controls": {
      "maxRating": "everyone",
      "chat": "off",
      "monthlySpendLimitCents": 0
    },
    "spentThisMonthCents": 0,
    "pinLocked": true,
    "playtime": {
      "days": 0,
      "totalSeconds": 0,
      "experiences": [
        {
          "experienceId": "string",
          "name": "string",
          "rating": "string",
          "seconds": 0,
          "sessions": 0,
          "lastPlayedAt": "string"
        }
      ]
    }
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**401** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**403** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**404** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**429** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**500** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X PATCH "https://crossly.net/api/v1/worlds/parental/children/{childId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"pin":"string","settings":{"maxRating":"everyone","chat":"off","monthlySpendLimitCents":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/parental/children/{childId}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"pin":"string","settings":{"maxRating":"everyone","chat":"off","monthlySpendLimitCents":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/worlds/parental/children/{childId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"pin": "string", "settings": {"maxRating": "everyone", "chat": "off", "monthlySpendLimitCents": 0}},
)
data = res.json()
```

**Go**

```go
package main

import (
	"fmt"
	"io"
	"net/http"
	"strings"
)

func main() {
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/worlds/parental/children/{childId}", strings.NewReader(`{"pin":"string","settings":{"maxRating":"everyone","chat":"off","monthlySpendLimitCents":0}}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
	res, _ := http.DefaultClient.Do(req)
	defer res.Body.Close()
	body, _ := io.ReadAll(res.Body)
	fmt.Println(string(body))
}
```

**PHP**

```php
<?php
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/parental/children/{childId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"pin":"string","settings":{"maxRating":"everyone","chat":"off","monthlySpendLimitCents":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/parental/children/{childId}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"pin":"string","settings":{"maxRating":"everyone","chat":"off","monthlySpendLimitCents":0}}'
res = Net::HTTP.start(uri.hostname, uri.port, use_ssl: uri.scheme == 'https') do |http|
  http.request(req)
end
puts res.body
```

**Java**

```java
import java.net.URI;
import java.net.http.*;
import java.net.http.HttpRequest.BodyPublishers;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://crossly.net/api/v1/worlds/parental/children/{childId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"pin\":\"string\",\"settings\":{\"maxRating\":\"everyone\",\"chat\":\"off\",\"monthlySpendLimitCents\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldparentalchildren](https://crossly.net/docs/ref-updateworldparentalchildren). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

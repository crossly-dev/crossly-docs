<!-- Synced from https://crossly.net/docs/ref-createprofilemilestonecelebrate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Celebrate an earned milestone with a storefront code: percentOff (default 10) off, ending hours (default 48) from now, with a storefront banner (bannerText, default like "We just hit 1,000 sales"). One code per milestone: a second call returns the same code (200, existing: true). A milestone you have not earned is a 404.

> Read this page on crossly.net: **[crossly.net/docs/ref-createprofilemilestonecelebrate](https://crossly.net/docs/ref-createprofilemilestonecelebrate)**, the always-current version.

## Celebrate an earned milestone with a storefront code: percentOff (default 10) off, ending hours (default 48) from now, with a storefront banner (bannerText, default like "We just hit 1,000 sales"). One code per milestone: a second call returns the same code (200, existing: true). A milestone you have not earned is a 404.

**`POST https://crossly.net/api/v1/profile/milestones/{key}/celebrate`** — Celebrate an earned milestone with a storefront code: percentOff (default 10) off, ending hours (default 48) from now, with a storefront banner (bannerText, default like "We just hit 1,000 sales"). One code per milestone: a second call returns the same code (200, existing: true). A milestone you have not earned is a 404.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `key` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `percentOff` | integer | no |  |
| `hours` | integer | no |  |
| `bannerText` | string | no |  |

```json
{
  "percentOff": 0,
  "hours": 0,
  "bannerText": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.milestone` | string | yes | One of: `first_sale` \| `gmv_10k` \| `gmv_50k` \| `gmv_100k` \| `gmv_250k` \| `gmv_500k` \| `gmv_1m` \| `gmv_5m` \| `items_100` \| `items_1k` \| `items_10k` \| `items_100k` \| `platforms_3` \| `platforms_5` \| `platforms_10` \| `streak_12w` \| `streak_52w` \| `years_1` \| `years_3` \| `years_5` \| `best_sale_1k` \| `best_sale_10k` \| `countries_10` \| `countries_25` \| `repeat_buyers_100` \| `vault_10` \| `vault_100` \| `graded_100` \| `wholesale_10k`. |
| `data.codeId` | string | yes |  |
| `data.code` | string | yes |  |
| `data.percentOff` | number | yes |  |
| `data.endsAt` | string | no |  |
| `data.bannerText` | string | yes |  |
| `data.existing` | boolean | yes | False when this call made the code; true when it returned the one an earlier call made. |

```json
{
  "data": {
    "milestone": "first_sale",
    "codeId": "string",
    "code": "string",
    "percentOff": 0,
    "endsAt": "string",
    "bannerText": "string",
    "existing": true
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
curl -X POST "https://crossly.net/api/v1/profile/milestones/{key}/celebrate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"percentOff":0,"hours":0,"bannerText":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/profile/milestones/{key}/celebrate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"percentOff":0,"hours":0,"bannerText":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/profile/milestones/{key}/celebrate",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"percentOff": 0, "hours": 0, "bannerText": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/profile/milestones/{key}/celebrate", strings.NewReader(`{"percentOff":0,"hours":0,"bannerText":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/profile/milestones/{key}/celebrate');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"percentOff":0,"hours":0,"bannerText":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/profile/milestones/{key}/celebrate')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"percentOff":0,"hours":0,"bannerText":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/profile/milestones/{key}/celebrate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"percentOff\":0,\"hours\":0,\"bannerText\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createprofilemilestonecelebrate](https://crossly.net/docs/ref-createprofilemilestonecelebrate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

<!-- Synced from https://crossly.net/docs/ref-getprofileinsight.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your seller profile's views, share actions and link previews (Discord, X, iMessage…) per day.

> Read this page on crossly.net: **[crossly.net/docs/ref-getprofileinsight](https://crossly.net/docs/ref-getprofileinsight)**, the always-current version.

## Your seller profile's views, share actions and link previews (Discord, X, iMessage…) per day.

**`GET https://crossly.net/api/v1/profile/insights/{timeframe}`** — Your seller profile's views, share actions and link previews (Discord, X, iMessage…) per day.

Counts only: no viewer, IP or referrer is stored. Bots and your own visits are not views; a link preview is counted by the app that fetched the card. `topRefs` names the profile (""), a stat page (`stat:<key>:<timeframe>`) or a milestone page (`milestone:<key>`).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `timeframe` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.timeframe` | string | yes | One of: `7d` \| `30d` \| `90d` \| `12mo`. |
| `data.range` | object | yes |  |
| `data.range.from` | string | yes |  |
| `data.range.to` | string | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.view` | number | yes |  |
| `data.totals.share_click` | number | yes |  |
| `data.totals.copy_link` | number | yes |  |
| `data.totals.copy_stat_link` | number | yes |  |
| `data.totals.copy_discord_text` | number | yes |  |
| `data.totals.card_download` | number | yes |  |
| `data.totals.native_share` | number | yes |  |
| `data.totals.unfurl` | number | yes |  |
| `data.daily` | GetProfileInsightResponseDataDaily[] | yes | One point per day, oldest first. |
| `data.daily.day` | string | yes |  |
| `data.daily.views` | number | yes |  |
| `data.daily.shares` | number | yes |  |
| `data.daily.unfurls` | number | yes |  |
| `data.topRefs` | GetProfileInsightResponseDataTopRefs[] | yes | The cards and pages people shared or opened most. |
| `data.topRefs.ref` | string | yes |  |
| `data.topRefs.views` | number | yes |  |
| `data.topRefs.shares` | number | yes |  |
| `data.topRefs.unfurls` | number | yes |  |
| `data.unfurlsBy` | GetProfileInsightResponseDataUnfurlsBy[] | yes | Where the unfurls came from. |
| `data.unfurlsBy.family` | string | yes | One of: `other` \| `x` \| `facebook` \| `telegram` \| `discord` \| `slack` \| `imessage` \| `whatsapp`. |
| `data.unfurlsBy.count` | number | yes |  |

```json
{
  "data": {
    "timeframe": "7d",
    "range": {
      "from": "string",
      "to": "string"
    },
    "totals": {
      "view": 0,
      "share_click": 0,
      "copy_link": 0,
      "copy_stat_link": 0,
      "copy_discord_text": 0,
      "card_download": 0,
      "native_share": 0,
      "unfurl": 0
    },
    "daily": [
      {
        "day": "string",
        "views": 0,
        "shares": 0,
        "unfurls": 0
      }
    ],
    "topRefs": [
      {
        "ref": "string",
        "views": 0,
        "shares": 0,
        "unfurls": 0
      }
    ],
    "unfurlsBy": [
      {
        "family": "other",
        "count": 0
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/profile/insights/{timeframe}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/profile/insights/{timeframe}', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
  },
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "GET",
    "https://crossly.net/api/v1/profile/insights/{timeframe}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    },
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
)

func main() {
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/profile/insights/{timeframe}", nil)
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/profile/insights/{timeframe}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY']);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/profile/insights/{timeframe}')
req = Net::HTTP::Get.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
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
    .uri(URI.create("https://crossly.net/api/v1/profile/insights/{timeframe}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getprofileinsight](https://crossly.net/docs/ref-getprofileinsight). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

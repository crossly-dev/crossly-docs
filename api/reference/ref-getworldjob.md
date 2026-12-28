<!-- Synced from https://crossly.net/docs/ref-getworldjob.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The jobs board: open staff shifts you could claim, your claimed shifts and open price checks (appraisals), as the world shows them.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldjob](https://crossly.net/docs/ref-getworldjob)**, the always-current version.

## The jobs board: open staff shifts you could claim, your claimed shifts and open price checks (appraisals), as the world shows them.

**`GET https://crossly.net/api/v1/world/jobs`** — The jobs board: open staff shifts you could claim, your claimed shifts and open price checks (appraisals), as the world shows them.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.shifts` | ListJobShiftsItem[] | yes |  |
| `data.shifts.id` | string | yes |  |
| `data.shifts.role` | string | yes | One of: `shop_staff` \| `hub_helper`. |
| `data.shifts.title` | string | yes |  |
| `data.shifts.place` | object | yes |  |
| `data.shifts.startsAt` | string | yes |  |
| `data.shifts.endsAt` | string | yes |  |
| `data.shifts.payCents` | number | yes |  |
| `data.shifts.rail` | string | yes | One of: `cbx` \| `bucks`. |
| `data.shifts.status` | string | yes | One of: `open` \| `cancelled` \| `paid` \| `claimed` \| `worked` \| `missed`. |
| `data.shifts.presentSeconds` | number | yes | Seconds the server has seen the worker in the place, and how many count it as worked. |
| `data.shifts.requiredSeconds` | number | yes |  |
| `data.shifts.claimedByYou` | boolean | yes |  |
| `data.shifts.postedByYou` | boolean | yes |  |
| `data.shifts.worker` | string | no |  |
| `data.shifts.paid` | boolean | yes |  |
| `data.appraisals` | GetWorldJobResponseDataAppraisals[] | yes |  |
| `data.appraisals.id` | string | yes |  |
| `data.appraisals.category` | string | yes |  |
| `data.appraisals.title` | string | yes |  |
| `data.appraisals.skuId` | string | no |  |
| `data.appraisals.note` | string | no |  |
| `data.appraisals.bountyCents` | number | yes |  |
| `data.appraisals.rail` | string | yes | One of: `cbx` \| `bucks`. |
| `data.appraisals.status` | string | yes |  |
| `data.appraisals.closesAt` | string | yes |  |
| `data.appraisals.createdAt` | string | yes |  |
| `data.appraisals.answers` | number | yes |  |
| `data.appraisals.mine` | boolean | yes |  |
| `data.appraisals.answerList` | object[] | yes | Answers: every one to the asker, your own to an appraiser. |
| `data.mine` | object | yes |  |
| `data.mine.shifts` | GetWorldJobResponseDataMineShifts[] | yes |  |
| `data.mine.appraisals` | GetWorldJobResponseDataAppraisals[] | yes |  |
| `data.payOn` | boolean | yes |  |
| `data.payNote` | string | no |  |

```json
{
  "data": {
    "shifts": [
      {
        "id": "string",
        "role": "shop_staff",
        "title": "string",
        "place": {
          "name": "string",
          "slug": "string"
        },
        "startsAt": "string",
        "endsAt": "string",
        "payCents": 0,
        "rail": "cbx",
        "status": "open",
        "presentSeconds": 0,
        "requiredSeconds": 0,
        "claimedByYou": true,
        "postedByYou": true,
        "worker": "string",
        "paid": true
      }
    ],
    "appraisals": [
      {
        "id": "string",
        "category": "string",
        "title": "string",
        "skuId": "string",
        "note": "string",
        "bountyCents": 0,
        "rail": "cbx",
        "status": "string",
        "closesAt": "string",
        "createdAt": "string",
        "answers": 0,
        "mine": true,
        "answerList": [
          {}
        ]
      }
    ],
    "mine": {
      "shifts": [
        {
          "id": "string",
          "role": "shop_staff",
          "title": "string",
          "place": {},
          "startsAt": "string",
          "endsAt": "string",
          "payCents": 0,
          "rail": "cbx",
          "status": "open",
          "presentSeconds": 0,
          "requiredSeconds": 0,
          "claimedByYou": true,
          "postedByYou": true,
          "worker": "string",
          "paid": true
        }
      ],
      "appraisals": [
        {
          "id": "string",
          "category": "string",
          "title": "string",
          "skuId": "string",
          "note": "string",
          "bountyCents": 0,
          "rail": "cbx",
          "status": "string",
          "closesAt": "string",
          "createdAt": "string",
          "answers": 0,
          "mine": true,
          "answerList": [
            {}
          ]
        }
      ]
    },
    "payOn": true,
    "payNote": "string"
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
curl -X GET "https://crossly.net/api/v1/world/jobs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/jobs', {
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
    "https://crossly.net/api/v1/world/jobs",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/jobs", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/jobs');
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

uri = URI('https://crossly.net/api/v1/world/jobs')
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
    .uri(URI.create("https://crossly.net/api/v1/world/jobs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldjob](https://crossly.net/docs/ref-getworldjob). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

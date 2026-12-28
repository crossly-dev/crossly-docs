<!-- Synced from https://crossly.net/docs/ref-createworldratingcompute.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rate a set of questionnaire answers exactly as publishing does: { answers } → rating (null when refused), reasons, content descriptors, interactive notices and refusals.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldratingcompute](https://crossly.net/docs/ref-createworldratingcompute)**, the always-current version.

## Rate a set of questionnaire answers exactly as publishing does: { answers } → rating (null when refused), reasons, content descriptors, interactive notices and refusals.

**`POST https://crossly.net/api/v1/worlds/rating/compute`** — Rate a set of questionnaire answers exactly as publishing does: { answers } → rating (null when refused), reasons, content descriptors, interactive notices and refusals.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `answers` | object | yes |  |

```json
{
  "answers": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.rating` | string | no | null = the answers include something never allowed on Crossly (see `refused`). One of: `everyone` \| `teen` \| `mature`. |
| `data.reasons` | string[] | yes | Why the rating is what it is (each answer that raised it). |
| `data.refused` | string[] | yes | Answers that can never be published, at any rating. |
| `data.descriptors` | string[] | yes | Content descriptors shown on every surface next to the badge (IARC style). |
| `data.notices` | string[] | yes | Interactive elements shown next to the rating (IARC interactive elements). |
| `data.answers` | object | yes |  |
| `data.answers.version` | number | no | Present (2) on every answer set written since Mature; absent = version 1. |
| `data.answers.violence` | string | yes | One of: `none` \| `cartoon` \| `realistic` \| `intense` \| `gore`. |
| `data.answers.blood` | string | yes | Blood shown when characters are hurt. One of: `none` \| `strong` \| `mild`. |
| `data.answers.fear` | string | yes | One of: `none` \| `strong` \| `moderate` \| `mild`. |
| `data.answers.crudeHumour` | string | yes | Crude humour / innuendo (never sexual content). One of: `none` \| `strong` \| `moderate` \| `mild`. |
| `data.answers.language` | string | yes | Strong language written into the experience (player chat is filtered separately). One of: `none` \| `strong` \| `mild`. |
| `data.answers.romance` | string | yes | Romantic themes. Sexual content and nudity are never allowed on Crossly. One of: `none` \| `strong` \| `mild` \| `sexual`. |
| `data.answers.nudity` | boolean | yes | Nudity of any kind (never allowed). |
| `data.answers.substances` | string | yes | References to alcohol, tobacco or drugs. One of: `none` \| `use` \| `references`. |
| `data.answers.simulatedGambling` | boolean | yes | Simulated gambling with no real-money value. |
| `data.answers.realMoneyGambling` | boolean | yes | Wagering anything bought with money, or prizes redeemable for money or goods (never allowed). |
| `data.answers.userInteraction` | boolean | yes | Players can chat or share user-made text / creations. |
| `data.answers.purchases` | boolean | yes | Real-world commerce happens (shop objects / purchases). |
| `data.answers.randomItems` | boolean | yes | Paid random items (loot boxes) are sold. |

```json
{
  "data": {
    "rating": "everyone",
    "reasons": [
      "string"
    ],
    "refused": [
      "string"
    ],
    "descriptors": [
      "string"
    ],
    "notices": [
      "string"
    ],
    "answers": {
      "version": 0,
      "violence": "none",
      "blood": "none",
      "fear": "none",
      "crudeHumour": "none",
      "language": "none",
      "romance": "none",
      "nudity": true,
      "substances": "none",
      "simulatedGambling": true,
      "realMoneyGambling": true,
      "userInteraction": true,
      "purchases": true,
      "randomItems": true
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
curl -X POST "https://crossly.net/api/v1/worlds/rating/compute" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"answers":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/rating/compute', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"answers":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/rating/compute",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"answers": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/rating/compute", strings.NewReader(`{"answers":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/rating/compute');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"answers":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/rating/compute')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"answers":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/rating/compute"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"answers\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldratingcompute](https://crossly.net/docs/ref-createworldratingcompute). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

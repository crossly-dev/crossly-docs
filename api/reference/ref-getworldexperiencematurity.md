<!-- Synced from https://crossly.net/docs/ref-getworldexperiencematurity.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The content maturity questionnaire: questions, answers, the published rating and any rating waiting for the next publish.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperiencematurity](https://crossly.net/docs/ref-getworldexperiencematurity)**, the always-current version.

## The content maturity questionnaire: questions, answers, the published rating and any rating waiting for the next publish.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/maturity`** — The content maturity questionnaire: questions, answers, the published rating and any rating waiting for the next publish.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.questions` | GetWorldExperienceMaturityResponseDataQuestions[] | yes |  |
| `data.questions.key` | string | yes | One of: `language` \| `purchases` \| `violence` \| `blood` \| `fear` \| `crudeHumour` \| `romance` \| `nudity` \| `substances` \| `simulatedGambling` \| `realMoneyGambling` \| `userInteraction` \| `randomItems`. |
| `data.questions.label` | string | yes |  |
| `data.questions.group` | string | yes | IARC descriptor group the question belongs to. One of: `content` \| `never` \| `interactive`. |
| `data.questions.choices` | object[] | no |  |
| `data.answers` | object | no |  |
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
| `data.published` | object | yes | The rating players see now. |
| `data.published.rating` | string | yes |  |
| `data.published.descriptors` | string[] | yes |  |
| `data.pending` | object | no | Answers saved here that take effect with the next reviewed publish. |
| `data.pending.rating` | string | no | One of: `everyone` \| `teen` \| `mature`. |
| `data.pending.descriptors` | string[] | yes |  |

```json
{
  "data": {
    "questions": [
      {
        "key": "language",
        "label": "string",
        "group": "content",
        "choices": [
          {}
        ]
      }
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
    },
    "published": {
      "rating": "string",
      "descriptors": [
        "string"
      ]
    },
    "pending": {
      "rating": "everyone",
      "descriptors": [
        "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/maturity" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/maturity', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/maturity",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/maturity", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/maturity');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/maturity')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/maturity"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperiencematurity](https://crossly.net/docs/ref-getworldexperiencematurity). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

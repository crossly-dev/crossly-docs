<!-- Synced from https://crossly.net/docs/ref-getworldratingquestionnaire.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The content-rating questionnaire (IARC-aligned): every question and choice, the three ratings (Everyone, Teen 13+, Mature 17+), what is never allowed, and the regions where Mature is restricted.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldratingquestionnaire](https://crossly.net/docs/ref-getworldratingquestionnaire)**, the always-current version.

## The content-rating questionnaire (IARC-aligned): every question and choice, the three ratings (Everyone, Teen 13+, Mature 17+), what is never allowed, and the regions where Mature is restricted.

**`GET https://crossly.net/api/v1/worlds/rating/questionnaire`** — The content-rating questionnaire (IARC-aligned): every question and choice, the three ratings (Everyone, Teen 13+, Mature 17+), what is never allowed, and the regions where Mature is restricted.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.version` | number | yes |  |
| `data.ratings` | GetWorldRatingQuestionnaireResponseDataRatings[] | yes |  |
| `data.ratings.rating` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.ratings.label` | string | yes |  |
| `data.ratings.minAge` | number | yes |  |
| `data.questions` | GetWorldExperienceMaturityResponseDataQuestions[] | yes |  |
| `data.questions.key` | string | yes | One of: `language` \| `purchases` \| `violence` \| `blood` \| `fear` \| `crudeHumour` \| `romance` \| `nudity` \| `substances` \| `simulatedGambling` \| `realMoneyGambling` \| `userInteraction` \| `randomItems`. |
| `data.questions.label` | string | yes |  |
| `data.questions.group` | string | yes | IARC descriptor group the question belongs to. One of: `content` \| `never` \| `interactive`. |
| `data.questions.choices` | object[] | no |  |
| `data.neverAllowed` | string[] | yes |  |
| `data.matureRules` | object | yes |  |
| `data.matureRules.requires` | string[] | yes |  |
| `data.matureRules.humanReview` | string | yes |  |
| `data.matureRules.regions` | GetWorldRatingQuestionnaireResponseDataMatureRulesRegions[] | yes |  |

```json
{
  "data": {
    "version": 0,
    "ratings": [
      {
        "rating": "everyone",
        "label": "string",
        "minAge": 0
      }
    ],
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
    "neverAllowed": [
      "string"
    ],
    "matureRules": {
      "requires": [
        "string"
      ],
      "humanReview": "string",
      "regions": [
        {
          "region": "string",
          "blocked": true,
          "minAge": 0,
          "basis": "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/rating/questionnaire" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/rating/questionnaire', {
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
    "https://crossly.net/api/v1/worlds/rating/questionnaire",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/rating/questionnaire", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/rating/questionnaire');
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

uri = URI('https://crossly.net/api/v1/worlds/rating/questionnaire')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/rating/questionnaire"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldratingquestionnaire](https://crossly.net/docs/ref-getworldratingquestionnaire). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

<!-- Synced from https://crossly.net/docs/ref-listworldexperienceplacepublishes.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Publishes of a place, newest first: state, checks, rating, access, review, rollout.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldexperienceplacepublishes](https://crossly.net/docs/ref-listworldexperienceplacepublishes)**, the always-current version.

## Publishes of a place, newest first: state, checks, rating, access, review, rollout.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/publishes`** — Publishes of a place, newest first: state, checks, rating, access, review, rollout.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `placeId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldExperiencePlacePublishesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.experienceId` | string | yes |  |
| `data.placeId` | string | yes |  |
| `data.versionId` | string | yes |  |
| `data.versionNumber` | number | no |  |
| `data.state` | string | yes | One of: `draft` \| `live` \| `cancelled` \| `approved` \| `rejected` \| `in_review` \| `superseded` \| `halted` \| `rolling_out`. |
| `data.details` | object | yes |  |
| `data.details.name` | string | yes |  |
| `data.details.description` | string | yes |  |
| `data.details.genre` | string | yes |  |
| `data.details.tags` | string[] | yes |  |
| `data.details.maxPlayers` | number | yes |  |
| `data.details.devices` | string[] | yes |  |
| `data.details.iconUrl` | string | no |  |
| `data.details.notes` | string | yes |  |
| `data.ratingAnswers` | object | no |  |
| `data.ratingAnswers.version` | number | no | Present (2) on every answer set written since Mature; absent = version 1. |
| `data.ratingAnswers.violence` | string | yes | One of: `none` \| `cartoon` \| `realistic` \| `intense` \| `gore`. |
| `data.ratingAnswers.blood` | string | yes | Blood shown when characters are hurt. One of: `none` \| `strong` \| `mild`. |
| `data.ratingAnswers.fear` | string | yes | One of: `none` \| `strong` \| `moderate` \| `mild`. |
| `data.ratingAnswers.crudeHumour` | string | yes | Crude humour / innuendo (never sexual content). One of: `none` \| `strong` \| `moderate` \| `mild`. |
| `data.ratingAnswers.language` | string | yes | Strong language written into the experience (player chat is filtered separately). One of: `none` \| `strong` \| `mild`. |
| `data.ratingAnswers.romance` | string | yes | Romantic themes. Sexual content and nudity are never allowed on Crossly. One of: `none` \| `strong` \| `mild` \| `sexual`. |
| `data.ratingAnswers.nudity` | boolean | yes | Nudity of any kind (never allowed). |
| `data.ratingAnswers.substances` | string | yes | References to alcohol, tobacco or drugs. One of: `none` \| `use` \| `references`. |
| `data.ratingAnswers.simulatedGambling` | boolean | yes | Simulated gambling with no real-money value. |
| `data.ratingAnswers.realMoneyGambling` | boolean | yes | Wagering anything bought with money, or prizes redeemable for money or goods (never allowed). |
| `data.ratingAnswers.userInteraction` | boolean | yes | Players can chat or share user-made text / creations. |
| `data.ratingAnswers.purchases` | boolean | yes | Real-world commerce happens (shop objects / purchases). |
| `data.ratingAnswers.randomItems` | boolean | yes | Paid random items (loot boxes) are sold. |
| `data.rating` | string | no |  |
| `data.ratingReasons` | string[] | yes |  |
| `data.ratingDescriptors` | string[] | yes | Content descriptors (IARC style) the rating shows with on every surface. |
| `data.ratingNotices` | string[] | yes | Interactive elements (users interact, purchases, random items). |
| `data.ratingRefused` | string[] | yes | Answers that can never be published (sexual content, nudity, gore, real-money gambling). |
| `data.access` | string | no | One of: `unlisted` \| `private` \| `public` \| `friends`. |
| `data.moneyAcknowledged` | boolean | yes |  |
| `data.sells` | boolean | yes |  |
| `data.checks` | object | yes |  |
| `data.checks.blocking` | number | yes |  |
| `data.checks.warnings` | number | yes |  |
| `data.checks.problems` | object[] | yes |  |
| `data.checks.scriptsChanged` | boolean | yes |  |
| `data.checks.scan` | object | no |  |
| `data.lane` | string | no | One of: `auto` \| `human`. |
| `data.slaHours` | number | no |  |
| `data.dueAt` | string | no |  |
| `data.reviewNote` | string | no |  |
| `data.submittedAt` | string | no |  |
| `data.decidedAt` | string | no |  |
| `data.rolloutPercent` | number | yes |  |
| `data.rolloutStartedAt` | string | no |  |
| `data.haltedReason` | string | no |  |
| `data.liveAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "experienceId": "string",
      "placeId": "string",
      "versionId": "string",
      "versionNumber": 0,
      "state": "draft",
      "details": {
        "name": "string",
        "description": "string",
        "genre": "string",
        "tags": [
          "string"
        ],
        "maxPlayers": 0,
        "devices": [
          "string"
        ],
        "iconUrl": "string",
        "notes": "string"
      },
      "ratingAnswers": {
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
      "rating": "string",
      "ratingReasons": [
        "string"
      ],
      "ratingDescriptors": [
        "string"
      ],
      "ratingNotices": [
        "string"
      ],
      "ratingRefused": [
        "string"
      ],
      "access": "unlisted",
      "moneyAcknowledged": true,
      "sells": true,
      "checks": {
        "blocking": 0,
        "warnings": 0,
        "problems": [
          {}
        ],
        "scriptsChanged": true,
        "scan": {
          "verdict": "string",
          "findings": 0,
          "flagged": [
            {}
          ]
        }
      },
      "lane": "auto",
      "slaHours": 0,
      "dueAt": "string",
      "reviewNote": "string",
      "submittedAt": "string",
      "decidedAt": "string",
      "rolloutPercent": 0,
      "rolloutStartedAt": "string",
      "haltedReason": "string",
      "liveAt": "string",
      "createdAt": "string",
      "updatedAt": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/publishes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/publishes', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/publishes",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/publishes", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/publishes');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/publishes')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/publishes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldexperienceplacepublishes](https://crossly.net/docs/ref-listworldexperienceplacepublishes). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

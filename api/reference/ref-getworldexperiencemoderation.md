<!-- Synced from https://crossly.net/docs/ref-getworldexperiencemoderation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Moderation status of your experience: holds (unlisted / taken down), the latest review, the automated scan, strikes, trusted-lane status, open reports and live bans.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperiencemoderation](https://crossly.net/docs/ref-getworldexperiencemoderation)**, the always-current version.

## Moderation status of your experience: holds (unlisted / taken down), the latest review, the automated scan, strikes, trusted-lane status, open reports and live bans.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation`** — Moderation status of your experience: holds (unlisted / taken down), the latest review, the automated scan, strikes, trusted-lane status, open reports and live bans.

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
| `data.experienceId` | string | yes |  |
| `data.moderationState` | string | yes |  |
| `data.moderationReason` | string | no |  |
| `data.moderationAt` | string | no |  |
| `data.rating` | string | yes |  |
| `data.latestReview` | object | no |  |
| `data.latestReview.requestId` | string | yes |  |
| `data.latestReview.state` | string | yes |  |
| `data.latestReview.lane` | string | no |  |
| `data.latestReview.reviewNote` | string | no |  |
| `data.latestReview.decidedAt` | string | no |  |
| `data.scan` | object | no |  |
| `data.scan.verdict` | string | yes | One of: `rejected` \| `flagged` \| `clean`. |
| `data.scan.findings` | GetWorldExperienceModerationResponseDataScanFindings[] | yes |  |
| `data.scan.assetFindings` | GetWorldExperienceModerationResponseDataScanAssetFindings[] | yes |  |
| `data.strikes` | GetWorldExperienceModerationResponseDataStrikes[] | yes |  |
| `data.strikes.id` | string | yes |  |
| `data.strikes.policyCode` | string | yes |  |
| `data.strikes.note` | string | yes |  |
| `data.strikes.createdAt` | string | yes |  |
| `data.strikes.expiresAt` | string | yes |  |
| `data.strikes.active` | boolean | yes |  |
| `data.trustedLane` | object | yes |  |
| `data.trustedLane.trusted` | boolean | yes |  |
| `data.trustedLane.missing` | string[] | yes |  |
| `data.openReports` | number | yes |  |
| `data.activeBans` | number | yes |  |
| `data.actions` | GetWorldExperienceModerationResponseDataActions[] | yes |  |
| `data.actions.id` | string | yes |  |
| `data.actions.action` | string | yes |  |
| `data.actions.scope` | string | yes |  |
| `data.actions.targetUserId` | string | no |  |
| `data.actions.targetSub` | string | no |  |
| `data.actions.experienceId` | string | no |  |
| `data.actions.reason` | string | yes |  |
| `data.actions.displayReason` | string | no |  |
| `data.actions.rule` | string | no |  |
| `data.actions.issuerKind` | string | yes |  |
| `data.actions.reportId` | string | no |  |
| `data.actions.applyToAlts` | boolean | yes |  |
| `data.actions.carriedTo` | number | yes |  |
| `data.actions.expiresAt` | string | no |  |
| `data.actions.liftedAt` | string | no |  |
| `data.actions.createdAt` | string | yes |  |

```json
{
  "data": {
    "experienceId": "string",
    "moderationState": "string",
    "moderationReason": "string",
    "moderationAt": "string",
    "rating": "string",
    "latestReview": {
      "requestId": "string",
      "state": "string",
      "lane": "string",
      "reviewNote": "string",
      "decidedAt": "string"
    },
    "scan": {
      "verdict": "rejected",
      "findings": [
        {
          "rule": "dynamic-code",
          "severity": "flag",
          "path": "string",
          "line": 0,
          "column": 0,
          "message": "string"
        }
      ],
      "assetFindings": [
        {
          "path": "string",
          "reason": "string"
        }
      ]
    },
    "strikes": [
      {
        "id": "string",
        "policyCode": "string",
        "note": "string",
        "createdAt": "string",
        "expiresAt": "string",
        "active": true
      }
    ],
    "trustedLane": {
      "trusted": true,
      "missing": [
        "string"
      ]
    },
    "openReports": 0,
    "activeBans": 0,
    "actions": [
      {
        "id": "string",
        "action": "string",
        "scope": "string",
        "targetUserId": "string",
        "targetSub": "string",
        "experienceId": "string",
        "reason": "string",
        "displayReason": "string",
        "rule": "string",
        "issuerKind": "string",
        "reportId": "string",
        "applyToAlts": true,
        "carriedTo": 0,
        "expiresAt": "string",
        "liftedAt": "string",
        "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperiencemoderation](https://crossly.net/docs/ref-getworldexperiencemoderation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

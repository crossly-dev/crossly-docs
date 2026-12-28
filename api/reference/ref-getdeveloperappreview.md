<!-- Synced from https://crossly.net/docs/ref-getdeveloperappreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your app's Crossly Carnival client certification, verification and review history in one read.

> Read this page on crossly.net: **[crossly.net/docs/ref-getdeveloperappreview](https://crossly.net/docs/ref-getdeveloperappreview)**, the always-current version.

## Your app's Crossly Carnival client certification, verification and review history in one read.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/review`** — Your app's Crossly Carnival client certification, verification and review history in one read.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.certification` | object | no |  |
| `data.certification.id` | string | yes |  |
| `data.certification.appId` | string | yes |  |
| `data.certification.status` | string | yes | One of: `draft` \| `approved` \| `rejected` \| `submitted` \| `revoked`. |
| `data.certification.clientName` | string | yes |  |
| `data.certification.platform` | string | yes | One of: `other` \| `web` \| `windows` \| `ios` \| `android` \| `macos` \| `linux` \| `godot` \| `xr` \| `console` \| `bot`. |
| `data.certification.clientVersion` | string | yes |  |
| `data.certification.buildUrl` | string | no |  |
| `data.certification.sourceUrl` | string | no |  |
| `data.certification.description` | string | yes |  |
| `data.certification.evidence` | DeveloperAppCertificationResponseDataEvidence[] | yes |  |
| `data.certification.passedRunId` | string | no |  |
| `data.certification.certifiedVersion` | string | no |  |
| `data.certification.readyToSubmit` | boolean | yes | The latest passing run is for the version being applied for. |
| `data.certification.blockers` | string[] | yes |  |
| `data.certification.lastRun` | object | no |  |
| `data.certification.submittedAt` | string | no |  |
| `data.certification.reviewedAt` | string | no |  |
| `data.certification.reviewNotes` | string | no |  |
| `data.certification.approvedAt` | string | no |  |
| `data.certification.revokedAt` | string | no |  |
| `data.certification.revokeReason` | string | no |  |
| `data.certification.updatedAt` | string | yes |  |
| `data.verification` | object | no |  |
| `data.verification.appId` | string | yes |  |
| `data.verification.status` | string | yes | One of: `draft` \| `approved` \| `rejected` \| `submitted` \| `revoked`. |
| `data.verification.domain` | string | no |  |
| `data.verification.txtRecord` | object | yes |  |
| `data.verification.domainVerifiedAt` | string | no |  |
| `data.verification.requestedScopes` | string[] | yes |  |
| `data.verification.approvedScopes` | string[] | yes |  |
| `data.verification.scopeDecisions` | object | yes |  |
| `data.verification.justifications` | object | yes |  |
| `data.verification.privacyPolicyUrl` | string | no |  |
| `data.verification.termsUrl` | string | no |  |
| `data.verification.supportEmail` | string | no |  |
| `data.verification.demoUrl` | string | no |  |
| `data.verification.readyToSubmit` | boolean | yes |  |
| `data.verification.blockers` | string[] | yes |  |
| `data.verification.submittedAt` | string | no |  |
| `data.verification.reviewedAt` | string | no |  |
| `data.verification.reviewNotes` | string | no |  |
| `data.verification.revokedAt` | string | no |  |
| `data.verification.revokeReason` | string | no |  |
| `data.verification.updatedAt` | string | yes |  |
| `data.history` | GetDeveloperAppReviewResponseDataHistory[] | yes |  |
| `data.history.id` | string | yes |  |
| `data.history.subject` | string | yes | One of: `verification` \| `certification` \| `conformance_run`. |
| `data.history.action` | string | yes |  |
| `data.history.byCrossly` | boolean | yes |  |
| `data.history.notes` | string | no |  |
| `data.history.metadata` | object | yes |  |
| `data.history.createdAt` | string | yes |  |

```json
{
  "data": {
    "certification": {
      "id": "string",
      "appId": "string",
      "status": "draft",
      "clientName": "string",
      "platform": "other",
      "clientVersion": "string",
      "buildUrl": "string",
      "sourceUrl": "string",
      "description": "string",
      "evidence": [
        {
          "kind": "other",
          "url": "string",
          "note": "string"
        }
      ],
      "passedRunId": "string",
      "certifiedVersion": "string",
      "readyToSubmit": true,
      "blockers": [
        "string"
      ],
      "lastRun": {
        "id": "string",
        "phase": "string",
        "finishedAt": "string"
      },
      "submittedAt": "string",
      "reviewedAt": "string",
      "reviewNotes": "string",
      "approvedAt": "string",
      "revokedAt": "string",
      "revokeReason": "string",
      "updatedAt": "string"
    },
    "verification": {
      "appId": "string",
      "status": "draft",
      "domain": "string",
      "txtRecord": {
        "name": [
          "string"
        ],
        "value": "string"
      },
      "domainVerifiedAt": "string",
      "requestedScopes": [
        "string"
      ],
      "approvedScopes": [
        "string"
      ],
      "scopeDecisions": {},
      "justifications": {},
      "privacyPolicyUrl": "string",
      "termsUrl": "string",
      "supportEmail": "string",
      "demoUrl": "string",
      "readyToSubmit": true,
      "blockers": [
        "string"
      ],
      "submittedAt": "string",
      "reviewedAt": "string",
      "reviewNotes": "string",
      "revokedAt": "string",
      "revokeReason": "string",
      "updatedAt": "string"
    },
    "history": [
      {
        "id": "string",
        "subject": "verification",
        "action": "string",
        "byCrossly": true,
        "notes": "string",
        "metadata": {},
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
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/review" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/review', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/review",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/review", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/review');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/review')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/review"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdeveloperappreview](https://crossly.net/docs/ref-getdeveloperappreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

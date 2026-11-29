<!-- Synced from https://crossly.net/docs/ref-developer-apps.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Developer apps

> Read this page on crossly.net: **[crossly.net/docs/ref-developer-apps](https://crossly.net/docs/ref-developer-apps)**, the always-current version.

## Your app's Crossly Carnival client certification, verification and review history in one read.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/review`** — Your app's Crossly Carnival client certification, verification and review history in one read.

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
| `data.certification.status` | string | yes |  |
| `data.certification.clientName` | string | yes |  |
| `data.certification.platform` | string | yes |  |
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
| `data.verification.status` | string | yes |  |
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
| `data.history.subject` | string | yes |  |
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
          "kind": "video",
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

## The Crossly Carnival client certification application (null until you create it): status, client, evidence, the passing run and what still blocks submission.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/certification`** — The Crossly Carnival client certification application (null until you create it): status, client, evidence, the passing run and what still blocks submission.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.id` | string | yes |  |
| `data.appId` | string | yes |  |
| `data.status` | string | yes |  |
| `data.clientName` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.clientVersion` | string | yes |  |
| `data.buildUrl` | string | no |  |
| `data.sourceUrl` | string | no |  |
| `data.description` | string | yes |  |
| `data.evidence` | DeveloperAppCertificationResponseDataEvidence[] | yes |  |
| `data.evidence.kind` | string | yes |  |
| `data.evidence.url` | string | yes |  |
| `data.evidence.note` | string | yes |  |
| `data.passedRunId` | string | no |  |
| `data.certifiedVersion` | string | no |  |
| `data.readyToSubmit` | boolean | yes | The latest passing run is for the version being applied for. |
| `data.blockers` | string[] | yes |  |
| `data.lastRun` | object | no |  |
| `data.lastRun.id` | string | yes |  |
| `data.lastRun.phase` | string | yes |  |
| `data.lastRun.finishedAt` | string | no |  |
| `data.submittedAt` | string | no |  |
| `data.reviewedAt` | string | no |  |
| `data.reviewNotes` | string | no |  |
| `data.approvedAt` | string | no |  |
| `data.revokedAt` | string | no |  |
| `data.revokeReason` | string | no |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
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
        "kind": "video",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/certification" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/certification', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/certification",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/certification", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/certification');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/certification')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/certification"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Create or edit the application: client name, platform, version, build and source URLs, description and evidence (report menu, chat, Policy UI). Changing the client clears the passing run.

**`PUT https://crossly.net/api/v1/developer/apps/{appId}/certification`** — Create or edit the application: client name, platform, version, build and source URLs, description and evidence (report menu, chat, Policy UI). Changing the client clears the passing run.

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
| `data.id` | string | yes |  |
| `data.appId` | string | yes |  |
| `data.status` | string | yes |  |
| `data.clientName` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.clientVersion` | string | yes |  |
| `data.buildUrl` | string | no |  |
| `data.sourceUrl` | string | no |  |
| `data.description` | string | yes |  |
| `data.evidence` | DeveloperAppCertificationResponseDataEvidence[] | yes |  |
| `data.evidence.kind` | string | yes |  |
| `data.evidence.url` | string | yes |  |
| `data.evidence.note` | string | yes |  |
| `data.passedRunId` | string | no |  |
| `data.certifiedVersion` | string | no |  |
| `data.readyToSubmit` | boolean | yes | The latest passing run is for the version being applied for. |
| `data.blockers` | string[] | yes |  |
| `data.lastRun` | object | no |  |
| `data.lastRun.id` | string | yes |  |
| `data.lastRun.phase` | string | yes |  |
| `data.lastRun.finishedAt` | string | no |  |
| `data.submittedAt` | string | no |  |
| `data.reviewedAt` | string | no |  |
| `data.reviewNotes` | string | no |  |
| `data.approvedAt` | string | no |  |
| `data.revokedAt` | string | no |  |
| `data.revokeReason` | string | no |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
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
        "kind": "video",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X PUT "https://crossly.net/api/v1/developer/apps/{appId}/certification" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/certification', {
  method: 'PUT',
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
    "PUT",
    "https://crossly.net/api/v1/developer/apps/{appId}/certification",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/developer/apps/{appId}/certification", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/certification');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/certification')
req = Net::HTTP::Put.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/certification"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PUT", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Send the application to Crossly review. Needs a passing conformance run on this client version and report-menu evidence.

**`POST https://crossly.net/api/v1/developer/apps/{appId}/certification/submit`** — Send the application to Crossly review. Needs a passing conformance run on this client version and report-menu evidence.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `PUT /v1/developer/apps/{appId}/certification`.

```json
{
  "data": {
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
        "kind": "video",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/certification/submit" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/certification/submit', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/developer/apps/{appId}/certification/submit",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/certification/submit", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/certification/submit');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/certification/submit')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/certification/submit"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Take the application out of review to edit it.

**`POST https://crossly.net/api/v1/developer/apps/{appId}/certification/withdraw`** — Take the application out of review to edit it.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `PUT /v1/developer/apps/{appId}/certification`.

```json
{
  "data": {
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
        "kind": "video",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/certification/withdraw" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/certification/withdraw', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/developer/apps/{appId}/certification/withdraw",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/certification/withdraw", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/certification/withdraw');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/certification/withdraw')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/certification/withdraw"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Your app's conformance runs, newest first.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs`** — Your app's conformance runs, newest first.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDeveloperAppConformanceRunsItem[] | yes | The rows. |
| `data.phase` | string | yes |  |
| `data.instruction` | string | yes |  |
| `data.mode` | string | yes |  |
| `data.serverId` | string | yes |  |
| `data.connections` | number | yes |  |
| `data.expiresAt` | string | yes |  |
| `data.checks` | ListDeveloperAppConformanceRunsItemChecks[] | yes |  |
| `data.checks.at` | string | no |  |
| `data.checks.status` | string | yes |  |
| `data.checks.detail` | string | yes | One sentence a developer can act on. |
| `data.checks.id` | string | yes |  |
| `data.counters` | object | yes |  |
| `data.counters.lastStatsAt` | string | no |  |
| `data.counters.frames` | number | yes |  |
| `data.counters.inputs` | number | yes |  |
| `data.counters.maxInputsPerSecond` | number | yes |  |
| `data.counters.lastInputSeq` | number | yes |  |
| `data.counters.snapshotsSent` | number | yes |  |
| `data.counters.snapshotsAcked` | number | yes |  |
| `data.counters.pings` | number | yes |  |
| `data.counters.maxPingsPerSecond` | number | yes |  |
| `data.counters.stats` | number | yes |  |
| `data.counters.chats` | number | yes |  |
| `data.id` | string | yes |  |
| `data.certificationId` | string | yes |  |
| `data.appId` | string | yes |  |
| `data.experienceId` | string | yes |  |
| `data.placeId` | string | yes |  |
| `data.clientVersion` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.finishedAt` | string | no |  |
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
      "phase": "failed",
      "instruction": "string",
      "mode": "live",
      "serverId": "string",
      "connections": 0,
      "expiresAt": "string",
      "checks": [
        {
          "at": "string",
          "status": "pending",
          "detail": "string",
          "id": "handshake"
        }
      ],
      "counters": {
        "lastStatsAt": "string",
        "frames": 0,
        "inputs": 0,
        "maxInputsPerSecond": 0,
        "lastInputSeq": 0,
        "snapshotsSent": 0,
        "snapshotsAcked": 0,
        "pings": 0,
        "maxPingsPerSecond": 0,
        "stats": 0,
        "chats": 0
      },
      "id": "string",
      "certificationId": "string",
      "appId": "string",
      "experienceId": "string",
      "placeId": "string",
      "clientVersion": "string",
      "createdAt": "string",
      "finishedAt": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Start a conformance run: a test experience only your app, signed in as you, can join. Join it with POST /v1/worlds/experiences/{experienceId}/join and follow the instruction.

**`POST https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs`** — Start a conformance run: a test experience only your app, signed in as you, can join. Join it with POST /v1/worlds/experiences/{experienceId}/join and follow the instruction.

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
| `data.phase` | string | yes |  |
| `data.instruction` | string | yes |  |
| `data.mode` | string | yes |  |
| `data.serverId` | string | yes |  |
| `data.connections` | number | yes |  |
| `data.expiresAt` | string | yes |  |
| `data.checks` | ListDeveloperAppConformanceRunsItemChecks[] | yes |  |
| `data.checks.at` | string | no |  |
| `data.checks.status` | string | yes |  |
| `data.checks.detail` | string | yes | One sentence a developer can act on. |
| `data.checks.id` | string | yes |  |
| `data.counters` | object | yes |  |
| `data.counters.lastStatsAt` | string | no |  |
| `data.counters.frames` | number | yes |  |
| `data.counters.inputs` | number | yes |  |
| `data.counters.maxInputsPerSecond` | number | yes |  |
| `data.counters.lastInputSeq` | number | yes |  |
| `data.counters.snapshotsSent` | number | yes |  |
| `data.counters.snapshotsAcked` | number | yes |  |
| `data.counters.pings` | number | yes |  |
| `data.counters.maxPingsPerSecond` | number | yes |  |
| `data.counters.stats` | number | yes |  |
| `data.counters.chats` | number | yes |  |
| `data.id` | string | yes |  |
| `data.certificationId` | string | yes |  |
| `data.appId` | string | yes |  |
| `data.experienceId` | string | yes |  |
| `data.placeId` | string | yes |  |
| `data.clientVersion` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.finishedAt` | string | no |  |

```json
{
  "data": {
    "phase": "failed",
    "instruction": "string",
    "mode": "live",
    "serverId": "string",
    "connections": 0,
    "expiresAt": "string",
    "checks": [
      {
        "at": "string",
        "status": "pending",
        "detail": "string",
        "id": "handshake"
      }
    ],
    "counters": {
      "lastStatsAt": "string",
      "frames": 0,
      "inputs": 0,
      "maxInputsPerSecond": 0,
      "lastInputSeq": 0,
      "snapshotsSent": 0,
      "snapshotsAcked": 0,
      "pings": 0,
      "maxPingsPerSecond": 0,
      "stats": 0,
      "chats": 0
    },
    "id": "string",
    "certificationId": "string",
    "appId": "string",
    "experienceId": "string",
    "placeId": "string",
    "clientVersion": "string",
    "createdAt": "string",
    "finishedAt": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## A run's step, instruction and every check with its verdict.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}`** — A run's step, instruction and every check with its verdict.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |
| `runId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/developer/apps/{appId}/conformance-runs`.

```json
{
  "data": {
    "phase": "failed",
    "instruction": "string",
    "mode": "live",
    "serverId": "string",
    "connections": 0,
    "expiresAt": "string",
    "checks": [
      {
        "at": "string",
        "status": "pending",
        "detail": "string",
        "id": "handshake"
      }
    ],
    "counters": {
      "lastStatsAt": "string",
      "frames": 0,
      "inputs": 0,
      "maxInputsPerSecond": 0,
      "lastInputSeq": 0,
      "snapshotsSent": 0,
      "snapshotsAcked": 0,
      "pings": 0,
      "maxPingsPerSecond": 0,
      "stats": 0,
      "chats": 0
    },
    "id": "string",
    "certificationId": "string",
    "appId": "string",
    "experienceId": "string",
    "placeId": "string",
    "clientVersion": "string",
    "createdAt": "string",
    "finishedAt": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Abort an open run.

**`POST https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}/abort`** — Abort an open run.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |
| `runId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.aborted` | boolean | yes |  |

```json
{
  "data": {
    "aborted": true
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}/abort" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}/abort', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}/abort",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}/abort", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}/abort');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}/abort')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs/{runId}/abort"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Releases of your certified client, newest first: the re-certification status (awaiting_run, running, carried, ops_review, approved, rejected, failed, superseded), the rule that decided it and its checks.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/client-versions`** — Releases of your certified client, newest first: the re-certification status (awaiting_run, running, carried, ops_review, approved, rejected, failed, superseded), the rule that decided it and its checks.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDeveloperAppClientVersionsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.appId` | string | yes |  |
| `data.clientVersion` | string | yes |  |
| `data.previousVersion` | string | no |  |
| `data.buildUrl` | string | no |  |
| `data.releaseNotes` | string | yes |  |
| `data.status` | string | yes |  |
| `data.rule` | string | no |  |
| `data.ruleText` | string | no |  |
| `data.runId` | string | no |  |
| `data.checks` | object | no |  |
| `data.decidedAt` | string | no |  |
| `data.decisionNotes` | string | no |  |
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
      "appId": "string",
      "clientVersion": "string",
      "previousVersion": "string",
      "buildUrl": "string",
      "releaseNotes": "string",
      "status": "superseded",
      "rule": "string",
      "ruleText": "string",
      "runId": "string",
      "checks": {},
      "decidedAt": "string",
      "decisionNotes": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/client-versions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/client-versions', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/client-versions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/client-versions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/client-versions');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/client-versions')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/client-versions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Register a new release of your certified client and start its conformance run. A pass on the same major version carries the certification automatically; a new major version goes to Crossly review; a failure keeps your previous certified version.

**`POST https://crossly.net/api/v1/developer/apps/{appId}/client-versions`** — Register a new release of your certified client and start its conformance run. A pass on the same major version carries the certification automatically; a new major version goes to Crossly review; a failure keeps your previous certified version.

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
| `data.version` | object | yes |  |
| `data.version.id` | string | yes |  |
| `data.version.appId` | string | yes |  |
| `data.version.clientVersion` | string | yes |  |
| `data.version.previousVersion` | string | no |  |
| `data.version.buildUrl` | string | no |  |
| `data.version.releaseNotes` | string | yes |  |
| `data.version.status` | string | yes |  |
| `data.version.rule` | string | no |  |
| `data.version.ruleText` | string | no |  |
| `data.version.runId` | string | no |  |
| `data.version.checks` | object | no |  |
| `data.version.decidedAt` | string | no |  |
| `data.version.decisionNotes` | string | no |  |
| `data.version.createdAt` | string | yes |  |
| `data.version.updatedAt` | string | yes |  |
| `data.run` | object | yes |  |
| `data.run.phase` | string | yes |  |
| `data.run.instruction` | string | yes |  |
| `data.run.mode` | string | yes |  |
| `data.run.serverId` | string | yes |  |
| `data.run.connections` | number | yes |  |
| `data.run.expiresAt` | string | yes |  |
| `data.run.checks` | ListDeveloperAppConformanceRunsItemChecks[] | yes |  |
| `data.run.counters` | object | yes |  |
| `data.run.id` | string | yes |  |
| `data.run.certificationId` | string | yes |  |
| `data.run.appId` | string | yes |  |
| `data.run.experienceId` | string | yes |  |
| `data.run.placeId` | string | yes |  |
| `data.run.clientVersion` | string | yes |  |
| `data.run.createdAt` | string | yes |  |
| `data.run.finishedAt` | string | no |  |

```json
{
  "data": {
    "version": {
      "id": "string",
      "appId": "string",
      "clientVersion": "string",
      "previousVersion": "string",
      "buildUrl": "string",
      "releaseNotes": "string",
      "status": "superseded",
      "rule": "string",
      "ruleText": "string",
      "runId": "string",
      "checks": {},
      "decidedAt": "string",
      "decisionNotes": "string",
      "createdAt": "string",
      "updatedAt": "string"
    },
    "run": {
      "phase": "failed",
      "instruction": "string",
      "mode": "live",
      "serverId": "string",
      "connections": 0,
      "expiresAt": "string",
      "checks": [
        {
          "at": "string",
          "status": "pending",
          "detail": "string",
          "id": "handshake"
        }
      ],
      "counters": {
        "lastStatsAt": "string",
        "frames": 0,
        "inputs": 0,
        "maxInputsPerSecond": 0,
        "lastInputSeq": 0,
        "snapshotsSent": 0,
        "snapshotsAcked": 0,
        "pings": 0,
        "maxPingsPerSecond": 0,
        "stats": 0,
        "chats": 0
      },
      "id": "string",
      "certificationId": "string",
      "appId": "string",
      "experienceId": "string",
      "placeId": "string",
      "clientVersion": "string",
      "createdAt": "string",
      "finishedAt": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/client-versions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/client-versions', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/developer/apps/{appId}/client-versions",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/client-versions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/client-versions');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/client-versions')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/client-versions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## One client release and its re-certification.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}`** — One client release and its re-certification.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |
| `versionId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.appId` | string | yes |  |
| `data.clientVersion` | string | yes |  |
| `data.previousVersion` | string | no |  |
| `data.buildUrl` | string | no |  |
| `data.releaseNotes` | string | yes |  |
| `data.status` | string | yes |  |
| `data.rule` | string | no |  |
| `data.ruleText` | string | no |  |
| `data.runId` | string | no |  |
| `data.checks` | object | no |  |
| `data.decidedAt` | string | no |  |
| `data.decisionNotes` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "appId": "string",
    "clientVersion": "string",
    "previousVersion": "string",
    "buildUrl": "string",
    "releaseNotes": "string",
    "status": "superseded",
    "rule": "string",
    "ruleText": "string",
    "runId": "string",
    "checks": {},
    "decidedAt": "string",
    "decisionNotes": "string",
    "createdAt": "string",
    "updatedAt": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Start a new conformance run for a release whose run failed, expired or was aborted.

**`POST https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run`** — Start a new conformance run for a release whose run failed, expired or was aborted.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |
| `versionId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/developer/apps/{appId}/client-versions`.

```json
{
  "data": {
    "version": {
      "id": "string",
      "appId": "string",
      "clientVersion": "string",
      "previousVersion": "string",
      "buildUrl": "string",
      "releaseNotes": "string",
      "status": "superseded",
      "rule": "string",
      "ruleText": "string",
      "runId": "string",
      "checks": {},
      "decidedAt": "string",
      "decisionNotes": "string",
      "createdAt": "string",
      "updatedAt": "string"
    },
    "run": {
      "phase": "failed",
      "instruction": "string",
      "mode": "live",
      "serverId": "string",
      "connections": 0,
      "expiresAt": "string",
      "checks": [
        {
          "at": "string",
          "status": "pending",
          "detail": "string",
          "id": "handshake"
        }
      ],
      "counters": {
        "lastStatsAt": "string",
        "frames": 0,
        "inputs": 0,
        "maxInputsPerSecond": 0,
        "lastInputSeq": 0,
        "snapshotsSent": 0,
        "snapshotsAcked": 0,
        "pings": 0,
        "maxPingsPerSecond": 0,
        "stats": 0,
        "chats": 0
      },
      "id": "string",
      "certificationId": "string",
      "appId": "string",
      "experienceId": "string",
      "placeId": "string",
      "clientVersion": "string",
      "createdAt": "string",
      "finishedAt": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## The app verification for worlds:publish / worlds:monetize (null until created): domain proof, policies, justifications and per-scope decisions.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/verification`** — The app verification for worlds:publish / worlds:monetize (null until created): domain proof, policies, justifications and per-scope decisions.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.appId` | string | yes |  |
| `data.status` | string | yes |  |
| `data.domain` | string | no |  |
| `data.txtRecord` | object | yes |  |
| `data.txtRecord.name` | string[] | yes |  |
| `data.txtRecord.value` | string | yes |  |
| `data.domainVerifiedAt` | string | no |  |
| `data.requestedScopes` | string[] | yes |  |
| `data.approvedScopes` | string[] | yes |  |
| `data.scopeDecisions` | object | yes |  |
| `data.justifications` | object | yes |  |
| `data.privacyPolicyUrl` | string | no |  |
| `data.termsUrl` | string | no |  |
| `data.supportEmail` | string | no |  |
| `data.demoUrl` | string | no |  |
| `data.readyToSubmit` | boolean | yes |  |
| `data.blockers` | string[] | yes |  |
| `data.submittedAt` | string | no |  |
| `data.reviewedAt` | string | no |  |
| `data.reviewNotes` | string | no |  |
| `data.revokedAt` | string | no |  |
| `data.revokeReason` | string | no |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/verification" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/verification', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/verification",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/verification", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/verification');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/verification')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/verification"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Create or edit the verification: domain, requested scopes with a justification each, privacy policy, terms, support email, demo.

**`PUT https://crossly.net/api/v1/developer/apps/{appId}/verification`** — Create or edit the verification: domain, requested scopes with a justification each, privacy policy, terms, support email, demo.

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
| `data.appId` | string | yes |  |
| `data.status` | string | yes |  |
| `data.domain` | string | no |  |
| `data.txtRecord` | object | yes |  |
| `data.txtRecord.name` | string[] | yes |  |
| `data.txtRecord.value` | string | yes |  |
| `data.domainVerifiedAt` | string | no |  |
| `data.requestedScopes` | string[] | yes |  |
| `data.approvedScopes` | string[] | yes |  |
| `data.scopeDecisions` | object | yes |  |
| `data.justifications` | object | yes |  |
| `data.privacyPolicyUrl` | string | no |  |
| `data.termsUrl` | string | no |  |
| `data.supportEmail` | string | no |  |
| `data.demoUrl` | string | no |  |
| `data.readyToSubmit` | boolean | yes |  |
| `data.blockers` | string[] | yes |  |
| `data.submittedAt` | string | no |  |
| `data.reviewedAt` | string | no |  |
| `data.reviewNotes` | string | no |  |
| `data.revokedAt` | string | no |  |
| `data.revokeReason` | string | no |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X PUT "https://crossly.net/api/v1/developer/apps/{appId}/verification" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/verification', {
  method: 'PUT',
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
    "PUT",
    "https://crossly.net/api/v1/developer/apps/{appId}/verification",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/developer/apps/{appId}/verification", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/verification');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/verification')
req = Net::HTTP::Put.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/verification"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PUT", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Look up the DNS TXT record crossly-app-verification=<token> on your domain (or _crossly.<domain>) now.

**`POST https://crossly.net/api/v1/developer/apps/{appId}/verification/check-domain`** — Look up the DNS TXT record crossly-app-verification=<token> on your domain (or _crossly.<domain>) now.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `PUT /v1/developer/apps/{appId}/verification`.

```json
{
  "data": {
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/verification/check-domain" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/verification/check-domain', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/developer/apps/{appId}/verification/check-domain",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/verification/check-domain", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/verification/check-domain');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/verification/check-domain')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/verification/check-domain"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Send the verification to Crossly review (each scope is decided separately).

**`POST https://crossly.net/api/v1/developer/apps/{appId}/verification/submit`** — Send the verification to Crossly review (each scope is decided separately).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `PUT /v1/developer/apps/{appId}/verification`.

```json
{
  "data": {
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/verification/submit" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/verification/submit', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/developer/apps/{appId}/verification/submit",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/verification/submit", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/verification/submit');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/verification/submit')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/verification/submit"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Your app's API health: write-request counts by status class (24 h, 7 d) across every seller using it, top error codes with advice, a retry-storm flag, the last 50 failed requests (message and correlation id only on requests made with your own account), and from Atlas: how many people authorized the app and with which scopes (counts, never who) and the token endpoint's OAuth errors by code (e.g. invalid_grant) with the latest one.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/health`** — Your app's API health: write-request counts by status class (24 h, 7 d) across every seller using it, top error codes with advice, a retry-storm flag, the last 50 failed requests (message and correlation id only on requests made with your own account), and from Atlas: how many people authorized the app and with which scopes (counts, never who) and the token endpoint's OAuth errors by code (e.g. invalid_grant) with the latest one.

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
| `data.appId` | string | yes |  |
| `data.generatedAt` | string | yes |  |
| `data.coverage` | string | yes | What the numbers count (write requests; reads are not recorded per request). |
| `data.last24h` | object | yes |  |
| `data.last24h.total` | number | yes |  |
| `data.last24h.byClass` | object | yes |  |
| `data.last24h.failed` | number | yes | Failures (4xx + 5xx). |
| `data.last24h.errorRate` | number | yes | failed / total, 0..1, 0 when there were none. |
| `data.last24h.rateLimited` | number | yes | 429s, including Crossly's `retry_storm` refusals. |
| `data.last24h.planLimited` | number | yes | 402s: a seller at a plan limit (`plan_limit_reached`). |
| `data.last7d` | object | yes |  |
| `data.last7d.total` | number | yes |  |
| `data.last7d.byClass` | object | yes |  |
| `data.last7d.failed` | number | yes | Failures (4xx + 5xx). |
| `data.last7d.errorRate` | number | yes | failed / total, 0..1, 0 when there were none. |
| `data.last7d.rateLimited` | number | yes | 429s, including Crossly's `retry_storm` refusals. |
| `data.last7d.planLimited` | number | yes | 402s: a seller at a plan limit (`plan_limit_reached`). |
| `data.topErrors` | GetDeveloperAppHealthResponseDataTopErrors[] | yes |  |
| `data.topErrors.code` | string | yes |  |
| `data.topErrors.httpStatus` | number | yes |  |
| `data.topErrors.count7d` | number | yes |  |
| `data.topErrors.count24h` | number | yes |  |
| `data.topErrors.lastSeenAt` | string | yes |  |
| `data.topErrors.sampleRoute` | string | yes | The route template of the latest occurrence, e.g. `POST /api/v1/inventory`. |
| `data.topErrors.latestMessage` | string | no |  |
| `data.topErrors.messageSource` | string | no | yours: verbatim, from your own requests. shared: a redacted template several sellers got. null: hidden. |
| `data.topErrors.affectedInstalls` | number | yes | Distinct installs (sellers) that hit it in 7 days. A count, never who. |
| `data.topErrors.advice` | string | yes | What to do about it, from the status. |
| `data.retryStorm` | object | no | The worst storm in the last hour, or null. |
| `data.retryStorm.code` | string | yes |  |
| `data.retryStorm.route` | string | yes |  |
| `data.retryStorm.httpStatus` | number | yes |  |
| `data.retryStorm.countLastHour` | number | yes |  |
| `data.retryStorm.perMinute` | number | yes |  |
| `data.retryStorm.bucketsHit` | number | yes | 5-minute buckets of the last hour it appeared in (of `bucketsTotal`). |
| `data.retryStorm.bucketsTotal` | number | yes |  |
| `data.retryStorm.firstSeenAt` | string | yes |  |
| `data.retryStorm.lastSeenAt` | string | yes |  |
| `data.retryStorm.advice` | string | yes |  |
| `data.recentFailures` | GetDeveloperAppHealthResponseDataRecentFailures[] | yes |  |
| `data.recentFailures.at` | string | yes |  |
| `data.recentFailures.route` | string | yes |  |
| `data.recentFailures.httpStatus` | number | yes |  |
| `data.recentFailures.code` | string | yes |  |
| `data.recentFailures.yours` | boolean | yes | True when you were the acting user: only then are message and correlation id shown. |
| `data.recentFailures.correlationId` | string | no |  |
| `data.recentFailures.message` | string | no |  |
| `data.atlas` | object | no | What Atlas (the authorization server) knows that the request audit cannot see: who authorized the app (counts and scopes, never who) and the token endpoint's OAuth errors by code (atlas.ts). Null with `atlasNote` when the app is not on Atlas or Atlas could not be read. |
| `data.atlas.consents` | object | no |  |
| `data.atlas.tokenEndpoint` | object | no |  |
| `data.atlasNote` | string | no |  |
| `data.privacy` | string | yes |  |

```json
{
  "data": {
    "appId": "string",
    "generatedAt": "string",
    "coverage": "string",
    "last24h": {
      "total": 0,
      "byClass": {
        "2xx": 0,
        "3xx": 0,
        "4xx": 0,
        "5xx": 0
      },
      "failed": 0,
      "errorRate": 0,
      "rateLimited": 0,
      "planLimited": 0
    },
    "last7d": {
      "total": 0,
      "byClass": {
        "2xx": 0,
        "3xx": 0,
        "4xx": 0,
        "5xx": 0
      },
      "failed": 0,
      "errorRate": 0,
      "rateLimited": 0,
      "planLimited": 0
    },
    "topErrors": [
      {
        "code": "string",
        "httpStatus": 0,
        "count7d": 0,
        "count24h": 0,
        "lastSeenAt": "string",
        "sampleRoute": "string",
        "latestMessage": "string",
        "messageSource": "shared",
        "affectedInstalls": 0,
        "advice": "string"
      }
    ],
    "retryStorm": {
      "code": "string",
      "route": "string",
      "httpStatus": 0,
      "countLastHour": 0,
      "perMinute": 0,
      "bucketsHit": 0,
      "bucketsTotal": 0,
      "firstSeenAt": "string",
      "lastSeenAt": "string",
      "advice": "string"
    },
    "recentFailures": [
      {
        "at": "string",
        "route": "string",
        "httpStatus": 0,
        "code": "string",
        "yours": true,
        "correlationId": "string",
        "message": "string"
      }
    ],
    "atlas": {
      "consents": {
        "total": 0,
        "active": 0,
        "activeLast7d": 0,
        "scopes": [
          {}
        ],
        "lastUsedAt": "string",
        "truncated": true
      },
      "tokenEndpoint": {
        "days": 0,
        "calls": 0,
        "tokenIssuances": 0,
        "errors": 0,
        "rateLimited": 0,
        "errorsByCode": [
          {}
        ],
        "latestError": {
          "code": "string",
          "endpoint": "string",
          "at": "string"
        }
      }
    },
    "atlasNote": "string",
    "privacy": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/health" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/health', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/health",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/health", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/health');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/health')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/health"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Take the verification out of review to edit it.

**`POST https://crossly.net/api/v1/developer/apps/{appId}/verification/withdraw`** — Take the verification out of review to edit it.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `PUT /v1/developer/apps/{appId}/verification`.

```json
{
  "data": {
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/verification/withdraw" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/verification/withdraw', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/developer/apps/{appId}/verification/withdraw",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/verification/withdraw", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/verification/withdraw');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/verification/withdraw')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/verification/withdraw"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Your app's public directory profile: every editable field, the listing status, what still needs review, and `preview` — the profile exactly as /seller-apps or /buyer-apps will show it.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/profile`** — Your app's public directory profile: every editable field, the listing status, what still needs review, and `preview` — the profile exactly as /seller-apps or /buyer-apps will show it.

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
| `data.appId` | string | yes |  |
| `data.listingStatus` | string | yes |  |
| `data.pendingReviewChanges` | string[] | yes | Material fields that differ from what Crossly approved — re-listing them needs review. |
| `data.audience` | string | yes |  |
| `data.audienceOverride` | string | no |  |
| `data.inferredAudience` | string | yes | What the scopes alone imply (shown as "Automatic (…)"). |
| `data.preview` | object | yes |  |
| `data.preview.clientId` | string | yes |  |
| `data.preview.slug` | string | no |  |
| `data.preview.name` | string | yes |  |
| `data.preview.tagline` | string | no |  |
| `data.preview.description` | string | no | The one-line description the consent screen shows. |
| `data.preview.longDescription` | string | no | Markdown. Render it sanitized (no raw HTML). |
| `data.preview.category` | string | no |  |
| `data.preview.audience` | string | yes |  |
| `data.preview.logoUrl` | string | no |  |
| `data.preview.bannerUrl` | string | no |  |
| `data.preview.screenshots` | string[] | yes |  |
| `data.preview.demoVideoUrl` | string | no |  |
| `data.preview.verified` | boolean | yes |  |
| `data.preview.featured` | boolean | yes |  |
| `data.preview.developerName` | string | no |  |
| `data.preview.scopes` | string[] | yes |  |
| `data.preview.capabilities` | ListAppsItemCapabilities[] | yes | "What it can access": each scope in the consent screen's own words. |
| `data.preview.monetization` | string | yes |  |
| `data.preview.revShareBps` | number | no |  |
| `data.preview.revShareCapCents` | number | no |  |
| `data.preview.revShareMinOrderCents` | number | no |  |
| `data.preview.revShareSummary` | string | no | The consent screen's revenue-share line, or null for a free app. |
| `data.preview.pricingNote` | string | no |  |
| `data.preview.homepageUrl` | string | no |  |
| `data.preview.installUrl` | string | no | Where Install sends a person: the app's install URL, else its https homepage. Null = nowhere. |
| `data.preview.supportEmail` | string | no |  |
| `data.preview.supportUrl` | string | no |  |
| `data.preview.privacyUrl` | string | no |  |
| `data.preview.termsUrl` | string | no |  |
| `data.preview.docsLinks` | ListAppsItemDocsLinks[] | yes |  |
| `data.preview.installCount` | number | yes | Live connections (grants not revoked). |
| `data.preview.listedAt` | string | no |  |
| `data.preview.profilePath` | string | yes | The canonical profile path, e.g. `/seller-apps/labelbot`. |

```json
{
  "data": {
    "appId": "string",
    "listingStatus": "string",
    "pendingReviewChanges": [
      "string"
    ],
    "audience": "seller",
    "audienceOverride": "seller",
    "inferredAudience": "seller",
    "preview": {
      "clientId": "string",
      "slug": "string",
      "name": "string",
      "tagline": "string",
      "description": "string",
      "longDescription": "string",
      "category": "string",
      "audience": "seller",
      "logoUrl": "string",
      "bannerUrl": "string",
      "screenshots": [
        "string"
      ],
      "demoVideoUrl": "string",
      "verified": true,
      "featured": true,
      "developerName": "string",
      "scopes": [
        "string"
      ],
      "capabilities": [
        {
          "id": "string",
          "label": "string",
          "description": "string"
        }
      ],
      "monetization": "string",
      "revShareBps": 0,
      "revShareCapCents": 0,
      "revShareMinOrderCents": 0,
      "revShareSummary": "string",
      "pricingNote": "string",
      "homepageUrl": "string",
      "installUrl": "string",
      "supportEmail": "string",
      "supportUrl": "string",
      "privacyUrl": "string",
      "termsUrl": "string",
      "docsLinks": [
        {
          "label": "string",
          "url": "string"
        }
      ],
      "installCount": 0,
      "listedAt": "string",
      "profilePath": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/profile" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/profile', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/profile",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/profile", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/profile');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/profile')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/profile"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Edit your app's directory profile: name, slug, tagline, description, longDescription (markdown), category, audience (auto|seller|buyer|both), logoUrl, bannerUrl (4:1, 1600×400), screenshots (≤6), demoVideoUrl, homepageUrl, installUrl, support/privacy/terms links, docsLinks [{label,url}] and pricingNote. Absent keys are kept, null clears. Images not on Crossly's CDN are copied onto it. Renaming a listed app or changing its audience sends it back to review.

**`PATCH https://crossly.net/api/v1/developer/apps/{appId}/profile`** — Edit your app's directory profile: name, slug, tagline, description, longDescription (markdown), category, audience (auto|seller|buyer|both), logoUrl, bannerUrl (4:1, 1600×400), screenshots (≤6), demoVideoUrl, homepageUrl, installUrl, support/privacy/terms links, docsLinks [{label,url}] and pricingNote. Absent keys are kept, null clears. Images not on Crossly's CDN are copied onto it. Renaming a listed app or changing its audience sends it back to review.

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
| `data.appId` | string | yes |  |
| `data.listingStatus` | string | yes |  |
| `data.pendingReviewChanges` | string[] | yes | Material fields that differ from what Crossly approved — re-listing them needs review. |
| `data.audience` | string | yes |  |
| `data.audienceOverride` | string | no |  |
| `data.inferredAudience` | string | yes | What the scopes alone imply (shown as "Automatic (…)"). |
| `data.preview` | object | yes |  |
| `data.preview.clientId` | string | yes |  |
| `data.preview.slug` | string | no |  |
| `data.preview.name` | string | yes |  |
| `data.preview.tagline` | string | no |  |
| `data.preview.description` | string | no | The one-line description the consent screen shows. |
| `data.preview.longDescription` | string | no | Markdown. Render it sanitized (no raw HTML). |
| `data.preview.category` | string | no |  |
| `data.preview.audience` | string | yes |  |
| `data.preview.logoUrl` | string | no |  |
| `data.preview.bannerUrl` | string | no |  |
| `data.preview.screenshots` | string[] | yes |  |
| `data.preview.demoVideoUrl` | string | no |  |
| `data.preview.verified` | boolean | yes |  |
| `data.preview.featured` | boolean | yes |  |
| `data.preview.developerName` | string | no |  |
| `data.preview.scopes` | string[] | yes |  |
| `data.preview.capabilities` | ListAppsItemCapabilities[] | yes | "What it can access": each scope in the consent screen's own words. |
| `data.preview.monetization` | string | yes |  |
| `data.preview.revShareBps` | number | no |  |
| `data.preview.revShareCapCents` | number | no |  |
| `data.preview.revShareMinOrderCents` | number | no |  |
| `data.preview.revShareSummary` | string | no | The consent screen's revenue-share line, or null for a free app. |
| `data.preview.pricingNote` | string | no |  |
| `data.preview.homepageUrl` | string | no |  |
| `data.preview.installUrl` | string | no | Where Install sends a person: the app's install URL, else its https homepage. Null = nowhere. |
| `data.preview.supportEmail` | string | no |  |
| `data.preview.supportUrl` | string | no |  |
| `data.preview.privacyUrl` | string | no |  |
| `data.preview.termsUrl` | string | no |  |
| `data.preview.docsLinks` | ListAppsItemDocsLinks[] | yes |  |
| `data.preview.installCount` | number | yes | Live connections (grants not revoked). |
| `data.preview.listedAt` | string | no |  |
| `data.preview.profilePath` | string | yes | The canonical profile path, e.g. `/seller-apps/labelbot`. |
| `data.decision` | object | no |  |
| `data.decision.status` | string | yes |  |
| `data.decision.needsReview` | boolean | yes | True when the change needs Crossly's review before the app is public. |
| `data.decision.changed` | UpdateDeveloperAppProfileResponseDataDecisionChangedItem[] | yes | The material fields that triggered review (empty when none did). |

```json
{
  "data": {
    "appId": "string",
    "listingStatus": "string",
    "pendingReviewChanges": [
      "string"
    ],
    "audience": "seller",
    "audienceOverride": "seller",
    "inferredAudience": "seller",
    "preview": {
      "clientId": "string",
      "slug": "string",
      "name": "string",
      "tagline": "string",
      "description": "string",
      "longDescription": "string",
      "category": "string",
      "audience": "seller",
      "logoUrl": "string",
      "bannerUrl": "string",
      "screenshots": [
        "string"
      ],
      "demoVideoUrl": "string",
      "verified": true,
      "featured": true,
      "developerName": "string",
      "scopes": [
        "string"
      ],
      "capabilities": [
        {
          "id": "string",
          "label": "string",
          "description": "string"
        }
      ],
      "monetization": "string",
      "revShareBps": 0,
      "revShareCapCents": 0,
      "revShareMinOrderCents": 0,
      "revShareSummary": "string",
      "pricingNote": "string",
      "homepageUrl": "string",
      "installUrl": "string",
      "supportEmail": "string",
      "supportUrl": "string",
      "privacyUrl": "string",
      "termsUrl": "string",
      "docsLinks": [
        {
          "label": "string",
          "url": "string"
        }
      ],
      "installCount": 0,
      "listedAt": "string",
      "profilePath": "string"
    },
    "decision": {
      "status": "listed",
      "needsReview": true,
      "changed": [
        "name"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X PATCH "https://crossly.net/api/v1/developer/apps/{appId}/profile" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/profile', {
  method: 'PATCH',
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
    "PATCH",
    "https://crossly.net/api/v1/developer/apps/{appId}/profile",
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/developer/apps/{appId}/profile", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/profile');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/profile')
req = Net::HTTP::Patch.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/profile"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PATCH", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Turn "Listed publicly" on or off. On: an app Crossly approved whose name, scopes and audience are unchanged is listed at once; anything else goes to review (pending_review). Off: unlisted immediately.

**`PUT https://crossly.net/api/v1/developer/apps/{appId}/listing`** — Turn "Listed publicly" on or off. On: an app Crossly approved whose name, scopes and audience are unchanged is listed at once; anything else goes to review (pending_review). Off: unlisted immediately.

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
| `data.appId` | string | yes |  |
| `data.listingStatus` | string | yes |  |
| `data.pendingReviewChanges` | string[] | yes | Material fields that differ from what Crossly approved — re-listing them needs review. |
| `data.audience` | string | yes |  |
| `data.audienceOverride` | string | no |  |
| `data.inferredAudience` | string | yes | What the scopes alone imply (shown as "Automatic (…)"). |
| `data.preview` | object | yes |  |
| `data.preview.clientId` | string | yes |  |
| `data.preview.slug` | string | no |  |
| `data.preview.name` | string | yes |  |
| `data.preview.tagline` | string | no |  |
| `data.preview.description` | string | no | The one-line description the consent screen shows. |
| `data.preview.longDescription` | string | no | Markdown. Render it sanitized (no raw HTML). |
| `data.preview.category` | string | no |  |
| `data.preview.audience` | string | yes |  |
| `data.preview.logoUrl` | string | no |  |
| `data.preview.bannerUrl` | string | no |  |
| `data.preview.screenshots` | string[] | yes |  |
| `data.preview.demoVideoUrl` | string | no |  |
| `data.preview.verified` | boolean | yes |  |
| `data.preview.featured` | boolean | yes |  |
| `data.preview.developerName` | string | no |  |
| `data.preview.scopes` | string[] | yes |  |
| `data.preview.capabilities` | ListAppsItemCapabilities[] | yes | "What it can access": each scope in the consent screen's own words. |
| `data.preview.monetization` | string | yes |  |
| `data.preview.revShareBps` | number | no |  |
| `data.preview.revShareCapCents` | number | no |  |
| `data.preview.revShareMinOrderCents` | number | no |  |
| `data.preview.revShareSummary` | string | no | The consent screen's revenue-share line, or null for a free app. |
| `data.preview.pricingNote` | string | no |  |
| `data.preview.homepageUrl` | string | no |  |
| `data.preview.installUrl` | string | no | Where Install sends a person: the app's install URL, else its https homepage. Null = nowhere. |
| `data.preview.supportEmail` | string | no |  |
| `data.preview.supportUrl` | string | no |  |
| `data.preview.privacyUrl` | string | no |  |
| `data.preview.termsUrl` | string | no |  |
| `data.preview.docsLinks` | ListAppsItemDocsLinks[] | yes |  |
| `data.preview.installCount` | number | yes | Live connections (grants not revoked). |
| `data.preview.listedAt` | string | no |  |
| `data.preview.profilePath` | string | yes | The canonical profile path, e.g. `/seller-apps/labelbot`. |
| `data.decision` | object | yes |  |
| `data.decision.status` | string | yes |  |
| `data.decision.needsReview` | boolean | yes | True when the change needs Crossly's review before the app is public. |
| `data.decision.changed` | UpdateDeveloperAppListingResponseDataDecisionChangedItem[] | yes | The material fields that triggered review (empty when none did). |

```json
{
  "data": {
    "appId": "string",
    "listingStatus": "string",
    "pendingReviewChanges": [
      "string"
    ],
    "audience": "seller",
    "audienceOverride": "seller",
    "inferredAudience": "seller",
    "preview": {
      "clientId": "string",
      "slug": "string",
      "name": "string",
      "tagline": "string",
      "description": "string",
      "longDescription": "string",
      "category": "string",
      "audience": "seller",
      "logoUrl": "string",
      "bannerUrl": "string",
      "screenshots": [
        "string"
      ],
      "demoVideoUrl": "string",
      "verified": true,
      "featured": true,
      "developerName": "string",
      "scopes": [
        "string"
      ],
      "capabilities": [
        {
          "id": "string",
          "label": "string",
          "description": "string"
        }
      ],
      "monetization": "string",
      "revShareBps": 0,
      "revShareCapCents": 0,
      "revShareMinOrderCents": 0,
      "revShareSummary": "string",
      "pricingNote": "string",
      "homepageUrl": "string",
      "installUrl": "string",
      "supportEmail": "string",
      "supportUrl": "string",
      "privacyUrl": "string",
      "termsUrl": "string",
      "docsLinks": [
        {
          "label": "string",
          "url": "string"
        }
      ],
      "installCount": 0,
      "listedAt": "string",
      "profilePath": "string"
    },
    "decision": {
      "status": "listed",
      "needsReview": true,
      "changed": [
        "name"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X PUT "https://crossly.net/api/v1/developer/apps/{appId}/listing" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/listing', {
  method: 'PUT',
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
    "PUT",
    "https://crossly.net/api/v1/developer/apps/{appId}/listing",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/developer/apps/{appId}/listing", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/listing');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/listing')
req = Net::HTTP::Put.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/listing"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PUT", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-developer-apps](https://crossly.net/docs/ref-developer-apps). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

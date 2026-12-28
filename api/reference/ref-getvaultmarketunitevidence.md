<!-- Synced from https://crossly.net/docs/ref-getvaultmarketunitevidence.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Evidence on a vault unit:its 3D scans (model, texture, listing photos) and its grade report (grader, grade, cert, verified against the grader record, hub intake photos). No owner identity.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketunitevidence](https://crossly.net/docs/ref-getvaultmarketunitevidence)**, the always-current version.

## Evidence on a vault unit:its 3D scans (model, texture, listing photos) and its grade report (grader, grade, cert, verified against the grader record, hub intake photos). No owner identity.

**`GET https://crossly.net/api/v1/vault-markets/units/{id}/evidence`** — Evidence on a vault unit:its 3D scans (model, texture, listing photos) and its grade report (grader, grade, cert, verified against the grader record, hub intake photos). No owner identity.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `vaultItemId` | string | yes |  |
| `scans` | GetVaultMarketUnitEvidenceResponseScans[] | yes |  |
| `scans.id` | string | yes |  |
| `scans.captureId` | string | yes |  |
| `scans.source` | string | yes | One of: `deposit` \| `owner` \| `ops` \| `grade_to_vault` \| `vault_grading` \| `grading_return`. |
| `scans.atIntake` | boolean | yes |  |
| `scans.capturedAt` | string | no |  |
| `scans.qualityScore` | number | no |  |
| `scans.longestEdgeMm` | number | no |  |
| `scans.modelUrl` | string | no | Real geometry (a .glb), when the capture produced one. |
| `scans.textureUrl` | string | no | The item's real surface, for a category mesh. |
| `scans.spinUrl` | string | no | A turntable spin, when one was made. |
| `scans.fidelity` | string | no |  |
| `scans.render` | string | yes | What the page can draw: the captured mesh, a texture, or only the photos. One of: `photos` \| `textured` \| `captured_mesh`. |
| `scans.photos` | string[] | yes |  |
| `grades` | GetVaultMarketUnitEvidenceResponseGrades[] | yes |  |
| `grades.id` | string | yes |  |
| `grades.submissionId` | string | yes |  |
| `grades.source` | string | yes | One of: `deposit` \| `owner` \| `ops` \| `grade_to_vault` \| `vault_grading` \| `grading_return`. |
| `grades.atIntake` | boolean | yes |  |
| `grades.byCrossly` | boolean | yes | Graded in a Crossly Grading Run at the hub (not the seller's own Direct account). |
| `grades.graderSlug` | string | yes |  |
| `grades.graderName` | string | yes |  |
| `grades.tierSlug` | string | no |  |
| `grades.grade` | string | no |  |
| `grades.qualifier` | string | no |  |
| `grades.sealGrade` | string | no |  |
| `grades.certNumber` | string | no |  |
| `grades.gradeKey` | string | no |  |
| `grades.certVerified` | boolean | yes | The grader's own cert record agrees with the grade. |
| `grades.verifiedAt` | string | no |  |
| `grades.prescreen` | boolean | yes |  |
| `grades.prescreenNote` | string | no |  |
| `grades.intakePhotos` | string[] | yes |  |
| `grades.status` | string | yes |  |
| `grades.gradedAt` | string | no |  |
| `model` | object | no | The best 3D view of the unit: a captured mesh first, then a texture. |
| `model.kind` | string | yes | One of: `textured` \| `captured_mesh`. |
| `model.url` | string | yes |  |
| `model.longestEdgeMm` | number | no |  |
| `summary` | object | yes |  |
| `summary.scans` | number | yes |  |
| `summary.grades` | number | yes |  |
| `summary.verifiedGrade` | boolean | yes |  |
| `summary.atIntake` | boolean | yes |  |

```json
{
  "vaultItemId": "string",
  "scans": [
    {
      "id": "string",
      "captureId": "string",
      "source": "deposit",
      "atIntake": true,
      "capturedAt": "string",
      "qualityScore": 0,
      "longestEdgeMm": 0,
      "modelUrl": "string",
      "textureUrl": "string",
      "spinUrl": "string",
      "fidelity": "string",
      "render": "photos",
      "photos": [
        "string"
      ]
    }
  ],
  "grades": [
    {
      "id": "string",
      "submissionId": "string",
      "source": "deposit",
      "atIntake": true,
      "byCrossly": true,
      "graderSlug": "string",
      "graderName": "string",
      "tierSlug": "string",
      "grade": "string",
      "qualifier": "string",
      "sealGrade": "string",
      "certNumber": "string",
      "gradeKey": "string",
      "certVerified": true,
      "verifiedAt": "string",
      "prescreen": true,
      "prescreenNote": "string",
      "intakePhotos": [
        "string"
      ],
      "status": "string",
      "gradedAt": "string"
    }
  ],
  "model": {
    "kind": "textured",
    "url": "string",
    "longestEdgeMm": 0
  },
  "summary": {
    "scans": 0,
    "grades": 0,
    "verifiedGrade": true,
    "atIntake": true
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
curl -X GET "https://crossly.net/api/v1/vault-markets/units/{id}/evidence" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/units/{id}/evidence', {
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
    "https://crossly.net/api/v1/vault-markets/units/{id}/evidence",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/units/{id}/evidence", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/units/{id}/evidence');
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

uri = URI('https://crossly.net/api/v1/vault-markets/units/{id}/evidence')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/units/{id}/evidence"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketunitevidence](https://crossly.net/docs/ref-getvaultmarketunitevidence). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

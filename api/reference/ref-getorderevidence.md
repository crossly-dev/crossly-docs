<!-- Synced from https://crossly.net/docs/ref-getorderevidence.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Everything recorded about how this order was packed and how it arrived.

> Read this page on crossly.net: **[crossly.net/docs/ref-getorderevidence](https://crossly.net/docs/ref-getorderevidence)**, the always-current version.

## Everything recorded about how this order was packed and how it arrived.

**`GET https://crossly.net/api/v1/orders/{id}/evidence`** — Everything recorded about how this order was packed and how it arrived.

Returns the packing capture and its attestation verdict, the seal comparison (dispatch vs arrival), the buyer's arrival-condition state, and the identified units that shipped. Absence is reported as absence — an empty section means nothing was recorded, never that nothing happened.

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
| `data` | object | yes |  |
| `data.grade` | object | yes |  |
| `data.grade.grade` | string | yes | One of: `none` \| `basic` \| `strong` \| `conclusive`. |
| `data.grade.points` | number | yes |  |
| `data.grade.signals` | GetOrderEvidenceResponseDataGradeSignals[] | yes |  |
| `data.grade.nextStep` | string | no | The single most valuable thing not yet done, phrased as an action. One, not a checklist. A seller given six things to fix does none of them; a seller given the one worth the most does that one. |
| `data.captures` | GetOrderEvidenceResponseDataCaptures[] | yes |  |
| `data.captures.id` | string | yes |  |
| `data.captures.kind` | string | yes |  |
| `data.captures.status` | string | yes |  |
| `data.captures.verdict` | string | no |  |
| `data.captures.videoUrl` | string | no |  |
| `data.captures.durationMs` | number | no |  |
| `data.captures.createdAt` | string | yes |  |
| `data.seal` | object | yes |  |
| `data.seal.assessment` | object | yes | The PARCEL's verdict — on a multi-seal parcel, every seal folded together. |
| `data.seal.dispatchSearchedFrames` | number | no | How many packing frames were searched to find the dispatch frame shot closest to the arrival angle. Null when the dispatch reading was simply the frame the recorder ended on. Surfaced rather than kept internal: "the best of eighteen frames matched" is a weaker claim than "the frame we took matched", and a reviewer has to be able to tell them apart. See frame-match.ts. |
| `data.seal.hasDispatch` | boolean | yes |  |
| `data.seal.hasArrival` | boolean | yes |  |
| `data.seal.arrivalSource` | string | no | Which frame the arrival side of the comparison came from. One of: `buyer` \| `courier`. |
| `data.seal.hasCourierPhoto` | boolean | yes | A courier photo exists, even if the seal was not legible in it. |
| `data.seal.total` | number | yes | How many seals the parcel carries (one per way in). |
| `data.seal.seals` | GetOrderEvidenceResponseDataSealSeals[] | yes | Each seal's own comparison, by position. |
| `data.seal.foreignSeals` | number | yes | Arrival-side photos of a seal that is none of this order's. |
| `data.packing` | object | no | The packing video as a whole — one clip or several, and every break between them. |
| `data.packing.verdict` | string | yes | One of: `partial` \| `attested` \| `discrepancy` \| `unusable`. |
| `data.packing.clips` | GetOrderEvidenceResponseDataPackingClips[] | yes |  |
| `data.packing.boundaries` | GetOrderEvidenceResponseDataPackingBoundaries[] | yes |  |
| `data.packing.headline` | string | yes |  |
| `data.arrival` | object | yes |  |
| `data.arrival.state` | string | yes | One of: `declined` \| `submitted` \| `not_requested` \| `awaiting` \| `window_closed`. |
| `data.arrival.windowHours` | number | yes |  |
| `data.arrival.requestedAt` | string | no |  |
| `data.arrival.closesAt` | string | no | When the window shuts. Null when nothing was ever asked. |
| `data.arrival.detail` | string | yes |  |
| `data.arrival.photos` | string[] | yes |  |
| `data.units` | GetOrderEvidenceResponseDataUnits[] | yes |  |
| `data.units.unitId` | string | yes |  |
| `data.units.identifiers` | object[] | yes |  |

```json
{
  "data": {
    "grade": {
      "grade": "none",
      "points": 0,
      "signals": [
        {
          "key": "packing_capture",
          "points": 0,
          "detail": "string"
        }
      ],
      "nextStep": "string"
    },
    "captures": [
      {
        "id": "string",
        "kind": "string",
        "status": "string",
        "verdict": "string",
        "videoUrl": "string",
        "durationMs": 0,
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "seal": {
      "assessment": {
        "verdict": "unknown",
        "reasons": [
          {}
        ],
        "headline": "string"
      },
      "dispatchSearchedFrames": 0,
      "hasDispatch": true,
      "hasArrival": true,
      "arrivalSource": "buyer",
      "hasCourierPhoto": true,
      "total": 0,
      "seals": [
        {
          "position": 0,
          "spot": "string",
          "hasDispatch": true,
          "hasArrival": true,
          "arrivalSource": "buyer",
          "assessment": {}
        }
      ],
      "foreignSeals": 0
    },
    "packing": {
      "verdict": "partial",
      "clips": [
        {
          "index": 0,
          "captureId": "string",
          "verdict": "partial",
          "durationMs": 0,
          "fileBinding": "string",
          "videoUrl": "string"
        }
      ],
      "boundaries": [
        {
          "after": 0,
          "gapMs": 0,
          "state": "open",
          "seals": [
            {}
          ],
          "detail": "string"
        }
      ],
      "headline": "string"
    },
    "arrival": {
      "state": "declined",
      "windowHours": 0,
      "requestedAt": "2024-01-01T00:00:00Z",
      "closesAt": "2024-01-01T00:00:00Z",
      "detail": "string",
      "photos": [
        "string"
      ]
    },
    "units": [
      {
        "unitId": "string",
        "identifiers": [
          {}
        ]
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
curl -X GET "https://crossly.net/api/v1/orders/{id}/evidence" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}/evidence', {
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
    "https://crossly.net/api/v1/orders/{id}/evidence",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/orders/{id}/evidence", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}/evidence');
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

uri = URI('https://crossly.net/api/v1/orders/{id}/evidence')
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}/evidence"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getorderevidence](https://crossly.net/docs/ref-getorderevidence). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

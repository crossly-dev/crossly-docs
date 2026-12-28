<!-- Synced from https://crossly.net/docs/ref-getvaultattestation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Vault attestations: independent physical counts, the insurance certificate (with a warning when insured value in the vault exceeds its aggregate or per-occurrence limit), SOC 1 Type II and SOC 2 reports. Each carries its signed document.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultattestation](https://crossly.net/docs/ref-getvaultattestation)**, the always-current version.

## Vault attestations: independent physical counts, the insurance certificate (with a warning when insured value in the vault exceeds its aggregate or per-occurrence limit), SOC 1 Type II and SOC 2 reports. Each carries its signed document.

**`GET https://crossly.net/api/v1/vault/attestations`** — Vault attestations: independent physical counts, the insurance certificate (with a warning when insured value in the vault exceeds its aggregate or per-occurrence limit), SOC 1 Type II and SOC 2 reports. Each carries its signed document.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `latest` | object | yes |  |
| `latest.other` | object | no |  |
| `latest.other.id` | string | yes |  |
| `latest.other.kind` | string | yes | One of: `other` \| `physical_count` \| `insurance_certificate` \| `soc1_type2` \| `soc2`. |
| `latest.other.title` | string | yes |  |
| `latest.other.firm` | string | no |  |
| `latest.other.periodStart` | string | no |  |
| `latest.other.periodEnd` | string | no |  |
| `latest.other.sampleSize` | number | no |  |
| `latest.other.unitsCounted` | number | no |  |
| `latest.other.exceptions` | number | no |  |
| `latest.other.exceptionsNote` | string | no |  |
| `latest.other.documentUrl` | string | no |  |
| `latest.other.insurer` | string | no |  |
| `latest.other.policyRef` | string | no |  |
| `latest.other.lossPayee` | string | no |  |
| `latest.other.aggregateLimitCents` | number | no |  |
| `latest.other.perOccurrenceLimitCents` | number | no |  |
| `latest.other.expiresOn` | string | no |  |
| `latest.other.expired` | boolean | yes |  |
| `latest.other.notes` | string | no |  |
| `latest.other.createdAt` | string | yes |  |
| `latest.other.withdrawnAt` | string | no |  |
| `latest.other.withdrawnReason` | string | no |  |
| `latest.physical_count` | object | no |  |
| `latest.physical_count.id` | string | yes |  |
| `latest.physical_count.kind` | string | yes | One of: `other` \| `physical_count` \| `insurance_certificate` \| `soc1_type2` \| `soc2`. |
| `latest.physical_count.title` | string | yes |  |
| `latest.physical_count.firm` | string | no |  |
| `latest.physical_count.periodStart` | string | no |  |
| `latest.physical_count.periodEnd` | string | no |  |
| `latest.physical_count.sampleSize` | number | no |  |
| `latest.physical_count.unitsCounted` | number | no |  |
| `latest.physical_count.exceptions` | number | no |  |
| `latest.physical_count.exceptionsNote` | string | no |  |
| `latest.physical_count.documentUrl` | string | no |  |
| `latest.physical_count.insurer` | string | no |  |
| `latest.physical_count.policyRef` | string | no |  |
| `latest.physical_count.lossPayee` | string | no |  |
| `latest.physical_count.aggregateLimitCents` | number | no |  |
| `latest.physical_count.perOccurrenceLimitCents` | number | no |  |
| `latest.physical_count.expiresOn` | string | no |  |
| `latest.physical_count.expired` | boolean | yes |  |
| `latest.physical_count.notes` | string | no |  |
| `latest.physical_count.createdAt` | string | yes |  |
| `latest.physical_count.withdrawnAt` | string | no |  |
| `latest.physical_count.withdrawnReason` | string | no |  |
| `latest.insurance_certificate` | object | no |  |
| `latest.insurance_certificate.id` | string | yes |  |
| `latest.insurance_certificate.kind` | string | yes | One of: `other` \| `physical_count` \| `insurance_certificate` \| `soc1_type2` \| `soc2`. |
| `latest.insurance_certificate.title` | string | yes |  |
| `latest.insurance_certificate.firm` | string | no |  |
| `latest.insurance_certificate.periodStart` | string | no |  |
| `latest.insurance_certificate.periodEnd` | string | no |  |
| `latest.insurance_certificate.sampleSize` | number | no |  |
| `latest.insurance_certificate.unitsCounted` | number | no |  |
| `latest.insurance_certificate.exceptions` | number | no |  |
| `latest.insurance_certificate.exceptionsNote` | string | no |  |
| `latest.insurance_certificate.documentUrl` | string | no |  |
| `latest.insurance_certificate.insurer` | string | no |  |
| `latest.insurance_certificate.policyRef` | string | no |  |
| `latest.insurance_certificate.lossPayee` | string | no |  |
| `latest.insurance_certificate.aggregateLimitCents` | number | no |  |
| `latest.insurance_certificate.perOccurrenceLimitCents` | number | no |  |
| `latest.insurance_certificate.expiresOn` | string | no |  |
| `latest.insurance_certificate.expired` | boolean | yes |  |
| `latest.insurance_certificate.notes` | string | no |  |
| `latest.insurance_certificate.createdAt` | string | yes |  |
| `latest.insurance_certificate.withdrawnAt` | string | no |  |
| `latest.insurance_certificate.withdrawnReason` | string | no |  |
| `latest.soc1_type2` | object | no |  |
| `latest.soc1_type2.id` | string | yes |  |
| `latest.soc1_type2.kind` | string | yes | One of: `other` \| `physical_count` \| `insurance_certificate` \| `soc1_type2` \| `soc2`. |
| `latest.soc1_type2.title` | string | yes |  |
| `latest.soc1_type2.firm` | string | no |  |
| `latest.soc1_type2.periodStart` | string | no |  |
| `latest.soc1_type2.periodEnd` | string | no |  |
| `latest.soc1_type2.sampleSize` | number | no |  |
| `latest.soc1_type2.unitsCounted` | number | no |  |
| `latest.soc1_type2.exceptions` | number | no |  |
| `latest.soc1_type2.exceptionsNote` | string | no |  |
| `latest.soc1_type2.documentUrl` | string | no |  |
| `latest.soc1_type2.insurer` | string | no |  |
| `latest.soc1_type2.policyRef` | string | no |  |
| `latest.soc1_type2.lossPayee` | string | no |  |
| `latest.soc1_type2.aggregateLimitCents` | number | no |  |
| `latest.soc1_type2.perOccurrenceLimitCents` | number | no |  |
| `latest.soc1_type2.expiresOn` | string | no |  |
| `latest.soc1_type2.expired` | boolean | yes |  |
| `latest.soc1_type2.notes` | string | no |  |
| `latest.soc1_type2.createdAt` | string | yes |  |
| `latest.soc1_type2.withdrawnAt` | string | no |  |
| `latest.soc1_type2.withdrawnReason` | string | no |  |
| `latest.soc2` | object | no |  |
| `latest.soc2.id` | string | yes |  |
| `latest.soc2.kind` | string | yes | One of: `other` \| `physical_count` \| `insurance_certificate` \| `soc1_type2` \| `soc2`. |
| `latest.soc2.title` | string | yes |  |
| `latest.soc2.firm` | string | no |  |
| `latest.soc2.periodStart` | string | no |  |
| `latest.soc2.periodEnd` | string | no |  |
| `latest.soc2.sampleSize` | number | no |  |
| `latest.soc2.unitsCounted` | number | no |  |
| `latest.soc2.exceptions` | number | no |  |
| `latest.soc2.exceptionsNote` | string | no |  |
| `latest.soc2.documentUrl` | string | no |  |
| `latest.soc2.insurer` | string | no |  |
| `latest.soc2.policyRef` | string | no |  |
| `latest.soc2.lossPayee` | string | no |  |
| `latest.soc2.aggregateLimitCents` | number | no |  |
| `latest.soc2.perOccurrenceLimitCents` | number | no |  |
| `latest.soc2.expiresOn` | string | no |  |
| `latest.soc2.expired` | boolean | yes |  |
| `latest.soc2.notes` | string | no |  |
| `latest.soc2.createdAt` | string | yes |  |
| `latest.soc2.withdrawnAt` | string | no |  |
| `latest.soc2.withdrawnReason` | string | no |  |
| `attestations` | GetVaultAttestationResponseAttestations[] | yes |  |
| `attestations.id` | string | yes |  |
| `attestations.kind` | string | yes | One of: `other` \| `physical_count` \| `insurance_certificate` \| `soc1_type2` \| `soc2`. |
| `attestations.title` | string | yes |  |
| `attestations.firm` | string | no |  |
| `attestations.periodStart` | string | no |  |
| `attestations.periodEnd` | string | no |  |
| `attestations.sampleSize` | number | no |  |
| `attestations.unitsCounted` | number | no |  |
| `attestations.exceptions` | number | no |  |
| `attestations.exceptionsNote` | string | no |  |
| `attestations.documentUrl` | string | no |  |
| `attestations.insurer` | string | no |  |
| `attestations.policyRef` | string | no |  |
| `attestations.lossPayee` | string | no |  |
| `attestations.aggregateLimitCents` | number | no |  |
| `attestations.perOccurrenceLimitCents` | number | no |  |
| `attestations.expiresOn` | string | no |  |
| `attestations.expired` | boolean | yes |  |
| `attestations.notes` | string | no |  |
| `attestations.createdAt` | string | yes |  |
| `attestations.withdrawnAt` | string | no |  |
| `attestations.withdrawnReason` | string | no |  |
| `insurance` | object | yes |  |
| `insurance.certificateId` | string | no |  |
| `insurance.certificateExpiresOn` | string | no |  |
| `insurance.unitsWithoutInsuredValue` | number | yes |  |
| `insurance.warningCode` | string | no |  |
| `insurance.totalInsuredCents` | number | yes |  |
| `insurance.aggregateLimitCents` | number | no |  |
| `insurance.coverageBps` | number | no | Aggregate limit over total insured value; null without a certificate. |
| `insurance.uncoveredCents` | number | yes | Insured value the aggregate limit does not reach. |
| `insurance.keysOverOccurrence` | GetVaultAttestationResponseInsuranceKeysOverOccurrence[] | yes | Keys whose units together exceed the per-occurrence limit (one loss event). |
| `insurance.keysOverOccurrence.bookKey` | string | yes |  |
| `insurance.keysOverOccurrence.insuredCents` | number | yes |  |
| `insurance.keysOverOccurrence.overCents` | number | yes |  |
| `insurance.warning` | string | no |  |
| `kinds` | GetVaultAttestationResponseKindsItem[] | yes |  |

```json
{
  "latest": {
    "other": {
      "id": "string",
      "kind": "other",
      "title": "string",
      "firm": "string",
      "periodStart": "string",
      "periodEnd": "string",
      "sampleSize": 0,
      "unitsCounted": 0,
      "exceptions": 0,
      "exceptionsNote": "string",
      "documentUrl": "string",
      "insurer": "string",
      "policyRef": "string",
      "lossPayee": "string",
      "aggregateLimitCents": 0,
      "perOccurrenceLimitCents": 0,
      "expiresOn": "string",
      "expired": true,
      "notes": "string",
      "createdAt": "string",
      "withdrawnAt": "string",
      "withdrawnReason": "string"
    },
    "physical_count": {
      "id": "string",
      "kind": "other",
      "title": "string",
      "firm": "string",
      "periodStart": "string",
      "periodEnd": "string",
      "sampleSize": 0,
      "unitsCounted": 0,
      "exceptions": 0,
      "exceptionsNote": "string",
      "documentUrl": "string",
      "insurer": "string",
      "policyRef": "string",
      "lossPayee": "string",
      "aggregateLimitCents": 0,
      "perOccurrenceLimitCents": 0,
      "expiresOn": "string",
      "expired": true,
      "notes": "string",
      "createdAt": "string",
      "withdrawnAt": "string",
      "withdrawnReason": "string"
    },
    "insurance_certificate": {
      "id": "string",
      "kind": "other",
      "title": "string",
      "firm": "string",
      "periodStart": "string",
      "periodEnd": "string",
      "sampleSize": 0,
      "unitsCounted": 0,
      "exceptions": 0,
      "exceptionsNote": "string",
      "documentUrl": "string",
      "insurer": "string",
      "policyRef": "string",
      "lossPayee": "string",
      "aggregateLimitCents": 0,
      "perOccurrenceLimitCents": 0,
      "expiresOn": "string",
      "expired": true,
      "notes": "string",
      "createdAt": "string",
      "withdrawnAt": "string",
      "withdrawnReason": "string"
    },
    "soc1_type2": {
      "id": "string",
      "kind": "other",
      "title": "string",
      "firm": "string",
      "periodStart": "string",
      "periodEnd": "string",
      "sampleSize": 0,
      "unitsCounted": 0,
      "exceptions": 0,
      "exceptionsNote": "string",
      "documentUrl": "string",
      "insurer": "string",
      "policyRef": "string",
      "lossPayee": "string",
      "aggregateLimitCents": 0,
      "perOccurrenceLimitCents": 0,
      "expiresOn": "string",
      "expired": true,
      "notes": "string",
      "createdAt": "string",
      "withdrawnAt": "string",
      "withdrawnReason": "string"
    },
    "soc2": {
      "id": "string",
      "kind": "other",
      "title": "string",
      "firm": "string",
      "periodStart": "string",
      "periodEnd": "string",
      "sampleSize": 0,
      "unitsCounted": 0,
      "exceptions": 0,
      "exceptionsNote": "string",
      "documentUrl": "string",
      "insurer": "string",
      "policyRef": "string",
      "lossPayee": "string",
      "aggregateLimitCents": 0,
      "perOccurrenceLimitCents": 0,
      "expiresOn": "string",
      "expired": true,
      "notes": "string",
      "createdAt": "string",
      "withdrawnAt": "string",
      "withdrawnReason": "string"
    }
  },
  "attestations": [
    {
      "id": "string",
      "kind": "other",
      "title": "string",
      "firm": "string",
      "periodStart": "string",
      "periodEnd": "string",
      "sampleSize": 0,
      "unitsCounted": 0,
      "exceptions": 0,
      "exceptionsNote": "string",
      "documentUrl": "string",
      "insurer": "string",
      "policyRef": "string",
      "lossPayee": "string",
      "aggregateLimitCents": 0,
      "perOccurrenceLimitCents": 0,
      "expiresOn": "string",
      "expired": true,
      "notes": "string",
      "createdAt": "string",
      "withdrawnAt": "string",
      "withdrawnReason": "string"
    }
  ],
  "insurance": {
    "certificateId": "string",
    "certificateExpiresOn": "string",
    "unitsWithoutInsuredValue": 0,
    "warningCode": "string",
    "totalInsuredCents": 0,
    "aggregateLimitCents": 0,
    "coverageBps": 0,
    "uncoveredCents": 0,
    "keysOverOccurrence": [
      {
        "bookKey": "string",
        "insuredCents": 0,
        "overCents": 0
      }
    ],
    "warning": "string"
  },
  "kinds": [
    "other"
  ]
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
curl -X GET "https://crossly.net/api/v1/vault/attestations" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault/attestations', {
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
    "https://crossly.net/api/v1/vault/attestations",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault/attestations", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault/attestations');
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

uri = URI('https://crossly.net/api/v1/vault/attestations')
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
    .uri(URI.create("https://crossly.net/api/v1/vault/attestations"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultattestation](https://crossly.net/docs/ref-getvaultattestation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

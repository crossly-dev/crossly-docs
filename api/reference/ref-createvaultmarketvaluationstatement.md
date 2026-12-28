<!-- Synced from https://crossly.net/docs/ref-createvaultmarketvaluationstatement.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Issue an insurance or appraisal statement for a day: frozen with the sha256 of its record, sealed in the Crossly audit chain, with a public verify link. preparedFor and policyRef are printed on it and never shown on verify. Moves no money.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketvaluationstatement](https://crossly.net/docs/ref-createvaultmarketvaluationstatement)**, the always-current version.

## Issue an insurance or appraisal statement for a day: frozen with the sha256 of its record, sealed in the Crossly audit chain, with a public verify link. preparedFor and policyRef are printed on it and never shown on verify. Moves no money.

**`POST https://crossly.net/api/v1/vault-markets/valuation-statements`** — Issue an insurance or appraisal statement for a day: frozen with the sha256 of its record, sealed in the Crossly audit chain, with a public verify link. preparedFor and policyRef are printed on it and never shown on verify. Moves no money.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `purpose` | string | yes | One of: `appraisal` \| `insurance`. |
| `asOf` |  | no |  |
| `subaccountId` |  | no |  |
| `preparedFor` |  | no |  |
| `policyRef` |  | no |  |

```json
{
  "purpose": "appraisal",
  "asOf": {},
  "subaccountId": {},
  "preparedFor": {},
  "policyRef": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `issued` | boolean | yes |  |
| `hash` | string | yes |  |
| `seal` | object | yes |  |
| `seal.auditSeq` | number | yes |  |
| `seal.auditHash` | string | yes |  |
| `kind` | string | yes |  |
| `version` | string | yes |  |
| `id` | string | no |  |
| `purpose` | string | yes | One of: `appraisal` \| `insurance`. |
| `title` | string | yes |  |
| `asOf` | string | yes |  |
| `issuedAt` | string | yes |  |
| `account` | object | yes |  |
| `account.label` | string | yes |  |
| `account.kind` | string | yes | One of: `individual` \| `subaccount`. |
| `account.subaccountId` | string | no |  |
| `preparedFor` | string | no |  |
| `policyRef` | string | no |  |
| `units` | CreateVaultMarketValuationStatementResponseUnits[] | yes |  |
| `units.vaultItemId` | string | yes |  |
| `units.receiptNo` | string | no |  |
| `units.bookKey` | string | yes |  |
| `units.title` | string | yes |  |
| `units.categoryName` | string | no |  |
| `units.condition` | string | yes |  |
| `units.grade` | string | no | "PSA 10"; null = ungraded. |
| `units.grader` | string | no |  |
| `units.certNo` | string | no |  |
| `units.markCents` | number | no | The mark for the statement day (or the newest within 90 days before it); null = no mark. |
| `units.markQuality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `units.markDay` | string | no |  |
| `units.lastTrade` | object | no | The newest eligible trade in this book key on or before the statement day. |
| `units.lastTrade.cents` | number | yes |  |
| `units.lastTrade.at` | string | yes |  |
| `units.valueCents` | number | no | What the statement counts the unit at: the mark, or null when it has none. |
| `units.pledged` | boolean | yes |  |
| `units.vaultInsuredCents` | number | no | The value the vault's own policy carries for the unit while in custody, if recorded. |
| `totals` | object | yes |  |
| `totals.units` | number | yes |  |
| `totals.markedUnits` | number | yes |  |
| `totals.unmarkedUnits` | number | yes |  |
| `totals.pledgedUnits` | number | yes |  |
| `totals.totalCents` | number | yes |  |
| `totals.byQuality` | object | yes |  |
| `totals.byQuality.none` | object | yes |  |
| `totals.byQuality.C` | object | yes |  |
| `totals.byQuality.A` | object | yes |  |
| `totals.byQuality.B` | object | yes |  |
| `methodology` | string[] | yes |  |
| `notes` | string[] | yes |  |
| `verifyUrl` | string | no |  |
| `venue` | string | yes |  |
| `shares` | object | no | Round 13: Vault Shares held on the day (shares-views.ts shareHoldingsSummary). Valued at the last share price: an implied value, quality C, listed apart and never added to the units' mark-based totals. |
| `shares.lines` | CreateVaultMarketValuationStatementResponseSharesLines[] | yes |  |
| `shares.lines.seriesId` | string | yes |  |
| `shares.lines.code` | string | yes |  |
| `shares.lines.title` | string | no |  |
| `shares.lines.shares` | number | yes |  |
| `shares.lines.totalShares` | number | yes |  |
| `shares.lines.pctText` | string | yes |  |
| `shares.lines.priceCents` | number | yes |  |
| `shares.lines.impliedValueCents` | number | yes |  |
| `shares.impliedValueCents` | number | yes |  |
| `shares.note` | string | yes |  |

```json
{
  "issued": true,
  "hash": "string",
  "seal": {
    "auditSeq": 0,
    "auditHash": "string"
  },
  "kind": "string",
  "version": "string",
  "id": "string",
  "purpose": "appraisal",
  "title": "string",
  "asOf": "string",
  "issuedAt": "string",
  "account": {
    "label": "string",
    "kind": "individual",
    "subaccountId": "string"
  },
  "preparedFor": "string",
  "policyRef": "string",
  "units": [
    {
      "vaultItemId": "string",
      "receiptNo": "string",
      "bookKey": "string",
      "title": "string",
      "categoryName": "string",
      "condition": "string",
      "grade": "string",
      "grader": "string",
      "certNo": "string",
      "markCents": 0,
      "markQuality": "none",
      "markDay": "string",
      "lastTrade": {
        "cents": 0,
        "at": "string"
      },
      "valueCents": 0,
      "pledged": true,
      "vaultInsuredCents": 0
    }
  ],
  "totals": {
    "units": 0,
    "markedUnits": 0,
    "unmarkedUnits": 0,
    "pledgedUnits": 0,
    "totalCents": 0,
    "byQuality": {
      "none": {
        "units": 0,
        "cents": 0
      },
      "C": {
        "units": 0,
        "cents": 0
      },
      "A": {
        "units": 0,
        "cents": 0
      },
      "B": {
        "units": 0,
        "cents": 0
      }
    }
  },
  "methodology": [
    "string"
  ],
  "notes": [
    "string"
  ],
  "verifyUrl": "string",
  "venue": "string",
  "shares": {
    "lines": [
      {
        "seriesId": "string",
        "code": "string",
        "title": "string",
        "shares": 0,
        "totalShares": 0,
        "pctText": "string",
        "priceCents": 0,
        "impliedValueCents": 0
      }
    ],
    "impliedValueCents": 0,
    "note": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/valuation-statements" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"purpose":"appraisal","asOf":{},"subaccountId":{},"preparedFor":{},"policyRef":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/valuation-statements', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"purpose":"appraisal","asOf":{},"subaccountId":{},"preparedFor":{},"policyRef":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/valuation-statements",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"purpose": "appraisal", "asOf": {}, "subaccountId": {}, "preparedFor": {}, "policyRef": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/valuation-statements", strings.NewReader(`{"purpose":"appraisal","asOf":{},"subaccountId":{},"preparedFor":{},"policyRef":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/valuation-statements');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"purpose":"appraisal","asOf":{},"subaccountId":{},"preparedFor":{},"policyRef":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/valuation-statements')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"purpose":"appraisal","asOf":{},"subaccountId":{},"preparedFor":{},"policyRef":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/valuation-statements"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"purpose\":\"appraisal\",\"asOf\":{},\"subaccountId\":{},\"preparedFor\":{},\"policyRef\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketvaluationstatement](https://crossly.net/docs/ref-createvaultmarketvaluationstatement). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

<!-- Synced from https://crossly.net/docs/ref-getvaultmarketunitstory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One vault unit's story, oldest first: intake (with scan and grade evidence when it has some), grades, owners, sales at their prices, loans, pledges, Hall of Grails exhibitions, receipt-token exports and redemptions, and each warehouse-receipt hash-chain step (re-verified on read: chain.ok). People are named only while their public vault profile is on; others are 'A collector'.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketunitstory](https://crossly.net/docs/ref-getvaultmarketunitstory)**, the always-current version.

## One vault unit's story, oldest first: intake (with scan and grade evidence when it has some), grades, owners, sales at their prices, loans, pledges, Hall of Grails exhibitions, receipt-token exports and redemptions, and each warehouse-receipt hash-chain step (re-verified on read: chain.ok). People are named only while their public vault profile is on; others are 'A collector'.

**`GET https://crossly.net/api/v1/vault-markets/units/{id}/story`** — One vault unit's story, oldest first: intake (with scan and grade evidence when it has some), grades, owners, sales at their prices, loans, pledges, Hall of Grails exhibitions, receipt-token exports and redemptions, and each warehouse-receipt hash-chain step (re-verified on read: chain.ok). People are named only while their public vault profile is on; others are 'A collector'.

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
| `unit` | object | yes |  |
| `unit.id` | string | yes |  |
| `unit.title` | string | no |  |
| `unit.imageUrl` | string | no |  |
| `unit.bookKey` | string | no |  |
| `unit.gradeLabel` | string | no |  |
| `unit.status` | string | yes |  |
| `unit.statusLabel` | string | yes |  |
| `unit.shelf` | string | no |  |
| `unit.since` | string | yes |  |
| `unit.certNo` | string | no |  |
| `holder` | object | yes |  |
| `holder.label` | string | yes |  |
| `holder.handle` | string | no |  |
| `holder.profileUrl` | string | no |  |
| `holder.you` | boolean | yes |  |
| `mark` | object | yes |  |
| `mark.cents` | number | no |  |
| `mark.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `mark.asOf` | string | no |  |
| `viewer` | string | yes | 'holder' sees everything about their unit; 'public' is the share page. One of: `public` \| `holder`. |
| `shareable` | boolean | yes | Anyone with the link can read it (the holder's public vault profile is on). |
| `shareUrl` | string | yes |  |
| `badges` | GetVaultMarketUnitStoryResponseBadgesItem[] | yes |  |
| `chain` | object | no |  |
| `chain.receipts` | number | yes |  |
| `chain.events` | number | yes |  |
| `chain.ok` | boolean | yes | Every receipt's chain re-walked on this read and intact. |
| `chain.broken` | object | no |  |
| `chain.broken.receiptNo` | string | yes |  |
| `chain.broken.seq` | number | no |  |
| `chain.receiptNo` | string | no | The live receipt's number and head hash, if it has one. |
| `chain.head` | string | no |  |
| `stats` | object | yes |  |
| `stats.owners` | number | yes |  |
| `stats.sales` | number | yes |  |
| `stats.lastSaleCents` | number | no |  |
| `stats.daysInVault` | number | no |  |
| `events` | GetVaultMarketUnitStoryResponseEvents[] | yes |  |
| `events.id` | string | yes | Stable across reads: `<kind>:<source row id>`. |
| `events.at` | string | yes |  |
| `events.kind` | string | yes | One of: `graded` \| `sale` \| `receipt` \| `received` \| `evidence` \| `released` \| `transfer` \| `pledged` \| `lent` \| `foreclosed` \| `recalled` \| `sent_in` \| `vaulted_from_grading` \| `bought_in` \| `grading_sent` \| `grading_returned` \| `loan_returned` \| `hall_on_show` \| `hall_ended` \| `token_exported` \| `token_redeemed` \| `shipped_out`. |
| `events.group` | string | yes | One of: `token` \| `grade` \| `receipt` \| `owner` \| `hall` \| `intake` \| `custody` \| `loan`. |
| `events.title` | string | yes |  |
| `events.detail` | string | no |  |
| `events.priceCents` | number | no | A sale's price (cents). Only sales carry one. |
| `events.from` | object | no |  |
| `events.from.label` | string | yes |  |
| `events.from.handle` | string | no |  |
| `events.from.profileUrl` | string | no |  |
| `events.from.you` | boolean | yes |  |
| `events.to` | object | no |  |
| `events.to.label` | string | yes |  |
| `events.to.handle` | string | no |  |
| `events.to.profileUrl` | string | no |  |
| `events.to.you` | boolean | yes |  |
| `events.chain` | object | no |  |
| `events.chain.receiptNo` | string | yes |  |
| `events.chain.seq` | number | yes |  |
| `events.chain.status` | string | yes |  |
| `events.chain.holderHash` | string | yes |  |
| `events.chain.prevHash` | string | yes |  |
| `events.chain.hash` | string | yes |  |
| `events.evidence` | object | no |  |
| `events.evidence.kind` | string | yes |  |
| `events.evidence.label` | string | yes |  |
| `events.evidence.url` | string | no |  |
| `events.evidence.previewUrl` | string | no |  |
| `events.href` | string | no | A page about this event, for the holder only (their loan, their token). |
| `marketHref` | string | no |  |

```json
{
  "unit": {
    "id": "string",
    "title": "string",
    "imageUrl": "string",
    "bookKey": "string",
    "gradeLabel": "string",
    "status": "string",
    "statusLabel": "string",
    "shelf": "string",
    "since": "string",
    "certNo": "string"
  },
  "holder": {
    "label": "string",
    "handle": "string",
    "profileUrl": "string",
    "you": true
  },
  "mark": {
    "cents": 0,
    "quality": "none",
    "asOf": "string"
  },
  "viewer": "public",
  "shareable": true,
  "shareUrl": "string",
  "badges": [
    "graded"
  ],
  "chain": {
    "receipts": 0,
    "events": 0,
    "ok": true,
    "broken": {
      "receiptNo": "string",
      "seq": 0
    },
    "receiptNo": "string",
    "head": "string"
  },
  "stats": {
    "owners": 0,
    "sales": 0,
    "lastSaleCents": 0,
    "daysInVault": 0
  },
  "events": [
    {
      "id": "string",
      "at": "string",
      "kind": "graded",
      "group": "token",
      "title": "string",
      "detail": "string",
      "priceCents": 0,
      "from": {
        "label": "string",
        "handle": "string",
        "profileUrl": "string",
        "you": true
      },
      "to": {
        "label": "string",
        "handle": "string",
        "profileUrl": "string",
        "you": true
      },
      "chain": {
        "receiptNo": "string",
        "seq": 0,
        "status": "string",
        "holderHash": "string",
        "prevHash": "string",
        "hash": "string"
      },
      "evidence": {
        "kind": "string",
        "label": "string",
        "url": "string",
        "previewUrl": "string"
      },
      "href": "string"
    }
  ],
  "marketHref": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/units/{id}/story" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/units/{id}/story', {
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
    "https://crossly.net/api/v1/vault-markets/units/{id}/story",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/units/{id}/story", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/units/{id}/story');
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

uri = URI('https://crossly.net/api/v1/vault-markets/units/{id}/story')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/units/{id}/story"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketunitstory](https://crossly.net/docs/ref-getvaultmarketunitstory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

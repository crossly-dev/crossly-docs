<!-- Synced from https://crossly.net/docs/ref-getvaultreceipt.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One of your receipts with its full hash chain (issued, transferred, pledged, released, surrendered), re-verified on read: `chain.ok` is false if any event was altered.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultreceipt](https://crossly.net/docs/ref-getvaultreceipt)**, the always-current version.

## One of your receipts with its full hash chain (issued, transferred, pledged, released, surrendered), re-verified on read: `chain.ok` is false if any event was altered.

**`GET https://crossly.net/api/v1/vault/receipts/{receiptNo}`** — One of your receipts with its full hash chain (issued, transferred, pledged, released, surrendered), re-verified on read: `chain.ok` is false if any event was altered.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `receiptNo` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `receiptNo` | string | yes |  |
| `issuer` | string | yes |  |
| `form` | string | yes | One of: `non_negotiable` \| `negotiable`. |
| `termsVersion` | string | yes |  |
| `status` | string | yes | One of: `void` \| `pledged` \| `issued` \| `transferred` \| `surrendered`. |
| `certNo` | string | no |  |
| `bookKey` | string | yes |  |
| `title` | string | no |  |
| `imageUrl` | string | no |  |
| `head` | string | yes |  |
| `chain` | object | yes |  |
| `chain.ok` | boolean | yes |  |
| `chain.brokenAtSeq` | number | no |  |
| `chain.events` | number | yes |  |
| `events` | GetVaultReceiptResponseEvents[] | yes |  |
| `events.ref` | string | no |  |
| `events.actor` | string | no |  |
| `events.fromUserId` | string | no |  |
| `events.toUserId` | string | no |  |
| `events.seq` | number | yes |  |
| `events.kind` | string | yes |  |
| `events.status` | string | yes |  |
| `events.holderHash` | string | yes |  |
| `events.at` | string | yes |  |
| `events.prevHash` | string | yes |  |
| `events.hash` | string | yes |  |

```json
{
  "receiptNo": "string",
  "issuer": "string",
  "form": "non_negotiable",
  "termsVersion": "string",
  "status": "void",
  "certNo": "string",
  "bookKey": "string",
  "title": "string",
  "imageUrl": "string",
  "head": "string",
  "chain": {
    "ok": true,
    "brokenAtSeq": 0,
    "events": 0
  },
  "events": [
    {
      "ref": "string",
      "actor": "string",
      "fromUserId": "string",
      "toUserId": "string",
      "seq": 0,
      "kind": "string",
      "status": "string",
      "holderHash": "string",
      "at": "string",
      "prevHash": "string",
      "hash": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/vault/receipts/{receiptNo}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault/receipts/{receiptNo}', {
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
    "https://crossly.net/api/v1/vault/receipts/{receiptNo}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault/receipts/{receiptNo}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault/receipts/{receiptNo}');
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

uri = URI('https://crossly.net/api/v1/vault/receipts/{receiptNo}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault/receipts/{receiptNo}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultreceipt](https://crossly.net/docs/ref-getvaultreceipt). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

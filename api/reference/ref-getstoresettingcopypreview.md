<!-- Synced from https://crossly.net/docs/ref-getstoresettingcopypreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Preview copying settings from one of your stores to others: per store and group, rows to add, overwrite, skip and remove.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstoresettingcopypreview](https://crossly.net/docs/ref-getstoresettingcopypreview)**, the always-current version.

## Preview copying settings from one of your stores to others: per store and group, rows to add, overwrite, skip and remove.

**`GET https://crossly.net/api/v1/store-settings/copy/preview`** — Preview copying settings from one of your stores to others: per store and group, rows to add, overwrite, skip and remove.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `fromStorefrontId` | query | string | yes |  |
| `toStorefrontIds` | query | string | yes | Target store ids, comma-separated (at most 50). |
| `families` | query | string | no | Comma-separated groups, or 'all' (default). |
| `mode` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | string | yes | One of: `replace` \| `merge`. |
| `fromStorefrontId` | string | yes |  |
| `stores` | CreateStoreSettingCopyResponseStores[] | yes |  |
| `stores.storefrontId` | string | yes |  |
| `stores.storeName` | string | yes |  |
| `stores.families` | object[] | yes |  |

```json
{
  "mode": "replace",
  "fromStorefrontId": "string",
  "stores": [
    {
      "storefrontId": "string",
      "storeName": "string",
      "families": [
        {}
      ]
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
curl -X GET "https://crossly.net/api/v1/store-settings/copy/preview?fromStorefrontId=<fromStorefrontId>&toStorefrontIds=<toStorefrontIds>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/store-settings/copy/preview?fromStorefrontId=<fromStorefrontId>&toStorefrontIds=<toStorefrontIds>', {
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
    "https://crossly.net/api/v1/store-settings/copy/preview?fromStorefrontId=<fromStorefrontId>&toStorefrontIds=<toStorefrontIds>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/store-settings/copy/preview?fromStorefrontId=<fromStorefrontId>&toStorefrontIds=<toStorefrontIds>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/store-settings/copy/preview?fromStorefrontId=<fromStorefrontId>&toStorefrontIds=<toStorefrontIds>');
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

uri = URI('https://crossly.net/api/v1/store-settings/copy/preview?fromStorefrontId=<fromStorefrontId>&toStorefrontIds=<toStorefrontIds>')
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
    .uri(URI.create("https://crossly.net/api/v1/store-settings/copy/preview?fromStorefrontId=<fromStorefrontId>&toStorefrontIds=<toStorefrontIds>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstoresettingcopypreview](https://crossly.net/docs/ref-getstoresettingcopypreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

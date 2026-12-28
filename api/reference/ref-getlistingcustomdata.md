<!-- Synced from https://crossly.net/docs/ref-getlistingcustomdata.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A listing's custom data: its status on each of its store's custom channels (null = not on it) and its custom field values by key.

> Read this page on crossly.net: **[crossly.net/docs/ref-getlistingcustomdata](https://crossly.net/docs/ref-getlistingcustomdata)**, the always-current version.

## A listing's custom data: its status on each of its store's custom channels (null = not on it) and its custom field values by key.

**`GET https://crossly.net/api/v1/listings/{id}/custom-data`** — A listing's custom data: its status on each of its store's custom channels (null = not on it) and its custom field values by key.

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
| `data.listingId` | string | yes |  |
| `data.values` | object | yes |  |
| `data.fields` | ListCustomFieldsItem[] | yes |  |
| `data.fields.id` | string | yes |  |
| `data.fields.key` | string | yes |  |
| `data.fields.label` | string | yes |  |
| `data.fields.type` | string | yes | One of: `number` \| `date` \| `select` \| `text`. |
| `data.fields.options` | string[] | yes |  |
| `data.fields.showInGrid` | boolean | yes |  |
| `data.fields.position` | number | yes |  |
| `data.fields.storefrontId` | string | yes |  |
| `data.fields.createdAt` | string | yes |  |
| `data.fields.updatedAt` | string | yes |  |
| `data.channels` | GetListingCustomDataResponseDataChannels[] | yes |  |
| `data.channels.channelId` | string | yes |  |
| `data.channels.name` | string | yes |  |
| `data.channels.iconColor` | string | no |  |
| `data.channels.platform` | string | yes |  |
| `data.channels.status` | string | no | One of: `listed` \| `sold` \| `ended`. |
| `data.channels.url` | string | no |  |
| `data.channels.price` | number | no | Dollars; null = the listing's own price. |
| `data.channels.platformListingId` | string | no |  |
| `data.channels.soldAt` | string | no |  |
| `data.channels.updatedAt` | string | no |  |

```json
{
  "data": {
    "listingId": "string",
    "values": {},
    "fields": [
      {
        "id": "string",
        "key": "string",
        "label": "string",
        "type": "number",
        "options": [
          "string"
        ],
        "showInGrid": true,
        "position": 0,
        "storefrontId": "string",
        "createdAt": "string",
        "updatedAt": "string"
      }
    ],
    "channels": [
      {
        "channelId": "string",
        "name": "string",
        "iconColor": "string",
        "platform": "string",
        "status": "listed",
        "url": "string",
        "price": 0,
        "platformListingId": "string",
        "soldAt": "string",
        "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/listings/{id}/custom-data" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/{id}/custom-data', {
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
    "https://crossly.net/api/v1/listings/{id}/custom-data",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listings/{id}/custom-data", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/{id}/custom-data');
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

uri = URI('https://crossly.net/api/v1/listings/{id}/custom-data')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/{id}/custom-data"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getlistingcustomdata](https://crossly.net/docs/ref-getlistingcustomdata). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

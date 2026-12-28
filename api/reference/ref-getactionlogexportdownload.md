<!-- Synced from https://crossly.net/docs/ref-getactionlogexportdownload.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Download a finished Activity Log export (for 24 hours after it completes).

> Read this page on crossly.net: **[crossly.net/docs/ref-getactionlogexportdownload](https://crossly.net/docs/ref-getactionlogexportdownload)**, the always-current version.

## Download a finished Activity Log export (for 24 hours after it completes).

**`GET https://crossly.net/api/v1/action-log/exports/{exportId}/download`** — Download a finished Activity Log export (for 24 hours after it completes).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `exportId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `locked` | boolean | yes | The **`locked`** read-only property of the ReadableStream interface returns whether or not the readable stream is locked to a reader. [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/locked) |
| `cancel` | object | yes | The **`cancel()`** method of the ReadableStream interface returns a Promise that resolves when the stream is canceled. [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/cancel) |
| `getReader` | object | yes | The **`getReader()`** method of the ReadableStream interface creates a reader and locks the stream to it. [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/getReader) |
| `pipeThrough` | object | yes | The **`pipeThrough()`** method of the ReadableStream interface provides a chainable way of piping the current stream through a transform stream or any other writable/readable pair. [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/pipeThrough) |
| `pipeTo` | object | yes | The **`pipeTo()`** method of the ReadableStream interface pipes the current `ReadableStream` to a given WritableStream and returns a Promise that fulfills when the piping process completes successfully, or rejects if any errors were encountered. [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/pipeTo) |
| `tee` | object | yes | The **`tee()`** method of the two-element array containing the two resulting branches as new ReadableStream instances. [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/tee) |
| `values` | object | yes |  |
| `__@asyncIterator@1345` | object | yes |  |

```json
{
  "locked": true,
  "cancel": {},
  "getReader": {},
  "pipeThrough": {},
  "pipeTo": {},
  "tee": {},
  "values": {},
  "__@asyncIterator@1345": {}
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
curl -X GET "https://crossly.net/api/v1/action-log/exports/{exportId}/download" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/action-log/exports/{exportId}/download', {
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
    "https://crossly.net/api/v1/action-log/exports/{exportId}/download",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/action-log/exports/{exportId}/download", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/action-log/exports/{exportId}/download');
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

uri = URI('https://crossly.net/api/v1/action-log/exports/{exportId}/download')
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
    .uri(URI.create("https://crossly.net/api/v1/action-log/exports/{exportId}/download"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getactionlogexportdownload](https://crossly.net/docs/ref-getactionlogexportdownload). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

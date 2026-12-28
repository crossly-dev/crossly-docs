<!-- Synced from https://crossly.net/docs/ref-updatedevicesetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change a paired computer's controls. Any subset; null resets a field to Crossly's default.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatedevicesetting](https://crossly.net/docs/ref-updatedevicesetting)**, the always-current version.

## Change a paired computer's controls. Any subset; null resets a field to Crossly's default.

**`PATCH https://crossly.net/api/v1/devices/{id}/settings`** — Change a paired computer's controls. Any subset; null resets a field to Crossly's default.

keepWarmAccountIds: null = every eligible connected account, [] = none. The computer picks the change up on its next policy refresh (within the hour); print defaults apply to the next job queued.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `keepWarmAccountIds` | string[] | no |  |
| `backupSchedule` | string | no | One of: `off` \| `daily` \| `weekly`. |
| `backupRetention` | integer | no |  |
| `defaultLabelPrinter` | string | no |  |
| `defaultLabelSize` | string | no | One of: `4x6` \| `letter` \| `a4` \| `2x2` \| `1x1` \| `2x3.5`. |

```json
{
  "keepWarmAccountIds": [
    "string"
  ],
  "backupSchedule": "off",
  "backupRetention": 0,
  "defaultLabelPrinter": "string",
  "defaultLabelSize": "4x6"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.deviceId` | string | yes |  |
| `data.keepWarmAccountIds` | string[] | no | The marketplace accounts this computer keeps signed in. `null` = every eligible connected account (the behaviour before this setting existed); `[]` = none. |
| `data.backupSchedule` | string | no | `null` = Crossly's default schedule (the server policy's interval). One of: `off` \| `daily` \| `weekly`. |
| `data.backupRetention` | number | no | How many backups stay on disk. `null` = Crossly's default. |
| `data.defaultLabelPrinter` | string | no | The printer labels go to when a job names none. One of the computer's reported printers, or null. |
| `data.defaultLabelSize` | string | no | The label size a job that names none prints at. `null` = whatever the job's caller asked for. One of: `4x6` \| `letter` \| `a4` \| `2x2` \| `1x1` \| `2x3.5`. |
| `data.updatedAt` | string | no |  |

```json
{
  "data": {
    "deviceId": "string",
    "keepWarmAccountIds": [
      "string"
    ],
    "backupSchedule": "off",
    "backupRetention": 0,
    "defaultLabelPrinter": "string",
    "defaultLabelSize": "4x6",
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
curl -X PATCH "https://crossly.net/api/v1/devices/{id}/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keepWarmAccountIds":["string"],"backupSchedule":"off","backupRetention":0,"defaultLabelPrinter":"string","defaultLabelSize":"4x6"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/devices/{id}/settings', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"keepWarmAccountIds":["string"],"backupSchedule":"off","backupRetention":0,"defaultLabelPrinter":"string","defaultLabelSize":"4x6"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/devices/{id}/settings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"keepWarmAccountIds": ["string"], "backupSchedule": "off", "backupRetention": 0, "defaultLabelPrinter": "string", "defaultLabelSize": "4x6"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/devices/{id}/settings", strings.NewReader(`{"keepWarmAccountIds":["string"],"backupSchedule":"off","backupRetention":0,"defaultLabelPrinter":"string","defaultLabelSize":"4x6"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/devices/{id}/settings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"keepWarmAccountIds":["string"],"backupSchedule":"off","backupRetention":0,"defaultLabelPrinter":"string","defaultLabelSize":"4x6"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/devices/{id}/settings')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"keepWarmAccountIds":["string"],"backupSchedule":"off","backupRetention":0,"defaultLabelPrinter":"string","defaultLabelSize":"4x6"}'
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
    .uri(URI.create("https://crossly.net/api/v1/devices/{id}/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"keepWarmAccountIds\":[\"string\"],\"backupSchedule\":\"off\",\"backupRetention\":0,\"defaultLabelPrinter\":\"string\",\"defaultLabelSize\":\"4x6\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatedevicesetting](https://crossly.net/docs/ref-updatedevicesetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

<!-- Synced from https://crossly.net/docs/ref-getdevicesetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A paired computer's own controls: keep-warm accounts, backups, printing defaults.

> Read this page on crossly.net: **[crossly.net/docs/ref-getdevicesetting](https://crossly.net/docs/ref-getdevicesetting)**, the always-current version.

## A paired computer's own controls: keep-warm accounts, backups, printing defaults.

**`GET https://crossly.net/api/v1/devices/{id}/settings`** — A paired computer's own controls: keep-warm accounts, backups, printing defaults.

Also returns what each control may choose from: the connected accounts the computer can keep signed in, its printers, the label sizes it can print, and Crossly’s defaults. A null setting follows the default.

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
| `data.settings` | object | yes |  |
| `data.settings.deviceId` | string | yes |  |
| `data.settings.keepWarmAccountIds` | string[] | no | The marketplace accounts this computer keeps signed in. `null` = every eligible connected account (the behaviour before this setting existed); `[]` = none. |
| `data.settings.backupSchedule` | string | no | `null` = Crossly's default schedule (the server policy's interval). One of: `off` \| `daily` \| `weekly`. |
| `data.settings.backupRetention` | number | no | How many backups stay on disk. `null` = Crossly's default. |
| `data.settings.defaultLabelPrinter` | string | no | The printer labels go to when a job names none. One of the computer's reported printers, or null. |
| `data.settings.defaultLabelSize` | string | no | The label size a job that names none prints at. `null` = whatever the job's caller asked for. One of: `4x6` \| `letter` \| `a4` \| `2x2` \| `1x1` \| `2x3.5`. |
| `data.settings.updatedAt` | string | no |  |
| `data.keepWarmCandidates` | GetDeviceSettingResponseDataKeepWarmCandidates[] | yes |  |
| `data.keepWarmCandidates.accountId` | string | yes |  |
| `data.keepWarmCandidates.platform` | string | yes |  |
| `data.keepWarmCandidates.label` | string | no | The handle the seller recognises it by, when we know it. |
| `data.keepWarmCandidates.status` | string | yes |  |
| `data.printers` | string[] | yes |  |
| `data.printMedia` | GetDeviceSettingResponseDataPrintMediaItem[] | yes | Label sizes this computer can print (protocol.ts printMediaFor). |
| `data.defaults` | object | yes | The server policy's defaults, so a control can say "Crossly default (7)". |
| `data.defaults.backupEveryHours` | number | yes |  |
| `data.defaults.backupKeep` | number | yes |  |

```json
{
  "data": {
    "settings": {
      "deviceId": "string",
      "keepWarmAccountIds": [
        "string"
      ],
      "backupSchedule": "off",
      "backupRetention": 0,
      "defaultLabelPrinter": "string",
      "defaultLabelSize": "4x6",
      "updatedAt": "string"
    },
    "keepWarmCandidates": [
      {
        "accountId": "string",
        "platform": "string",
        "label": "string",
        "status": "string"
      }
    ],
    "printers": [
      "string"
    ],
    "printMedia": [
      "4x6"
    ],
    "defaults": {
      "backupEveryHours": 0,
      "backupKeep": 0
    }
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
curl -X GET "https://crossly.net/api/v1/devices/{id}/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/devices/{id}/settings', {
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
    "https://crossly.net/api/v1/devices/{id}/settings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/devices/{id}/settings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/devices/{id}/settings');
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

uri = URI('https://crossly.net/api/v1/devices/{id}/settings')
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
    .uri(URI.create("https://crossly.net/api/v1/devices/{id}/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdevicesetting](https://crossly.net/docs/ref-getdevicesetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

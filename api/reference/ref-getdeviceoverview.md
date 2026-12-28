<!-- Synced from https://crossly.net/docs/ref-getdeviceoverview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Everything Crossly runs on: the browser extension, paired computers, the seller app and print agents.

> Read this page on crossly.net: **[crossly.net/docs/ref-getdeviceoverview](https://crossly.net/docs/ref-getdeviceoverview)**, the always-current version.

## Everything Crossly runs on: the browser extension, paired computers, the seller app and print agents.

**`GET https://crossly.net/api/v1/devices/overview`** — Everything Crossly runs on: the browser extension, paired computers, the seller app and print agents.

extension: the newest release, whether a browser is talking to Crossly now, each browser profile with its last heartbeat and build, and the cookie accounts the extension keeps signed in. desktop: the paired computers. phones: the seller-app sign-ins (null when they could not be read) and the phones with alerts on. print: the paired computers that can print.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.extension` | object | yes |  |
| `data.extension.latestVersion` | string | yes |  |
| `data.extension.minVersion` | string | yes |  |
| `data.extension.chromeWebStoreUrl` | string | yes |  |
| `data.extension.firefoxAddonsUrl` | string | no |  |
| `data.extension.online` | boolean | yes | Some browser sent an extension request in the last 15 minutes. |
| `data.extension.profiles` | GetDeviceOverviewResponseDataExtensionProfiles[] | yes |  |
| `data.extension.keptAccounts` | GetDeviceOverviewResponseDataExtensionKeptAccounts[] | yes |  |
| `data.desktop` | object | yes |  |
| `data.desktop.computers` | GetDeviceOverviewResponseDataDesktopComputers[] | yes |  |
| `data.phones` | object | yes |  |
| `data.phones.appUrl` | string | yes | Where the seller app is installed from (the App Store and Google Play links live there). |
| `data.phones.appQr` | string | no | That link as a QR code (PNG data URL), to scan with the phone; null when it could not be drawn. |
| `data.phones.appSessions` | GetDeviceOverviewResponseDataPhonesAppSessions[] | no | Null when Atlas could not be read (the page says so; never "no sessions"). |
| `data.phones.pushTokens` | GetDeviceOverviewResponseDataPhonesPushTokens[] | yes |  |
| `data.print` | object | yes |  |
| `data.print.agents` | GetDeviceOverviewResponseDataDesktopComputers[] | yes |  |

```json
{
  "data": {
    "extension": {
      "latestVersion": "string",
      "minVersion": "string",
      "chromeWebStoreUrl": "string",
      "firefoxAddonsUrl": "string",
      "online": true,
      "profiles": [
        {
          "id": "string",
          "browser": "string",
          "version": "string",
          "lastSeenAt": "string"
        }
      ],
      "keptAccounts": [
        {
          "id": "string",
          "platform": "string",
          "label": "string",
          "username": "string",
          "status": "string",
          "lastBrowserPushAt": "string"
        }
      ]
    },
    "desktop": {
      "computers": [
        {
          "id": "string",
          "name": "string",
          "os": "string",
          "capabilities": [
            "string"
          ],
          "printers": [
            "string"
          ],
          "defaultPrinter": "string",
          "lastSeenAt": "string",
          "online": true
        }
      ]
    },
    "phones": {
      "appUrl": "string",
      "appQr": "string",
      "appSessions": [
        {
          "id": "string",
          "device": "string",
          "location": "string",
          "lastActiveAt": "string",
          "isCurrent": true
        }
      ],
      "pushTokens": [
        {
          "id": "string",
          "platform": "string",
          "createdAt": "string",
          "lastUsedAt": "string"
        }
      ]
    },
    "print": {
      "agents": [
        {
          "id": "string",
          "name": "string",
          "os": "string",
          "capabilities": [
            "string"
          ],
          "printers": [
            "string"
          ],
          "defaultPrinter": "string",
          "lastSeenAt": "string",
          "online": true
        }
      ]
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
curl -X GET "https://crossly.net/api/v1/devices/overview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/devices/overview', {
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
    "https://crossly.net/api/v1/devices/overview",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/devices/overview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/devices/overview');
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

uri = URI('https://crossly.net/api/v1/devices/overview')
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
    .uri(URI.create("https://crossly.net/api/v1/devices/overview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdeviceoverview](https://crossly.net/docs/ref-getdeviceoverview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

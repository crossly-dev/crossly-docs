<!-- Synced from https://crossly.net/docs/ref-connections.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Connections

> Read this page on crossly.net: **[crossly.net/docs/ref-connections](https://crossly.net/docs/ref-connections)**, the always-current version.

## Health of each connected marketplace account, with a plain-English diagnosis.

**`GET https://crossly.net/api/v1/connection-health`** — Health of each connected marketplace account, with a plain-English diagnosis.

One entry per ACCOUNT, not per platform — a healthy slot 1 must not speak for a dead slot 2. States that were never measured are reported as "unknown" rather than as failures.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `includeUnconnected` | query | boolean | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `extension` | object | yes |  |
| `extension.online` | boolean | yes | Heartbeat within the last 15 minutes. False is NOT proof of breakage — a closed browser looks the same — so it is always paired with the durable timestamp below. |
| `extension.lastBrowserPushAt` | string | no | Newest browser push across every account. The durable answer to "when did the extension last do anything", surviving a Redis flush. |
| `extension.lastBrowserPushAgo` | string | yes |  |
| `extension.reportedVersion` | string | no | Highest version any platform's browser report carried, or null when the extension has never told us (it does not send one today — see the service README notes in routes/extension-health.ts). |
| `accounts` | GetConnectionHealthResponseAccounts[] | yes |  |
| `accounts.platformName` | string | yes |  |
| `accounts.accountId` | string | no |  |
| `accounts.accountSlot` | number | no |  |
| `accounts.label` | string | no |  |
| `accounts.platformUsername` | string | no |  |
| `accounts.summary` | string | yes | Plain-English "what is true" + "what to do". Never empty. |
| `accounts.action` | string | yes |  |
| `accounts.liveness` | object | yes |  |
| `accounts.liveness.lastBrowserPushAt` | string | no | The clean "the browser pushed cookies" signal. |
| `accounts.liveness.lastBrowserPushAgo` | string | yes |  |
| `accounts.liveness.lastSyncedAt` | string | no | Also stamped by the executor on any successful server-side call, so it is NOT evidence the extension is alive. Exposed for debugging only. |
| `accounts.liveness.lastUsedAt` | string | no | Last server-exec attempt, success or fail. |
| `accounts.liveness.lastUsedAgo` | string | yes |  |
| `accounts.liveness.authFailureStreak` | number | yes |  |
| `accounts.browser` | object | no | What the browser itself last reported, when it has reported at all. |
| `accounts.browser.observations` | object[] | yes |  |
| `accounts.browser.cookieCount` | number | yes |  |
| `accounts.browser.extensionVersion` | string | no |  |
| `accounts.browser.observedAt` | string | yes |  |
| `accounts.browser.observedAgo` | string | yes |  |
| `accounts.platform` | string | yes |  |
| `accounts.state` | string | yes |  |
| `accounts.severity` | string | yes |  |
| `accounts.audience` | string | yes |  |
| `accounts.anchors` | object | no |  |
| `accounts.anchors.expected` | string[] | yes | What we were looking for. Empty ⇒ this platform is unmonitored. |
| `accounts.anchors.observations` | object[] | yes |  |
| `accounts.anchors.present` | string[] | yes | Name found carrying a non-empty value — the only honest "logged in". |
| `accounts.anchors.empty` | string[] | yes | Name found, value is the empty string. The Whatnot class. |
| `accounts.anchors.missing` | string[] | yes | Name not in the jar at all. |
| `accounts.anchors.cookieCount` | number | yes |  |
| `accounts.anchors.observedCookieNames` | string[] | yes | Cookie names actually in the jar, truncated. This is the payload that turns "anchors missing" into a diagnosis: if the jar holds 30 cookies and none are ours, a rename is the likely story; if it holds three device cookies, the browser is signed out. NAMES ONLY — never values. |
| `accounts.notes` | string[] | yes | Secondary observations that do not change the verdict but change the debugging. Always safe to show; never the only thing shown. |
| `generatedAt` | string | yes |  |

```json
{
  "extension": {
    "online": true,
    "lastBrowserPushAt": "string",
    "lastBrowserPushAgo": "string",
    "reportedVersion": "string"
  },
  "accounts": [
    {
      "platformName": "string",
      "accountId": "string",
      "accountSlot": 0,
      "label": "string",
      "platformUsername": "string",
      "summary": "string",
      "action": "string",
      "liveness": {
        "lastBrowserPushAt": "string",
        "lastBrowserPushAgo": "string",
        "lastSyncedAt": "string",
        "lastUsedAt": "string",
        "lastUsedAgo": "string",
        "authFailureStreak": 0
      },
      "browser": {
        "observations": [
          {}
        ],
        "cookieCount": 0,
        "extensionVersion": "string",
        "observedAt": "string",
        "observedAgo": "string"
      },
      "platform": "string",
      "state": "unknown",
      "severity": "unknown",
      "audience": "seller",
      "anchors": {
        "expected": [
          "string"
        ],
        "observations": [
          {}
        ],
        "present": [
          "string"
        ],
        "empty": [
          "string"
        ],
        "missing": [
          "string"
        ],
        "cookieCount": 0,
        "observedCookieNames": [
          "string"
        ]
      },
      "notes": [
        "string"
      ]
    }
  ],
  "generatedAt": "string"
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/connection-health" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/connection-health', {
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
    "https://crossly.net/api/v1/connection-health",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/connection-health", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/connection-health');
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

uri = URI('https://crossly.net/api/v1/connection-health')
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
    .uri(URI.create("https://crossly.net/api/v1/connection-health"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Machines paired to this account, and what each can do.

**`GET https://crossly.net/api/v1/devices`** — Machines paired to this account, and what each can do.

Capabilities are what the machine DECLARED it can do at pairing — print, scan_watch, browser, cookie_jar, proxy_bind, scale. A machine only declares "scale" when one actually answered, never on the assumption that one might.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDevicesItem[] | yes | The rows. |
| `data.capabilities` | string[] | yes |  |
| `data.lastSeenAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.os` | string | no |  |
| `data.version` | string | no |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "capabilities": [
        "string"
      ],
      "lastSeenAt": "string",
      "createdAt": "string",
      "id": "string",
      "name": "string",
      "os": "string",
      "version": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/devices" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/devices', {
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
    "https://crossly.net/api/v1/devices",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/devices", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/devices');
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

uri = URI('https://crossly.net/api/v1/devices')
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
    .uri(URI.create("https://crossly.net/api/v1/devices"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-connections](https://crossly.net/docs/ref-connections). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

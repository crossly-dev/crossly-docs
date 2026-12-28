<!-- Synced from https://crossly.net/docs/ref-getdiscord.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Crossly Discord app link: Discord account, whether DMs reach you, install links, alert settings and channel feeds.

> Read this page on crossly.net: **[crossly.net/docs/ref-getdiscord](https://crossly.net/docs/ref-getdiscord)**, the always-current version.

## Your Crossly Discord app link: Discord account, whether DMs reach you, install links, alert settings and channel feeds.

**`GET https://crossly.net/api/v1/discord`** — Your Crossly Discord app link: Discord account, whether DMs reach you, install links, alert settings and channel feeds.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.available` | boolean | yes | The deployment has the Discord app configured. |
| `data.linked` | boolean | yes |  |
| `data.discordUserId` | string | no |  |
| `data.username` | string | no |  |
| `data.dmBlocked` | boolean | yes | Discord refused a DM (they block DMs from apps); alerts resume after their next command. |
| `data.userInstalled` | boolean | yes |  |
| `data.linkedAt` | string | no |  |
| `data.communityAvailable` | boolean | yes | The deployment has a community server set up: the connect pages show "Join the Crossly community server". |
| `data.communityJoined` | boolean | yes | Linked with the community-join box ticked and Discord added them (they may have left since). |
| `data.roleConnection` | boolean | yes | Linked Roles are live for this link (Discord shows the Crossly connection on their profile). |
| `data.installUrl` | string | no | Add the app to your Discord account (user install). |
| `data.serverInstallUrl` | string | no | Add the app to a server (for a channel feed). |
| `data.alerts` | object | yes |  |
| `data.alerts.muted` | GetDiscordResponseDataAlertsMutedItem[] | yes | Alert keys turned off for Discord (the phone's own switches apply first). |
| `data.alerts.mode` | string | yes | instant: each alert as it happens; daily: one summary a day at `dailyHour`. One of: `daily` \| `instant`. |
| `data.alerts.dailyHour` | number | yes | 0-23, in the account's notification time zone. |
| `data.feeds` | GetDiscordResponseDataFeeds[] | yes |  |
| `data.feeds.id` | string | yes |  |
| `data.feeds.guildId` | string | yes |  |
| `data.feeds.channelId` | string | yes |  |
| `data.feeds.storefrontId` | string | no |  |
| `data.feeds.events` | GetDiscordResponseDataFeedsEventsItem[] | yes |  |
| `data.feeds.createdAt` | string | yes |  |

```json
{
  "data": {
    "available": true,
    "linked": true,
    "discordUserId": "string",
    "username": "string",
    "dmBlocked": true,
    "userInstalled": true,
    "linkedAt": "string",
    "communityAvailable": true,
    "communityJoined": true,
    "roleConnection": true,
    "installUrl": "string",
    "serverInstallUrl": "string",
    "alerts": {
      "muted": [
        "message"
      ],
      "mode": "daily",
      "dailyHour": 0
    },
    "feeds": [
      {
        "id": "string",
        "guildId": "string",
        "channelId": "string",
        "storefrontId": "string",
        "events": [
          "sales"
        ],
        "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/discord" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/discord', {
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
    "https://crossly.net/api/v1/discord",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/discord", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/discord');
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

uri = URI('https://crossly.net/api/v1/discord')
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
    .uri(URI.create("https://crossly.net/api/v1/discord"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdiscord](https://crossly.net/docs/ref-getdiscord). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

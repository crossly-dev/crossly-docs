<!-- Synced from https://crossly.net/docs/ref-getworldexperiencebadge.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A game's badges, oldest first: name, description, icon and its review state, on/off, how many players hold each; plus the player count (the rarity denominator) and the limits. Scripts award them with BadgeService.AwardBadge(player, badgeId).

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperiencebadge](https://crossly.net/docs/ref-getworldexperiencebadge)**, the always-current version.

## A game's badges, oldest first: name, description, icon and its review state, on/off, how many players hold each; plus the player count (the rarity denominator) and the limits. Scripts award them with BadgeService.AwardBadge(player, badgeId).

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/badges`** — A game's badges, oldest first: name, description, icon and its review state, on/off, how many players hold each; plus the player count (the rarity denominator) and the limits. Scripts award them with BadgeService.AwardBadge(player, badgeId).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.badges` | CreateWorldExperienceBadgeResponseData[] | yes |  |
| `data.badges.id` | string | yes |  |
| `data.badges.experienceId` | string | yes |  |
| `data.badges.name` | string | yes |  |
| `data.badges.description` | string | yes |  |
| `data.badges.iconUrl` | string | no | The approved icon (same-origin path), else null. |
| `data.badges.iconState` | string | yes | One of: `pending` \| `none` \| `approved` \| `rejected`. |
| `data.badges.iconNote` | string | no | Why an icon was rejected (creator views only). |
| `data.badges.iconPreviewUrl` | string | no | Creator views: a short-lived signed path to the icon while it waits for review. |
| `data.badges.enabled` | boolean | yes |  |
| `data.badges.awardedCount` | number | yes |  |
| `data.badges.createdAt` | string | yes |  |
| `data.badges.updatedAt` | string | yes |  |
| `data.players` | number | yes |  |
| `data.limits` | object | yes |  |
| `data.limits.maxPerExperience` | number | yes | Badges one game may define (disabled ones count: awards keep pointing at them). |
| `data.limits.nameMax` | number | yes |  |
| `data.limits.descriptionMax` | number | yes |  |
| `data.limits.awardBase` | number | yes | AwardBadge per server per minute: base + per player on the server. |
| `data.limits.awardPerPlayer` | number | yes |  |
| `data.limits.awardPerExperience` | number | yes | AwardBadge across all of a game's servers per minute. |
| `data.limits.readBase` | number | yes | UserHasBadge / CheckUserBadges / GetBadgeInfo per server per minute. |
| `data.limits.readPerPlayer` | number | yes |  |
| `data.limits.checkMax` | number | yes | CheckUserBadgesAsync takes at most this many ids. |

```json
{
  "data": {
    "badges": [
      {
        "id": "string",
        "experienceId": "string",
        "name": "string",
        "description": "string",
        "iconUrl": "string",
        "iconState": "pending",
        "iconNote": "string",
        "iconPreviewUrl": "string",
        "enabled": true,
        "awardedCount": 0,
        "createdAt": "string",
        "updatedAt": "string"
      }
    ],
    "players": 0,
    "limits": {
      "maxPerExperience": 0,
      "nameMax": 0,
      "descriptionMax": 0,
      "awardBase": 0,
      "awardPerPlayer": 0,
      "awardPerExperience": 0,
      "readBase": 0,
      "readPerPlayer": 0,
      "checkMax": 0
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/badges" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/badges', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/badges",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/badges", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/badges');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/badges')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/badges"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperiencebadge](https://crossly.net/docs/ref-getworldexperiencebadge). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

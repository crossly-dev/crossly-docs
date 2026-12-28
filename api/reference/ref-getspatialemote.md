<!-- Synced from https://crossly.net/docs/ref-getspatialemote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Crossly World emotes: every emote pack (unlocked or not, with the quest that unlocks it), your 8-slot emote wheel as stored and as it shows (labels, locks, ready dots), and the moments earned and not yet played.

> Read this page on crossly.net: **[crossly.net/docs/ref-getspatialemote](https://crossly.net/docs/ref-getspatialemote)**, the always-current version.

## Your Crossly World emotes: every emote pack (unlocked or not, with the quest that unlocks it), your 8-slot emote wheel as stored and as it shows (labels, locks, ready dots), and the moments earned and not yet played.

**`GET https://crossly.net/api/v1/spatial/emotes`** — Your Crossly World emotes: every emote pack (unlocked or not, with the quest that unlocks it), your 8-slot emote wheel as stored and as it shows (labels, locks, ready dots), and the moments earned and not yet played.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `packs` | GetSpatialEmoteResponsePacks[] | yes |  |
| `packs.key` | string | yes |  |
| `packs.label` | string | yes |  |
| `packs.unlocked` | boolean | yes |  |
| `packs.quest` | object | no |  |
| `packs.quest.key` | string | yes |  |
| `packs.quest.pin` | string | yes |  |
| `packs.quest.goal` | string | yes |  |
| `packs.emotes` | object[] | yes |  |
| `wheel` | GetSpatialEmoteResponseWheelItem[] | yes |  |
| `view` | GetSpatialEmoteResponseView[] | yes | The wheel as it shows: labels, locks with their quest, ready dots. |
| `view.slot` | string | yes | One of: `phone` \| `spin` \| `wave` \| `point` \| `clap` \| `cheer` \| `hype` \| `shrug` \| `nod` \| `sit` \| `lean` \| `reach` \| `dance` \| `bow` \| `thumbs` \| `loupe` \| `box_spin` \| `flex` \| `hug` \| `high_five` \| `handshake` \| `facepalm` \| `think` \| `laugh` \| `sigh` \| `no` \| `fist_pump` \| `victory` \| `yawn` \| `salute` \| `big_wave` \| `beckon` \| `shush` \| `kiss` \| `peace` \| `heart` \| `sway` \| `vibe` \| `air_guitar` \| `robot` \| `disco` \| `gavel` \| `haggle` \| `arms_crossed` \| `hands_on_hips` \| `kneel` \| `fist_bump` \| `dance_off` \| `showoff` \| `moment:handshake`. |
| `view.label` | string | yes |  |
| `view.locked` | boolean | yes | A pack emote not yet earned. |
| `view.unlockHint` | string | no | What unlocks it, in a sentence (the quest's goal). |
| `view.ready` | boolean | yes | A moment slot with at least one earned and unplayed: the glowing dot. |
| `view.readyCount` | number | yes | How many of this moment are waiting. |
| `moments` | GetSpatialEmoteResponseMoments[] | yes |  |
| `moments.id` | string | yes |  |
| `moments.kind` | string | yes | One of: `handshake` \| `unbox` \| `slab_flip`. |
| `moments.payload` | object | yes |  |
| `moments.payload.title` | string | yes |  |
| `moments.payload.imageUrl` | string | no |  |
| `moments.payload.grade` | string | no | slab_flip: the grade as printed on the label ("PSA 10"). |
| `moments.payload.partner` | string | no | handshake: the other trader's display name, when they chose to be named. |
| `moments.earnedAt` | string | yes |  |
| `unlocks` | string[] | yes | Every unlock key: the packs, plus `emote:<id>` for each emote a held NFT unlocks (docs/NFT-CAPABILITIES.md). |

```json
{
  "packs": [
    {
      "key": "string",
      "label": "string",
      "unlocked": true,
      "quest": {
        "key": "string",
        "pin": "string",
        "goal": "string"
      },
      "emotes": [
        {}
      ]
    }
  ],
  "wheel": [
    "phone"
  ],
  "view": [
    {
      "slot": "phone",
      "label": "string",
      "locked": true,
      "unlockHint": "string",
      "ready": true,
      "readyCount": 0
    }
  ],
  "moments": [
    {
      "id": "string",
      "kind": "handshake",
      "payload": {
        "title": "string",
        "imageUrl": "string",
        "grade": "string",
        "partner": "string"
      },
      "earnedAt": "string"
    }
  ],
  "unlocks": [
    "string"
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
curl -X GET "https://crossly.net/api/v1/spatial/emotes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/emotes', {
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
    "https://crossly.net/api/v1/spatial/emotes",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/spatial/emotes", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/emotes');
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

uri = URI('https://crossly.net/api/v1/spatial/emotes')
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/emotes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getspatialemote](https://crossly.net/docs/ref-getspatialemote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

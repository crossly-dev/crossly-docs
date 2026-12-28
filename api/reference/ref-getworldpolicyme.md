<!-- Synced from https://crossly.net/docs/ref-getworldpolicyme.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What this account may do in experiences, by age and region: chat level, purchases, paid random items, trading, links, ads, contests, rating ceiling — with the reason for each "no".

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldpolicyme](https://crossly.net/docs/ref-getworldpolicyme)**, the always-current version.

## What this account may do in experiences, by age and region: chat level, purchases, paid random items, trading, links, ads, contests, rating ceiling — with the reason for each "no".

**`GET https://crossly.net/api/v1/worlds/policy/me`** — What this account may do in experiences, by age and region: chat level, purchases, paid random items, trading, links, ads, contests, rating ceiling — with the reason for each "no".

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.canPlay` | boolean | yes | May join experiences at all (region not blocked; a parent link where the law needs one). |
| `data.playSteps` | GetWorldPolicyMeResponseDataPlayStepsItem[] | yes | What stands in the way of playing ([] when canPlay). |
| `data.canChat` | boolean | yes |  |
| `data.chatLevel` | string | yes | One of: `off` \| `verified` \| `standard` \| `strict`. |
| `data.canUseVoice` | boolean | yes | Voice in experiences is not at launch (07 §4: 13+ with age estimation, later). |
| `data.canBuy` | boolean | yes |  |
| `data.canBuyPaidRandom` | boolean | yes |  |
| `data.canTrade` | boolean | yes |  |
| `data.canSeeExternalLinks` | boolean | yes | crossly.com links only, 13+. |
| `data.canSeeAds` | boolean | yes |  |
| `data.canJoinContests` | boolean | yes | Skill contests with paid entry: 18+, listed jurisdictions only. |
| `data.ratingCeiling` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.canViewMature` | boolean | yes | Mature experiences show in discovery for this viewer. |
| `data.canJoinMature` | boolean | yes | …and may be joined. |
| `data.matureSteps` | GetWorldPolicyMeResponseDataMatureStepsItem[] | yes | What still stands between this viewer and Mature, in order ([] when eligible). |
| `data.matureMinAge` | number | yes | The Mature minimum age for this viewer's regions (17 only where every region allows it). |
| `data.chatFriendsOnly` | boolean | yes | Chat only with friends (mutual follows): every under-18 unless a linked parent turned chat "on". |
| `data.monthlySpendLimitCents` | number | no | Crossly Carnival purchases per calendar month (parental controls), cents; null = no limit. |
| `data.parentalControls` | boolean | yes | A linked parent's controls apply to this account. |
| `data.region` | string | yes | The first valid region given (coarse ISO country), '' when unknown. |
| `data.ageBand` | string | yes | One of: `unknown` \| `adult` \| `under13` \| `13to17`. |
| `data.reasons` | object | yes |  |
| `data.reasons.canPlay` | string | no |  |
| `data.reasons.canChat` | string | no |  |
| `data.reasons.canUseVoice` | string | no |  |
| `data.reasons.canBuy` | string | no |  |
| `data.reasons.canBuyPaidRandom` | string | no |  |
| `data.reasons.canTrade` | string | no |  |
| `data.reasons.canSeeExternalLinks` | string | no |  |
| `data.reasons.canSeeAds` | string | no |  |
| `data.reasons.canJoinContests` | string | no |  |
| `data.reasons.canViewMature` | string | no |  |
| `data.reasons.canJoinMature` | string | no |  |

```json
{
  "data": {
    "canPlay": true,
    "playSteps": [
      "region"
    ],
    "canChat": true,
    "chatLevel": "off",
    "canUseVoice": true,
    "canBuy": true,
    "canBuyPaidRandom": true,
    "canTrade": true,
    "canSeeExternalLinks": true,
    "canSeeAds": true,
    "canJoinContests": true,
    "ratingCeiling": "everyone",
    "canViewMature": true,
    "canJoinMature": true,
    "matureSteps": [
      "region"
    ],
    "matureMinAge": 0,
    "chatFriendsOnly": true,
    "monthlySpendLimitCents": 0,
    "parentalControls": true,
    "region": "string",
    "ageBand": "unknown",
    "reasons": {
      "canPlay": "string",
      "canChat": "string",
      "canUseVoice": "string",
      "canBuy": "string",
      "canBuyPaidRandom": "string",
      "canTrade": "string",
      "canSeeExternalLinks": "string",
      "canSeeAds": "string",
      "canJoinContests": "string",
      "canViewMature": "string",
      "canJoinMature": "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/policy/me" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/policy/me', {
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
    "https://crossly.net/api/v1/worlds/policy/me",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/policy/me", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/policy/me');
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

uri = URI('https://crossly.net/api/v1/worlds/policy/me')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/policy/me"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldpolicyme](https://crossly.net/docs/ref-getworldpolicyme). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

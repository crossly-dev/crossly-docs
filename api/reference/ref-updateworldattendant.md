<!-- Synced from https://crossly.net/docs/ref-updateworldattendant.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create or replace your AI attendant (BYOK: switching it on needs your AI key).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldattendant](https://crossly.net/docs/ref-updateworldattendant)**, the always-current version.

## Create or replace your AI attendant (BYOK: switching it on needs your AI key).

**`PUT https://crossly.net/api/v1/world/attendant`** — Create or replace your AI attendant (BYOK: switching it on needs your AI key).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `brain` | string | yes | One of: `rules` \| `agent` \| `byok`. |
| `enabled` | boolean | yes |  |
| `appearance` | object | yes |  |
| `appearance.avatarModel` | string | yes | One of: `humanoid` \| `robot` \| `mannequin` \| `humanoid_tall` \| `humanoid_short`. |
| `appearance.outfit` | string | yes | One of: `shop_apron` \| `suit` \| `streetwear` \| `vintage` \| `lab_coat` \| `uniform`. |
| `appearance.colours` | object | yes | #rrggbb |
| `appearance.colours.primary` | string | yes |  |
| `appearance.colours.accent` | string | yes |  |
| `personality` | object | yes |  |
| `personality.tone` | string | yes | One of: `friendly` \| `playful` \| `formal` \| `expert` \| `calm`. |
| `personality.verbosity` | string | yes | One of: `brief` \| `normal` \| `detailed`. |
| `personality.greeting` | string | yes |  |
| `personality.catchphrases` | string[] | yes |  |
| `knowledge` | object | yes |  |
| `knowledge.listings` | boolean | yes |  |
| `knowledge.policies` | boolean | yes |  |
| `knowledge.faqs` | UpdateWorldAttendantRequestKnowledgeFaqs[] | yes |  |
| `knowledge.faqs.q` | string | yes |  |
| `knowledge.faqs.a` | string | yes |  |
| `languages` | UpdateWorldAttendantRequestLanguagesItem[] | yes |  |
| `hours` | object | no |  |
| `hours.timezone` | string | yes |  |
| `hours.days` | object | yes |  |
| `hours.days.0` | object | yes |  |
| `hours.days.1` | object | yes |  |
| `hours.days.2` | object | yes |  |
| `hours.days.3` | object | yes |  |
| `hours.days.4` | object | yes |  |
| `hours.days.5` | object | yes |  |
| `hours.days.6` | object | yes |  |
| `allowedActions` | object | yes |  |
| `allowedActions.answer` | boolean | yes |  |
| `allowedActions.offers` | object | yes |  |
| `allowedActions.offers.enabled` | boolean | yes |  |
| `allowedActions.offers.maxDiscountBps` | number | yes |  |
| `allowedActions.holds` | object | yes |  |
| `allowedActions.holds.enabled` | boolean | yes |  |
| `allowedActions.holds.minutes` | number | yes |  |
| `allowedActions.handoff` | boolean | yes |  |
| `showroomIds` | string[] | yes |  |

```json
{
  "name": "string",
  "brain": "rules",
  "enabled": true,
  "appearance": {
    "avatarModel": "humanoid",
    "outfit": "shop_apron",
    "colours": {
      "primary": "string",
      "accent": "string"
    }
  },
  "personality": {
    "tone": "friendly",
    "verbosity": "brief",
    "greeting": "string",
    "catchphrases": [
      "string"
    ]
  },
  "knowledge": {
    "listings": true,
    "policies": true,
    "faqs": [
      {
        "q": "string",
        "a": "string"
      }
    ]
  },
  "languages": [
    "it"
  ],
  "hours": {
    "timezone": "string",
    "days": {
      "0": {
        "open": "string",
        "close": "string"
      },
      "1": {
        "open": "string",
        "close": "string"
      },
      "2": {
        "open": "string",
        "close": "string"
      },
      "3": {
        "open": "string",
        "close": "string"
      },
      "4": {
        "open": "string",
        "close": "string"
      },
      "5": {
        "open": "string",
        "close": "string"
      },
      "6": {
        "open": "string",
        "close": "string"
      }
    }
  },
  "allowedActions": {
    "answer": true,
    "offers": {
      "enabled": true,
      "maxDiscountBps": 0
    },
    "holds": {
      "enabled": true,
      "minutes": 0
    },
    "handoff": true
  },
  "showroomIds": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.name` | string | yes |  |
| `data.brain` | string | yes | One of: `rules` \| `agent` \| `byok`. |
| `data.enabled` | boolean | yes |  |
| `data.appearance` | object | yes |  |
| `data.appearance.avatarModel` | string | yes |  |
| `data.appearance.outfit` | string | yes |  |
| `data.appearance.colours` | object | yes | #rrggbb |
| `data.personality` | object | yes |  |
| `data.personality.tone` | string | yes | One of: `friendly` \| `playful` \| `formal` \| `expert` \| `calm`. |
| `data.personality.verbosity` | string | yes | One of: `brief` \| `normal` \| `detailed`. |
| `data.personality.greeting` | string | yes |  |
| `data.personality.catchphrases` | string[] | yes |  |
| `data.knowledge` | object | yes |  |
| `data.knowledge.listings` | boolean | yes |  |
| `data.knowledge.policies` | boolean | yes |  |
| `data.knowledge.faqs` | UpdateWorldAttendantRequestKnowledgeFaqs[] | yes |  |
| `data.languages` | UpdateWorldAttendantResponseDataLanguagesItem[] | yes |  |
| `data.hours` | object | no |  |
| `data.hours.timezone` | string | yes |  |
| `data.hours.days` | object | yes |  |
| `data.allowedActions` | object | yes |  |
| `data.allowedActions.answer` | boolean | yes |  |
| `data.allowedActions.offers` | object | yes |  |
| `data.allowedActions.holds` | object | yes |  |
| `data.allowedActions.handoff` | boolean | yes |  |
| `data.showroomIds` | string[] | yes | The showrooms (spatial_scenes ids) it stands in. |

```json
{
  "data": {
    "id": "string",
    "storefrontId": "string",
    "createdAt": "string",
    "updatedAt": "string",
    "name": "string",
    "brain": "rules",
    "enabled": true,
    "appearance": {
      "avatarModel": "string",
      "outfit": "string",
      "colours": {
        "primary": "string",
        "accent": "string"
      }
    },
    "personality": {
      "tone": "friendly",
      "verbosity": "brief",
      "greeting": "string",
      "catchphrases": [
        "string"
      ]
    },
    "knowledge": {
      "listings": true,
      "policies": true,
      "faqs": [
        {
          "q": "string",
          "a": "string"
        }
      ]
    },
    "languages": [
      "it"
    ],
    "hours": {
      "timezone": "string",
      "days": {
        "0": {
          "open": "string",
          "close": "string"
        },
        "1": {
          "open": "string",
          "close": "string"
        },
        "2": {
          "open": "string",
          "close": "string"
        },
        "3": {
          "open": "string",
          "close": "string"
        },
        "4": {
          "open": "string",
          "close": "string"
        },
        "5": {
          "open": "string",
          "close": "string"
        },
        "6": {
          "open": "string",
          "close": "string"
        }
      }
    },
    "allowedActions": {
      "answer": true,
      "offers": {
        "enabled": true,
        "maxDiscountBps": 0
      },
      "holds": {
        "enabled": true,
        "minutes": 0
      },
      "handoff": true
    },
    "showroomIds": [
      "string"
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
curl -X PUT "https://crossly.net/api/v1/world/attendant" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","brain":"rules","enabled":true,"appearance":{"avatarModel":"humanoid","outfit":"shop_apron","colours":{"primary":"string","accent":"string"}},"personality":{"tone":"friendly","verbosity":"brief","greeting":"string","catchphrases":["string"]},"knowledge":{"listings":true,"policies":true,"faqs":[{"q":"string","a":"string"}]},"languages":["it"],"hours":{"timezone":"string","days":{"0":{"open":"string","close":"string"},"1":{"open":"string","close":"string"},"2":{"open":"string","close":"string"},"3":{"open":"string","close":"string"},"4":{"open":"string","close":"string"},"5":{"open":"string","close":"string"},"6":{"open":"string","close":"string"}}},"allowedActions":{"answer":true,"offers":{"enabled":true,"maxDiscountBps":0},"holds":{"enabled":true,"minutes":0},"handoff":true},"showroomIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/attendant', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","brain":"rules","enabled":true,"appearance":{"avatarModel":"humanoid","outfit":"shop_apron","colours":{"primary":"string","accent":"string"}},"personality":{"tone":"friendly","verbosity":"brief","greeting":"string","catchphrases":["string"]},"knowledge":{"listings":true,"policies":true,"faqs":[{"q":"string","a":"string"}]},"languages":["it"],"hours":{"timezone":"string","days":{"0":{"open":"string","close":"string"},"1":{"open":"string","close":"string"},"2":{"open":"string","close":"string"},"3":{"open":"string","close":"string"},"4":{"open":"string","close":"string"},"5":{"open":"string","close":"string"},"6":{"open":"string","close":"string"}}},"allowedActions":{"answer":true,"offers":{"enabled":true,"maxDiscountBps":0},"holds":{"enabled":true,"minutes":0},"handoff":true},"showroomIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/world/attendant",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "brain": "rules", "enabled": True, "appearance": {"avatarModel": "humanoid", "outfit": "shop_apron", "colours": {"primary": "string", "accent": "string"}}, "personality": {"tone": "friendly", "verbosity": "brief", "greeting": "string", "catchphrases": ["string"]}, "knowledge": {"listings": True, "policies": True, "faqs": [{"q": "string", "a": "string"}]}, "languages": ["it"], "hours": {"timezone": "string", "days": {"0": {"open": "string", "close": "string"}, "1": {"open": "string", "close": "string"}, "2": {"open": "string", "close": "string"}, "3": {"open": "string", "close": "string"}, "4": {"open": "string", "close": "string"}, "5": {"open": "string", "close": "string"}, "6": {"open": "string", "close": "string"}}}, "allowedActions": {"answer": True, "offers": {"enabled": True, "maxDiscountBps": 0}, "holds": {"enabled": True, "minutes": 0}, "handoff": True}, "showroomIds": ["string"]},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/world/attendant", strings.NewReader(`{"name":"string","brain":"rules","enabled":true,"appearance":{"avatarModel":"humanoid","outfit":"shop_apron","colours":{"primary":"string","accent":"string"}},"personality":{"tone":"friendly","verbosity":"brief","greeting":"string","catchphrases":["string"]},"knowledge":{"listings":true,"policies":true,"faqs":[{"q":"string","a":"string"}]},"languages":["it"],"hours":{"timezone":"string","days":{"0":{"open":"string","close":"string"},"1":{"open":"string","close":"string"},"2":{"open":"string","close":"string"},"3":{"open":"string","close":"string"},"4":{"open":"string","close":"string"},"5":{"open":"string","close":"string"},"6":{"open":"string","close":"string"}}},"allowedActions":{"answer":true,"offers":{"enabled":true,"maxDiscountBps":0},"holds":{"enabled":true,"minutes":0},"handoff":true},"showroomIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/attendant');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","brain":"rules","enabled":true,"appearance":{"avatarModel":"humanoid","outfit":"shop_apron","colours":{"primary":"string","accent":"string"}},"personality":{"tone":"friendly","verbosity":"brief","greeting":"string","catchphrases":["string"]},"knowledge":{"listings":true,"policies":true,"faqs":[{"q":"string","a":"string"}]},"languages":["it"],"hours":{"timezone":"string","days":{"0":{"open":"string","close":"string"},"1":{"open":"string","close":"string"},"2":{"open":"string","close":"string"},"3":{"open":"string","close":"string"},"4":{"open":"string","close":"string"},"5":{"open":"string","close":"string"},"6":{"open":"string","close":"string"}}},"allowedActions":{"answer":true,"offers":{"enabled":true,"maxDiscountBps":0},"holds":{"enabled":true,"minutes":0},"handoff":true},"showroomIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/attendant')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","brain":"rules","enabled":true,"appearance":{"avatarModel":"humanoid","outfit":"shop_apron","colours":{"primary":"string","accent":"string"}},"personality":{"tone":"friendly","verbosity":"brief","greeting":"string","catchphrases":["string"]},"knowledge":{"listings":true,"policies":true,"faqs":[{"q":"string","a":"string"}]},"languages":["it"],"hours":{"timezone":"string","days":{"0":{"open":"string","close":"string"},"1":{"open":"string","close":"string"},"2":{"open":"string","close":"string"},"3":{"open":"string","close":"string"},"4":{"open":"string","close":"string"},"5":{"open":"string","close":"string"},"6":{"open":"string","close":"string"}}},"allowedActions":{"answer":true,"offers":{"enabled":true,"maxDiscountBps":0},"holds":{"enabled":true,"minutes":0},"handoff":true},"showroomIds":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/attendant"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"name\":\"string\",\"brain\":\"rules\",\"enabled\":true,\"appearance\":{\"avatarModel\":\"humanoid\",\"outfit\":\"shop_apron\",\"colours\":{\"primary\":\"string\",\"accent\":\"string\"}},\"personality\":{\"tone\":\"friendly\",\"verbosity\":\"brief\",\"greeting\":\"string\",\"catchphrases\":[\"string\"]},\"knowledge\":{\"listings\":true,\"policies\":true,\"faqs\":[{\"q\":\"string\",\"a\":\"string\"}]},\"languages\":[\"it\"],\"hours\":{\"timezone\":\"string\",\"days\":{\"0\":{\"open\":\"string\",\"close\":\"string\"},\"1\":{\"open\":\"string\",\"close\":\"string\"},\"2\":{\"open\":\"string\",\"close\":\"string\"},\"3\":{\"open\":\"string\",\"close\":\"string\"},\"4\":{\"open\":\"string\",\"close\":\"string\"},\"5\":{\"open\":\"string\",\"close\":\"string\"},\"6\":{\"open\":\"string\",\"close\":\"string\"}}},\"allowedActions\":{\"answer\":true,\"offers\":{\"enabled\":true,\"maxDiscountBps\":0},\"holds\":{\"enabled\":true,\"minutes\":0},\"handoff\":true},\"showroomIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldattendant](https://crossly.net/docs/ref-updateworldattendant). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

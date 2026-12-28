<!-- Synced from https://crossly.net/docs/ref-createworldexperienceplaceassistant.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Ask the Studio Assistant (mode explain | edit | build): returns an explanation and a proposed change set (scripts, inserts, edits) checked against your role and linted. Nothing is applied.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperienceplaceassistant](https://crossly.net/docs/ref-createworldexperienceplaceassistant)**, the always-current version.

## Ask the Studio Assistant (mode explain | edit | build): returns an explanation and a proposed change set (scripts, inserts, edits) checked against your role and linted. Nothing is applied.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/assistant`** — Ask the Studio Assistant (mode explain | edit | build): returns an explanation and a proposed change set (scripts, inserts, edits) checked against your role and linted. Nothing is applied.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `placeId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | string | no | One of: `edit` \| `explain` \| `build`. |
| `question` | string | no |  |
| `scriptPath` | string | no |  |
| `scriptSource` | string | no |  |
| `error` | string | no |  |
| `selection` | string[] | no |  |
| `history` | CreateWorldExperiencePlaceAssistantRequestHistory[] | no |  |
| `history.role` | string | yes | One of: `user` \| `assistant`. |
| `history.content` | string | yes |  |
| `project` |  | no |  |
| `useOwnKey` | boolean | no |  |

```json
{
  "mode": "edit",
  "question": "string",
  "scriptPath": "string",
  "scriptSource": "string",
  "error": "string",
  "selection": [
    "string"
  ],
  "history": [
    {
      "role": "user",
      "content": "string"
    }
  ],
  "project": {},
  "useOwnKey": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.explanation` | string | yes |  |
| `data.changes` | CreateWorldExperiencePlaceAssistantResponseDataChangesItem[] | yes | Path-based changes as proposed (send the accepted ones back to apply). |
| `data.changes.kind` | string | yes |  |
| `data.changes.path` | string | no |  |
| `data.changes.newSource` | string | no |  |
| `data.changes.baseSource` | string | no |  |
| `data.changes.note` | string | no |  |
| `data.changes.parentPath` | string | no |  |
| `data.changes.nodes` | object[] | no |  |
| `data.changes.ops` | object[] | no |  |
| `data.checked` | CreateWorldExperiencePlaceAssistantResponseDataChecked[] | yes |  |
| `data.checked.index` | number | yes |  |
| `data.checked.summary` | string | yes |  |
| `data.checked.issues` | string[] | yes |  |
| `data.checked.lint` | object[] | yes |  |
| `data.checked.diff` | object[] | no |  |
| `data.problems` | string[] | yes | Changes the model returned that were malformed (dropped). |
| `data.applicable` | boolean | yes |  |
| `data.lintErrors` | number | yes |  |
| `data.model` | string | yes |  |
| `data.keySource` | string | yes | Whose key paid: Crossly's (counted against the plan) or the creator's own. One of: `crossly` \| `own`. |
| `data.allowance` | object | no |  |
| `data.allowance.ok` | boolean | yes |  |
| `data.allowance.reason` | string | no | Why not (null when ok). One of: `daily` \| `monthly` \| `plan`. |
| `data.allowance.message` | string | no |  |
| `data.allowance.requestsPerDay` | number | yes |  |
| `data.allowance.remainingToday` | number | yes |  |
| `data.allowance.monthlyMicroUsd` | number | yes |  |
| `data.allowance.remainingMicroUsd` | number | yes |  |
| `data.allowance.resetsAt` | string | no | When the binding cap resets. |

```json
{
  "data": {
    "explanation": "string",
    "changes": [
      {
        "kind": "string",
        "path": "string",
        "newSource": "string",
        "baseSource": "string",
        "note": "string",
        "parentPath": "string",
        "nodes": [
          {}
        ],
        "ops": [
          {}
        ]
      }
    ],
    "checked": [
      {
        "index": 0,
        "summary": "string",
        "issues": [
          "string"
        ],
        "lint": [
          {}
        ],
        "diff": [
          {}
        ]
      }
    ],
    "problems": [
      "string"
    ],
    "applicable": true,
    "lintErrors": 0,
    "model": "string",
    "keySource": "crossly",
    "allowance": {
      "ok": true,
      "reason": "daily",
      "message": "string",
      "requestsPerDay": 0,
      "remainingToday": 0,
      "monthlyMicroUsd": 0,
      "remainingMicroUsd": 0,
      "resetsAt": "string"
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/assistant" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"mode":"edit","question":"string","scriptPath":"string","scriptSource":"string","error":"string","selection":["string"],"history":[{"role":"user","content":"string"}],"project":{},"useOwnKey":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/assistant', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"mode":"edit","question":"string","scriptPath":"string","scriptSource":"string","error":"string","selection":["string"],"history":[{"role":"user","content":"string"}],"project":{},"useOwnKey":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/assistant",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"mode": "edit", "question": "string", "scriptPath": "string", "scriptSource": "string", "error": "string", "selection": ["string"], "history": [{"role": "user", "content": "string"}], "project": {}, "useOwnKey": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/assistant", strings.NewReader(`{"mode":"edit","question":"string","scriptPath":"string","scriptSource":"string","error":"string","selection":["string"],"history":[{"role":"user","content":"string"}],"project":{},"useOwnKey":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/assistant');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"mode":"edit","question":"string","scriptPath":"string","scriptSource":"string","error":"string","selection":["string"],"history":[{"role":"user","content":"string"}],"project":{},"useOwnKey":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/assistant')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"mode":"edit","question":"string","scriptPath":"string","scriptSource":"string","error":"string","selection":["string"],"history":[{"role":"user","content":"string"}],"project":{},"useOwnKey":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/assistant"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"mode\":\"edit\",\"question\":\"string\",\"scriptPath\":\"string\",\"scriptSource\":\"string\",\"error\":\"string\",\"selection\":[\"string\"],\"history\":[{\"role\":\"user\",\"content\":\"string\"}],\"project\":{},\"useOwnKey\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperienceplaceassistant](https://crossly.net/docs/ref-createworldexperienceplaceassistant). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

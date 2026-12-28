<!-- Synced from https://crossly.net/docs/ref-updatepolicypresetapplication.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Replace where a policy applies: per platform account, push (use this policy), marketplace (the marketplace's own setting, optionally an eBay business policy id) or off (pricing), and isDefault (default for that marketplace).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatepolicypresetapplication](https://crossly.net/docs/ref-updatepolicypresetapplication)**, the always-current version.

## Replace where a policy applies: per platform account, push (use this policy), marketplace (the marketplace's own setting, optionally an eBay business policy id) or off (pricing), and isDefault (default for that marketplace).

**`PUT https://crossly.net/api/v1/policy-presets/{id}/applications`** — Replace where a policy applies: per platform account, push (use this policy), marketplace (the marketplace's own setting, optionally an eBay business policy id) or off (pricing), and isDefault (default for that marketplace).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `applications` | UpdatePolicyPresetApplicationRequestApplications[] | yes |  |
| `applications.platform` | string | yes |  |
| `applications.mode` | string | yes | push = "Use this policy"; marketplace = "Use the marketplace's own setting"; off = pricing not applied. One of: `marketplace` \| `push` \| `off`. |
| `applications.accountSlot` | number | no | Cookie-track account slot; null with no connectionId = every account on the platform. |
| `applications.connectionId` | string | no | API-track account (platform_connections id). |
| `applications.isDefault` | boolean | no | "Default for this marketplace" (listing kinds only). |
| `applications.marketplacePolicyId` | string | no | eBay only, with mode marketplace: the seller's own business policy to use. |
| `applications.marketplacePolicyName` | string | no |  |

```json
{
  "applications": [
    {
      "platform": "string",
      "mode": "marketplace",
      "accountSlot": 0,
      "connectionId": "string",
      "isDefault": true,
      "marketplacePolicyId": "string",
      "marketplacePolicyName": "string"
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `preset` | object | yes |  |
| `preset.summary` | string | yes |  |
| `preset.incomplete` | boolean | yes |  |
| `preset.listingCount` | number | yes |  |
| `preset.id` | string | yes |  |
| `preset.kind` | string | yes |  |
| `preset.name` | string | yes |  |
| `preset.createdAt` | string | yes |  |
| `preset.updatedAt` | string | yes |  |
| `preset.userId` | string | yes |  |
| `preset.isDefault` | boolean | yes |  |
| `preset.storefrontId` | string | no |  |
| `preset.revision` | number | yes |  |
| `preset.hasDomesticRules` | boolean | yes |  |
| `kind` | string | yes | One of: `shipping` \| `return` \| `payment` \| `pricing`. |
| `listingCount` | number | yes |  |
| `applications` | GetPolicyPresetResponseApplications[] | yes |  |
| `applications.account` | object | yes |  |
| `applications.account.platform` | string | yes |  |
| `applications.account.platformName` | string | yes |  |
| `applications.account.accountSlot` | number | no |  |
| `applications.account.connectionId` | string | no |  |
| `applications.account.label` | string | yes |  |
| `applications.account.managedPlatform` | boolean | yes | Crossly can push a policy of this kind as the marketplace's own object (business policy, profile…). |
| `applications.account.listsMarketplacePolicies` | boolean | yes | The marketplace's API lists its own policies, so one can be picked (eBay business policies). |
| `applications.row` | object | no | The stored row for this preset + account, if any. |
| `applications.row.id` | string | no |  |
| `applications.row.presetId` | string | no | Null = the account's fallback for every preset of `kind` without a row. |
| `applications.row.kind` | string | yes | One of: `shipping` \| `return` \| `payment` \| `pricing`. |
| `applications.row.platform` | string | yes |  |
| `applications.row.accountSlot` | number | no | A cookie-track account slot (or the slot an API listing publishes under); null with no connectionId = every account. |
| `applications.row.connectionId` | string | no | An API-track account (platform_connections.id). |
| `applications.row.mode` | string | yes | One of: `marketplace` \| `push` \| `off`. |
| `applications.row.isDefault` | boolean | yes |  |
| `applications.row.marketplacePolicyId` | string | no |  |
| `applications.row.marketplacePolicyName` | string | no |  |
| `applications.resolved` | object | yes | What happens now (row, else the built-in answer). |
| `applications.resolved.mode` | string | yes | One of: `marketplace` \| `push` \| `off`. |
| `applications.resolved.marketplacePolicyId` | string | no |  |
| `applications.resolved.marketplacePolicyName` | string | no |  |
| `applications.resolved.source` | string | yes | Which rule decided: the preset's own row, the account fallback, or none (the built-in answer). One of: `none` \| `preset` \| `fallback`. |
| `applications.isDefault` | boolean | yes | This preset is the account's "Default for this marketplace". |
| `applications.otherDefaultId` | string | no | Another preset is (its id), else null. |
| `applications.translation` | object[] | yes |  |
| `history` | GetPolicyPresetResponseHistory[] | yes |  |
| `history.id` | string | yes |  |
| `history.action` | string | yes | One of: `default` \| `imported` \| `created` \| `updated` \| `renamed` \| `applications` \| `duplicated`. |
| `history.revision` | number | yes |  |
| `history.name` | string | yes |  |
| `history.policy` | object | yes |  |
| `history.summary` | string | no |  |
| `history.actorUserId` | string | no |  |
| `history.at` | string | yes |  |

```json
{
  "preset": {
    "summary": "string",
    "incomplete": true,
    "listingCount": 0,
    "id": "string",
    "kind": "string",
    "name": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "userId": "string",
    "isDefault": true,
    "storefrontId": "string",
    "revision": 0,
    "hasDomesticRules": true
  },
  "kind": "shipping",
  "listingCount": 0,
  "applications": [
    {
      "account": {
        "platform": "string",
        "platformName": "string",
        "accountSlot": 0,
        "connectionId": "string",
        "label": "string",
        "managedPlatform": true,
        "listsMarketplacePolicies": true
      },
      "row": {
        "id": "string",
        "presetId": "string",
        "kind": "shipping",
        "platform": "string",
        "accountSlot": 0,
        "connectionId": "string",
        "mode": "marketplace",
        "isDefault": true,
        "marketplacePolicyId": "string",
        "marketplacePolicyName": "string"
      },
      "resolved": {
        "mode": "marketplace",
        "marketplacePolicyId": "string",
        "marketplacePolicyName": "string",
        "source": "none"
      },
      "isDefault": true,
      "otherDefaultId": "string",
      "translation": [
        {}
      ]
    }
  ],
  "history": [
    {
      "id": "string",
      "action": "default",
      "revision": 0,
      "name": "string",
      "policy": {},
      "summary": "string",
      "actorUserId": "string",
      "at": "string"
    }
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
curl -X PUT "https://crossly.net/api/v1/policy-presets/{id}/applications" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"applications":[{"platform":"string","mode":"marketplace","accountSlot":0,"connectionId":"string","isDefault":true,"marketplacePolicyId":"string","marketplacePolicyName":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/policy-presets/{id}/applications', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"applications":[{"platform":"string","mode":"marketplace","accountSlot":0,"connectionId":"string","isDefault":true,"marketplacePolicyId":"string","marketplacePolicyName":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/policy-presets/{id}/applications",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"applications": [{"platform": "string", "mode": "marketplace", "accountSlot": 0, "connectionId": "string", "isDefault": True, "marketplacePolicyId": "string", "marketplacePolicyName": "string"}]},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/policy-presets/{id}/applications", strings.NewReader(`{"applications":[{"platform":"string","mode":"marketplace","accountSlot":0,"connectionId":"string","isDefault":true,"marketplacePolicyId":"string","marketplacePolicyName":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/policy-presets/{id}/applications');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"applications":[{"platform":"string","mode":"marketplace","accountSlot":0,"connectionId":"string","isDefault":true,"marketplacePolicyId":"string","marketplacePolicyName":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/policy-presets/{id}/applications')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"applications":[{"platform":"string","mode":"marketplace","accountSlot":0,"connectionId":"string","isDefault":true,"marketplacePolicyId":"string","marketplacePolicyName":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/policy-presets/{id}/applications"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"applications\":[{\"platform\":\"string\",\"mode\":\"marketplace\",\"accountSlot\":0,\"connectionId\":\"string\",\"isDefault\":true,\"marketplacePolicyId\":\"string\",\"marketplacePolicyName\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatepolicypresetapplication](https://crossly.net/docs/ref-updatepolicypresetapplication). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

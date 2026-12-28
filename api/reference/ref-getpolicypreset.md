<!-- Synced from https://crossly.net/docs/ref-getpolicypreset.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One policy: its fields, how many listings use it, where it applies per platform account (use this policy / the marketplace's own setting / default for that marketplace) with what each marketplace receives, and its history.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpolicypreset](https://crossly.net/docs/ref-getpolicypreset)**, the always-current version.

## One policy: its fields, how many listings use it, where it applies per platform account (use this policy / the marketplace's own setting / default for that marketplace) with what each marketplace receives, and its history.

**`GET https://crossly.net/api/v1/policy-presets/{id}`** — One policy: its fields, how many listings use it, where it applies per platform account (use this policy / the marketplace's own setting / default for that marketplace) with what each marketplace receives, and its history.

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
| `inherited` | boolean | no |  |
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
  "inherited": true,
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
curl -X GET "https://crossly.net/api/v1/policy-presets/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/policy-presets/{id}', {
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
    "https://crossly.net/api/v1/policy-presets/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/policy-presets/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/policy-presets/{id}');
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

uri = URI('https://crossly.net/api/v1/policy-presets/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/policy-presets/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpolicypreset](https://crossly.net/docs/ref-getpolicypreset). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

<!-- Synced from https://crossly.net/docs/ref-getspatialparty.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Crossly World party: party is null when you are in none, else its id, leader and up to 8 members (each with the place and copy they are in right now, or null), plus the invites it has out. invites lists the invites waiting for you.

> Read this page on crossly.net: **[crossly.net/docs/ref-getspatialparty](https://crossly.net/docs/ref-getspatialparty)**, the always-current version.

## Your Crossly World party: party is null when you are in none, else its id, leader and up to 8 members (each with the place and copy they are in right now, or null), plus the invites it has out. invites lists the invites waiting for you.

**`GET https://crossly.net/api/v1/spatial/party`** — Your Crossly World party: party is null when you are in none, else its id, leader and up to 8 members (each with the place and copy they are in right now, or null), plus the invites it has out. invites lists the invites waiting for you.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `party` | object | no |  |
| `party.id` | string | yes |  |
| `party.leaderUserId` | string | yes |  |
| `party.createdAt` | string | yes |  |
| `party.members` | GetSpatialPartyResponsePartyMembers[] | yes |  |
| `party.members.userId` | string | yes |  |
| `party.members.name` | string | yes |  |
| `party.members.role` | string | yes | One of: `member` \| `leader`. |
| `party.members.joinedAt` | string | yes |  |
| `party.members.place` | string | no | The PLACE they are in right now (base slug), or null when not in the world. Party-only. |
| `party.members.placeName` | string | no |  |
| `party.members.copy` | number | no | Which copy of that place (1 = the place itself). |
| `party.invites` | GetSpatialPartyResponsePartyInvites[] | yes | Pending, unexpired invites this party has out. |
| `party.invites.id` | string | yes |  |
| `party.invites.partyId` | string | yes |  |
| `party.invites.inviteeUserId` | string | yes |  |
| `party.invites.inviteeName` | string | yes |  |
| `party.invites.inviterUserId` | string | yes |  |
| `party.invites.inviterName` | string | yes |  |
| `party.invites.status` | string | yes | One of: `expired` \| `pending` \| `cancelled` \| `accepted` \| `declined`. |
| `party.invites.expiresAt` | string | yes |  |
| `invites` | GetSpatialPartyResponsePartyInvites[] | yes | Invites waiting for ME (to other parties, or before I have one). |
| `invites.id` | string | yes |  |
| `invites.partyId` | string | yes |  |
| `invites.inviteeUserId` | string | yes |  |
| `invites.inviteeName` | string | yes |  |
| `invites.inviterUserId` | string | yes |  |
| `invites.inviterName` | string | yes |  |
| `invites.status` | string | yes | One of: `expired` \| `pending` \| `cancelled` \| `accepted` \| `declined`. |
| `invites.expiresAt` | string | yes |  |

```json
{
  "party": {
    "id": "string",
    "leaderUserId": "string",
    "createdAt": "string",
    "members": [
      {
        "userId": "string",
        "name": "string",
        "role": "member",
        "joinedAt": "string",
        "place": "string",
        "placeName": "string",
        "copy": 0
      }
    ],
    "invites": [
      {
        "id": "string",
        "partyId": "string",
        "inviteeUserId": "string",
        "inviteeName": "string",
        "inviterUserId": "string",
        "inviterName": "string",
        "status": "expired",
        "expiresAt": "string"
      }
    ]
  },
  "invites": [
    {
      "id": "string",
      "partyId": "string",
      "inviteeUserId": "string",
      "inviteeName": "string",
      "inviterUserId": "string",
      "inviterName": "string",
      "status": "expired",
      "expiresAt": "string"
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
curl -X GET "https://crossly.net/api/v1/spatial/party" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/party', {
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
    "https://crossly.net/api/v1/spatial/party",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/spatial/party", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/party');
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

uri = URI('https://crossly.net/api/v1/spatial/party')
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/party"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getspatialparty](https://crossly.net/docs/ref-getspatialparty). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

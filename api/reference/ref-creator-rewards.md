<!-- Synced from https://crossly.net/docs/ref-creator-rewards.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Creator Rewards

> Read this page on crossly.net: **[crossly.net/docs/ref-creator-rewards](https://crossly.net/docs/ref-creator-rewards)**, the always-current version.

## Public monthly reconciliation of Creator Rewards (no auth): per month the pool funded from Crossly's take, carried in, distributed, paid (from the ledger), carried over, the formula version and weights, eligible experiences and every check; plus the formula in force and scheduled changes (90-day notice).

**`GET https://crossly.net/api/v1/public/creator-rewards/reconciliation`** — Public monthly reconciliation of Creator Rewards (no auth): per month the pool funded from Crossly's take, carried in, distributed, paid (from the ledger), carried over, the formula version and weights, eligible experiences and every check; plus the formula in force and scheduled changes (90-day notice).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `limit` | query | integer | no | Months to return, newest first (default 24). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.generatedAt` | string | yes |  |
| `data.inForce` | object | yes |  |
| `data.inForce.termsVersion` | number | yes |  |
| `data.inForce.poolShareBps` | number | yes |  |
| `data.inForce.formula` | object | yes |  |
| `data.noticeDays` | number | yes |  |
| `data.scheduled` | GetCreatorRewardFormulaResponseDataScheduled[] | yes |  |
| `data.scheduled.version` | number | yes |  |
| `data.scheduled.poolShareBps` | number | yes |  |
| `data.scheduled.formula` | object | yes |  |
| `data.scheduled.announcedAt` | string | yes |  |
| `data.scheduled.effectiveAt` | string | yes |  |
| `data.scheduled.summary` | string | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.months` | number | yes |  |
| `data.totals.fundedCents` | number | yes |  |
| `data.totals.paidCents` | number | yes |  |
| `data.totals.carriedOverCents` | number | yes |  |
| `data.totals.allReconciled` | boolean | yes |  |
| `data.months` | GetPublicCreatorRewardReconciliationResponseDataMonths[] | yes |  |
| `data.months.month` | string | yes |  |
| `data.months.termsVersion` | number | yes |  |
| `data.months.formula` | object | yes |  |
| `data.months.poolShareBps` | number | yes |  |
| `data.months.crosslyTakeCents` | number | yes |  |
| `data.months.fundedCents` | number | yes |  |
| `data.months.carriedInCents` | number | yes |  |
| `data.months.poolCents` | number | yes |  |
| `data.months.distributedCents` | number | yes |  |
| `data.months.paidCents` | number | yes |  |
| `data.months.carriedOverCents` | number | yes |  |
| `data.months.eligibleExperiences` | number | yes |  |
| `data.months.countedMinutes` | number | yes |  |
| `data.months.weightedMinutes` | number | yes |  |
| `data.months.calculatedAt` | string | yes |  |
| `data.months.reconciled` | boolean | yes |  |
| `data.months.checks` | object[] | yes |  |

```json
{
  "data": {
    "generatedAt": "string",
    "inForce": {
      "termsVersion": 0,
      "poolShareBps": 0,
      "formula": {
        "retentionBonusBps": 0,
        "newPlayerBonusBps": 0,
        "weight": "string",
        "retained": "string",
        "newPlayer": "string",
        "eligibility": "string"
      }
    },
    "noticeDays": 0,
    "scheduled": [
      {
        "version": 0,
        "poolShareBps": 0,
        "formula": {
          "retentionBonusBps": 0,
          "newPlayerBonusBps": 0
        },
        "announcedAt": "string",
        "effectiveAt": "string",
        "summary": "string"
      }
    ],
    "totals": {
      "months": 0,
      "fundedCents": 0,
      "paidCents": 0,
      "carriedOverCents": 0,
      "allReconciled": true
    },
    "months": [
      {
        "month": "string",
        "termsVersion": 0,
        "formula": {
          "version": 0,
          "retentionBonusBps": 0,
          "newPlayerBonusBps": 0
        },
        "poolShareBps": 0,
        "crosslyTakeCents": 0,
        "fundedCents": 0,
        "carriedInCents": 0,
        "poolCents": 0,
        "distributedCents": 0,
        "paidCents": 0,
        "carriedOverCents": 0,
        "eligibleExperiences": 0,
        "countedMinutes": 0,
        "weightedMinutes": 0,
        "calculatedAt": "string",
        "reconciled": true,
        "checks": [
          {}
        ]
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
curl -X GET "https://crossly.net/api/v1/public/creator-rewards/reconciliation"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/public/creator-rewards/reconciliation', {
  method: 'GET',
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "GET",
    "https://crossly.net/api/v1/public/creator-rewards/reconciliation",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/public/creator-rewards/reconciliation", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/public/creator-rewards/reconciliation');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/public/creator-rewards/reconciliation')
req = Net::HTTP::Get.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/public/creator-rewards/reconciliation"))
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## The Creator Rewards formula: the pool's share of Crossly's Crossly Carnival take in force, the counting rules, and any scheduled change (announced at least 90 days ahead).

**`GET https://crossly.net/api/v1/creator-rewards/formula`** — The Creator Rewards formula: the pool's share of Crossly's Crossly Carnival take in force, the counting rules, and any scheduled change (announced at least 90 days ahead).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.formula` | object | yes |  |
| `data.formula.retentionBonusBps` | number | yes |  |
| `data.formula.newPlayerBonusBps` | number | yes |  |
| `data.formula.weight` | string | yes |  |
| `data.formula.retained` | string | yes |  |
| `data.formula.newPlayer` | string | yes |  |
| `data.formula.eligibility` | string | yes |  |
| `data.poolShareBps` | number | yes |  |
| `data.termsVersion` | number | yes |  |
| `data.noticeDays` | number | yes |  |
| `data.scheduled` | GetCreatorRewardFormulaResponseDataScheduled[] | yes |  |
| `data.scheduled.version` | number | yes |  |
| `data.scheduled.poolShareBps` | number | yes |  |
| `data.scheduled.formula` | object | yes |  |
| `data.scheduled.announcedAt` | string | yes |  |
| `data.scheduled.effectiveAt` | string | yes |  |
| `data.scheduled.summary` | string | yes |  |
| `data.rules` | object | yes |  |
| `data.rules.sessionCapMinutes` | number | yes |  |
| `data.rules.playerPerExperienceCapMinutes` | number | yes |  |
| `data.rules.minAccountAgeDays` | number | yes |  |
| `data.rules.minCountedPlayers` | number | yes |  |
| `data.rules.minCountedMinutes` | number | yes |  |
| `data.rules.notCounted` | string[] | yes |  |
| `data.rules.timing` | string | yes |  |
| `data.rules.funding` | string | yes |  |

```json
{
  "data": {
    "formula": {
      "retentionBonusBps": 0,
      "newPlayerBonusBps": 0,
      "weight": "string",
      "retained": "string",
      "newPlayer": "string",
      "eligibility": "string"
    },
    "poolShareBps": 0,
    "termsVersion": 0,
    "noticeDays": 0,
    "scheduled": [
      {
        "version": 0,
        "poolShareBps": 0,
        "formula": {
          "retentionBonusBps": 0,
          "newPlayerBonusBps": 0
        },
        "announcedAt": "string",
        "effectiveAt": "string",
        "summary": "string"
      }
    ],
    "rules": {
      "sessionCapMinutes": 0,
      "playerPerExperienceCapMinutes": 0,
      "minAccountAgeDays": 0,
      "minCountedPlayers": 0,
      "minCountedMinutes": 0,
      "notCounted": [
        "string"
      ],
      "timing": "string",
      "funding": "string"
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
curl -X GET "https://crossly.net/api/v1/creator-rewards/formula" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator-rewards/formula', {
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
    "https://crossly.net/api/v1/creator-rewards/formula",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator-rewards/formula", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator-rewards/formula');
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

uri = URI('https://crossly.net/api/v1/creator-rewards/formula')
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
    .uri(URI.create("https://crossly.net/api/v1/creator-rewards/formula"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Every calculated month: Crossly's take, the funded share, the pool, what was distributed and carried, counted minutes and exclusions by reason.

**`GET https://crossly.net/api/v1/creator-rewards/months`** — Every calculated month: Crossly's take, the funded share, the pool, what was distributed and carried, counted minutes and exclusions by reason.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListCreatorRewardMonthsItem[] | yes | The rows. |
| `data.month` | string | yes |  |
| `data.formulaVersion` | number | yes |  |
| `data.retentionBonusBps` | number | yes |  |
| `data.newPlayerBonusBps` | number | yes |  |
| `data.termsVersion` | number | yes |  |
| `data.poolShareBps` | number | yes |  |
| `data.worldsNetCents` | number | yes |  |
| `data.crosslyTakeCents` | number | yes |  |
| `data.fundedCents` | number | yes |  |
| `data.carriedInCents` | number | yes |  |
| `data.poolCents` | number | yes |  |
| `data.distributedCents` | number | yes |  |
| `data.carriedOutCents` | number | yes |  |
| `data.countedMinutes` | number | yes |  |
| `data.weightedMinutes` | number | yes |  |
| `data.eligibleExperiences` | number | yes |  |
| `data.exclusions` | object | yes |  |
| `data.calculatedAt` | string | yes |  |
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
      "month": "string",
      "formulaVersion": 0,
      "retentionBonusBps": 0,
      "newPlayerBonusBps": 0,
      "termsVersion": 0,
      "poolShareBps": 0,
      "worldsNetCents": 0,
      "crosslyTakeCents": 0,
      "fundedCents": 0,
      "carriedInCents": 0,
      "poolCents": 0,
      "distributedCents": 0,
      "carriedOutCents": 0,
      "countedMinutes": 0,
      "weightedMinutes": 0,
      "eligibleExperiences": 0,
      "exclusions": {},
      "calculatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/creator-rewards/months" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator-rewards/months', {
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
    "https://crossly.net/api/v1/creator-rewards/months",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator-rewards/months", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator-rewards/months');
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

uri = URI('https://crossly.net/api/v1/creator-rewards/months')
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
    .uri(URI.create("https://crossly.net/api/v1/creator-rewards/months"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Your Creator Rewards: each month, each experience you own or are paid for (counted minutes and players, exclusions, its amount, your part).

**`GET https://crossly.net/api/v1/creator-rewards/me`** — Your Creator Rewards: each month, each experience you own or are paid for (counted minutes and players, exclusions, its amount, your part).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListCreatorRewardMeItem[] | yes | The rows. |
| `data.experiences` | GetCreatorRewardMeResponseDataOneOfExperiences[] | yes |  |
| `data.experiences.experienceId` | string | yes |  |
| `data.experiences.name` | string | yes |  |
| `data.experiences.owner` | boolean | yes |  |
| `data.experiences.countedMinutes` | number | yes |  |
| `data.experiences.countedPlayers` | number | yes |  |
| `data.experiences.excluded` | object | yes |  |
| `data.experiences.retainedPlayers` | number | yes |  |
| `data.experiences.newPlayers` | number | yes |  |
| `data.experiences.weightedMinutes` | number | yes |  |
| `data.experiences.eligible` | boolean | yes |  |
| `data.experiences.ineligibleReason` | string | no |  |
| `data.experiences.amountCents` | number | yes |  |
| `data.experiences.poolSharePct` | number | yes |  |
| `data.experiences.yourCents` | number | yes |  |
| `data.yourCents` | number | yes |  |
| `data.month` | string | yes |  |
| `data.formulaVersion` | number | no |  |
| `data.retentionBonusBps` | number | no |  |
| `data.newPlayerBonusBps` | number | no |  |
| `data.termsVersion` | number | no |  |
| `data.poolShareBps` | number | no |  |
| `data.worldsNetCents` | number | no |  |
| `data.crosslyTakeCents` | number | no |  |
| `data.fundedCents` | number | no |  |
| `data.carriedInCents` | number | no |  |
| `data.poolCents` | number | no |  |
| `data.distributedCents` | number | no |  |
| `data.carriedOutCents` | number | no |  |
| `data.countedMinutes` | number | no |  |
| `data.weightedMinutes` | number | no |  |
| `data.eligibleExperiences` | number | no |  |
| `data.exclusions` | object | no |  |
| `data.calculatedAt` | string | no |  |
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
      "experiences": [
        {
          "experienceId": "string",
          "name": "string",
          "owner": true,
          "countedMinutes": 0,
          "countedPlayers": 0,
          "excluded": {},
          "retainedPlayers": 0,
          "newPlayers": 0,
          "weightedMinutes": 0,
          "eligible": true,
          "ineligibleReason": "string",
          "amountCents": 0,
          "poolSharePct": 0,
          "yourCents": 0
        }
      ],
      "yourCents": 0,
      "month": "string",
      "formulaVersion": 0,
      "retentionBonusBps": 0,
      "newPlayerBonusBps": 0,
      "termsVersion": 0,
      "poolShareBps": 0,
      "worldsNetCents": 0,
      "crosslyTakeCents": 0,
      "fundedCents": 0,
      "carriedInCents": 0,
      "poolCents": 0,
      "distributedCents": 0,
      "carriedOutCents": 0,
      "countedMinutes": 0,
      "weightedMinutes": 0,
      "eligibleExperiences": 0,
      "exclusions": {},
      "calculatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/creator-rewards/me" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator-rewards/me', {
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
    "https://crossly.net/api/v1/creator-rewards/me",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator-rewards/me", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator-rewards/me');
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

uri = URI('https://crossly.net/api/v1/creator-rewards/me')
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
    .uri(URI.create("https://crossly.net/api/v1/creator-rewards/me"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## One month of your Creator Rewards (YYYY-MM).

**`GET https://crossly.net/api/v1/creator-rewards/me/{month}`** — One month of your Creator Rewards (YYYY-MM).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `month` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.experiences` | GetCreatorRewardMeResponseDataOneOfExperiences[] | yes |  |
| `data.experiences.experienceId` | string | yes |  |
| `data.experiences.name` | string | yes |  |
| `data.experiences.owner` | boolean | yes |  |
| `data.experiences.countedMinutes` | number | yes |  |
| `data.experiences.countedPlayers` | number | yes |  |
| `data.experiences.excluded` | object | yes |  |
| `data.experiences.retainedPlayers` | number | yes |  |
| `data.experiences.newPlayers` | number | yes |  |
| `data.experiences.weightedMinutes` | number | yes |  |
| `data.experiences.eligible` | boolean | yes |  |
| `data.experiences.ineligibleReason` | string | no |  |
| `data.experiences.amountCents` | number | yes |  |
| `data.experiences.poolSharePct` | number | yes |  |
| `data.experiences.yourCents` | number | yes |  |
| `data.yourCents` | number | yes |  |
| `data.month` | string | yes |  |
| `data.formulaVersion` | number | no |  |
| `data.retentionBonusBps` | number | no |  |
| `data.newPlayerBonusBps` | number | no |  |
| `data.termsVersion` | number | no |  |
| `data.poolShareBps` | number | no |  |
| `data.worldsNetCents` | number | no |  |
| `data.crosslyTakeCents` | number | no |  |
| `data.fundedCents` | number | no |  |
| `data.carriedInCents` | number | no |  |
| `data.poolCents` | number | no |  |
| `data.distributedCents` | number | no |  |
| `data.carriedOutCents` | number | no |  |
| `data.countedMinutes` | number | no |  |
| `data.weightedMinutes` | number | no |  |
| `data.eligibleExperiences` | number | no |  |
| `data.exclusions` | object | no |  |
| `data.calculatedAt` | string | no |  |

```json
{
  "data": {
    "experiences": [
      {
        "experienceId": "string",
        "name": "string",
        "owner": true,
        "countedMinutes": 0,
        "countedPlayers": 0,
        "excluded": {},
        "retainedPlayers": 0,
        "newPlayers": 0,
        "weightedMinutes": 0,
        "eligible": true,
        "ineligibleReason": "string",
        "amountCents": 0,
        "poolSharePct": 0,
        "yourCents": 0
      }
    ],
    "yourCents": 0,
    "month": "string",
    "formulaVersion": 0,
    "retentionBonusBps": 0,
    "newPlayerBonusBps": 0,
    "termsVersion": 0,
    "poolShareBps": 0,
    "worldsNetCents": 0,
    "crosslyTakeCents": 0,
    "fundedCents": 0,
    "carriedInCents": 0,
    "poolCents": 0,
    "distributedCents": 0,
    "carriedOutCents": 0,
    "countedMinutes": 0,
    "weightedMinutes": 0,
    "eligibleExperiences": 0,
    "exclusions": {},
    "calculatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/creator-rewards/me/{month}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator-rewards/me/{month}', {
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
    "https://crossly.net/api/v1/creator-rewards/me/{month}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator-rewards/me/{month}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator-rewards/me/{month}');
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

uri = URI('https://crossly.net/api/v1/creator-rewards/me/{month}')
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
    .uri(URI.create("https://crossly.net/api/v1/creator-rewards/me/{month}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-creator-rewards](https://crossly.net/docs/ref-creator-rewards). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

<!-- Synced from https://crossly.net/docs/ref-updateappointmentavailability.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Replace your weekly appointment hours (a missing or empty day is closed).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateappointmentavailability](https://crossly.net/docs/ref-updateappointmentavailability)**, the always-current version.

## Replace your weekly appointment hours (a missing or empty day is closed).

**`PUT https://crossly.net/api/v1/appointments/availability`** — Replace your weekly appointment hours (a missing or empty day is closed).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `timeZone` | string | yes |  |
| `weekly` | object | yes | A missing (or empty) day is closed. |
| `weekly.1` | StartEnd[] | no |  |
| `weekly.1.start` | string | yes |  |
| `weekly.1.end` | string | yes |  |
| `weekly.2` | StartEnd[] | no |  |
| `weekly.2.start` | string | yes |  |
| `weekly.2.end` | string | yes |  |
| `weekly.3` | StartEnd[] | no |  |
| `weekly.3.start` | string | yes |  |
| `weekly.3.end` | string | yes |  |
| `weekly.4` | StartEnd[] | no |  |
| `weekly.4.start` | string | yes |  |
| `weekly.4.end` | string | yes |  |
| `weekly.5` | StartEnd[] | no |  |
| `weekly.5.start` | string | yes |  |
| `weekly.5.end` | string | yes |  |
| `weekly.6` | StartEnd[] | no |  |
| `weekly.6.start` | string | yes |  |
| `weekly.6.end` | string | yes |  |
| `weekly.7` | StartEnd[] | no |  |
| `weekly.7.start` | string | yes |  |
| `weekly.7.end` | string | yes |  |
| `overrides` | GetAppointmentAvailabilityResponseDataOverrides[] | no | Dates that replace the weekly hours; empty ranges close the date. |
| `overrides.date` | string | yes |  |
| `overrides.ranges` | object[] | yes |  |

```json
{
  "timeZone": "string",
  "weekly": {
    "1": [
      {
        "start": "string",
        "end": "string"
      }
    ],
    "2": [
      {
        "start": "string",
        "end": "string"
      }
    ],
    "3": [
      {
        "start": "string",
        "end": "string"
      }
    ],
    "4": [
      {
        "start": "string",
        "end": "string"
      }
    ],
    "5": [
      {
        "start": "string",
        "end": "string"
      }
    ],
    "6": [
      {
        "start": "string",
        "end": "string"
      }
    ],
    "7": [
      {
        "start": "string",
        "end": "string"
      }
    ]
  },
  "overrides": [
    {
      "date": "string",
      "ranges": [
        {}
      ]
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.timeZone` | string | yes |  |
| `data.weekly` | object | yes | A missing (or empty) day is closed. |
| `data.weekly.1` | StartEnd[] | no |  |
| `data.weekly.2` | StartEnd[] | no |  |
| `data.weekly.3` | StartEnd[] | no |  |
| `data.weekly.4` | StartEnd[] | no |  |
| `data.weekly.5` | StartEnd[] | no |  |
| `data.weekly.6` | StartEnd[] | no |  |
| `data.weekly.7` | StartEnd[] | no |  |
| `data.overrides` | GetAppointmentAvailabilityResponseDataOverrides[] | yes | Dates that replace the weekly hours; empty ranges close the date. |
| `data.overrides.date` | string | yes |  |
| `data.overrides.ranges` | object[] | yes |  |

```json
{
  "data": {
    "timeZone": "string",
    "weekly": {
      "1": [
        {
          "start": "string",
          "end": "string"
        }
      ],
      "2": [
        {
          "start": "string",
          "end": "string"
        }
      ],
      "3": [
        {
          "start": "string",
          "end": "string"
        }
      ],
      "4": [
        {
          "start": "string",
          "end": "string"
        }
      ],
      "5": [
        {
          "start": "string",
          "end": "string"
        }
      ],
      "6": [
        {
          "start": "string",
          "end": "string"
        }
      ],
      "7": [
        {
          "start": "string",
          "end": "string"
        }
      ]
    },
    "overrides": [
      {
        "date": "string",
        "ranges": [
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
curl -X PUT "https://crossly.net/api/v1/appointments/availability" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"timeZone":"string","weekly":{"1":[{"start":"string","end":"string"}],"2":[{"start":"string","end":"string"}],"3":[{"start":"string","end":"string"}],"4":[{"start":"string","end":"string"}],"5":[{"start":"string","end":"string"}],"6":[{"start":"string","end":"string"}],"7":[{"start":"string","end":"string"}]},"overrides":[{"date":"string","ranges":[{}]}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/appointments/availability', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"timeZone":"string","weekly":{"1":[{"start":"string","end":"string"}],"2":[{"start":"string","end":"string"}],"3":[{"start":"string","end":"string"}],"4":[{"start":"string","end":"string"}],"5":[{"start":"string","end":"string"}],"6":[{"start":"string","end":"string"}],"7":[{"start":"string","end":"string"}]},"overrides":[{"date":"string","ranges":[{}]}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/appointments/availability",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"timeZone": "string", "weekly": {"1": [{"start": "string", "end": "string"}], "2": [{"start": "string", "end": "string"}], "3": [{"start": "string", "end": "string"}], "4": [{"start": "string", "end": "string"}], "5": [{"start": "string", "end": "string"}], "6": [{"start": "string", "end": "string"}], "7": [{"start": "string", "end": "string"}]}, "overrides": [{"date": "string", "ranges": [{}]}]},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/appointments/availability", strings.NewReader(`{"timeZone":"string","weekly":{"1":[{"start":"string","end":"string"}],"2":[{"start":"string","end":"string"}],"3":[{"start":"string","end":"string"}],"4":[{"start":"string","end":"string"}],"5":[{"start":"string","end":"string"}],"6":[{"start":"string","end":"string"}],"7":[{"start":"string","end":"string"}]},"overrides":[{"date":"string","ranges":[{}]}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/appointments/availability');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"timeZone":"string","weekly":{"1":[{"start":"string","end":"string"}],"2":[{"start":"string","end":"string"}],"3":[{"start":"string","end":"string"}],"4":[{"start":"string","end":"string"}],"5":[{"start":"string","end":"string"}],"6":[{"start":"string","end":"string"}],"7":[{"start":"string","end":"string"}]},"overrides":[{"date":"string","ranges":[{}]}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/appointments/availability')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"timeZone":"string","weekly":{"1":[{"start":"string","end":"string"}],"2":[{"start":"string","end":"string"}],"3":[{"start":"string","end":"string"}],"4":[{"start":"string","end":"string"}],"5":[{"start":"string","end":"string"}],"6":[{"start":"string","end":"string"}],"7":[{"start":"string","end":"string"}]},"overrides":[{"date":"string","ranges":[{}]}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/appointments/availability"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"timeZone\":\"string\",\"weekly\":{\"1\":[{\"start\":\"string\",\"end\":\"string\"}],\"2\":[{\"start\":\"string\",\"end\":\"string\"}],\"3\":[{\"start\":\"string\",\"end\":\"string\"}],\"4\":[{\"start\":\"string\",\"end\":\"string\"}],\"5\":[{\"start\":\"string\",\"end\":\"string\"}],\"6\":[{\"start\":\"string\",\"end\":\"string\"}],\"7\":[{\"start\":\"string\",\"end\":\"string\"}]},\"overrides\":[{\"date\":\"string\",\"ranges\":[{}]}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateappointmentavailability](https://crossly.net/docs/ref-updateappointmentavailability). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

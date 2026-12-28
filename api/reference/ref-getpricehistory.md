<!-- Synced from https://crossly.net/docs/ref-getpricehistory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Price history of one item: retail, resale asking and resale sold series with stats.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpricehistory](https://crossly.net/docs/ref-getpricehistory)**, the always-current version.

## Price history of one item: retail, resale asking and resale sold series with stats.

**`GET https://crossly.net/api/v1/price-history`** — Price history of one item: retail, resale asking and resale sold series with stats.

Name the item by `key` (a Crossly product key such as `gtin:00012345678905`) or by `productId`. 404 when Crossly has never seen it. Every price is an integer in cents. `days` is 7, 30, 90, 180, 365, 730 or 1095 = all history (default 90). `variant` and `condition` (new, open_box, refurb, used, graded, unknown) narrow the series: new, used and graded never share a line. `include` is a comma list of sources, insights, reseller, signals, ownSold; an unknown token is a 400. `ownSold` is your OWN eBay sold rows from your own browser read (private to you; gtin keys only).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `key` | query | string | no |  |
| `productId` | query | string | no |  |
| `days` | query | integer | no | 7, 30, 90, 180, 365, 730 or 1095 (all history). Default 90. |
| `variant` | query | string | no |  |
| `condition` | query | string | no | new, open_box, refurb, used, graded or unknown. |
| `include` | query | string | no | Comma list: sources,insights,reseller,signals,ownSold. |
| `hintTitle` | query | string | no | The extension's title/brand FALLBACK: only honoured when `key` resolves to no product and no `productId` is given. Identifier tokens are extracted from the title (never a title comparison) to find the product. |
| `hintBrand` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `productId` | string | yes |  |
| `key` | string | yes |  |
| `title` | string | yes |  |
| `brand` | string | no |  |
| `model` | string | no |  |
| `imageUrl` | string | no |  |
| `series` | object | yes |  |
| `series.retail` | GetPriceHistoryResponseSeriesRetail[] | no |  |
| `series.retail.day` | string | yes | UTC date, YYYY-MM-DD. |
| `series.retail.min` | number | yes |  |
| `series.retail.max` | number | yes |  |
| `series.retail.last` | number | yes |  |
| `series.resale_active` | GetPriceHistoryResponseSeriesRetail[] | no |  |
| `series.resale_active.day` | string | yes | UTC date, YYYY-MM-DD. |
| `series.resale_active.min` | number | yes |  |
| `series.resale_active.max` | number | yes |  |
| `series.resale_active.last` | number | yes |  |
| `series.resale_sold` | GetPriceHistoryResponseSeriesRetail[] | no |  |
| `series.resale_sold.day` | string | yes | UTC date, YYYY-MM-DD. |
| `series.resale_sold.min` | number | yes |  |
| `series.resale_sold.max` | number | yes |  |
| `series.resale_sold.last` | number | yes |  |
| `stats` | object | yes |  |
| `stats.retail` | object | no |  |
| `stats.retail.current` | object | no | Latest point's price and when. |
| `stats.retail.lowest` | object | no | Latest point's price and when. |
| `stats.retail.highest` | object | no | Latest point's price and when. |
| `stats.retail.averageCents` | number | no |  |
| `stats.retail.percentOfRange` | number | no | 0 = at the low of the window, 1 = at the high; null when the window has under 2 distinct prices. |
| `stats.retail.dropPct` | number | no | (current - 30-day average) / 30-day average, e.g. -0.12 = 12% under; null without a 30-day average. |
| `stats.resale_active` | object | no |  |
| `stats.resale_active.current` | object | no | Latest point's price and when. |
| `stats.resale_active.lowest` | object | no | Latest point's price and when. |
| `stats.resale_active.highest` | object | no | Latest point's price and when. |
| `stats.resale_active.averageCents` | number | no |  |
| `stats.resale_active.percentOfRange` | number | no | 0 = at the low of the window, 1 = at the high; null when the window has under 2 distinct prices. |
| `stats.resale_active.dropPct` | number | no | (current - 30-day average) / 30-day average, e.g. -0.12 = 12% under; null without a 30-day average. |
| `stats.resale_sold` | object | no |  |
| `stats.resale_sold.current` | object | no | Latest point's price and when. |
| `stats.resale_sold.lowest` | object | no | Latest point's price and when. |
| `stats.resale_sold.highest` | object | no | Latest point's price and when. |
| `stats.resale_sold.averageCents` | number | no |  |
| `stats.resale_sold.percentOfRange` | number | no | 0 = at the low of the window, 1 = at the high; null when the window has under 2 distinct prices. |
| `stats.resale_sold.dropPct` | number | no | (current - 30-day average) / 30-day average, e.g. -0.12 = 12% under; null without a 30-day average. |
| `variants` | string[] | no | Variants (`size:10\|color:black`) present in the window. Optional so older clients keep compiling. |
| `conditions` | GetPriceHistoryResponseConditionsItem[] | no | Condition classes present in the window. |
| `linked` | GetPriceHistoryResponseLinked[] | no | Marketplaces / identifiers this product is tracked across. |
| `linked.platform` | string | yes |  |
| `linked.kind` | string | yes |  |
| `linked.value` | string | yes |  |
| `linked.provenance` | string | yes |  |
| `best` | object | no | include=sources: lowest fresh store per day, carried forward. |
| `best.retail` | GetPriceHistoryResponseSeriesRetail[] | no |  |
| `best.retail.day` | string | yes | UTC date, YYYY-MM-DD. |
| `best.retail.min` | number | yes |  |
| `best.retail.max` | number | yes |  |
| `best.retail.last` | number | yes |  |
| `best.resale_active` | GetPriceHistoryResponseSeriesRetail[] | no |  |
| `best.resale_active.day` | string | yes | UTC date, YYYY-MM-DD. |
| `best.resale_active.min` | number | yes |  |
| `best.resale_active.max` | number | yes |  |
| `best.resale_active.last` | number | yes |  |
| `bySource` | object | no |  |
| `bySource.retail` | GetPriceHistoryResponseBySourceRetail[] | no |  |
| `bySource.retail.source` | string | yes | Platform id / host: 'walmart', 'target', 'ebay'... |
| `bySource.retail.buckets` | object[] | yes |  |
| `bySource.retail.current` | object | no |  |
| `bySource.retail.lowestCents` | number | no | Within the requested window. |
| `bySource.retail.highestCents` | number | no |  |
| `bySource.resale_active` | GetPriceHistoryResponseBySourceRetail[] | no |  |
| `bySource.resale_active.source` | string | yes | Platform id / host: 'walmart', 'target', 'ebay'... |
| `bySource.resale_active.buckets` | object[] | yes |  |
| `bySource.resale_active.current` | object | no |  |
| `bySource.resale_active.lowestCents` | number | no | Within the requested window. |
| `bySource.resale_active.highestCents` | number | no |  |
| `bySource.resale_sold` | GetPriceHistoryResponseBySourceRetail[] | no |  |
| `bySource.resale_sold.source` | string | yes | Platform id / host: 'walmart', 'target', 'ebay'... |
| `bySource.resale_sold.buckets` | object[] | yes |  |
| `bySource.resale_sold.current` | object | no |  |
| `bySource.resale_sold.lowestCents` | number | no | Within the requested window. |
| `bySource.resale_sold.highestCents` | number | no |  |
| `listPrice` | GetPriceHistoryResponseSeriesRetail[] | no | Retail list / struck-through price per day (the best store's). |
| `listPrice.day` | string | yes | UTC date, YYYY-MM-DD. |
| `listPrice.min` | number | yes |  |
| `listPrice.max` | number | yes |  |
| `listPrice.last` | number | yes |  |
| `outOfStockDays` | string[] | no | YYYY-MM-DD, retail: every fresh store with a known state says out. |
| `insights` | object | no | include=insights |
| `insights.retail` | object | no |  |
| `insights.retail.windows` | object[] | yes | Exactly 4, in WINDOW_DAYS order. |
| `insights.retail.allTime` | object | yes | Since the first retained point. |
| `insights.retail.drops` | object | yes | A drop = a day whose value is lower than the previous day's. |
| `insights.retail.deltaPct` | object | yes | (current - value N days ago) / value N days ago; null without both. |
| `insights.retail.isLowestEver` | boolean | yes | Current equals allTime.lowest.priceCents (and allTime has >= 2 distinct prices). |
| `insights.retail.isLowest90` | boolean | yes |  |
| `insights.retail.stability90Pct` | number | no | 0..1 |
| `insights.retail.volatilityPct` | number | no | 0..n, e.g. 0.4 = 40%. |
| `insights.retail.spikes` | object[] | yes | At most 12, newest first. |
| `insights.resale_active` | object | no |  |
| `insights.resale_active.windows` | object[] | yes | Exactly 4, in WINDOW_DAYS order. |
| `insights.resale_active.allTime` | object | yes | Since the first retained point. |
| `insights.resale_active.drops` | object | yes | A drop = a day whose value is lower than the previous day's. |
| `insights.resale_active.deltaPct` | object | yes | (current - value N days ago) / value N days ago; null without both. |
| `insights.resale_active.isLowestEver` | boolean | yes | Current equals allTime.lowest.priceCents (and allTime has >= 2 distinct prices). |
| `insights.resale_active.isLowest90` | boolean | yes |  |
| `insights.resale_active.stability90Pct` | number | no | 0..1 |
| `insights.resale_active.volatilityPct` | number | no | 0..n, e.g. 0.4 = 40%. |
| `insights.resale_active.spikes` | object[] | yes | At most 12, newest first. |
| `insights.resale_sold` | object | no |  |
| `insights.resale_sold.windows` | object[] | yes | Exactly 4, in WINDOW_DAYS order. |
| `insights.resale_sold.allTime` | object | yes | Since the first retained point. |
| `insights.resale_sold.drops` | object | yes | A drop = a day whose value is lower than the previous day's. |
| `insights.resale_sold.deltaPct` | object | yes | (current - value N days ago) / value N days ago; null without both. |
| `insights.resale_sold.isLowestEver` | boolean | yes | Current equals allTime.lowest.priceCents (and allTime has >= 2 distinct prices). |
| `insights.resale_sold.isLowest90` | boolean | yes |  |
| `insights.resale_sold.stability90Pct` | number | no | 0..1 |
| `insights.resale_sold.volatilityPct` | number | no | 0..n, e.g. 0.4 = 40%. |
| `insights.resale_sold.spikes` | object[] | yes | At most 12, newest first. |
| `windows` | GetPriceHistoryResponseWindows[] | no | include=insights: the per-window statistics table (30/90/180/365 days and all history). Additive. |
| `windows.lowest` | object | no |  |
| `windows.lowest.priceCents` | number | yes |  |
| `windows.lowest.day` | string | yes |  |
| `windows.highest` | object | no |  |
| `windows.highest.priceCents` | number | yes |  |
| `windows.highest.day` | string | yes |  |
| `windows.avgCents` | number | no |  |
| `windows.dropCount` | number | yes | Day-over-day price drops inside the window. |
| `availability` | GetPriceHistoryResponseAvailability[] | no | include=sources: in-stock / out-of-stock spans of the best retail source; absent when no stock is known. |
| `availability.from` | string | yes | YYYY-MM-DD, inclusive. |
| `availability.to` | string | yes |  |
| `availability.inStock` | boolean | yes |  |
| `reseller` | object | no | include=reseller; null = include asked, not enough data to say anything. |
| `reseller.asOf` | string | yes |  |
| `reseller.retailCents` | number | no |  |
| `reseller.soldMedianCents` | number | no |  |
| `reseller.soldCount30` | number | yes |  |
| `reseller.soldCount90` | number | yes |  |
| `reseller.askMedianCents` | number | no |  |
| `reseller.askCount` | number | yes |  |
| `reseller.premiumVsRetail` | number | no | soldMedian / retail |
| `reseller.askToSoldGap` | number | no |  |
| `reseller.sellThroughPct` | number | no | 0..1 |
| `reseller.best` | object | no |  |
| `reseller.best.platform` | string | yes |  |
| `reseller.best.netCents` | number | yes |  |
| `reseller.best.profitCents` | number | no |  |
| `reseller.maxBuyCents` | number | no | At DEFAULT_TARGET_PROFIT_CENTS. |
| `reseller.verdict` | string | no | dealVerdictOf(retail, best.netCents) One of: `great` \| `fair` \| `high`. |
| `reseller.confidence` | string | yes | insufficient: < MIN_SOLD_SAMPLE sales (every sold-based field null). One of: `ok` \| `thin` \| `insufficient`. |
| `signals` | object | no | include=signals: Amazon rating / review count / offer counts / buy box; absent when there is no reading. |
| `signals.buybox_cents` | object | no |  |
| `signals.buybox_cents.current` | number | yes | Latest reading in the window, null never (a signal with no reading is absent from the map). |
| `signals.buybox_cents.at` | string | yes | When the latest reading was taken, ISO. |
| `signals.buybox_cents.source` | string | yes | Platform id the readings came from ('amazon'). |
| `signals.buybox_cents.days` | object[] | yes |  |
| `signals.offers_new` | object | no |  |
| `signals.offers_new.current` | number | yes | Latest reading in the window, null never (a signal with no reading is absent from the map). |
| `signals.offers_new.at` | string | yes | When the latest reading was taken, ISO. |
| `signals.offers_new.source` | string | yes | Platform id the readings came from ('amazon'). |
| `signals.offers_new.days` | object[] | yes |  |
| `signals.offers_new_min_cents` | object | no |  |
| `signals.offers_new_min_cents.current` | number | yes | Latest reading in the window, null never (a signal with no reading is absent from the map). |
| `signals.offers_new_min_cents.at` | string | yes | When the latest reading was taken, ISO. |
| `signals.offers_new_min_cents.source` | string | yes | Platform id the readings came from ('amazon'). |
| `signals.offers_new_min_cents.days` | object[] | yes |  |
| `signals.offers_used` | object | no |  |
| `signals.offers_used.current` | number | yes | Latest reading in the window, null never (a signal with no reading is absent from the map). |
| `signals.offers_used.at` | string | yes | When the latest reading was taken, ISO. |
| `signals.offers_used.source` | string | yes | Platform id the readings came from ('amazon'). |
| `signals.offers_used.days` | object[] | yes |  |
| `signals.offers_used_min_cents` | object | no |  |
| `signals.offers_used_min_cents.current` | number | yes | Latest reading in the window, null never (a signal with no reading is absent from the map). |
| `signals.offers_used_min_cents.at` | string | yes | When the latest reading was taken, ISO. |
| `signals.offers_used_min_cents.source` | string | yes | Platform id the readings came from ('amazon'). |
| `signals.offers_used_min_cents.days` | object[] | yes |  |
| `signals.rating_x10` | object | no |  |
| `signals.rating_x10.current` | number | yes | Latest reading in the window, null never (a signal with no reading is absent from the map). |
| `signals.rating_x10.at` | string | yes | When the latest reading was taken, ISO. |
| `signals.rating_x10.source` | string | yes | Platform id the readings came from ('amazon'). |
| `signals.rating_x10.days` | object[] | yes |  |
| `signals.review_count` | object | no |  |
| `signals.review_count.current` | number | yes | Latest reading in the window, null never (a signal with no reading is absent from the map). |
| `signals.review_count.at` | string | yes | When the latest reading was taken, ISO. |
| `signals.review_count.source` | string | yes | Platform id the readings came from ('amazon'). |
| `signals.review_count.days` | object[] | yes |  |
| `ownSold` | object | no | include=ownSold: the signed-in seller's own eBay sold rows for this barcode (private to them); gtin keys only. |
| `ownSold.rows` | GetPriceHistoryResponseOwnSoldRows[] | yes | Newest first, at most OWN_SOLD_MAX_ROWS. Empty when the seller has not read eBay sold for this barcode. |
| `ownSold.rows.day` | string | yes | UTC date of the sale, YYYY-MM-DD. |
| `ownSold.rows.priceCents` | number | yes |  |
| `ownSold.rows.currency` | string | yes |  |
| `ownSold.rows.bestOffer` | boolean | yes | The listed price was struck through by an accepted offer (price known only as an upper bound). Reserved: false today. |
| `ownSold.summary` | object | no | Null when `rows` is empty. |
| `ownSold.summary.count` | number | yes |  |
| `ownSold.summary.medianCents` | number | yes |  |
| `ownSold.summary.lowCents` | number | yes |  |
| `ownSold.summary.highCents` | number | yes |  |
| `ownSold.summary.newestDay` | string | yes | YYYY-MM-DD |
| `ownSold.summary.oldestDay` | string | yes |  |
| `ownSold.summary.currency` | string | yes |  |
| `ownSold.pooled` | object | no | Null when no pooled aggregate exists for the barcode. |

```json
{
  "productId": "string",
  "key": "string",
  "title": "string",
  "brand": "string",
  "model": "string",
  "imageUrl": "string",
  "series": {
    "retail": [
      {
        "day": "string",
        "min": 0,
        "max": 0,
        "last": 0
      }
    ],
    "resale_active": [
      {
        "day": "string",
        "min": 0,
        "max": 0,
        "last": 0
      }
    ],
    "resale_sold": [
      {
        "day": "string",
        "min": 0,
        "max": 0,
        "last": 0
      }
    ]
  },
  "stats": {
    "retail": {
      "current": {
        "priceCents": 0,
        "at": "string",
        "source": "string"
      },
      "lowest": {
        "priceCents": 0,
        "at": "string",
        "source": "string"
      },
      "highest": {
        "priceCents": 0,
        "at": "string",
        "source": "string"
      },
      "averageCents": 0,
      "percentOfRange": 0,
      "dropPct": 0
    },
    "resale_active": {
      "current": {
        "priceCents": 0,
        "at": "string",
        "source": "string"
      },
      "lowest": {
        "priceCents": 0,
        "at": "string",
        "source": "string"
      },
      "highest": {
        "priceCents": 0,
        "at": "string",
        "source": "string"
      },
      "averageCents": 0,
      "percentOfRange": 0,
      "dropPct": 0
    },
    "resale_sold": {
      "current": {
        "priceCents": 0,
        "at": "string",
        "source": "string"
      },
      "lowest": {
        "priceCents": 0,
        "at": "string",
        "source": "string"
      },
      "highest": {
        "priceCents": 0,
        "at": "string",
        "source": "string"
      },
      "averageCents": 0,
      "percentOfRange": 0,
      "dropPct": 0
    }
  },
  "variants": [
    "string"
  ],
  "conditions": [
    "new"
  ],
  "linked": [
    {
      "platform": "string",
      "kind": "string",
      "value": "string",
      "provenance": "string"
    }
  ],
  "best": {
    "retail": [
      {
        "day": "string",
        "min": 0,
        "max": 0,
        "last": 0
      }
    ],
    "resale_active": [
      {
        "day": "string",
        "min": 0,
        "max": 0,
        "last": 0
      }
    ]
  },
  "bySource": {
    "retail": [
      {
        "source": "string",
        "buckets": [
          {}
        ],
        "current": {},
        "lowestCents": 0,
        "highestCents": 0
      }
    ],
    "resale_active": [
      {
        "source": "string",
        "buckets": [
          {}
        ],
        "current": {},
        "lowestCents": 0,
        "highestCents": 0
      }
    ],
    "resale_sold": [
      {
        "source": "string",
        "buckets": [
          {}
        ],
        "current": {},
        "lowestCents": 0,
        "highestCents": 0
      }
    ]
  },
  "listPrice": [
    {
      "day": "string",
      "min": 0,
      "max": 0,
      "last": 0
    }
  ],
  "outOfStockDays": [
    "string"
  ],
  "insights": {
    "retail": {
      "windows": [
        {}
      ],
      "allTime": {
        "lowest": {},
        "highest": {},
        "firstSeenAt": "string"
      },
      "drops": {
        "count30": 0,
        "count90": 0,
        "lastChangeAt": "string"
      },
      "deltaPct": {
        "d1": 0,
        "d7": 0,
        "d30": 0,
        "d90": 0
      },
      "isLowestEver": true,
      "isLowest90": true,
      "stability90Pct": 0,
      "volatilityPct": 0,
      "spikes": [
        {}
      ]
    },
    "resale_active": {
      "windows": [
        {}
      ],
      "allTime": {
        "lowest": {},
        "highest": {},
        "firstSeenAt": "string"
      },
      "drops": {
        "count30": 0,
        "count90": 0,
        "lastChangeAt": "string"
      },
      "deltaPct": {
        "d1": 0,
        "d7": 0,
        "d30": 0,
        "d90": 0
      },
      "isLowestEver": true,
      "isLowest90": true,
      "stability90Pct": 0,
      "volatilityPct": 0,
      "spikes": [
        {}
      ]
    },
    "resale_sold": {
      "windows": [
        {}
      ],
      "allTime": {
        "lowest": {},
        "highest": {},
        "firstSeenAt": "string"
      },
      "drops": {
        "count30": 0,
        "count90": 0,
        "lastChangeAt": "string"
      },
      "deltaPct": {
        "d1": 0,
        "d7": 0,
        "d30": 0,
        "d90": 0
      },
      "isLowestEver": true,
      "isLowest90": true,
      "stability90Pct": 0,
      "volatilityPct": 0,
      "spikes": [
        {}
      ]
    }
  },
  "windows": [
    {
      "lowest": {
        "priceCents": 0,
        "day": "string"
      },
      "highest": {
        "priceCents": 0,
        "day": "string"
      },
      "avgCents": 0,
      "dropCount": 0
    }
  ],
  "availability": [
    {
      "from": "string",
      "to": "string",
      "inStock": true
    }
  ],
  "reseller": {
    "asOf": "string",
    "retailCents": 0,
    "soldMedianCents": 0,
    "soldCount30": 0,
    "soldCount90": 0,
    "askMedianCents": 0,
    "askCount": 0,
    "premiumVsRetail": 0,
    "askToSoldGap": 0,
    "sellThroughPct": 0,
    "best": {
      "platform": "string",
      "netCents": 0,
      "profitCents": 0
    },
    "maxBuyCents": 0,
    "verdict": "great",
    "confidence": "ok"
  },
  "signals": {
    "buybox_cents": {
      "current": 0,
      "at": "string",
      "source": "string",
      "days": [
        {}
      ]
    },
    "offers_new": {
      "current": 0,
      "at": "string",
      "source": "string",
      "days": [
        {}
      ]
    },
    "offers_new_min_cents": {
      "current": 0,
      "at": "string",
      "source": "string",
      "days": [
        {}
      ]
    },
    "offers_used": {
      "current": 0,
      "at": "string",
      "source": "string",
      "days": [
        {}
      ]
    },
    "offers_used_min_cents": {
      "current": 0,
      "at": "string",
      "source": "string",
      "days": [
        {}
      ]
    },
    "rating_x10": {
      "current": 0,
      "at": "string",
      "source": "string",
      "days": [
        {}
      ]
    },
    "review_count": {
      "current": 0,
      "at": "string",
      "source": "string",
      "days": [
        {}
      ]
    }
  },
  "ownSold": {
    "rows": [
      {
        "day": "string",
        "priceCents": 0,
        "currency": "string",
        "bestOffer": true
      }
    ],
    "summary": {
      "count": 0,
      "medianCents": 0,
      "lowCents": 0,
      "highCents": 0,
      "newestDay": "string",
      "oldestDay": "string",
      "currency": "string"
    },
    "pooled": {
      "count": 0,
      "medianCents": 0,
      "lowCents": 0,
      "highCents": 0,
      "currency": "string",
      "updatedAt": "string"
    }
  },
  "outliers": [
    {
      "kind": "retail",
      "action": "dropped",
      "day": "string",
      "min": 0,
      "max": 0,
      "last": 0
    }
  ],
  "prediction": {
    "label": "unknown",
    "code": "thin_history",
    "reason": "string",
    "daysSinceDrop": 0,
    "typicalGapDays": 0,
    "aboveLowPct": 0
  },
  "depth": {
    "asOf": "string",
    "offerCounts": {
      "total": 0,
      "new": 0,
      "used": 0,
      "fba": 0,
      "fbm": 0
    },
    "fulfillmentMix": {
      "fba": 0,
      "fbm": 0,
      "store": 0,
      "marketplace": 0,
      "pickup": 0
    },
    "activeOffers": 0,
    "buyBox": {
      "priceCents": 0,
      "sellerName": "string",
      "fulfillment": "string"
    },
    "rating": {
      "ratingX10": 0,
      "reviewCount": 0
    },
    "salesRank": 0
  }
}
```

**400** — Error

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
curl -X GET "https://crossly.net/api/v1/price-history" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-history', {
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
    "https://crossly.net/api/v1/price-history",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/price-history", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-history');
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

uri = URI('https://crossly.net/api/v1/price-history')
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
    .uri(URI.create("https://crossly.net/api/v1/price-history"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpricehistory](https://crossly.net/docs/ref-getpricehistory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

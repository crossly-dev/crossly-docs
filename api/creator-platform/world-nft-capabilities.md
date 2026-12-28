<!-- Synced from https://crossly.net/docs/world-nft-capabilities.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Make your NFTs and COSM items do things

> Read this page on crossly.net: **[crossly.net/docs/world-nft-capabilities](https://crossly.net/docs/world-nft-capabilities)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

A collection declares **capabilities**: what holding one of its tokens lets you do in Crossly World. Holders get them while they hold the token, and they go away the moment it's sold. The same applies to COSM designs: the subject is `chain: "cosm"` with the design id as the address.

Creators, holders and Crossly can all declare. A creator's declaration wins over a holder's. Anything with content, such as models, clips or quests, is reviewed first.

## Declare

```http
PUT /api/v1/world/collections/:chain/:contract/capabilities      (world:create)
{
  "spec": "crossly.nft-capabilities/1",
  "collection": { "chain": "base", "address": "0xabc..." },
  "capabilities": [
    { "kind": "wear",  "match": { "all": true }, "params": { "slot": "head", "asset": "builtin:item-cap-flat" } },
    { "kind": "emote", "match": { "trait": { "key": "Background", "value": "Neon" } }, "params": { "emote": "dance" } },
    { "kind": "perk",  "match": { "all": true }, "params": { "perk": "shop_discount", "bps": 1000 } }
  ]
}
```

The SDK call is `client.worldCapabilities.declare(...)`, and the MCP tool is `declare_collection_world_capabilities`. Collection creators can also use the editor on their launchpad dashboard, and designers can use "What it does in the world" in the decor studio.

## What a token can do

| Kind | Holders get |
| --- | --- |
| `badge` | a mark on their nameplate |
| `wear` | something to wear on head, body, legs, feet or back. They pick it with "Wear on ..." (or `PUT /v1/world/capabilities/wear`) |
| `display` | the token itself, framed or on a plinth or shelf in their home |
| `place` | catalogue furniture for their home, one per token |
| `room_theme` | a gated home theme (loft, cabin, gallery, vaporwave) |
| `emote` | an emote |
| `pet` | a companion |
| `portal` | a framed door in their home that takes visitors to your Space |
| `gate` | entry to a holders-only Space or room |
| `quest` | your own quest with its pin, counted from things Crossly sees happen (rooms visited, trades, games played...) |
| `game_pass` | an item or role in your published game (`crossly.game.owns`) |
| `perk` | in your own shop: a discount, free shipping, early access to drops, holders-only items. CBX cashback boosts are Crossly's to declare |
| `interactive` | one of your approved interactive pieces |

Perks are always paid by the shop that declares them, and only in that shop. Nobody can make Crossly or another seller pay for theirs.

## COSM designs

A limited COSM design that gets popular (holders, editions issued, resales, in use) unlocks minting on its own. The designer can turn that off per design. A minted copy kept in a verified wallet still works in the world.

Webhook `capability.reviewed` tells you when a declaration that needed review goes live ([Webhooks](https://crossly.net/docs/api-webhooks)).

---

<sub>Source: [https://crossly.net/docs/world-nft-capabilities](https://crossly.net/docs/world-nft-capabilities). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

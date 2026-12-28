<!-- Synced from https://crossly.net/docs/ref-channelinventory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# ChannelInventory

> Read this page on crossly.net: **[crossly.net/docs/ref-channelinventory](https://crossly.net/docs/ref-channelinventory)**, the always-current version.

Endpoints in ChannelInventory.

- [List every platform account of the store with its inventory and restock settings.](https://crossly.net/docs/ref-listchannelaccounts) — GET /v1/channel-accounts
- [Get the store's channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.](https://crossly.net/docs/ref-getchannelaccountdefault) — GET /v1/channel-accounts/defaults
- [Set the store's channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.](https://crossly.net/docs/ref-updatechannelaccountdefault) — PUT /v1/channel-accounts/defaults
- [Get one platform account's inventory and restock settings in the store.](https://crossly.net/docs/ref-getchannelaccountsetting) — GET /v1/channel-accounts/{accountId}/settings
- [Set a platform account's quantity cap, buffer, sync toggle, out-of-stock action, exclusions, restock auto-republish and stockPush (always | ask | never; null = the store default) in the store (merge write).](https://crossly.net/docs/ref-updatechannelaccountsetting) — PUT /v1/channel-accounts/{accountId}/settings
- [Reset a platform account's settings in the store to the defaults (no cap, no buffer, sync on, end on sell-out, republish automatically).](https://crossly.net/docs/ref-deletechannelaccountsetting) — DELETE /v1/channel-accounts/{accountId}/settings
- [Deprecated alias of GET /api/v1/channel-accounts (removed next release).](https://crossly.net/docs/ref-listchannelinventory) — GET /v1/channel-inventory
- [Deprecated alias of GET /api/v1/channel-accounts/:accountId/settings (removed next release).](https://crossly.net/docs/ref-getchannelinventory) — GET /v1/channel-inventory/{platform}/{slot}
- [Deprecated alias of PUT /api/v1/channel-accounts/:accountId/settings (removed next release).](https://crossly.net/docs/ref-updatechannelinventory) — PUT /v1/channel-inventory/{platform}/{slot}
- [Deprecated alias of DELETE /api/v1/channel-accounts/:accountId/settings (removed next release).](https://crossly.net/docs/ref-deletechannelinventory) — DELETE /v1/channel-inventory/{platform}/{slot}

---

<sub>Source: [https://crossly.net/docs/ref-channelinventory](https://crossly.net/docs/ref-channelinventory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

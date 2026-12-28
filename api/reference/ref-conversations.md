<!-- Synced from https://crossly.net/docs/ref-conversations.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Conversations

> Read this page on crossly.net: **[crossly.net/docs/ref-conversations](https://crossly.net/docs/ref-conversations)**, the always-current version.

Endpoints in Conversations.

- [List buyer conversations, newest activity first. orderId: the conversation(s) about that order (same platform, its listing, its buyer). listingId: about that listing. updatedSince (ISO 8601): only threads with activity at or after it, for polling. search: contains-match on the buyer username or the subject (case-insensitive). Pair with the message.received webhook.](https://crossly.net/docs/ref-listconversations) — GET /v1/conversations
- [A conversation's messages, oldest first. sender is buyer | seller; a reply you sent shows deliveryStatus sending → sent | failed. since (ISO 8601): only messages sent at or after it.](https://crossly.net/docs/ref-listconversationmessages) — GET /v1/conversations/{id}/messages
- [Reply to the buyer, on the marketplace the conversation is on (Crossly marketplace: straight into the thread). The message is in the thread at once with deliveryStatus 'sending'; it settles to 'sent' or 'failed'. reply_not_supported when the thread cannot take a reply (a no-reply sender, a platform with no reply wire).](https://crossly.net/docs/ref-createconversationmessage) — POST /v1/conversations/{id}/messages

---

<sub>Source: [https://crossly.net/docs/ref-conversations](https://crossly.net/docs/ref-conversations). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

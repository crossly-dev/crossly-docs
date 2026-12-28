<!-- Synced from https://crossly.net/docs/ref-inbox.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Inbox

> Read this page on crossly.net: **[crossly.net/docs/ref-inbox](https://crossly.net/docs/ref-inbox)**, the always-current version.

Endpoints in Inbox.

- [List conversations. `filter` narrows to the rows GET /v1/inbox/counts counts; `assignee` (me | none | a user id) and `snoozed` to the team-triage views. Each row carries assigneeUserId, snoozedUntil and firstUnansweredAt (the needs-reply clock).](https://crossly.net/docs/ref-listinbox) — GET /v1/inbox
- [Get one conversation with its messages and the item it is about (itemTitle, itemThumbnail, itemPrice, itemCurrency, itemUrl on the platform, listingId in Crossly, crosslyListingSlug, canSendOffer). An offer made in the thread is a message with offerAmount + offerStatus.](https://crossly.net/docs/ref-getinbox) — GET /v1/inbox/{id}
- [Buyers asking for a video of your items. status: open (default), answered, declined or all.](https://crossly.net/docs/ref-listvideorequests) — GET /v1/video-requests
- [A presigned upload for a video answer: PUT the file to uploadUrl with the same Content-Type and exact Content-Length, then answer with publicUrl.](https://crossly.net/docs/ref-createvideorequestuploadurl) — POST /v1/video-requests/upload-url
- [Answer a video request with a clip you uploaded (POST /v1/video-requests/upload-url, then PUT the file to uploadUrl). The buyer is notified and the clip shows on the listing.](https://crossly.net/docs/ref-createvideorequestanswer) — POST /v1/video-requests/{id}/answer
- [Decline a video request, with an optional note to the buyer.](https://crossly.net/docs/ref-createvideorequestdecline) — POST /v1/video-requests/{id}/decline
- [Send a reply to a conversation thread.](https://crossly.net/docs/ref-createinboxreply) — POST /v1/inbox/{id}/reply
- [Accept, counter, or decline an offer on a conversation.](https://crossly.net/docs/ref-createinboxoffer) — POST /v1/inbox/{id}/offer
- [Make the buyer an offer inside a conversation (seller → buyer). Only where the conversation's canSendOffer is true (Grailed today). `amount` is in the listing's currency, above 0 and below the listing price (whole dollars on Grailed). The offer is in the thread at once as a message with offerAmount + offerStatus, deliveryStatus 'sending' until the platform confirms.](https://crossly.net/docs/ref-createinboxsendoffer) — POST /v1/inbox/{id}/send-offer
- [Report a conversation's buyer (or one of their messages, `messageId`) to Crossly's trust team. Any platform's thread can be reported; on a Crossly thread the buyer is the reported member, on a marketplace thread the trust team reads the thread. Nothing is sent to the buyer.](https://crossly.net/docs/ref-createinboxconversationreport) — POST /v1/inbox/conversations/{id}/report
- [Hide a conversation and, on a Crossly thread, block its buyer from messaging or buying from this seller again. `blocked: false` means a marketplace thread (eBay, Poshmark…): it is hidden, but only the marketplace can block its own member.](https://crossly.net/docs/ref-createinboxconversationblock) — POST /v1/inbox/conversations/{id}/block
- [Unread conversation count (threads only; /v1/inbox/counts adds offers).](https://crossly.net/docs/ref-getinboxconversationunreadcount) — GET /v1/inbox/conversations/unread-count
- [Inbox badges: unread and needs-reply, split into conversations and offers.](https://crossly.net/docs/ref-getinboxcount) — GET /v1/inbox/counts
- [Paginated messages for a conversation.](https://crossly.net/docs/ref-getinboxconversationmessage) — GET /v1/inbox/conversations/{id}/messages
- [Mark read / change status / close a conversation; assign it (assigneeUserId: the owner or an active teammate, null = unassign) or snooze it (snoozedUntil ISO, null = bring it back).](https://crossly.net/docs/ref-updateinboxconversation) — PATCH /v1/inbox/conversations/{id}
- [Accept / counter / decline an active offer on a conversation.](https://crossly.net/docs/ref-createinboxconversationofferaction) — POST /v1/inbox/conversations/{id}/offer-action
- [List canned responses in the seller's order.](https://crossly.net/docs/ref-getinboxcannedresponse) — GET /v1/inbox/canned-responses
- [Create a canned response (added to the end of the list).](https://crossly.net/docs/ref-createinboxcannedresponse) — POST /v1/inbox/canned-responses
- [Reorder canned responses.](https://crossly.net/docs/ref-updateinboxcannedresponseorder) — PUT /v1/inbox/canned-responses/order
- [Update a canned response.](https://crossly.net/docs/ref-updateinboxcannedresponse) — PUT /v1/inbox/canned-responses/{id}
- [Delete a canned response.](https://crossly.net/docs/ref-deleteinboxcannedresponse) — DELETE /v1/inbox/canned-responses/{id}
- [AI reply suggestion for a conversation.](https://crossly.net/docs/ref-createinboxaisuggest) — POST /v1/inbox/ai-suggest
- [Manually re-triage a buyer message.](https://crossly.net/docs/ref-createinboxmessagetriage) — POST /v1/inbox/messages/{id}/triage
- [Bulk mark read / mark unread / soft-delete / assign / unassign / snooze / unsnooze conversations.](https://crossly.net/docs/ref-createinboxconversationbulk) — POST /v1/inbox/conversations/bulk
- [AI reply suggestion for multiple conversations — draft or send.](https://crossly.net/docs/ref-createinboxconversationbulkairespond) — POST /v1/inbox/conversations/bulk-ai-respond
- [Who a conversation can be assigned to: the account owner and every active teammate.](https://crossly.net/docs/ref-getinboxassignee) — GET /v1/inbox/assignees
- [Inbox settings: the needs-reply SLA thresholds (warnHours, breachHours) and the auto-assign rules.](https://crossly.net/docs/ref-getinboxsetting) — GET /v1/inbox/settings
- [Save the inbox settings: slaWarnHours / slaBreachHours (1-720, red at or after amber) and autoAssignRules (each names a platform and/or a label and an assigneeUserId on the team). Fields left out keep their value.](https://crossly.net/docs/ref-updateinboxsetting) — PUT /v1/inbox/settings

---

<sub>Source: [https://crossly.net/docs/ref-inbox](https://crossly.net/docs/ref-inbox). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

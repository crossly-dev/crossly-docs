<!-- Synced from https://crossly.net/docs/ref-dao.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# DAO

> Read this page on crossly.net: **[crossly.net/docs/ref-dao](https://crossly.net/docs/ref-dao)**, the always-current version.

Endpoints in DAO.

- [The proposal queue.](https://crossly.net/docs/ref-listdaoproposals) — GET /v1/dao/proposals
- [Raise a proposal. Starts as a draft.](https://crossly.net/docs/ref-createdaoproposal) — POST /v1/dao/proposals
- [Put your draft to a vote. Snapshots voting power.](https://crossly.net/docs/ref-createdaoproposalopen) — POST /v1/dao/proposals/{id}/open
- [Withdraw your own DRAFT.](https://crossly.net/docs/ref-deletedaoproposal) — DELETE /v1/dao/proposals/{id}
- [Cast or change a vote while the window is open.](https://crossly.net/docs/ref-createdaoproposalvote) — POST /v1/dao/proposals/{id}/vote
- [One holder's participation: votes, voting power over time, share.](https://crossly.net/docs/ref-getdaosubjectparticipation) — GET /v1/dao/subjects/{subjectId}/participation
- [The live count.](https://crossly.net/docs/ref-getdaoproposaltally) — GET /v1/dao/proposals/{id}/tally
- [Operator block. There is no matching power to PASS.](https://crossly.net/docs/ref-createdaoproposalveto) — POST /v1/dao/proposals/{id}/veto
- [Close a proposal whose window has passed and record the outcome.](https://crossly.net/docs/ref-createdaoproposalfinalise) — POST /v1/dao/proposals/{id}/finalise

---

<sub>Source: [https://crossly.net/docs/ref-dao](https://crossly.net/docs/ref-dao). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>

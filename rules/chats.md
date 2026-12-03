# Chat Rules

## Counterparty conversations

- `BR-CHT-001` — Both advertiser and publisher workspaces have a **Чаты** section.
- `BR-CHT-002` — There is one shared conversation per pair of organizations across all joint campaigns, channels and placements. Placements do not have separate conversations.
- `BR-CHT-003` — Sending a client request enables both sides to contact each other. It does not create a chat.
- `BR-CHT-004` — The chat is created when either side presses **Связаться** for the first time. No message is sent automatically. Until that click, the chat does not exist and is absent from both chat lists.
- `BR-CHT-005` — Opening **Чаты** lists existing conversations only. An empty state is shown when none exist; reading the list creates nothing.
- `BR-CHT-006` — Contact from a placement opens the counterparty's common conversation with a clickable placement reference in the message composer. The reference can be removed or sent with or without message text. After sending it remains attached to that message in the common history.
- `BR-CHT-007` — Publisher request **Связаться** and advertiser placement **Связаться** follow the same rule and reuse the existing counterparty conversation.
- `BR-CHT-008` — In this prototype, creation, messages and per-workspace drafts live only in browser-session memory. Both workspaces share one conversation history; drafts are separate. No real messaging, permissions or persistence are implemented.
- `BR-CHT-009` — The chat includes a list of all joint sent-request/placement records, with campaign/source, status, amount, available date and links. Any record can be attached to a message.
- `BR-CHT-010` — Draft placements with no sent request cannot initiate contact. The current mock represents sent advertiser requests by placements with lifecycle statuses; incoming publisher request fixtures have already been sent. This fixture convention does not define a production status transition.

The advertiser and publisher fixture records are independent sample data, not mirrored real transactions. A link opens the workspace's native detail screen where present, or a read-only context card for an opposite-workspace sample. Structured price/date negotiations and contracts remain undefined by these UI rules.

Organization membership, legal entities and the separately configured chat-history permission are defined in `rules/organizations.md`. An organization is not an individual legal entity.

# Chat Rules

- `BR-CHT-001` — Both workspaces have a **Чаты** section. Communication belongs to counterparty accounts and is addressed through their contacts.
- `BR-CHT-002` — One conversation exists per selected pair of contacts. With the default general contacts this is one shared conversation between organizations; separate contacts allow independent histories for legal entities, channels or teams.
- `BR-CHT-003` — A sent request enables both parties to contact each other but does not create a chat. Reading the chat list or adding a contact also creates no conversation.
- `BR-CHT-004` — **Связаться** creates the chosen contact-pair conversation if absent, or reopens it. If multiple contacts apply, the user confirms the pair in a chooser. No message is sent automatically.
- `BR-CHT-005` — Entry from a placement opens the common history of its chosen contacts with a removable placement link in the composer. Links can be sent with or without text and stay attached to the sent message.
- `BR-CHT-006` — The chat header shows the counterpart account/contact and both contact names. Messages show the author and organization.
- `BR-CHT-007` — The conversation lists joint sent-request/placement records addressed to that contact pair, with available campaign, channel, status, amount and date information. Any listed record can be attached to a message.
- `BR-CHT-008` — Legal-entity selection in the header changes financial context, not conversation identity or history. Drafts remain separate per workspace and conversation.
- `BR-CHT-009` — In the demo, owners see all account conversations. Other employees require both chat-history permission and membership of the account's contact. Account/contact membership is simulated and is not production authorization.
- `BR-CHT-010` — Draft placements with no sent request cannot initiate contact. The current advertiser fixtures use lifecycle status to illustrate a sent request; all incoming publisher request fixtures have been sent.

The advertiser and publisher fixture records are independent sample data, not mirrored transactions. A link opens native detail where available, or a read-only context card for an opposite-workspace sample. No production messaging, contracts, real balances or persistent records are implemented. Contact choice changes do not merge existing conversations or erase sent messages. See `rules/organizations.md` for contact settings and legal context.

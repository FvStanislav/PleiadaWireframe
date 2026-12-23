# Chat Rules

- `BR-CHT-001` — Both workspaces have a **Чаты** section. Communication belongs to counterparty accounts and is addressed through their contacts.
- `BR-CHT-002` — External communication is between organizations. Each side can privately partition its view by its own contacts; the other side cannot choose, see names of, or inherit duplicate chat rows from that internal partition. Internal contact-pair routing stores are only a fixture implementation detail.
- `BR-CHT-003` — A sent request enables both parties to contact each other but does not create a chat. Reading the chat list or adding a contact also creates no conversation.
- `BR-CHT-004` — **Связаться** creates the chosen contact-pair conversation if absent, or reopens it. If multiple own contacts apply, the user chooses only their own contact. The counterpart routes incoming communication internally. No message is sent automatically.
- `BR-CHT-005` — Entry from a placement opens the organization conversation under the current side’s own contact with a removable placement link in the composer. Links can be sent with or without text and stay attached to the sent message.
- `BR-CHT-006` — The chat header shows the counterpart organization and only the current side’s own contact, marked as private. Messages show the author and organization.
- `BR-CHT-007` — The conversation lists joint sent-request/placement records for the current side’s own contact, with available campaign, channel, status, amount and date information. Any listed record can be attached to a message.
- `BR-CHT-008` — Legal-entity selection next to the balance changes financial context, not conversation identity or history. Drafts remain separate per workspace and conversation.
- `BR-CHT-009` — In the demo, owners see all account conversations. Other employees require both chat-history permission and membership of the account's contact. Account/contact membership is simulated and is not production authorization.
- `BR-CHT-010` — Draft placements with no sent request cannot initiate contact. The current advertiser fixtures use lifecycle status to illustrate a sent request; all incoming publisher request fixtures have been sent.

The advertiser and publisher fixture records are independent sample data, not mirrored transactions. A link opens native detail where available, or a read-only context card for an opposite-workspace sample. No production messaging, contracts, real balances or persistent records are implemented. Contact choice changes do not merge existing conversations or erase sent messages. See `rules/organizations.md` for contact settings and legal context.

The list contains one row per counterpart organization. The private own-contact selector combines internal routes with that own contact regardless of the counterpart’s partition. Messages remain chronologically ordered. In this UX fixture, placement-linked replies follow that placement’s route; unlinked replies use the latest incoming route in the current private view. This does not define a production message-routing algorithm.


Author review events use the placement reference. Explicit creative submission opens a shared thread if needed. Sending a booking alone does not. Latest version, review feedback and actions share state with placement and publisher cards.

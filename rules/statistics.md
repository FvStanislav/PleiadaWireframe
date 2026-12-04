# Statistics (advertiser MVP scope)

- Show only metrics with a concrete obtainable input and simple calculation. No owner-only analytics, estimated audience, brand lift, attribution, or unconfirmed external integrations.
- Distinguish Pleiada order data, public platform counters, own tracking requests, and derived values. All wireframe numbers are explicitly fixed examples, not live API data.
- Telegram: public MTProto message counters, publication date, periodic snapshots, text and link comparison. Availability of comments/reactions and other fields is conditional. Views are not unique reach. Time in top only when ordered; monitoring resolution limits precision.
- YouTube and Shorts: public videos.list fields only, with API key. Counters describe the entire video, not the ad segment. Do not promise derived metrics or long-term snapshot storage based on YouTube API without policy review.
- VK, VK Video, VK Clips, TikTok and Max: no guaranteed automated public counter acquisition until a practical integration is verified. Outdoor: no audience or independent delivery data; publisher proof is not independent verification.
- Own tracking: only if a unique link or QR is actually included. Server requests, known automated-request filtering, filtered transitions, CPC, time and approximate request attributes. Not unique users or complete IVT detection. Telegram CTR uses matched-period public post views and filtered transitions; no segment CTR for video.
- Never substitute zero for unavailable measurements. Keep the existing format/platform/placement matrix. No backend/API or production calculations in the wireframe.

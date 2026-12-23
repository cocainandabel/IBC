# X profile preview mockup

Local illustration of how the public **Attention Company** (`@AttnCompany`) profile could look after several posts, so visitors already see engagement.

This is a **simulation / preview mockup**. It is not a live X account, not a published post, and not intended to impersonate a live timeline.

## Open locally

From the repository root:

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory x-profile-mockup
```

Then open `http://127.0.0.1:8765/`.

## What is real vs placeholder

Taken from the public profile at [x.com/AttnCompany](https://x.com/AttnCompany) on 23 Dec 2026:

- Name: Attention Company
- Handle: @AttnCompany
- Bio: Attention is the new Oil
- Website: attentioncompany.com
- Joined: December 2018
- Following: 331
- Followers: 236.1K
- Avatar and banner images from the public profile

Placeholders / not provided:

- Tweet copy
- Tweet dates
- Bookmark counts
- Tweet 6 (the request mentioned six posts but only listed five)

Simulated engagement uses only the supplied figures:

| Post | Replies | Likes | Reposts | Views |
| --- | ---: | ---: | ---: | ---: |
| 1 (pinned) | 200 | 500 | 100 | 1M |
| 2 | 50 | 100 | 30 | 120K |
| 3 | 60 | 120 | 30 | 150K |
| 4 | 45 | 90 | 25 | 150K |
| 5 | 70 | 125 | 35 | 220K |

The live public profile currently shows **7 posts**. This mockup shows **5 simulated posts** because those are the only posts with supplied metrics.

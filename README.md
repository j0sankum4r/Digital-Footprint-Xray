# Facebook Monetization Eligibility Page

A static, Bengali Facebook monetization information page. It directs users to Meta's official monetization dashboard and performs only a browser-side follower milestone check.

## Safety

- No Facebook password, OTP, cookie, or access token collection
- No server-side data storage
- No private profile or Page API access
- Official Meta/Facebook links open in a new tab
- The 3,000-follower result is only a general guide, not official approval
- Form submissions are appended to one cumulative JSON file downloaded by the user
- Submissions are stored only in this browser's localStorage
- The clearly labeled demo section stores only fictitious account-name and note text locally
- The organic growth section provides a safe checklist and links to the official Meta Ads Manager

## Run

Open `index.html` in a modern browser, or serve the directory with a static server:

```bash
python3 -m http.server 4173
```

## Test

```bash
node tests/core.test.js
```

## Files

- `index.html` - Page structure
- `styles.css` - Responsive visual design
- `app.js` - Local form behavior and result rendering

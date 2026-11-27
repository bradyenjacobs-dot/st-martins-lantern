# St. Martin’s Lantern

A lightweight, mobile-first emergency resource directory for the Diocese of Harrisburg area.

## Purpose

Helps a person in crisis—or a good Samaritan—quickly find:

- Hot meals
- Overnight shelter
- Food and clothing
- Parish and Catholic Charities assistance
- Rent and utility referrals
- 24/7 crisis information

## Important public-use notice

**This prototype does not guarantee that a bed, meal, or service is available.** Providers should verify and maintain their own listings. The interface intentionally asks people to call and verify before traveling.

Before public deployment:

1. Obtain written verification from every provider.
2. Confirm current addresses, phone numbers, hours, intake cutoffs, ID rules, family/gender eligibility, pet policy, sobriety rules, accessibility, and bus access.
3. Establish a monthly maintenance owner and a way to flag stale listings.
4. Add incident and bed-availability feeds only when providers authorize live data.
5. In the United States, 911 is for immediate danger and 211 is for local service referrals.

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## License

MIT

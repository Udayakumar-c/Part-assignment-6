# Part Assignment 6 – API Testing, CI/CD & AI-Assisted Automation

Playwright API test that sends **POST /booking** to [restful-booker](https://restful-booker.herokuapp.com) with a **dynamic request body** built with **Faker** and **Luxon**, then validates the response.

## Project structure

```
├── .github/workflows/playwright.yml   # GitHub Actions CI
├── tests/api/dynamic-booking.spec.ts  # Q1 – dynamic POST test
├── evidence/                          # screenshots of the run
├── ANSWERS.md                         # Q2–Q17 answer sheet
├── playwright.config.ts
└── package.json
```

## Q1 – What the test does

| Requirement | Implementation |
|---|---|
| Dynamic first/last name | `faker.person.firstName()`, `faker.person.lastName()` |
| Random total price 100–10,000 | `faker.number.int({ min: 100, max: 10000 })` |
| Check-in = today | `DateTime.now().toFormat('yyyy-MM-dd')` (Luxon) |
| Checkout = check-in + 1 day | `checkinDate.plus({ days: 1 })` (Luxon) |
| POST request | `request.post('/booking', { data: requestBody })` |
| Status validation | `expect(response.status()).toBe(200)` |
| Body validation | firstname, lastname, totalprice, depositpaid, checkin, checkout, additionalneeds |

## How to run

```bash
npm install
npx playwright test
npx playwright show-report
```

No secrets are needed: POST /booking is a public endpoint. Nothing is hardcoded except the fixed `depositpaid` and `additionalneeds` values from the reference body.

## Evidence (`evidence/` folder)

- `PA6_01_Test_Execution.png` – terminal showing `1 passed` and the request/response JSON
- `PA6_02_HTML_Report.png` – Playwright HTML report
- `PA6_03_GitHub_Actions_Success.png` – green GitHub Actions run

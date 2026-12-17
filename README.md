# Ad Assistant: Frontend

Dashboard for the hackathon ad-assistant ([backend](https://github.com/yreisoglu/hackathon-backend)). Pick an ad tag to see its performance, then walk through a guided flow that asks the AI for campaign suggestions and generates the ad.

## Features

- Tag filter with donut charts for budget, CTR, conversion and engagement.
- Past ads table.
- Step-by-step modal: describe the campaign, review AI suggestions (each with a comment), generate and save the ad.

## Tech stack

Next.js 14 (App Router), React 18, Ant Design, Tailwind CSS, ApexCharts, axios.

## Getting started

Start the backend first (it listens on `http://localhost:3001`), then:

```bash
npm install
npm run dev     # http://localhost:3000
```

The API address is set in `src/app/axios.js`.

## Notes

Built in a day at a hackathon with two teammates, so expect prototype-quality code.

# abnamo-demo

Three small OpenUI5 apps, one start page and one backend: something to try UI tests on.

| App | What you do there |
|---|---|
| **Shop** | A customer puts products into the cart and places an order |
| **Orders** | You ship the order and confirm its payment |
| **Products** | You see what is low on stock and reorder it |

An order from the Shop appears in Orders and takes its products out of stock.

## Start

Needs Node.js 26.

```sh
npm ci
npm start
```

Open http://localhost:8080. There is no sign-in, and nothing else to install.

## The data

The backend is a real OData V4 service, SAP's open-source
[mock server](https://github.com/SAP/open-ux-odata), with sample data from `backend/data`.

- Everyone who opens the start page gets their own copy of the data, kept apart by `sap-client` in the address.
  Share the address to share the data
- **Start over** on the start page gives you a fresh copy
- The data is in memory: it is gone when the server restarts

## Deploy

```sh
docker build -t abnamo-demo .
docker run -p 8080:8080 abnamo-demo
```

It is one container with one port and no settings. `PORT` changes the port.

## Tests

The tests are in [`features`](features), in plain words, and run with
[ui5-playwright-gherkin](https://www.npmjs.com/package/ui5-playwright-gherkin).
[`order-to-cash.feature`](features/order-to-cash.feature) follows one order through all three apps.

```sh
npx playwright install chromium
npm test
```

## Licence

[Apache 2.0](LICENSE). Where the sample data comes from and the licence of the test library: [NOTICE](NOTICE).
This project is independent of SAP.

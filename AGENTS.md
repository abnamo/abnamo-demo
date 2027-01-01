# abnamo-demo

OpenUI5 start page (`webapp`), three components in it (`shop`, `orders`, `products`), one OData V4 mock service (`backend`), one server (`server.js`).

## Rules

- OpenUI5 only, standard controls, XML views, no custom CSS. Nothing from SAPUI5: no `sap.ushell`, no smart controls, no SAP logos.
- The process (stock, totals, status) lives in `backend/data/*.js`, not in the apps.
- No settings, sign-in or database: clone, `npm ci`, `npm start`.
- `ui5.yaml`'s OpenUI5 version and `@abnamo/openui5` in `package.json` are the same.

```sh
npm run lint
oven run --brief npm test
```

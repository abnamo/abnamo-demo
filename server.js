// The apps, OpenUI5 and the OData service with its sample data, on one port.
//   node server.js        the apps as they are written
//   node server.js dist   the apps as `npm run build` built them
import { randomInt } from "node:crypto";
import { resources } from "@abnamo/openui5";
import MockServer from "@sap-ux/fe-mockserver-core";
import express from "express";

const { PORT = 8080 } = process.env;
const apps = process.argv[2] ?? "webapp";

const backend = new MockServer.default({
	services: [{
		urlPath: "/odata/shop",
		metadataPath: `${import.meta.dirname}/backend/metadata.xml`,
		mockdataPath: `${import.meta.dirname}/backend/data`
	}]
});
await backend.isReady;

const app = express();
// the backend keeps separate data for each sap-client: everyone who comes without one gets their own
app.get("/", (request, response, next) => {
	if (request.query["sap-client"]) next();
	else response.redirect(`/?sap-client=${randomInt(1000, 1_000_000_000)}`);
});
app.use(backend.getRouter());
app.use(express.static(`${import.meta.dirname}/${apps}`));
app.use("/resources", express.static(resources));
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
process.on("SIGTERM", () => process.exit());

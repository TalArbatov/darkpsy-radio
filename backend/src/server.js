import { buildApp } from "./app.js";
import { loadCatalog } from "./catalog.js";

const PORT = Number(process.env.PORT || 3060);
const HOST = process.env.HOST || "127.0.0.1";

async function start() {
    const catalog = await loadCatalog();
    const app = buildApp({ catalog });

    try {
        await app.listen({ port: PORT, host: HOST });
        app.log.info(`Listening on http://${HOST}:${PORT}`);
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}

start();
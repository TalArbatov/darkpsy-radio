import Fastify from "fastify";
import { findCatalogEntry } from "./catalog.js";
import { getCurrentTrack, setCurrentTrack } from "./currentTrackStore.js";

export function buildApp({ catalog }) {
    const app = Fastify({
        logger: true,
    });

    app.get("/api/health", async () => {
        return {
            ok: true,
            service: "darkpsy-radio-backend",
            catalogSize: catalog.size,
            now: new Date().toISOString(),
        };
    });

    app.get("/api/now-playing", async (_request, reply) => {
        const currentTrack = getCurrentTrack();

        if (!currentTrack) {
            return reply.code(404).send({
                error: "No track is currently set",
            });
        }

        return currentTrack;
    });

    app.post("/internal/track-started", async (request, reply) => {
        const body = request.body ?? {};

        const file = typeof body.file === "string" ? body.file.trim() : "";
        if (!file) {
            return reply.code(400).send({
                error: "Missing required field: file",
            });
        }

        const catalogEntry = findCatalogEntry(catalog, file);

        const artist =
            typeof body.artist === "string" && body.artist.trim()
                ? body.artist.trim()
                : catalogEntry?.artist ?? "Unknown Artist";

        const title =
            typeof body.title === "string" && body.title.trim()
                ? body.title.trim()
                : catalogEntry?.title ?? "Unknown Title";

        const album =
            typeof body.album === "string" && body.album.trim()
                ? body.album.trim()
                : catalogEntry?.album ?? "Unknown Album";

        const duration =
            Number.isFinite(body.duration) && body.duration > 0
                ? body.duration
                : Number.isFinite(catalogEntry?.duration) && catalogEntry.duration > 0
                    ? catalogEntry.duration
                    : null;

        const coverUrl =
            typeof body.coverUrl === "string" && body.coverUrl.trim()
                ? body.coverUrl.trim()
                : catalogEntry?.coverUrl ?? null;

        const startedAt = new Date().toISOString();

        const currentTrack = {
            artist,
            title,
            album,
            duration,
            startedAt,
            coverUrl,
            isLive: true,
            file,
        };

        setCurrentTrack(currentTrack);

        request.log.info({ currentTrack }, "Updated current track");

        return reply.code(200).send({
            ok: true,
            currentTrack,
        });
    });

    return app;
}
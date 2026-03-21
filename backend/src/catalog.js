import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function normalizeFilePath(filePath) {
    if (!filePath) return "";
    return filePath.replace(/\\/g, "/").trim();
}

export async function loadCatalog() {
    const catalogPath = path.resolve(__dirname, "../data/catalog.json");
    const raw = await fs.readFile(catalogPath, "utf8");
    const parsed = JSON.parse(raw);

    const byFile = new Map();

    for (const entry of parsed) {
        const normalizedFile = normalizeFilePath(entry.file);
        if (!normalizedFile) continue;
        byFile.set(normalizedFile, entry);
    }

    return {
        byFile,
        size: byFile.size,
    };
}

export function findCatalogEntry(catalog, file) {
    const normalizedFile = normalizeFilePath(file);
    return catalog.byFile.get(normalizedFile) ?? null;
}
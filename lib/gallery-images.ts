
import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";

export type GalleryPhoto = {
    id: string;
    title: string;
    category: string;
    image: string;
};

const allowedExtensions = new Set([
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".avif",
]);

const knownPhotos: Record<
    string,
    { title: string; category: string }
> = {
    "photo10.png": {
        title: "Our Team",
        category: "Our Team",
    },
    "photo11.png": {
        title: "Prakash Engineering Works Team",
        category: "Our Team",
    },
    "photo13.png": {
        title: "Our Founder",
        category: "Our Team",
    },
    "photo1.png": {
        title: "Curved Iron Grill Work",
        category: "Gates & Railings",
    },
    "comp.png": {
        title: "Full Building Structural Work",
        category: "Structural Works",
    },
    "photo3.png": {
        title: "Workshop Yard",
        category: "Workshop & Equipment",
    },
    "photo8.png": {
        title: "Modern Designer Gate",
        category: "Gates & Railings",
    },
    "photo9.png": {
        title: "Roof Pergola",
        category: "Steel Pergolas",
    },
    "photo6.png": {
        title: "Roof Frame",
        category: "Roofing Solutions",
    },
    "photo7.png": {
        title: "Metal Main Gate",
        category: "Gates & Railings",
    },
};

/* EXCLUDE NON-GALLERY IMAGES */

function shouldExclude(relativePath: string) {
    const normalized = relativePath
        .replace(/\\/g, "/")
        .toLowerCase();

    const filename = path.basename(normalized);

    /* EXCLUDE LOGOS AND DECORATIVE ASSETS */

    if (
        /(^|\/)(icons?|logos?|fonts?|textures?|decorations?)(\/|$)/.test(
            normalized
        )
    ) {
        return true;
    }

    if (
        /logo|favicon|watermark|sprite|placeholder|background-pattern|thumbnail|blueprint/.test(
            filename
        )
    ) {
        return true;
    }

    /* EXCLUDE ALL INDUSTRIAL CONSTRUCTION IMAGES */

    if (
        normalized.includes(
            "industrial-construction-images/"
        )
    ) {
        return true;
    }

    /* EXCLUDE FACE IDLE AND FACE FINAL IMAGES */

    if (
        /face[-_\s]*(idle|final)/i.test(filename)
    ) {
        return true;
    }

    /* EXCLUDE BLUEPRINT DRAWINGS */

    if (
        normalized.includes("blueprint-projects/") &&
        !filename.includes("reality")
    ) {
        return true;
    }

    return false;
}


/* AUTOMATIC CATEGORY DETECTION */

function getCategory(relativePath: string) {
    const value = relativePath.toLowerCase();

    if (
        /team-images|team|founder|staff|workforce|portrait/.test(
            value
        )
    ) {
        return "Our Team";
    }

    if (/gate|railing|grill|fence/.test(value)) {
        return "Gates & Railings";
    }

    if (/pergola/.test(value)) {
        return "Steel Pergolas";
    }

    if (
        /roof|truss|canopy|carporch|sunshade|polycarbonate/.test(
            value
        )
    ) {
        return "Roofing Solutions";
    }

    if (
        /structural|structure|framework|staircase|steel-frame/.test(
            value
        )
    ) {
        return "Structural Works";
    }

    if (/weld|fabrication|metalwork/.test(value)) {
        return "Metal Fabrication";
    }

    if (
        /workshop|equipment|machine|yard|planning|installation|onsite/.test(
            value
        )
    ) {
        return "Workshop & Equipment";
    }

    return "Completed Projects";
}

/* GENERATE PHOTO TITLE */

function getTitle(filename: string) {
    return path
        .parse(filename)
        .name.replace(/^\d+[-_]/, "")
        .replace(/[-_]reality$/i, "")
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (letter) =>
            letter.toUpperCase()
        );
}

/* RECURSIVELY SCAN PUBLIC DIRECTORY */

async function scanDirectory(
    directory: string
): Promise<string[]> {
    const entries = await fs.readdir(directory, {
        withFileTypes: true,
    });

    const files = await Promise.all(
        entries.map(async (entry) => {
            const fullPath = path.join(
                directory,
                entry.name
            );

            if (entry.isDirectory()) {
                return scanDirectory(fullPath);
            }

            if (
                entry.isFile() &&
                allowedExtensions.has(
                    path.extname(entry.name).toLowerCase()
                )
            ) {
                return [fullPath];
            }

            return [];
        })
    );

    return files.flat();
}

/* DISCOVER GALLERY PHOTOGRAPHS */

export async function getGalleryPhotos() {
    "use cache";
    const publicDirectory = path.join(
        process.cwd(),
        "public"
    );

    const files = await scanDirectory(
        publicDirectory
    );

    const photos: GalleryPhoto[] = [];

    const existingHashes = new Set<string>();

    let excluded = 0;
    let duplicates = 0;

    /* PRIORITISE ORIGINAL COMPANY PHOTOGRAPHS */

    files.sort((a, b) => {
        const aKnown =
            knownPhotos[path.basename(a).toLowerCase()]
                ? 0
                : 1;

        const bKnown =
            knownPhotos[path.basename(b).toLowerCase()]
                ? 0
                : 1;

        return aKnown - bKnown || a.localeCompare(b);
    });

    for (const file of files) {
        const relativePath = path
            .relative(publicDirectory, file)
            .replace(/\\/g, "/");

        if (shouldExclude(relativePath)) {
            excluded++;
            continue;
        }

        const buffer = await fs.readFile(file);

        const hash = createHash("sha256")
            .update(buffer)
            .digest("hex");

        if (existingHashes.has(hash)) {
            duplicates++;
            continue;
        }

        existingHashes.add(hash);

        const filename = path.basename(relativePath);

        const known = knownPhotos[
            filename.toLowerCase()
        ];

        photos.push({
            id: hash,
            title: known?.title || getTitle(filename),
            category:
                known?.category ||
                getCategory(relativePath),
            image:
                "/" +
                relativePath
                    .split("/")
                    .map(encodeURIComponent)
                    .join("/"),
        });
    }

    const report = {
        discovered: files.length,
        included: photos.length,
        excluded: excluded + duplicates,
        unsuitable: excluded,
        duplicates,
    };

    console.log(
        "\n========== GALLERY IMAGE REPORT =========="
    );

    console.table(report);

    console.log(
        "==========================================\n"
    );

    return {
        photos,
        report,
    };
}

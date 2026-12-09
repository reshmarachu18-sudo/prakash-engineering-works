
import * as THREE from "three";

type TextureType =
    | "concrete"
    | "steel"
    | "roof"
    | "wall"
    | "wood"
    | "grass"
    | "soil"
    | "pavement";

function createSurfaceTexture(
    type: TextureType,
    color: string,
    variation: number,
    repeat = 2
) {
    const size = 512;
    const data = new Uint8Array(size * size * 4);
    const bumpData = new Uint8Array(size * size * 4);

    const base = new THREE.Color(color);

    let seed = 12345;

    function random() {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    }

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const index = (y * size + x) * 4;

            let noise = (random() - 0.5) * variation;

            if (type === "steel" || type === "roof") {
                noise += Math.sin(y * 1.8) * 0.025;
            }

            if (type === "wood") {
                noise +=
                    Math.sin(
                        x * 0.12 + Math.sin(y * 0.025) * 3
                    ) * 0.08;
            }

            if (type === "concrete" || type === "pavement") {
                noise +=
                    Math.sin(x * 0.08) *
                    Math.cos(y * 0.09) *
                    0.045;
            }

            if (type === "grass") {
                noise +=
                    Math.sin(x * 0.15) *
                    Math.cos(y * 0.12) *
                    0.08;
            }

            const surface = base.clone();

            surface.r = THREE.MathUtils.clamp(
                surface.r + noise, 0, 1
            );

            surface.g = THREE.MathUtils.clamp(
                surface.g + noise, 0, 1
            );

            surface.b = THREE.MathUtils.clamp(
                surface.b + noise, 0, 1
            );

            surface.convertLinearToSRGB();

            data[index] = surface.r * 255;
            data[index + 1] = surface.g * 255;
            data[index + 2] = surface.b * 255;
            data[index + 3] = 255;

            const bump = THREE.MathUtils.clamp(
                128 + noise * 500, 0, 255
            );

            bumpData[index] = bump;
            bumpData[index + 1] = bump;
            bumpData[index + 2] = bump;
            bumpData[index + 3] = 255;
        }
    }

    const map = new THREE.DataTexture(
        data,
        size,
        size,
        THREE.RGBAFormat
    );

    const bumpMap = new THREE.DataTexture(
        bumpData,
        size,
        size,
        THREE.RGBAFormat
    );

    map.colorSpace = THREE.SRGBColorSpace;

    [map, bumpMap].forEach((texture) => {
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;

        texture.repeat.set(repeat, repeat);

        texture.magFilter = THREE.LinearFilter;

        texture.minFilter =
            THREE.LinearMipmapLinearFilter;

        texture.generateMipmaps = true;
        texture.anisotropy = 4;
        texture.needsUpdate = true;
    });

    return { map, bumpMap };
}

const steelTexture = createSurfaceTexture(
    "steel", "#596169", 0.035, 3
);

const concreteTexture = createSurfaceTexture(
    "concrete", "#aaa79f", 0.12, 5
);

const roofTexture = createSurfaceTexture(
    "roof", "#3c444a", 0.035, 3
);

const wallTexture = createSurfaceTexture(
    "wall", "#e8e5dd", 0.025, 4
);

const woodTexture = createSurfaceTexture(
    "wood", "#79543b", 0.06, 2
);

const grassTexture = createSurfaceTexture(
    "grass", "#52683b", 0.12, 8
);

const soilTexture = createSurfaceTexture(
    "soil", "#81715c", 0.15, 6
);

const pavementTexture = createSurfaceTexture(
    "pavement", "#96958e", 0.08, 5
);

export const constructionMaterials = {
    steel: new THREE.MeshStandardMaterial({
        ...steelTexture,
        metalness: 0.75,
        roughness: 0.48,
        bumpScale: 0.015,
        envMapIntensity: 0.8,
    }),

    weld: new THREE.MeshStandardMaterial({
        color: "#747a7e",
        metalness: 0.8,
        roughness: 0.65,
    }),

    galvanizedSteel: new THREE.MeshStandardMaterial({
        color: "#a4a9ac",
        metalness: 0.85,
        roughness: 0.42,
    }),

    concrete: new THREE.MeshStandardMaterial({
        ...concreteTexture,
        metalness: 0,
        roughness: 0.96,
        bumpScale: 0.065,
    }),

    roofing: new THREE.MeshStandardMaterial({
        ...roofTexture,
        metalness: 0.55,
        roughness: 0.48,
        bumpScale: 0.008,
        side: THREE.DoubleSide,
    }),

    ridgeCap: new THREE.MeshStandardMaterial({
        color: "#343b40",
        metalness: 0.65,
        roughness: 0.45,
    }),

    exteriorWall: new THREE.MeshStandardMaterial({
        ...wallTexture,
        metalness: 0,
        roughness: 0.9,
        bumpScale: 0.012,
        side: THREE.DoubleSide,
    }),

    glass: new THREE.MeshPhysicalMaterial({
        color: "#b4c8d0",
        metalness: 0.05,
        roughness: 0.06,
        transmission: 0.85,
        thickness: 0.1,
        ior: 1.5,
        envMapIntensity: 1.3,
    }),

    windowFrame: new THREE.MeshStandardMaterial({
        color: "#25292b",
        metalness: 0.65,
        roughness: 0.45,
    }),

    door: new THREE.MeshStandardMaterial({
        ...woodTexture,
        metalness: 0,
        roughness: 0.55,
        bumpScale: 0.025,
    }),

    gate: new THREE.MeshStandardMaterial({
        color: "#303438",
        metalness: 0.65,
        roughness: 0.5,
    }),

    pavement: new THREE.MeshStandardMaterial({
        ...pavementTexture,
        roughness: 0.95,
        bumpScale: 0.04,
    }),

    grass: new THREE.MeshStandardMaterial({
        ...grassTexture,
        roughness: 1,
        bumpScale: 0.04,
    }),

    soil: new THREE.MeshStandardMaterial({
        ...soilTexture,
        roughness: 1,
        bumpScale: 0.08,
    }),

    treeTrunk: new THREE.MeshStandardMaterial({
        color: "#695540",
        roughness: 0.98,
    }),

    foliage: new THREE.MeshStandardMaterial({
        color: "#405d30",
        roughness: 0.95,
    }),

    spark: new THREE.MeshBasicMaterial({
        color: "#ffb347",
        toneMapped: false,
    }),

    weldGlow: new THREE.MeshBasicMaterial({
        color: "#e2f2ff",
        toneMapped: false,
    }),
};

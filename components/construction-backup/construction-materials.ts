
import * as THREE from "three";

export const constructionMaterials = {
    steel: new THREE.MeshStandardMaterial({
        color: "#414950",
        metalness: 0.85,
        roughness: 0.32,
    }),

    weld: new THREE.MeshStandardMaterial({
        color: "#727980",
        metalness: 0.9,
        roughness: 0.45,
    }),

    galvanizedSteel: new THREE.MeshStandardMaterial({
        color: "#a4abb0",
        metalness: 0.85,
        roughness: 0.28,
    }),

    concrete: new THREE.MeshStandardMaterial({
        color: "#a3a19b",
        metalness: 0,
        roughness: 0.95,
    }),

    roofing: new THREE.MeshStandardMaterial({
        color: "#343e47",
        metalness: 0.65,
        roughness: 0.38,
        side: THREE.DoubleSide,
    }),

    ridgeCap: new THREE.MeshStandardMaterial({
        color: "#29323a",
        metalness: 0.7,
        roughness: 0.35,
    }),

    exteriorWall: new THREE.MeshStandardMaterial({
        color: "#e9e7e0",
        metalness: 0,
        roughness: 0.85,
        side: THREE.DoubleSide,
    }),

    glass: new THREE.MeshPhysicalMaterial({
        color: "#b8d5e5",
        metalness: 0,
        roughness: 0.08,
        transmission: 0.85,
        thickness: 0.08,
        ior: 1.45,
        transparent: true,
        opacity: 1,
    }),

    windowFrame: new THREE.MeshStandardMaterial({
        color: "#22292e",
        metalness: 0.75,
        roughness: 0.3,
    }),

    door: new THREE.MeshStandardMaterial({
        color: "#79543b",
        metalness: 0,
        roughness: 0.65,
    }),

    gate: new THREE.MeshStandardMaterial({
        color: "#20252a",
        metalness: 0.8,
        roughness: 0.4,
    }),

    pavement: new THREE.MeshStandardMaterial({
        color: "#898984",
        metalness: 0,
        roughness: 0.95,
    }),

    grass: new THREE.MeshStandardMaterial({
        color: "#526b39",
        metalness: 0,
        roughness: 1,
    }),

    soil: new THREE.MeshStandardMaterial({
        color: "#685442",
        roughness: 1,
    }),

    treeTrunk: new THREE.MeshStandardMaterial({
        color: "#67503a",
        roughness: 0.95,
    }),

    foliage: new THREE.MeshStandardMaterial({
        color: "#426537",
        roughness: 0.9,
    }),

    spark: new THREE.MeshBasicMaterial({
        color: "#ffb347",
        toneMapped: false,
    }),

    weldGlow: new THREE.MeshBasicMaterial({
        color: "#d5efff",
        toneMapped: false,
    }),
};

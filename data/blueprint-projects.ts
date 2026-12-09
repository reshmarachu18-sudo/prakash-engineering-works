export interface BlueprintProject {
    id: string;
    title: string;
    blueprint: string;
    reality: string;
    blueprintAlt: string;
    realityAlt: string;
}

export const blueprintProjects: BlueprintProject[] = [
    {
        id: "gates",
        title: "Gates & Railings",
        blueprint: "/blueprint-projects/gates-blueprint.webp",
        reality: "/blueprint-projects/gates-reality.webp",
        blueprintAlt: "Technical blueprint of a metal gate",
        realityAlt: "Completed modern metal gate",
    },
    {
        id: "roofing",
        title: "Roofing & Truss",
        blueprint: "/blueprint-projects/roofing-blueprint.webp",
        reality: "/blueprint-projects/roofing-reality.webp",
        blueprintAlt: "Steel roofing technical blueprint",
        realityAlt: "Completed steel roofing structure",
    },
    {
        id: "pergola",
        title: "Steel Pergolas",
        blueprint: "/blueprint-projects/pergola-blueprint.webp",
        reality: "/blueprint-projects/pergola-reality.webp",
        blueprintAlt: "Steel pergola technical blueprint",
        realityAlt: "Completed modern steel pergola",
    },
    {
        id: "staircase",
        title: "Staircases",
        blueprint: "/blueprint-projects/staircase-blueprint.webp",
        reality: "/blueprint-projects/staircase-reality.webp",
        blueprintAlt: "Modern staircase technical blueprint",
        realityAlt: "Completed modern steel staircase",
    },
    {
        id: "canopy",
        title: "Polycarbonate Canopies",
        blueprint: "/blueprint-projects/canopy-blueprint.webp",
        reality: "/blueprint-projects/canopy-reality.webp",
        blueprintAlt: "Polycarbonate canopy blueprint",
        realityAlt: "Completed polycarbonate canopy",
    },
    {
        id: "fabrication",
        title: "Custom Fabrication",
        blueprint: "/blueprint-projects/fabrication-blueprint.webp",
        reality: "/blueprint-projects/fabrication-reality.webp",
        blueprintAlt: "Structural steel fabrication blueprint",
        realityAlt: "Completed structural steel framework",
    },
];
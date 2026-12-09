
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { constructionMaterials as M } from "./construction-materials";

type Vector = [number, number, number];

type HouseProps = {
    progress: number;
};

type PartProps = {
    progress: number;
    start: number;
    end: number;
    offset?: Vector;
    children: React.ReactNode;
};

const clamp = (value: number) =>
    Math.max(0, Math.min(1, value));

// ==========================================
// SCROLL-DRIVEN CONSTRUCTION ANIMATION
// ==========================================

function AnimatedPart({
    progress,
    start,
    end,
    offset = [0, 3, 0],
    children,
}: PartProps) {
    const ref = useRef<THREE.Group>(null);

    useFrame(() => {
        if (!ref.current) return;

        const t = clamp((progress - start) / (end - start));
        const eased = t * t * (3 - 2 * t);

        ref.current.visible = t > 0.001;

        ref.current.position.set(
            offset[0] * (1 - eased),
            offset[1] * (1 - eased),
            offset[2] * (1 - eased)
        );
    });

    return (
        <group ref={ref} visible={false}>
            {children}
        </group>
    );
}

// ==========================================
// BASIC GEOMETRY
// ==========================================

function Box({
    position,
    size,
    material,
    rotation = [0, 0, 0],
}: {
    position: Vector;
    size: Vector;
    material: THREE.Material;
    rotation?: Vector;
}) {
    return (
        <mesh
            position={position}
            rotation={rotation}
            material={material}
            castShadow
            receiveShadow
        >
            <boxGeometry args={size} />
        </mesh>
    );
}

// ==========================================
// STRUCTURAL STEEL BEAMS
// ==========================================

function Beam({
    from,
    to,
    thickness = 0.14,
    material = M.steel,
}: {
    from: Vector;
    to: Vector;
    thickness?: number;
    material?: THREE.Material;
}) {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);

    const direction = b.clone().sub(a);
    const length = direction.length();

    const midpoint = a.clone().add(b).multiplyScalar(0.5);

    const quaternion = new THREE.Quaternion()
        .setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            direction.normalize()
        );

    return (
        <mesh
            position={midpoint}
            quaternion={quaternion}
            material={material}
            castShadow
            receiveShadow
        >
            <boxGeometry
                args={[thickness, length, thickness]}
            />
        </mesh>
    );
}

// ==========================================
// REALISTIC STEEL ANCHOR PLATES
// ==========================================

function AnchorPlate({
    x,
    z,
}: {
    x: number;
    z: number;
}) {
    return (
        <group position={[x, 0.32, z]}>

            {/* Structural steel base plate */}
            <Box
                position={[0, 0, 0]}
                size={[0.42, 0.045, 0.42]}
                material={M.steel}
            />

            {/* Concrete grout layer */}
            <Box
                position={[0, -0.035, 0]}
                size={[0.43, 0.025, 0.43]}
                material={M.concrete}
            />

            {/* Anchor bolts, washers and nuts */}
            {[-0.155, 0.155].map((bx) =>
                [-0.155, 0.155].map((bz) => (
                    <group
                        key={`${bx}-${bz}`}
                        position={[bx, 0, bz]}
                    >
                        <mesh
                            position={[0, 0.035, 0]}
                            material={M.galvanizedSteel}
                            castShadow
                        >
                            <cylinderGeometry
                                args={[0.035, 0.035, 0.012, 24]}
                            />
                        </mesh>

                        <mesh
                            position={[0, 0.055, 0]}
                            material={M.galvanizedSteel}
                            castShadow
                        >
                            <cylinderGeometry
                                args={[0.027, 0.027, 0.035, 6]}
                            />
                        </mesh>

                        <mesh
                            position={[0, 0.085, 0]}
                            material={M.galvanizedSteel}
                            castShadow
                        >
                            <cylinderGeometry
                                args={[0.014, 0.014, 0.045, 12]}
                            />
                        </mesh>
                    </group>
                ))
            )}
        </group>
    );
}

// ==========================================
// WELDED STEEL CONNECTION
// ==========================================

function SteelConnection({
    position,
}: {
    position: Vector;
}) {
    return (
        <group position={position}>

            <Box
                position={[0, 0, 0]}
                size={[0.28, 0.24, 0.28]}
                material={M.steel}
            />

            {[-0.085, 0.085].map((x) =>
                [-0.07, 0.07].map((y) => (
                    <mesh
                        key={`${x}-${y}`}
                        position={[x, y, 0.15]}
                        rotation={[Math.PI / 2, 0, 0]}
                        material={M.galvanizedSteel}
                        castShadow
                    >
                        <cylinderGeometry
                            args={[0.025, 0.025, 0.035, 6]}
                        />
                    </mesh>
                ))
            )}

            <Box
                position={[0, -0.13, 0]}
                size={[0.25, 0.025, 0.25]}
                material={M.weld}
            />
        </group>
    );
}

// ==========================================
// TRIANGULAR STEEL ROOF TRUSSES
// ==========================================

function RoofTruss({ z }: { z: number }) {
    return (
        <group>

            {/* Top chords */}
            <Beam
                from={[-4, 3.5, z]}
                to={[0, 5.4, z]}
                thickness={0.16}
            />

            <Beam
                from={[0, 5.4, z]}
                to={[4, 3.5, z]}
                thickness={0.16}
            />

            {/* Bottom chord */}
            <Beam
                from={[-4, 3.5, z]}
                to={[4, 3.5, z]}
                thickness={0.16}
            />

            {/* Centre vertical support */}
            <Beam
                from={[0, 3.5, z]}
                to={[0, 5.4, z]}
                thickness={0.1}
            />

            {/* Diagonal web members */}
            <Beam
                from={[-2, 3.5, z]}
                to={[0, 5.4, z]}
                thickness={0.1}
            />

            <Beam
                from={[2, 3.5, z]}
                to={[0, 5.4, z]}
                thickness={0.1}
            />

            <Beam
                from={[-2, 3.5, z]}
                to={[-2, 4.45, z]}
                thickness={0.09}
            />

            <Beam
                from={[2, 3.5, z]}
                to={[2, 4.45, z]}
                thickness={0.09}
            />

            {/* Steel connection plates */}
            {[-4, -2, 0, 2, 4].map((x) => (
                <Box
                    key={x}
                    position={[x, 3.5, z + 0.085]}
                    size={[0.24, 0.22, 0.025]}
                    material={M.steel}
                />
            ))}

            <Box
                position={[0, 5.3, z + 0.085]}
                size={[0.3, 0.24, 0.025]}
                material={M.steel}
            />

        </group>
    );
}

// ==========================================
// DETAILED METAL ROOFING SHEETS
// ==========================================

function RoofingSheet({
    side,
    z,
}: {
    side: number;
    z: number;
}) {
    const angle = Math.atan2(1.9, 4);
    const length = Math.sqrt(4 * 4 + 1.9 * 1.9);

    return (
        <group
            position={[side * 2.08, 4.52, z]}
            rotation={[0, 0, -side * angle]}
        >
            {/* Main roofing panel */}
            <Box
                position={[0, 0, 0]}
                size={[length + 0.35, 0.045, 0.65]}
                material={M.roofing}
            />

            {/* Raised roofing ribs */}
            {[-0.26, -0.13, 0, 0.13, 0.26].map((rib) => (
                <Box
                    key={rib}
                    position={[0, 0.035, rib]}
                    size={[length + 0.35, 0.035, 0.035]}
                    material={M.roofing}
                />
            ))}

            {/* Roofing fasteners */}
            {[-1.8, -0.6, 0.6, 1.8].map((x) =>
                [-0.26, 0.26].map((rib) => (
                    <mesh
                        key={`${x}-${rib}`}
                        position={[x, 0.06, rib]}
                        material={M.galvanizedSteel}
                    >
                        <cylinderGeometry
                            args={[0.018, 0.018, 0.012, 8]}
                        />
                    </mesh>
                ))
            )}
        </group>
    );
}

// ==========================================
// ARCHITECTURAL GLASS WINDOWS
// ==========================================

function Window({
    position,
    width = 1.8,
    height = 1.5,
    rotation = [0, 0, 0],
}: {
    position: Vector;
    width?: number;
    height?: number;
    rotation?: Vector;
}) {
    return (
        <group position={position} rotation={rotation}>

            {/* Recessed window frame */}
            <Box
                position={[0, 0, -0.05]}
                size={[width + 0.12, height + 0.12, 0.08]}
                material={M.windowFrame}
            />

            {/* Glass panels */}
            <Box
                position={[0, 0, 0.025]}
                size={[width, height, 0.045]}
                material={M.glass}
            />

            {/* Vertical aluminium frames */}
            {[-width / 2, 0, width / 2].map((x) => (
                <Box
                    key={x}
                    position={[x, 0, 0.055]}
                    size={[0.055, height + 0.08, 0.12]}
                    material={M.windowFrame}
                />
            ))}

            {/* Horizontal aluminium frames */}
            {[-height / 2, height / 2].map((y) => (
                <Box
                    key={y}
                    position={[0, y, 0.055]}
                    size={[width + 0.08, 0.055, 0.12]}
                    material={M.windowFrame}
                />
            ))}

            {/* Concrete window sill */}
            <Box
                position={[0, -height / 2 - 0.055, 0.04]}
                size={[width + 0.2, 0.065, 0.28]}
                material={M.concrete}
            />

            {/* Window handle */}
            <Box
                position={[0.1, -0.05, 0.13]}
                size={[0.025, 0.18, 0.035]}
                material={M.galvanizedSteel}
            />

        </group>
    );
}

// ==========================================
// TROPICAL PALM TREES
// ==========================================

function Tree({
    position,
}: {
    position: Vector;
}) {
    const height = 3.8;

    return (
        <group position={position}>

            {/* Detailed tapered palm trunk */}
            {Array.from({ length: 24 }, (_, i) => {
                const t = i / 24;

                return (
                    <mesh
                        key={`trunk-${i}`}
                        position={[
                            Math.sin(t * 1.2) * 0.18,
                            t * height + 0.08,
                            0,
                        ]}
                        material={M.treeTrunk}
                        castShadow
                        receiveShadow
                    >
                        <cylinderGeometry
                            args={[
                                0.105 - t * 0.045,
                                0.115 - t * 0.045,
                                height / 24 + 0.015,
                                10,
                            ]}
                        />
                    </mesh>
                );
            })}

            {/* Palm crown and individual leaves */}
            <group position={[0.17, height, 0]}>

                {Array.from({ length: 9 }, (_, i) => {
                    const angle = (i / 9) * Math.PI * 2;

                    return (
                        <group
                            key={`frond-${i}`}
                            rotation={[0, angle, 0]}
                        >
                            {Array.from({ length: 12 }, (_, j) => {
                                const t = j / 12;

                                const x = t * 1.65;

                                const y =
                                    Math.sin(t * Math.PI) * 0.45 -
                                    t * t * 0.65;

                                const length =
                                    Math.sin(t * Math.PI) * 0.65 +
                                    0.08;

                                return (
                                    <group
                                        key={`leaf-${j}`}
                                        position={[x, y, 0]}
                                    >
                                        {[-1, 1].map((side) => (
                                            <mesh
                                                key={side}
                                                position={[
                                                    0,
                                                    -0.035,
                                                    side * length * 0.23,
                                                ]}
                                                rotation={[
                                                    side * 0.25,
                                                    side * 0.35,
                                                    0,
                                                ]}
                                                material={M.foliage}
                                                castShadow
                                            >
                                                <boxGeometry
                                                    args={[
                                                        0.065,
                                                        0.012,
                                                        length * 0.65,
                                                    ]}
                                                />
                                            </mesh>
                                        ))}
                                    </group>
                                );
                            })}
                        </group>
                    );
                })}
            </group>
        </group>
    );
}

// ==========================================
// GARDEN PLANTS
// ==========================================

function GardenPlant({
    position,
}: {
    position: Vector;
}) {
    return (
        <group position={position}>
            {Array.from({ length: 8 }, (_, i) => {
                const angle = (i / 8) * Math.PI * 2;

                return (
                    <mesh
                        key={i}
                        position={[
                            Math.sin(angle) * 0.13,
                            0.22,
                            Math.cos(angle) * 0.13,
                        ]}
                        rotation={[0.4, angle, 0.3]}
                        material={M.foliage}
                        castShadow
                    >
                        <sphereGeometry args={[1, 8, 6]} />
                        <group />
                    </mesh>
                );
            })}
        </group>
    );
}

// ==========================================
// COMPLETE STEEL HOUSE
// ==========================================

export default function SteelHouse({
    progress,
}: HouseProps) {
    const columnPositions: Vector[] = [];

    [-4, 4].forEach((x) => {
        [-3, -1, 1, 3].forEach((z) => {
            columnPositions.push([x, 1.92, z]);
        });
    });

    return (
        <group>

            {/* ====================================
          PERMANENT CONSTRUCTION GROUND
      ==================================== */}

            <mesh
                position={[0, -0.025, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                material={M.soil}
                receiveShadow
            >
                <planeGeometry args={[150, 150]} />
            </mesh>

            {/* ====================================
          STAGE 1 — CONCRETE FOUNDATION
      ==================================== */}

            <AnimatedPart
                progress={progress}
                start={0}
                end={0.07}
                offset={[0, -0.35, 0]}
            >

                {/* Reinforced concrete foundation */}
                <Box
                    position={[0, 0.08, 0]}
                    size={[9.2, 0.16, 7.2]}
                    material={M.concrete}
                />

                {/* Raised concrete floor slab */}
                <Box
                    position={[0, 0.215, 0]}
                    size={[8.6, 0.11, 6.6]}
                    material={M.concrete}
                />

                {/* Perimeter foundation beams */}
                {[-3.25, 3.25].map((z) => (
                    <Box
                        key={`foundation-z-${z}`}
                        position={[0, 0.18, z]}
                        size={[8.8, 0.24, 0.22]}
                        material={M.concrete}
                    />
                ))}

                {[-4.3, 4.3].map((x) => (
                    <Box
                        key={`foundation-x-${x}`}
                        position={[x, 0.18, 0]}
                        size={[0.22, 0.24, 6.5]}
                        material={M.concrete}
                    />
                ))}

                {/* Steel anchor plates */}
                {columnPositions.map(([x, , z], index) => (
                    <AnchorPlate key={index} x={x} z={z} />
                ))}

            </AnimatedPart>

            {/* ====================================
          STAGE 2 — STRUCTURAL STEEL COLUMNS
      ==================================== */}

            {columnPositions.map(([x, y, z], index) => (
                <AnimatedPart
                    key={`column-${index}`}
                    progress={progress}
                    start={0.1 + index * 0.009}
                    end={0.17 + index * 0.009}
                    offset={[0, 3.5, 0]}
                >
                    <Box
                        position={[x, y, z]}
                        size={[0.22, 3.16, 0.22]}
                        material={M.steel}
                    />

                    {/* Welded base connection */}
                    <Box
                        position={[x, 0.365, z]}
                        size={[0.26, 0.035, 0.26]}
                        material={M.weld}
                    />

                </AnimatedPart>
            ))}

            {/* Horizontal structural beams */}
            <AnimatedPart
                progress={progress}
                start={0.22}
                end={0.3}
                offset={[0, 2.5, 0]}
            >

                {[-4, 4].map((x) => (
                    <Beam
                        key={x}
                        from={[x, 3.5, -3]}
                        to={[x, 3.5, 3]}
                        thickness={0.2}
                    />
                ))}

                {[-3, -1, 1, 3].map((z) => (
                    <Beam
                        key={z}
                        from={[-4, 3.5, z]}
                        to={[4, 3.5, z]}
                        thickness={0.18}
                    />
                ))}

                {columnPositions.map(([x, , z], index) => (
                    <SteelConnection
                        key={index}
                        position={[x, 3.5, z]}
                    />
                ))}

            </AnimatedPart>

            {/* ====================================
          STAGE 3 — ROOF TRUSSES
      ==================================== */}

            {[-3, -1, 1, 3].map((z, index) => (
                <AnimatedPart
                    key={`truss-${z}`}
                    progress={progress}
                    start={0.3 + index * 0.018}
                    end={0.36 + index * 0.018}
                    offset={[0, 4, 0]}
                >
                    <RoofTruss z={z} />
                </AnimatedPart>
            ))}

            {/* Roof purlins */}
            <AnimatedPart
                progress={progress}
                start={0.39}
                end={0.45}
                offset={[0, 2, 0]}
            >

                {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((x) => {
                    const y = 5.4 - Math.abs(x) * 0.475;

                    return (
                        <Beam
                            key={x}
                            from={[x, y + 0.08, -3.3]}
                            to={[x, y + 0.08, 3.3]}
                            thickness={0.085}
                        />
                    );
                })}

                {/* Additional roof bracing */}
                <Beam
                    from={[-4, 3.5, -3]}
                    to={[0, 5.4, -1]}
                    thickness={0.065}
                />

                <Beam
                    from={[4, 3.5, -3]}
                    to={[0, 5.4, -1]}
                    thickness={0.065}
                />

            </AnimatedPart>

            {/* ====================================
          STAGE 4 — METAL ROOFING
      ==================================== */}

            {Array.from({ length: 11 }, (_, index) => (
                <AnimatedPart
                    key={`roof-${index}`}
                    progress={progress}
                    start={0.45 + index * 0.009}
                    end={0.5 + index * 0.009}
                    offset={[0, 3, -2]}
                >

                    <RoofingSheet
                        side={-1}
                        z={-3.25 + index * 0.65}
                    />

                    <RoofingSheet
                        side={1}
                        z={-3.25 + index * 0.65}
                    />

                </AnimatedPart>
            ))}

            {/* Ridge caps, fascia and gutters */}
            <AnimatedPart
                progress={progress}
                start={0.57}
                end={0.6}
                offset={[0, 1.5, 0]}
            >

                <Box
                    position={[0, 5.54, 0]}
                    size={[0.24, 0.12, 7.2]}
                    material={M.ridgeCap}
                />

                {[-4.35, 4.35].map((x) => (
                    <group key={x}>

                        {/* Roof gutter */}
                        <Box
                            position={[x, 3.4, 0]}
                            size={[0.18, 0.18, 7.2]}
                            material={M.ridgeCap}
                        />

                        {/* Fascia board */}
                        <Box
                            position={[x, 3.5, 0]}
                            size={[0.08, 0.2, 7.2]}
                            material={M.roofing}
                        />

                        {/* Rainwater downpipe */}
                        <mesh
                            position={[x * 0.96, 1.85, -3.05]}
                            material={M.ridgeCap}
                            castShadow
                        >
                            <cylinderGeometry
                                args={[0.045, 0.045, 3.1, 12]}
                            />
                        </mesh>

                    </group>
                ))}

            </AnimatedPart>

            {/* ====================================
          STAGE 5 — EXTERIOR WALLS
      ==================================== */}

            <AnimatedPart
                progress={progress}
                start={0.6}
                end={0.72}
                offset={[0, 1.5, 0]}
            >

                {/* Rear wall */}
                <Box
                    position={[0, 1.9, -3]}
                    size={[7.8, 3.2, 0.18]}
                    material={M.exteriorWall}
                />

                {/* Side walls */}
                {[-4, 4].map((x) => (
                    <group key={x}>

                        {/* Lower wall */}
                        <Box
                            position={[x, 0.75, 0]}
                            size={[0.18, 0.9, 5.8]}
                            material={M.exteriorWall}
                        />

                        {/* Upper wall */}
                        <Box
                            position={[x, 3.15, 0]}
                            size={[0.18, 0.7, 5.8]}
                            material={M.exteriorWall}
                        />

                        {/* Window openings */}
                        {[-2.5, 0, 2.5].map((z) => (
                            <Box
                                key={z}
                                position={[x, 1.95, z]}
                                size={[0.18, 1.5, 0.9]}
                                material={M.exteriorWall}
                            />
                        ))}

                    </group>
                ))}

                {/* Front facade lower walls */}
                {[-2.15, 2.15].map((x) => (
                    <Box
                        key={x}
                        position={[x, 0.72, 3]}
                        size={[3.3, 0.84, 0.18]}
                        material={M.exteriorWall}
                    />
                ))}

                {/* Front facade upper wall */}
                <Box
                    position={[0, 3.15, 3]}
                    size={[7.8, 0.7, 0.18]}
                    material={M.exteriorWall}
                />

                {/* Entrance side wall panels */}
                {[-0.65, 0.65].map((x) => (
                    <Box
                        key={x}
                        position={[x, 1.9, 3]}
                        size={[0.32, 3.2, 0.18]}
                        material={M.exteriorWall}
                    />
                ))}

                {/* Corner facade panels */}
                {[-3.85, 3.85].map((x) => (
                    <Box
                        key={x}
                        position={[x, 1.9, 3]}
                        size={[0.3, 3.2, 0.18]}
                        material={M.exteriorWall}
                    />
                ))}

                {/* Triangular gable panels */}
                {[-3, 3].map((z) => (
                    <mesh
                        key={z}
                        position={[0, 3.5, z]}
                        material={M.exteriorWall}
                        castShadow
                        receiveShadow
                    >
                        <shapeGeometry
                            args={[
                                new THREE.Shape()
                                    .moveTo(-3.9, 0)
                                    .lineTo(0, 1.82)
                                    .lineTo(3.9, 0)
                                    .closePath(),
                            ]}
                        />
                    </mesh>
                ))}

                {/* Exterior skirting */}
                {[-4.08, 4.08].map((x) => (
                    <Box
                        key={x}
                        position={[x, 0.42, 0]}
                        size={[0.08, 0.24, 6]}
                        material={M.concrete}
                    />
                ))}

            </AnimatedPart>

            {/* ====================================
          WINDOWS AND ENTRANCE DOOR
      ==================================== */}

            <AnimatedPart
                progress={progress}
                start={0.7}
                end={0.8}
                offset={[0, 0, 2]}
            >

                {/* Front windows */}
                <Window
                    position={[-2.15, 2, 3.12]}
                    width={2.85}
                    height={1.75}
                />

                <Window
                    position={[2.15, 2, 3.12]}
                    width={2.85}
                    height={1.75}
                />

                {/* Side windows */}
                {[-4, 4].map((x) =>
                    [-1.25, 1.25].map((z) => (
                        <Window
                            key={`${x}-${z}`}
                            position={[x * 1.025, 1.95, z]}
                            width={1.55}
                            height={1.5}
                            rotation={[
                                0,
                                x > 0 ? Math.PI / 2 : -Math.PI / 2,
                                0,
                            ]}
                        />
                    ))
                )}

                {/* Entrance door frame */}
                <Box
                    position={[0, 1.55, 3.1]}
                    size={[1.08, 2.55, 0.15]}
                    material={M.windowFrame}
                />

                {/* Timber entrance door */}
                <Box
                    position={[0, 1.55, 3.19]}
                    size={[0.95, 2.42, 0.08]}
                    material={M.door}
                />

                {/* Vertical door handle */}
                <Box
                    position={[0.32, 1.55, 3.27]}
                    size={[0.035, 0.55, 0.06]}
                    material={M.galvanizedSteel}
                />

                {/* Entrance canopy */}
                <Box
                    position={[0, 2.98, 3.5]}
                    size={[1.65, 0.09, 1.1]}
                    material={M.roofing}
                />

                <Beam
                    from={[-0.7, 2.95, 3.95]}
                    to={[-0.7, 2.55, 3.08]}
                    thickness={0.045}
                />

                <Beam
                    from={[0.7, 2.95, 3.95]}
                    to={[0.7, 2.55, 3.08]}
                    thickness={0.045}
                />

            </AnimatedPart>

            {/* ====================================
          STAGE 6 — LANDSCAPING
      ==================================== */}

            <AnimatedPart
                progress={progress}
                start={0.8}
                end={0.88}
                offset={[0, -0.15, 0]}
            >

                {/* Side lawns */}
                {[-5.45, 5.45].map((x) => (
                    <Box
                        key={x}
                        position={[x, 0.035, 0]}
                        size={[1.7, 0.07, 10.5]}
                        material={M.grass}
                    />
                ))}

                {/* Front garden */}
                {[-3.2, 3.2].map((x) => (
                    <Box
                        key={x}
                        position={[x, 0.035, 4.5]}
                        size={[3.8, 0.07, 1.8]}
                        material={M.grass}
                    />
                ))}

                {/* Rear garden */}
                <Box
                    position={[0, 0.035, -4.5]}
                    size={[9, 0.07, 2]}
                    material={M.grass}
                />

                {/* Paved entrance pathway */}
                {Array.from({ length: 7 }, (_, i) => (
                    <Box
                        key={`paving-${i}`}
                        position={[0, 0.055, 3.7 + i * 0.3]}
                        size={[2.5, 0.1, 0.285]}
                        material={M.pavement}
                    />
                ))}

                {/* Concrete entrance steps */}
                <Box
                    position={[0, 0.08, 3.85]}
                    size={[1.9, 0.16, 0.55]}
                    material={M.concrete}
                />

                <Box
                    position={[0, 0.18, 3.55]}
                    size={[1.65, 0.2, 0.45]}
                    material={M.concrete}
                />

                {/* Garden borders */}
                {[-4.6, 4.6].map((x) => (
                    <Box
                        key={x}
                        position={[x, 0.08, 0]}
                        size={[0.12, 0.16, 9]}
                        material={M.concrete}
                    />
                ))}

                {/* Tropical palm trees */}
                <Tree position={[-5.7, 0.1, 3.8]} />
                <Tree position={[5.7, 0.1, 3.5]} />
                <Tree position={[-5.4, 0.1, -3.8]} />
                <Tree position={[5.4, 0.1, -3.8]} />

                {/* Small garden shrubs */}
                {[-3.8, -3.1, -2.4, 2.4, 3.1, 3.8].map((x) => (
                    <group
                        key={x}
                        position={[x, 0.12, 4.05]}
                        scale={[0.23, 0.25, 0.23]}
                    >
                        <GardenPlant position={[0, 0, 0]} />
                    </group>
                ))}

            </AnimatedPart>

            {/* ====================================
          CUSTOM FABRICATED STEEL GATE
      ==================================== */}

            <AnimatedPart
                progress={progress}
                start={0.88}
                end={0.95}
                offset={[0, 2, 0]}
            >

                {/* Concrete gate pillars */}
                {[-1.7, 1.7].map((x) => (
                    <group key={x}>

                        <Box
                            position={[x, 0.85, 5.3]}
                            size={[0.35, 1.7, 0.35]}
                            material={M.exteriorWall}
                        />

                        <Box
                            position={[x, 1.73, 5.3]}
                            size={[0.43, 0.08, 0.43]}
                            material={M.concrete}
                        />

                    </group>
                ))}

                {/* Horizontal steel gate frame */}
                {[0.18, 0.8, 1.42].map((y) => (
                    <Box
                        key={y}
                        position={[0, y, 5.3]}
                        size={[3.05, 0.06, 0.07]}
                        material={M.gate}
                    />
                ))}

                {/* Individual fabricated steel bars */}
                {Array.from({ length: 23 }, (_, index) => (
                    <Box
                        key={index}
                        position={[
                            -1.45 + index * (2.9 / 22),
                            0.8,
                            5.3,
                        ]}
                        size={[0.045, 1.25, 0.045]}
                        material={M.gate}
                    />
                ))}

                {/* Centre gate connection */}
                <Box
                    position={[0, 0.8, 5.3]}
                    size={[0.09, 1.3, 0.09]}
                    material={M.gate}
                />

                {/* Gate handle */}
                <Box
                    position={[0.12, 0.9, 5.37]}
                    size={[0.025, 0.2, 0.035]}
                    material={M.galvanizedSteel}
                />

                {/* Boundary railings */}
                {[-1, 1].map((side) => (
                    <group key={side}>

                        {[0.2, 1.05].map((y) => (
                            <Box
                                key={y}
                                position={[side * 3.8, y, 5.3]}
                                size={[3.8, 0.055, 0.055]}
                                material={M.gate}
                            />
                        ))}

                        {Array.from({ length: 24 }, (_, i) => (
                            <Box
                                key={i}
                                position={[
                                    side * (1.95 + i * 0.16),
                                    0.62,
                                    5.3,
                                ]}
                                size={[0.035, 0.9, 0.035]}
                                material={M.gate}
                            />
                        ))}

                    </group>
                ))}

            </AnimatedPart>

        </group>
    );
}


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

        ref.current.scale.setScalar(
            Math.max(0.001, eased)
        );
    });

    return (
        <group ref={ref} visible={false}>
            {children}
        </group>
    );
}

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

function AnchorPlate({
    x,
    z,
}: {
    x: number;
    z: number;
}) {
    return (
        <group position={[x, 0.32, z]}>
            <Box
                position={[0, 0, 0]}
                size={[0.36, 0.06, 0.36]}
                material={M.galvanizedSteel}
            />

            {[-0.12, 0.12].map((bx) =>
                [-0.12, 0.12].map((bz) => (
                    <mesh
                        key={`${bx}-${bz}`}
                        position={[bx, 0.06, bz]}
                        material={M.galvanizedSteel}
                        castShadow
                    >
                        <cylinderGeometry
                            args={[0.025, 0.025, 0.09, 6]}
                        />
                    </mesh>
                ))
            )}
        </group>
    );
}

function RoofTruss({ z }: { z: number }) {
    return (
        <group>
            <Beam from={[-4, 3.5, z]} to={[0, 5.4, z]} />
            <Beam from={[0, 5.4, z]} to={[4, 3.5, z]} />
            <Beam from={[-4, 3.5, z]} to={[4, 3.5, z]} />

            <Beam
                from={[0, 3.5, z]}
                to={[0, 5.4, z]}
                thickness={0.1}
            />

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
        </group>
    );
}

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
            <Box
                position={[0, 0, 0]}
                size={[length + 0.35, 0.055, 0.65]}
                material={M.roofing}
            />

            {/* Raised metal roofing seams */}
            {[-0.25, 0, 0.25].map((rib) => (
                <Box
                    key={rib}
                    position={[0, 0.045, rib]}
                    size={[length + 0.35, 0.045, 0.045]}
                    material={M.ridgeCap}
                />
            ))}
        </group>
    );
}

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
            <Box
                position={[0, 0, 0]}
                size={[width, height, 0.055]}
                material={M.glass}
            />

            {[-width / 2, 0, width / 2].map((x) => (
                <Box
                    key={x}
                    position={[x, 0, 0.02]}
                    size={[0.065, height + 0.08, 0.12]}
                    material={M.windowFrame}
                />
            ))}

            {[-height / 2, height / 2].map((y) => (
                <Box
                    key={y}
                    position={[0, y, 0.02]}
                    size={[width + 0.08, 0.065, 0.12]}
                    material={M.windowFrame}
                />
            ))}
        </group>
    );
}

function Tree({ position }: { position: Vector }) {
    return (
        <group position={position}>
            <mesh
                position={[0, 0.65, 0]}
                material={M.treeTrunk}
                castShadow
            >
                <cylinderGeometry args={[0.07, 0.13, 1.3, 10]} />
            </mesh>

            {[
                [0, 1.65, 0, 0.65],
                [-0.3, 1.4, 0.15, 0.45],
                [0.35, 1.5, -0.1, 0.5],
                [0, 2.05, 0, 0.42],
            ].map(([x, y, z, radius], index) => (
                <mesh
                    key={index}
                    position={[x, y, z]}
                    material={M.foliage}
                    castShadow
                    receiveShadow
                >
                    <icosahedronGeometry args={[radius, 2]} />
                </mesh>
            ))}
        </group>
    );
}

export default function SteelHouse({
    progress,
}: HouseProps) {
    const columnPositions: Vector[] = [];

    [-4, 4].forEach((x) => {
        [-3, -1, 1, 3].forEach((z) => {
            columnPositions.push([x, 1.9, z]);
        });
    });

    return (
        <group>

            {/* STAGE 1: FOUNDATION */}
            <AnimatedPart
                progress={progress}
                start={0}
                end={0.07}
                offset={[0, -0.5, 0]}
            >
                <Box
                    position={[0, -0.25, 0]}
                    size={[13, 0.5, 11]}
                    material={M.soil}
                />

                <Box
                    position={[0, 0.12, 0]}
                    size={[9, 0.3, 7]}
                    material={M.concrete}
                />

                {columnPositions.map(([x, , z], index) => (
                    <AnchorPlate key={index} x={x} z={z} />
                ))}
            </AnimatedPart>

            {/* STAGE 2: STEEL COLUMNS */}
            {columnPositions.map(([x, y, z], index) => (
                <AnimatedPart
                    key={`column-${index}`}
                    progress={progress}
                    start={0.1 + index * 0.009}
                    end={0.17 + index * 0.009}
                    offset={[0, 2, 0]}
                >
                    <Box
                        position={[x, y, z]}
                        size={[0.22, 3.2, 0.22]}
                        material={M.steel}
                    />

                    <Box
                        position={[x, 0.39, z]}
                        size={[0.25, 0.1, 0.25]}
                        material={M.weld}
                    />
                </AnimatedPart>
            ))}

            {/* HORIZONTAL STEEL BEAMS */}
            <AnimatedPart
                progress={progress}
                start={0.22}
                end={0.3}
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
            </AnimatedPart>

            {/* STAGE 3: ROOF TRUSSES */}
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

            {/* ROOF PURLINS */}
            <AnimatedPart
                progress={progress}
                start={0.39}
                end={0.45}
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
            </AnimatedPart>

            {/* STAGE 4: METAL ROOFING */}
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

            {/* RIDGE CAP AND GUTTERS */}
            <AnimatedPart
                progress={progress}
                start={0.57}
                end={0.6}
            >
                <Box
                    position={[0, 5.54, 0]}
                    size={[0.24, 0.12, 7.2]}
                    material={M.ridgeCap}
                />

                {[-4.35, 4.35].map((x) => (
                    <Box
                        key={x}
                        position={[x, 3.4, 0]}
                        size={[0.18, 0.18, 7.2]}
                        material={M.ridgeCap}
                    />
                ))}
            </AnimatedPart>

            {/* STAGE 5: EXTERIOR WALLS */}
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

                {/* Side walls with window openings */}
                {[-4, 4].map((x) => (
                    <group key={x}>
                        <Box
                            position={[x, 0.75, 0]}
                            size={[0.18, 0.9, 5.8]}
                            material={M.exteriorWall}
                        />

                        <Box
                            position={[x, 3.15, 0]}
                            size={[0.18, 0.7, 5.8]}
                            material={M.exteriorWall}
                        />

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

                {/* Front facade */}
                <Box
                    position={[-2.1, 0.65, 3]}
                    size={[3.7, 0.7, 0.18]}
                    material={M.exteriorWall}
                />

                <Box
                    position={[2.1, 0.65, 3]}
                    size={[3.7, 0.7, 0.18]}
                    material={M.exteriorWall}
                />

                <Box
                    position={[0, 3.15, 3]}
                    size={[7.8, 0.7, 0.18]}
                    material={M.exteriorWall}
                />

                {/* Gable end panels */}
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
            </AnimatedPart>

            {/* WINDOWS AND ENTRANCE */}
            <AnimatedPart
                progress={progress}
                start={0.7}
                end={0.8}
                offset={[0, 0, 2]}
            >
                <Window
                    position={[-2.15, 1.9, 3.12]}
                    width={3.35}
                    height={1.8}
                />

                <Window
                    position={[2.15, 1.9, 3.12]}
                    width={3.35}
                    height={1.8}
                />

                {[-4, 4].map((x) =>
                    [-1.25, 1.25].map((z) => (
                        <Window
                            key={`${x}-${z}`}
                            position={[x * 1.025, 1.95, z]}
                            width={1.55}
                            height={1.5}
                            rotation={[0, Math.PI / 2, 0]}
                        />
                    ))
                )}

                <Box
                    position={[0, 1.55, 3.13]}
                    size={[0.95, 2.5, 0.12]}
                    material={M.door}
                />

                <Box
                    position={[0.32, 1.55, 3.23]}
                    size={[0.035, 0.35, 0.08]}
                    material={M.galvanizedSteel}
                />
            </AnimatedPart>

            {/* STAGE 6: LANDSCAPING */}
            <AnimatedPart
                progress={progress}
                start={0.8}
                end={0.88}
                offset={[0, -0.3, 0]}
            >
                <Box
                    position={[-5.45, 0.035, 0]}
                    size={[1.7, 0.07, 10.5]}
                    material={M.grass}
                />

                <Box
                    position={[5.45, 0.035, 0]}
                    size={[1.7, 0.07, 10.5]}
                    material={M.grass}
                />

                <Box
                    position={[0, 0.035, 4.5]}
                    size={[9, 0.07, 1.8]}
                    material={M.grass}
                />

                <Box
                    position={[0, 0.085, 4.4]}
                    size={[2.6, 0.1, 2.2]}
                    material={M.pavement}
                />

                <Box
                    position={[0, 0.2, 3.65]}
                    size={[1.8, 0.2, 0.65]}
                    material={M.concrete}
                />

                <Tree position={[-5.5, 0.1, 3.8]} />
                <Tree position={[5.5, 0.1, 3.5]} />
                <Tree position={[-5.4, 0.1, -3.5]} />
                <Tree position={[5.4, 0.1, -3.5]} />
            </AnimatedPart>

            {/* CUSTOM FABRICATED STEEL GATE */}
            <AnimatedPart
                progress={progress}
                start={0.88}
                end={0.95}
                offset={[0, 2, 0]}
            >
                {[-1.6, 1.6].map((x) => (
                    <Box
                        key={x}
                        position={[x, 0.8, 5.15]}
                        size={[0.16, 1.6, 0.16]}
                        material={M.steel}
                    />
                ))}

                {[0.2, 0.8, 1.4].map((y) => (
                    <Box
                        key={y}
                        position={[0, y, 5.15]}
                        size={[3, 0.06, 0.07]}
                        material={M.gate}
                    />
                ))}

                {Array.from({ length: 21 }, (_, index) => (
                    <Box
                        key={index}
                        position={[-1.45 + index * 0.145, 0.8, 5.15]}
                        size={[0.045, 1.25, 0.045]}
                        material={M.gate}
                    />
                ))}
            </AnimatedPart>
        </group>
    );
}

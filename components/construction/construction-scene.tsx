
"use client";

import { Suspense, useRef } from "react";
import {
    Canvas,
    useFrame,
    useThree,
} from "@react-three/fiber";

import {
    Environment,
    Lightformer,
    Sky,
    Html,
} from "@react-three/drei";

import * as THREE from "three";

import SteelHouse from "./steel-house";

type SceneProps = {
    progress: number;
};

// ==========================================
// SCROLL-DRIVEN CINEMATIC CAMERA
// ==========================================

function CameraController({
    progress,
}: SceneProps) {
    const { camera, pointer, size } = useThree();

    const target = useRef(
        new THREE.Vector3(0, 7, 0)
    );

    useFrame((_, delta) => {
        const mobile = size.width < 768;

        const aspect = size.width / size.height;

        const distance =
            Math.max(42, 32 / aspect) +
            (mobile ? 8 : 0);

        const finalInteraction =
            THREE.MathUtils.smoothstep(
                progress,
                0.95,
                1
            );

        const angle =
            Math.PI / 4 +
            progress * 0.22 +
            pointer.x * 0.12 * finalInteraction;

        const height =
            21 -
            progress * 5 +
            pointer.y * finalInteraction;

        const x = Math.cos(angle) * distance;
        const z = Math.sin(angle) * distance;

        camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            x,
            4,
            delta
        );

        camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            height,
            4,
            delta
        );

        camera.position.z = THREE.MathUtils.damp(
            camera.position.z,
            z,
            4,
            delta
        );

        target.current.set(
            0,
            4 + progress * 4,
            0
        );

        camera.lookAt(target.current);
    });

    return null;
}

// ==========================================
// INDUSTRIAL LIGHTING
// ==========================================

function IndustrialLighting() {
    return (
        <>
            <ambientLight intensity={0.35} />

            <hemisphereLight
                args={["#dce9ff", "#77736b", 1.2]}
            />

            {/* Natural sunlight */}
            <directionalLight
                position={[-25, 35, 20]}
                intensity={3}
                color="#fff1dc"
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-left={-22}
                shadow-camera-right={22}
                shadow-camera-top={22}
                shadow-camera-bottom={-22}
                shadow-camera-near={0.5}
                shadow-camera-far={100}
                shadow-normalBias={0.04}
                shadow-bias={-0.0001}
            />

            {/* Soft reflected daylight */}
            <directionalLight
                position={[20, 15, -15]}
                intensity={0.7}
                color="#d8e6ff"
            />

            {/* Metallic environment reflections */}
            <Environment resolution={256}>
                <Lightformer
                    form="rect"
                    intensity={3}
                    position={[-15, 20, 10]}
                    scale={[25, 12, 1]}
                    target={[0, 8, 0]}
                />

                <Lightformer
                    form="rect"
                    intensity={1.5}
                    position={[15, 12, -10]}
                    scale={[15, 10, 1]}
                    target={[0, 8, 0]}
                />

                <Lightformer
                    form="rect"
                    intensity={1}
                    position={[0, 25, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                    scale={[30, 30, 1]}
                />
            </Environment>
        </>
    );
}

// ==========================================
// PERMANENT CONSTRUCTION GROUND
// ==========================================

function ConstructionGround() {
    return (
        <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.025, 0]}
            receiveShadow
        >
            <planeGeometry args={[300, 300]} />

            <meshStandardMaterial
                color="#77766f"
                roughness={0.98}
                metalness={0}
            />
        </mesh>
    );
}

// ==========================================
// LOADING INDICATOR
// ==========================================

function LoadingModel() {
    return (
        <Html center>
            <div
                style={{
                    color: "#ffffff",
                    background: "#17283c",
                    padding: "12px 20px",
                    borderRadius: "4px",
                    whiteSpace: "nowrap",
                    fontSize: "13px",
                }}
            >
                Loading 3D structure...
            </div>
        </Html>
    );
}

// ==========================================
// COMPLETE INDUSTRIAL SCENE
// ==========================================

export default function ConstructionScene({
    progress,
}: SceneProps) {
    return (
        <Canvas
            shadows
            dpr={[1, 1.5]}
            camera={{
                position: [30, 21, 30],
                fov: 42,
                near: 0.1,
                far: 500,
            }}
            gl={{
                antialias: true,
                alpha: false,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1,
            }}
            style={{
                width: "100%",
                height: "100%",
            }}
        >
            <color
                attach="background"
                args={["#a9b8c8"]}
            />

            <fog
                attach="fog"
                args={["#a9b8c8", 85, 220]}
            />

            <Sky
                distance={450}
                sunPosition={[-25, 35, 20]}
                turbidity={4}
                rayleigh={1.5}
                mieCoefficient={0.005}
                mieDirectionalG={0.8}
            />

            <IndustrialLighting />

            <ConstructionGround />

            <Suspense fallback={<LoadingModel />}>
                <SteelHouse progress={progress} />
            </Suspense>

            <CameraController progress={progress} />
        </Canvas>
    );
}

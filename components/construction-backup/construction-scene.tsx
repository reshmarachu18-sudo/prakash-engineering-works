
"use client";

import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
    Environment,
    Lightformer,
    ContactShadows,
    PerspectiveCamera,
} from "@react-three/drei";
import * as THREE from "three";
import SteelHouse from "./steel-house";

type SceneProps = {
    progress: number;
};

const clamp = (value: number) =>
    Math.max(0, Math.min(1, value));

function CameraController({ progress }: SceneProps) {
    useFrame((state, delta) => {
        const { camera, pointer, size } = state;

        const mobile = size.width < 768;

        const constructionProgress = clamp(progress);

        // Enable cursor movement near the completed stage.
        const interaction = clamp(
            (constructionProgress - 0.95) / 0.05
        );

        const baseAngle =
            Math.PI / 4 +
            constructionProgress * 0.12;

        const mouseAngle =
            mobile ? 0 : pointer.x * 0.12 * interaction;

        const angle = baseAngle + mouseAngle;

        const distance = mobile ? 27 : 22;

        const targetX = Math.sin(angle) * distance;

        const targetZ = Math.cos(angle) * distance;

        const targetY =
            13 -
            constructionProgress * 2.5 +
            (mobile ? 0 : pointer.y * 0.8 * interaction);

        camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            targetX,
            3,
            delta
        );

        camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            targetY,
            3,
            delta
        );

        camera.position.z = THREE.MathUtils.damp(
            camera.position.z,
            targetZ,
            3,
            delta
        );

        camera.lookAt(0, 2.1, 0);
    });

    return null;
}

function StudioLighting() {
    return (
        <>
            {/* Natural ambient lighting */}
            <ambientLight intensity={0.55} />

            {/* Sky and ground reflections */}
            <hemisphereLight
                args={["#dce9ff", "#77736b", 1.2]}
            />

            {/* Main architectural lighting */}
            <directionalLight
                position={[8, 15, 10]}
                intensity={3.2}
                color="#fff4e4"
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
                shadow-camera-left={-12}
                shadow-camera-right={12}
                shadow-camera-top={12}
                shadow-camera-bottom={-12}
                shadow-camera-near={0.5}
                shadow-camera-far={45}
                shadow-normalBias={0.035}
                shadow-bias={-0.0001}
            />

            {/* Soft fill lighting */}
            <directionalLight
                position={[-10, 8, 5]}
                intensity={1.1}
                color="#c9dfff"
            />

            {/* Rear architectural lighting */}
            <directionalLight
                position={[0, 8, -12]}
                intensity={1.4}
                color="#e0eaff"
            />

            {/* Procedural reflection environment */}
            <Environment resolution={128} frames={1}>
                <Lightformer
                    form="rect"
                    intensity={3}
                    color="#ffffff"
                    position={[0, 8, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                    scale={[12, 12, 1]}
                />

                <Lightformer
                    form="rect"
                    intensity={2}
                    color="#d9e7ff"
                    position={[-8, 4, 0]}
                    rotation={[0, Math.PI / 2, 0]}
                    scale={[8, 5, 1]}
                />

                <Lightformer
                    form="rect"
                    intensity={1.5}
                    color="#fff2df"
                    position={[8, 4, 0]}
                    rotation={[0, -Math.PI / 2, 0]}
                    scale={[8, 5, 1]}
                />

                <Lightformer
                    form="rect"
                    intensity={1.2}
                    color="#ffffff"
                    position={[0, 4, -8]}
                    scale={[10, 6, 1]}
                />
            </Environment>
        </>
    );
}

function ConstructionWorld({ progress }: SceneProps) {
    return (
        <>
            <PerspectiveCamera
                makeDefault
                position={[16, 13, 16]}
                fov={40}
                near={0.1}
                far={100}
            />

            <CameraController progress={progress} />

            <StudioLighting />

            {/* Complete animated steel house */}
            <SteelHouse progress={progress} />

            {/* Soft shadows beneath the miniature house */}
            <ContactShadows
                position={[0, -0.51, 0]}
                opacity={0.65}
                scale={24}
                blur={2.5}
                far={8}
                resolution={256}
                color="#000000"
            />
        </>
    );
}

export default function ConstructionScene({
    progress,
}: SceneProps) {
    return (
        <div className="relative h-full w-full overflow-hidden">
            <Canvas
                shadows
                dpr={[1, 1.5]}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: "high-performance",
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.05,
                }}
                style={{
                    width: "100%",
                    height: "100%",
                    background: "transparent",
                }}
            >
                <Suspense fallback={null}>
                    <ConstructionWorld progress={progress} />
                </Suspense>
            </Canvas>
        </div>
    );
}

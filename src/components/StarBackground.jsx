import React, { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
// import * as random from "maath/random/dist/maath-random.esm"; // Installing maath might be needed, or we implement simple random. 
// Let's implement simple random generator to avoid another dependency for now if possible, or use a simple CSS animation for StarBackground to be lightweight and "Framer Motion" aligned as requested, but user mentioned "Three.js" in skills so Canvas is good.
// Actually, to keep it simple and robust without adding 'maath', let's use a pure styling approach or basic helper.
// Wait, user asked for "Animations: Heavy use of framer-motion".
// But "StarBackground" usually implies Canvas. Let's do a simple Canvas implementation with a helper for random positions.

const StarBackground = (props) => {
    const ref = useRef();
    const [sphere] = useState(() => {
        const float32Array = new Float32Array(5000 * 3);
        for (let i = 0; i < 5000; i++) {
            float32Array[i * 3] = (Math.random() - 0.5) * 2.4; // x
            float32Array[i * 3 + 1] = (Math.random() - 0.5) * 2.4; // y
            float32Array[i * 3 + 2] = (Math.random() - 0.5) * 2.4; // z
        }
        return float32Array;
    });

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
                <PointMaterial
                    transparent
                    color="#f272c8"
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

const StarsCanvas = () => (
    <div className="w-full h-auto fixed inset-0 z-[1] pointer-events-none">
        <Canvas camera={{ position: [0, 0, 1] }}>
            <Suspense fallback={null}>
                <StarBackground />
            </Suspense>
            <Preload all />
        </Canvas>
    </div>
);

export default StarsCanvas;

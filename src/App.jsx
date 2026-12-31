import { Canvas } from "@react-three/fiber"

const App = () => {
    return (
        <div style={{ width: "100vw", height: "100vh", background: "red" }}>
            <Canvas camera={{ position: [0, 0, 6] }}>
                <color attach="background" args={["black"]} />
                <mesh>
                    <boxGeometry args={[2, 2, 2]} />
                    <meshNormalMaterial />
                </mesh>
            </Canvas>
        </div>
    )
}

export default App
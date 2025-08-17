import { useFrame, useThree } from "@react-three/fiber"
import { useRef } from "react"

export default () => {
    const mesh1 = useRef<any>(null)
    const three = useThree()
    useFrame((state, delta) => {
        // 这里的state和上面的three是同样的东西
        mesh1.current.rotation.y += 0.01
    })

    return (
        <>
            <ambientLight intensity={0.1} />
            <directionalLight color="blue" position={[0, 0, 10]} />
            <mesh ref={mesh1}>
                <torusKnotGeometry />
                <meshNormalMaterial />
            </mesh>
        </>
    )
}
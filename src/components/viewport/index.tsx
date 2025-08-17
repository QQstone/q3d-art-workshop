import Experience from '../experience'
import styles from './style.module.css'
import { Canvas } from '@react-three/fiber'

export default () => {

    return (
        <div className={styles.container}>
            <Canvas>
               <Experience />
            </Canvas>
        </div>
    )
}
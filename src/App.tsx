import { Canvas } from '@react-three/fiber'
import { HeroScene } from './components/scene/HeroScene'
import { SiteChrome } from './components/ui/SiteChrome'
import { MilestonesSection } from './components/ui/MilestonesSection'

export default function App() {
  return (
    <div className="app-root">
      <div className="canvas-layer">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 2.15, 8.2], fov: 38, near: 0.1, far: 80 }}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        >
          <HeroScene />
        </Canvas>
      </div>
      <SiteChrome />
      <MilestonesSection />
    </div>
  )
}

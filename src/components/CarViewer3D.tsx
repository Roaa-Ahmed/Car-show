import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useI18n } from '../i18n'

const MODEL_ROTATION_Y = Math.PI * -0.13

type Api = { zoom: (dir: number) => void; reset: () => void }

export function CarViewer3D({ paint, poster, className = '' }: { paint: string; poster?: string; className?: string }) {
  const { dict } = useI18n()
  const host = useRef<HTMLDivElement>(null)
  const api = useRef<Api | null>(null)
  const paints = useRef<THREE.MeshPhysicalMaterial[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setStatus('error')
      return
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const width = el.clientWidth || 1
    const height = el.clientHeight || 1

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.05)
    scene.environment = envRT.texture
    scene.environmentIntensity = 0.75

    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 120)
    camera.position.set(4.2, 2.1, 5.2)

    const key = new THREE.DirectionalLight(0xfff4e6, 2.4)
    key.position.set(5, 7, 4)
    const rim = new THREE.DirectionalLight(0xffca8a, 1.9)
    rim.position.set(-6, 3.5, -5)
    const fill = new THREE.DirectionalLight(0xaec6ff, 0.55)
    fill.position.set(-2, 2, 6)
    const top = new THREE.DirectionalLight(0xffffff, 0.7)
    top.position.set(0, 9, 0)
    scene.add(key, rim, fill, top)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enablePan = false
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.rotateSpeed = 0.85
    controls.zoomSpeed = 0.8
    controls.minPolarAngle = 0.28
    controls.maxPolarAngle = Math.PI / 2 - 0.03
    controls.minDistance = 3
    controls.maxDistance = 16
    controls.autoRotate = !reduce
    controls.autoRotateSpeed = 0.22
    controls.target.set(0, 0.8, 0)
    controls.addEventListener('start', () => {
      controls.autoRotate = false
    })

    // soft contact shadow
    const shadowCanvas = document.createElement('canvas')
    shadowCanvas.width = shadowCanvas.height = 256
    const ctx = shadowCanvas.getContext('2d')
    if (ctx) {
      const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 126)
      g.addColorStop(0, 'rgba(0,0,0,0.82)')
      g.addColorStop(0.4, 'rgba(0,0,0,0.42)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 256, 256)
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas)
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shadowMat)
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = 0.002
    scene.add(shadow)

    let disposed = false
    let frameId = 0
    let running = true

    const loader = new GLTFLoader()
    loader.load(
      '/models/car-concept.glb',
      (gltf) => {
        if (disposed) return
        const root = gltf.scene
        const holder = new THREE.Group()
        holder.add(root)
        holder.rotation.y = MODEL_ROTATION_Y
        scene.add(holder)

        const box = new THREE.Box3().setFromObject(holder)
        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())
        holder.position.x -= center.x
        holder.position.z -= center.z
        holder.position.y -= box.min.y

        const span = Math.max(size.x, size.z)
        shadow.scale.set(span * 1.45, size.z * 1.15, 1)
        shadow.position.z = 0

        const dist = span * 1.5
        camera.position.set(dist * 0.5, size.y * 0.8, dist * 0.92)
        controls.target.set(0, size.y * 0.42, 0)
        controls.minDistance = span * 0.75
        controls.maxDistance = span * 2.6
        controls.update()

        const cache = new Map<THREE.Material, THREE.MeshPhysicalMaterial>()
        const paintMats: THREE.MeshPhysicalMaterial[] = []
        root.traverse((obj) => {
          const mesh = obj as THREE.Mesh
          if (!mesh.isMesh) return
          const apply = (m: THREE.Material) => {
            if (!/^Paint/.test(m.name || '')) return m
            let clone = cache.get(m)
            if (!clone) {
              clone = (m as THREE.MeshPhysicalMaterial).clone()
              clone.clearcoat = 1
              clone.clearcoatRoughness = 0.055
              clone.metalness = 0.6
              clone.roughness = 0.3
              clone.envMapIntensity = 1.4
              cache.set(m, clone)
              paintMats.push(clone)
            }
            return clone
          }
          if (Array.isArray(mesh.material)) mesh.material = mesh.material.map(apply)
          else mesh.material = apply(mesh.material)
        })
        paints.current = paintMats
        applyPaint(paint)

        const loop = () => {
          if (!running) return
          controls.update()
          renderer.render(scene, camera)
          frameId = requestAnimationFrame(loop)
        }
        loop()
        setStatus('ready')

        api.current = {
          zoom: (dir: number) => {
            const offset = camera.position.clone().sub(controls.target)
            const next = THREE.MathUtils.clamp(offset.length() * (dir > 0 ? 0.86 : 1.16), controls.minDistance, controls.maxDistance)
            offset.setLength(next)
            camera.position.copy(controls.target).add(offset)
          },
          reset: () => {
            camera.position.set(dist * 0.5, size.y * 0.8, dist * 0.92)
            controls.target.set(0, size.y * 0.42, 0)
            controls.autoRotate = !reduce
          },
        }
      },
      undefined,
      () => setStatus('error'),
    )

    const applyPaint = (hex: string) => {
      paints.current.forEach((m) => {
        m.color.set(hex)
        m.needsUpdate = true
      })
    }

    const onResize = () => {
      const w = el.clientWidth || 1
      const h = el.clientHeight || 1
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(el)

    const io = new IntersectionObserver((entries) => {
      const visible = entries[0]?.isIntersecting ?? true
      if (visible && !running) {
        running = true
        const loop = () => {
          if (!running) return
          controls.update()
          renderer.render(scene, camera)
          frameId = requestAnimationFrame(loop)
        }
        loop()
      } else if (!visible) {
        running = false
        cancelAnimationFrame(frameId)
      }
    })
    io.observe(el)

    return () => {
      disposed = true
      running = false
      cancelAnimationFrame(frameId)
      io.disconnect()
      ro.disconnect()
      controls.dispose()
      envRT.dispose()
      pmrem.dispose()
      shadowTex.dispose()
      shadow.geometry.dispose()
      shadowMat.dispose()
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh
        if (mesh.isMesh) {
          mesh.geometry?.dispose()
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
          mats.forEach((m) => m?.dispose())
        }
      })
      renderer.dispose()
      if (renderer.domElement.parentElement === el) el.removeChild(renderer.domElement)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    paints.current.forEach((m) => {
      m.color.set(paint)
      m.needsUpdate = true
    })
  }, [paint])

  return (
    <div className={`viewer ${className}`} data-status={status}>
      <div className="viewer-canvas" ref={host} />
      {status === 'loading' && <div className="viewer-loading" aria-hidden />}
      {status === 'error' && poster && <img className="viewer-fallback" src={poster} alt="" />}
      <div className="viewer-ui">
        <span className="viewer-hint">{dict.buy.dragHint}</span>
        <div className="viewer-controls">
          <button type="button" onClick={() => api.current?.zoom(1)} aria-label={dict.buy.zoomIn}>
            +
          </button>
          <button type="button" onClick={() => api.current?.zoom(-1)} aria-label={dict.buy.zoomOut}>
            −
          </button>
          <button type="button" onClick={() => api.current?.reset()} aria-label={dict.buy.reset}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 12a9 9 0 1015.5-6.3M20 4v5h-5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

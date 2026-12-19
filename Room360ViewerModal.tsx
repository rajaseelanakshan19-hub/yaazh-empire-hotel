import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  X,
  Compass,
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  Move,
} from 'lucide-react';
import { RoomHotspot, RoomItem } from '../data/hotelData';
import { TranslationPack } from '../i18n/translations';

interface Room360ViewerModalProps {
  room: RoomItem | null;
  rooms: RoomItem[];
  t: TranslationPack['rooms'];
  onSelectRoom: (room: RoomItem) => void;
  onClose: () => void;
  onBookRoom: (room: RoomItem) => void;
}

interface ProjectedHotspot {
  hotspot: RoomHotspot;
  xPercent: number;
  yPercent: number;
  visible: boolean;
}

const _vec3 = new THREE.Vector3();
const _pinNorm = new THREE.Vector3();
const _camDir = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createArchitectural360Texture(
  img: HTMLImageElement,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  const width = 2048;
  const height = 1024;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    if (aspect >= 1.9) {
      // Native equirectangular 360 photograph
      ctx.drawImage(img, 0, 0, width, height);
    } else {
      // Build a seamless 360-degree suite interior panorama framed by teakwood ceiling & floor
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#120905');
      bgGrad.addColorStop(0.16, '#24150E');
      bgGrad.addColorStop(0.84, '#24150E');
      bgGrad.addColorStop(1, '#140B06');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Room eye-level panoramic band
      const bandTop = Math.round(height * 0.13);
      const bandHeight = Math.round(height * 0.74);
      const halfW = width / 2;

      // Primary wall (0..180 deg)
      ctx.drawImage(img, 0, bandTop, halfW, bandHeight);

      // Mirrored companion wall (180..360 deg) for seamless continuity
      ctx.save();
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, bandTop, halfW, bandHeight);
      ctx.restore();

      // Subtle architectural teak & brass corner pilasters at 0/360 and 180 transitions
      const drawPilaster = (centerX: number) => {
        const pillarW = 54;
        const grad = ctx.createLinearGradient(
          centerX - pillarW,
          0,
          centerX + pillarW,
          0
        );
        grad.addColorStop(0, 'rgba(20, 11, 6, 0)');
        grad.addColorStop(0.32, 'rgba(28, 16, 10, 0.78)');
        grad.addColorStop(0.5, 'rgba(42, 24, 15, 0.94)');
        grad.addColorStop(0.68, 'rgba(28, 16, 10, 0.78)');
        grad.addColorStop(1, 'rgba(20, 11, 6, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(centerX - pillarW, bandTop, pillarW * 2, bandHeight);

        // Warm brass inlay hairline down pillar center
        ctx.fillStyle = 'rgba(200, 157, 84, 0.35)';
        ctx.fillRect(centerX - 1.5, bandTop + 18, 3, bandHeight - 36);
      };

      drawPilaster(halfW);
      drawPilaster(0);
      drawPilaster(width);

      // Soft vertical cornice & baseboard blend
      const topBlend = ctx.createLinearGradient(0, bandTop - 10, 0, bandTop + 70);
      topBlend.addColorStop(0, '#1B0F0A');
      topBlend.addColorStop(1, 'rgba(27, 15, 10, 0)');
      ctx.fillStyle = topBlend;
      ctx.fillRect(0, bandTop - 10, width, 80);

      const bottomBlend = ctx.createLinearGradient(
        0,
        bandTop + bandHeight - 70,
        0,
        bandTop + bandHeight + 12
      );
      bottomBlend.addColorStop(0, 'rgba(27, 15, 10, 0)');
      bottomBlend.addColorStop(1, '#1A0E08');
      ctx.fillStyle = bottomBlend;
      ctx.fillRect(0, bandTop + bandHeight - 70, width, 82);

      // Teakwood ceiling beams & brass cornice trim
      ctx.strokeStyle = 'rgba(200, 157, 84, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, bandTop + 2);
      ctx.lineTo(width, bandTop + 2);
      ctx.moveTo(0, bandTop + bandHeight - 2);
      ctx.lineTo(width, bandTop + bandHeight - 2);
      ctx.stroke();

      for (let x = 0; x < width; x += 128) {
        ctx.strokeStyle = 'rgba(200, 157, 84, 0.1)';
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, bandTop);
        ctx.moveTo(x, bandTop + bandHeight);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

function yawPitchToVector3(yawDeg: number, pitchDeg: number, radius: number, out: THREE.Vector3) {
  const phi = THREE.MathUtils.degToRad(90 - pitchDeg);
  const theta = THREE.MathUtils.degToRad(yawDeg);
  out.set(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
  return out;
}

function getCompassLabel(deg: number): string {
  const normalized = ((Math.round(deg) % 360) + 360) % 360;
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(normalized / 45) % 8;
  return `${normalized}° ${dirs[idx]}`;
}

export function Room360ViewerModal({
  room,
  rooms,
  t,
  onSelectRoom,
  onClose,
  onBookRoom,
}: Room360ViewerModalProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [hudExpanded, setHudExpanded] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState<RoomHotspot | null>(null);
  const [compassDeg, setCompassDeg] = useState(0);
  const [fovDisplay, setFovDisplay] = useState(66);
  const [projectedPins, setProjectedPins] = useState<ProjectedHotspot[]>([]);
  const [textureReady, setTextureReady] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const controlsRef = useRef({
    targetYaw: 0,
    targetPitch: 0,
    targetFov: 66,
    currentYaw: 0,
    currentPitch: 0,
    currentFov: 66,
    isDragging: false,
    dragMoved: false,
    lastX: 0,
    lastY: 0,
    autoRotate: true,
    hotspots: [] as RoomHotspot[],
  });

  useEffect(() => {
    controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    if (!room) return;
    setActiveHotspot(room.hotspots[0] || null);
    controlsRef.current.hotspots = room.hotspots;
    controlsRef.current.targetYaw = 0;
    controlsRef.current.targetPitch = 0;
    controlsRef.current.targetFov = 66;
  }, [room]);

  useEffect(() => {
    if (!room) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        controlsRef.current.autoRotate = false;
        setAutoRotate(false);
        controlsRef.current.targetYaw -= 18;
      } else if (e.key === 'ArrowRight') {
        controlsRef.current.autoRotate = false;
        setAutoRotate(false);
        controlsRef.current.targetYaw += 18;
      } else if (e.key === 'ArrowUp') {
        controlsRef.current.targetPitch = THREE.MathUtils.clamp(
          controlsRef.current.targetPitch + 10,
          -42,
          42
        );
      } else if (e.key === 'ArrowDown') {
        controlsRef.current.targetPitch = THREE.MathUtils.clamp(
          controlsRef.current.targetPitch - 10,
          -42,
          42
        );
      } else if (e.key === '+' || e.key === '=') {
        controlsRef.current.targetFov = THREE.MathUtils.clamp(
          controlsRef.current.targetFov - 8,
          38,
          82
        );
        setFovDisplay(Math.round(controlsRef.current.targetFov));
      } else if (e.key === '-') {
        controlsRef.current.targetFov = THREE.MathUtils.clamp(
          controlsRef.current.targetFov + 8,
          38,
          82
        );
        setFovDisplay(Math.round(controlsRef.current.targetFov));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [room, onClose]);

  useEffect(() => {
    if (!room) return;
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let frameId = 0;
    let currentTexture: THREE.Texture | null = null;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    setWebglUnavailable(false);
    setTextureReady(false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.className = 'w-full h-full block touch-none select-none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x140b06);

    const camera = new THREE.PerspectiveCamera(66, width / Math.max(1, height), 0.1, 200);
    camera.position.set(0, 0, 0);

    const sphereGeo = new THREE.SphereGeometry(50, 64, 48);
    sphereGeo.scale(-1, 1, 1);

    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x24150e,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphereMesh);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
    };
    const handleContextRestored = () => {
      if (!disposed) {
        renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
      }
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      if (disposed) return;
      const tex = createArchitectural360Texture(
        img,
        renderer.capabilities.getMaxAnisotropy()
      );
      currentTexture = tex;
      sphereMat.color.setHex(0xffffff);
      sphereMat.map = tex;
      sphereMat.needsUpdate = true;
      setTextureReady(true);
    };
    img.onerror = () => {
      if (!disposed) setTextureReady(true);
    };
    img.src = room.image;

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onPointerDown = (e: PointerEvent) => {
      controlsRef.current.isDragging = true;
      controlsRef.current.dragMoved = false;
      controlsRef.current.lastX = e.clientX;
      controlsRef.current.lastY = e.clientY;
      controlsRef.current.autoRotate = false;
      setAutoRotate(false);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!controlsRef.current.isDragging) return;
      const dx = e.clientX - controlsRef.current.lastX;
      const dy = e.clientY - controlsRef.current.lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
        controlsRef.current.dragMoved = true;
      }
      controlsRef.current.lastX = e.clientX;
      controlsRef.current.lastY = e.clientY;
      const sensitivity = controlsRef.current.currentFov * 0.0042;
      controlsRef.current.targetYaw -= dx * sensitivity;
      controlsRef.current.targetPitch = THREE.MathUtils.clamp(
        controlsRef.current.targetPitch + dy * sensitivity,
        -42,
        42
      );
    };

    const onPointerUp = () => {
      controlsRef.current.isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const nextFov = THREE.MathUtils.clamp(
        controlsRef.current.targetFov + e.deltaY * 0.035,
        38,
        82
      );
      controlsRef.current.targetFov = nextFov;
      setFovDisplay(Math.round(nextFov));
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('wheel', onWheel, { passive: false });

    let lastTime = performance.now();
    let lastUiSync = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const animate = (now: number) => {
      if (disposed) return;
      const delta = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      const c = controlsRef.current;
      if (c.autoRotate && !c.isDragging && !isSoftwareGl) {
        c.targetYaw += delta * 9.5;
      }

      if (isSoftwareGl) {
        c.currentYaw = c.targetYaw;
        c.currentPitch = c.targetPitch;
        c.currentFov = c.targetFov;
      } else {
        c.currentYaw = THREE.MathUtils.damp(c.currentYaw, c.targetYaw, 8.5, delta);
        c.currentPitch = THREE.MathUtils.damp(c.currentPitch, c.targetPitch, 8.5, delta);
        c.currentFov = THREE.MathUtils.damp(c.currentFov, c.targetFov, 8.5, delta);
      }

      if (Math.abs(camera.fov - c.currentFov) > 0.05) {
        camera.fov = c.currentFov;
        camera.updateProjectionMatrix();
      }

      yawPitchToVector3(c.currentYaw, c.currentPitch, 40, _lookTarget);
      camera.lookAt(_lookTarget);
      camera.updateMatrixWorld();

      renderer.render(scene, camera);

      // Throttle React hotspot overlay & compass sync to ~30fps
      if (now - lastUiSync > 32) {
        lastUiSync = now;
        const normalizedYaw = ((Math.round(c.currentYaw) % 360) + 360) % 360;
        setCompassDeg(normalizedYaw);

        camera.getWorldDirection(_camDir);
        const nextPins: ProjectedHotspot[] = c.hotspots.map((hotspot) => {
          yawPitchToVector3(hotspot.yawDeg, hotspot.pitchDeg, 45, _vec3);
          const dot = _camDir.dot(_pinNorm.copy(_vec3).normalize());
          if (dot <= 0.12) {
            return { hotspot, xPercent: -100, yPercent: -100, visible: false };
          }
          _vec3.project(camera);
          const xPercent = (_vec3.x * 0.5 + 0.5) * 100;
          const yPercent = (-_vec3.y * 0.5 + 0.5) * 100;
          const visible = xPercent >= 4 && xPercent <= 96 && yPercent >= 12 && yPercent <= 84;
          return { hotspot, xPercent, yPercent, visible };
        });
        setProjectedPins(nextPins);
      }

      if (isSoftwareGl) {
        afterDraw(() => animate(performance.now()));
      } else {
        frameId = requestAnimationFrame(animate);
      }
    };

    if (isSoftwareGl) {
      frameId = window.setTimeout(() => animate(performance.now()), 16);
    } else {
      frameId = requestAnimationFrame(animate);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('wheel', onWheel);
      domEl.removeEventListener('webglcontextlost', handleContextLost);
      domEl.removeEventListener('webglcontextrestored', handleContextRestored);
      sphereGeo.dispose();
      sphereMat.dispose();
      currentTexture?.dispose();
      renderer.dispose();
    };
  }, [room]);

  if (!room) return null;

  const focusHotspot = (hotspot: RoomHotspot) => {
    setAutoRotate(false);
    controlsRef.current.autoRotate = false;

    // Shortest angular path
    const current = controlsRef.current.currentYaw;
    const modCurrent = ((current % 360) + 360) % 360;
    let diff = hotspot.yawDeg - modCurrent;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;

    controlsRef.current.targetYaw = current + diff;
    controlsRef.current.targetPitch = hotspot.pitchDeg;
    setActiveHotspot(hotspot);
  };

  const adjustZoom = (deltaFov: number) => {
    const next = THREE.MathUtils.clamp(controlsRef.current.targetFov + deltaFov, 38, 82);
    controlsRef.current.targetFov = next;
    setFovDisplay(Math.round(next));
  };

  const resetCamera = () => {
    controlsRef.current.targetYaw = 0;
    controlsRef.current.targetPitch = 0;
    controlsRef.current.targetFov = 66;
    setFovDisplay(66);
    setActiveHotspot(room.hotspots[0] || null);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#120A06] text-[#FAF6F0] flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`${room.name} ${t.tourBadge}`}
    >
      {/* Isolated WebGL Viewport Container */}
      <div
        ref={mountRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
      />

      {/* Graceful 2D Fallback if WebGL unavailable */}
      {webglUnavailable && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#170D08]">
          <img
            src={room.image}
            alt={room.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80"
          />
        </div>
      )}

      {/* Subtle Loading Overlay until panorama canvas builds */}
      {!textureReady && !webglUnavailable && (
        <div className="absolute inset-0 z-10 bg-[#170D08]/85 flex flex-col items-center justify-center gap-3 pointer-events-none">
          <div className="w-10 h-10 border-2 border-[#C89D54]/30 border-t-[#E2C382] rounded-full animate-spin" />
          <p className="text-xs uppercase tracking-[0.2em] text-[#E2C382]">
            {t.tourBadge} · {room.name}
          </p>
        </div>
      )}

      {/* Spatial 3D Interactive Hotspot Markers */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {projectedPins.map(({ hotspot, xPercent, yPercent, visible }) => {
          if (!visible) return null;
          const isSelected = activeHotspot?.id === hotspot.id;
          return (
            <button
              key={hotspot.id}
              type="button"
              onClick={() => focusHotspot(hotspot)}
              style={{
                left: `${xPercent}%`,
                top: `${yPercent}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`pointer-events-auto absolute flex items-center gap-2 px-3 py-1.5 rounded-sm border text-xs font-medium transition-colors duration-200 cursor-pointer shadow-lg ${
                isSelected
                  ? 'bg-[#E2C382] text-[#170D08] border-[#FAF6F0]'
                  : 'bg-[#170D08]/88 text-[#FAF6F0] border-[#C89D54]/60 hover:border-[#E2C382] hover:bg-[#24150E]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isSelected ? 'bg-[#170D08]' : 'bg-[#E2C382]'
                }`}
              />
              <span className="whitespace-nowrap">{hotspot.label}</span>
            </button>
          );
        })}
      </div>

      {/* Top Overlay Header (Solid rgba, no backdrop-blur over WebGL) */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-7 py-3.5 bg-[#170D08]/88 border-b border-[#C89D54]/25">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#2B1A12] border border-[#C89D54]/40 text-[#E2C382] text-[11px] font-semibold tracking-[0.14em] uppercase shrink-0">
            <Compass className="w-3.5 h-3.5" />
            <span>360°</span>
          </div>
          <div className="min-w-0">
            <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#FAF6F0] truncate">
              {room.name}
            </h2>
            <p className="text-[11px] text-[#E2C382]/85 flex items-center gap-2 tabular-nums truncate">
              <span>{getCompassLabel(compassDeg)}</span>
              <span aria-hidden="true">·</span>
              <span className="hidden sm:inline">{t.tourHint}</span>
            </p>
          </div>
        </div>

        {/* Suite Switcher & Close */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          <div className="hidden lg:flex items-center gap-1 bg-[#120A06] p-1 rounded-sm border border-[#C89D54]/20">
            {rooms.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelectRoom(r)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                  r.id === room.id
                    ? 'bg-[#C89D54] text-[#170D08] font-semibold'
                    : 'text-[#FAF6F0]/75 hover:text-[#E2C382]'
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onBookRoom(room);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] to-[#C89D54] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm cursor-pointer whitespace-nowrap"
          >
            <span>{t.tourBookSuite}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close 360 room tour"
            className="w-9 h-9 rounded-sm bg-[#24150E] border border-[#C89D54]/30 text-[#FAF6F0] hover:text-[#E2C382] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="mt-auto relative z-20 flex flex-col items-center px-4 pb-4 pointer-events-none">
        <button
          type="button"
          onClick={() => setHudExpanded((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1 text-[11px] font-medium tracking-wider uppercase bg-[#170D08]/92 text-[#E2C382] border border-b-0 border-[#C89D54]/35 rounded-t-sm hover:bg-[#24150E] cursor-pointer"
        >
          {hudExpanded ? (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>{t.tourHideHud}</span>
            </>
          ) : (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>{t.tourShowHud}</span>
            </>
          )}
        </button>

        {hudExpanded && (
          <div className="pointer-events-auto w-full max-w-4xl bg-[#170D08]/94 border border-[#C89D54]/35 rounded-sm px-4 sm:px-6 py-4 shadow-2xl space-y-3">
            {/* Active Hotspot Detail Readout */}
            {activeHotspot && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#C89D54]/20">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#E2C382] font-semibold">
                    {activeHotspot.label}
                  </p>
                  <p className="text-xs sm:text-sm text-[#FAF6F0]/85 mt-0.5">
                    {activeHotspot.detail}
                  </p>
                </div>
                <span className="text-[11px] text-[#FAF6F0]/60 inline-flex items-center gap-1 shrink-0">
                  <Move className="w-3.5 h-3.5 text-[#C89D54]" />
                  <span>360° Interactive</span>
                </span>
              </div>
            )}

            {/* Quick Hotspot Jump Tabs + Camera Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {room.hotspots.map((hs) => (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => focusHotspot(hs)}
                    className={`px-2.5 py-1.5 text-[11px] font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      activeHotspot?.id === hs.id
                        ? 'bg-[#E2C382] text-[#170D08] font-semibold'
                        : 'bg-[#24150E] text-[#FAF6F0]/80 border border-[#C89D54]/20 hover:text-[#E2C382]'
                    }`}
                  >
                    {hs.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 ml-auto">
                <button
                  type="button"
                  onClick={() => setAutoRotate((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                    autoRotate
                      ? 'bg-[#C89D54]/20 border-[#C89D54] text-[#E2C382]'
                      : 'bg-[#24150E] border-[#C89D54]/25 text-[#FAF6F0]/80 hover:text-[#E2C382]'
                  }`}
                >
                  {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{autoRotate ? t.tourPause : t.tourAutoRotate}</span>
                </button>

                <button
                  type="button"
                  onClick={() => adjustZoom(-10)}
                  aria-label={t.tourZoomIn}
                  title={t.tourZoomIn}
                  className="p-2 bg-[#24150E] border border-[#C89D54]/25 text-[#FAF6F0]/85 hover:text-[#E2C382] rounded-sm transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <span className="text-[11px] text-[#FAF6F0]/65 tabular-nums px-1 hidden sm:inline">
                  {Math.round((66 / fovDisplay) * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => adjustZoom(10)}
                  aria-label={t.tourZoomOut}
                  title={t.tourZoomOut}
                  className="p-2 bg-[#24150E] border border-[#C89D54]/25 text-[#FAF6F0]/85 hover:text-[#E2C382] rounded-sm transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={resetCamera}
                  aria-label={t.tourResetView}
                  title={t.tourResetView}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs bg-[#24150E] border border-[#C89D54]/25 text-[#FAF6F0]/85 hover:text-[#E2C382] rounded-sm transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.tourResetView}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

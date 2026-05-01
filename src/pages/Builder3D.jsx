import {
  useRef, useState, useCallback, useLayoutEffect,
  forwardRef, Suspense, useMemo,
} from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, TransformControls } from '@react-three/drei';
import * as THREE from 'three';
import { FLOWER_CATALOG } from '../data/flowers';

/* ============================================================
   BOUQUET PLACEMENT MATH
   Fibonacci / golden-angle spiral — same pattern flowers use
   in nature. Creates a natural dome-shaped bouquet.
   ============================================================ */
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // ≈ 137.5°

function bouquetPlacement(idx, total) {
  const angle   = idx * GOLDEN_ANGLE;
  const maxR    = 0.38;
  // Radius grows with √idx so density is even
  const r       = Math.sqrt(idx / Math.max(total, 10)) * maxR;
  // Dome: center flowers highest, edges lower
  const h       = Math.cos((r / maxR) * (Math.PI / 2.1)) * 0.28;
  // Tilt stems outward from the bouquet center
  const tilt    = r * 0.85;
  return {
    position: [Math.cos(angle) * r, h, Math.sin(angle) * r],
    rotation: [
      tilt * Math.sin(angle + Math.PI),
      angle,
      tilt * Math.cos(angle + Math.PI),
    ],
  };
}

/* ============================================================
   SHARED MATERIALS
   ============================================================ */
function PetalMat({ color, isSelected, roughness = 0.28, clearcoat = 0.3 }) {
  return (
    <meshPhysicalMaterial
      color={isSelected ? '#e8c875' : color}
      roughness={roughness}
      metalness={0}
      clearcoat={clearcoat}
      clearcoatRoughness={0.12}
      side={THREE.DoubleSide}
    />
  );
}

function StemMat({ color }) {
  return <meshStandardMaterial color={color || '#3d7a4a'} roughness={0.9} />;
}

/* ============================================================
   FLOWER COMPONENTS
   ============================================================ */

/* ---- STEM ---- */
function Stem({ stemColor, length = 0.82 }) {
  return (
    <mesh position={[0, -length / 2, 0]} castShadow>
      <cylinderGeometry args={[0.014, 0.02, length, 8]} />
      <StemMat color={stemColor} />
    </mesh>
  );
}

/* ---- LEAF ---- */
function Leaf({ stemColor }) {
  return (
    <mesh
      position={[0.09, -0.18, 0.03]}
      rotation={[0.1, 0.3, 0.62]}
      scale={[1, 2.2, 0.22]}
      castShadow
    >
      <sphereGeometry args={[0.05, 7, 7]} />
      <meshStandardMaterial color={stemColor || '#4a8a55'} roughness={0.75} side={THREE.DoubleSide} />
    </mesh>
  );
}

/* ---- ROSE — 3-layer scaled-sphere petals ---- */
function RoseHead({ color, petalColor, isSelected }) {
  const c = isSelected ? '#e8d090' : color;
  const p = isSelected ? '#f0e0a8' : (petalColor || color);
  return (
    <group position={[0, 0.16, 0]}>
      {/* Bud center */}
      <mesh castShadow>
        <sphereGeometry args={[0.055, 10, 10]} />
        <meshPhysicalMaterial color={c} roughness={0.25} clearcoat={0.4} />
      </mesh>
      {/* Inner petals — tight, cupped */}
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i / 5) * Math.PI * 2 + 0.4;
        return (
          <mesh key={i} position={[Math.sin(a) * 0.072, 0.018, Math.cos(a) * 0.072]}
            rotation={[0.52, a, 0]} scale={[1.3, 0.28, 1]} castShadow>
            <sphereGeometry args={[0.06, 8, 8]} />
            <PetalMat color={c} isSelected={false} />
          </mesh>
        );
      })}
      {/* Mid petals — open */}
      {Array.from({ length: 7 }).map((_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.sin(a) * 0.135, -0.018, Math.cos(a) * 0.135]}
            rotation={[0.68, a, 0]} scale={[1.7, 0.24, 1]} castShadow>
            <sphereGeometry args={[0.07, 8, 8]} />
            <PetalMat color={p} isSelected={false} />
          </mesh>
        );
      })}
      {/* Outer petals — fully open */}
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2 + 0.5;
        return (
          <mesh key={i} position={[Math.sin(a) * 0.195, -0.055, Math.cos(a) * 0.195]}
            rotation={[0.85, a, 0]} scale={[2, 0.2, 1]} castShadow>
            <sphereGeometry args={[0.08, 8, 8]} />
            <PetalMat color={p} isSelected={false} />
          </mesh>
        );
      })}
      {/* Selected glow ring */}
      {isSelected && (
        <mesh position={[0, -0.05, 0]}>
          <torusGeometry args={[0.26, 0.012, 6, 28]} />
          <meshBasicMaterial color="#e8c875" />
        </mesh>
      )}
    </group>
  );
}

/* ---- PEONY — dense fluffy layers ---- */
function PeonyHead({ color, petalColor, isSelected }) {
  const c = isSelected ? '#e8d090' : color;
  const p = isSelected ? '#f0e0a8' : (petalColor || color);
  const petals = useMemo(() => {
    const result = [];
    // 4 concentric rings of petals
    const rings = [
      { count: 6, r: 0.06, y: 0.07, tilt: 0.3, scaleY: 0.22, size: 0.055 },
      { count: 10, r: 0.12, y: 0.04, tilt: 0.5, scaleY: 0.2, size: 0.065 },
      { count: 12, r: 0.18, y: 0,    tilt: 0.65, scaleY: 0.18, size: 0.07 },
      { count: 12, r: 0.24, y: -0.05, tilt: 0.8, scaleY: 0.16, size: 0.075 },
    ];
    rings.forEach((ring, ri) => {
      for (let i = 0; i < ring.count; i++) {
        const a = (i / ring.count) * Math.PI * 2 + ri * 0.3;
        result.push({ a, r: ring.r, y: ring.y, tilt: ring.tilt, scaleY: ring.scaleY, size: ring.size, ri });
      }
    });
    return result;
  }, []);

  return (
    <group position={[0, 0.18, 0]}>
      <mesh castShadow>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshPhysicalMaterial color={c} roughness={0.2} clearcoat={0.5} />
      </mesh>
      {petals.map((pt, idx) => (
        <mesh key={idx}
          position={[Math.sin(pt.a) * pt.r, pt.y, Math.cos(pt.a) * pt.r]}
          rotation={[pt.tilt, pt.a, 0]}
          scale={[1.6, pt.scaleY, 1]}
          castShadow
        >
          <sphereGeometry args={[pt.size, 7, 7]} />
          <PetalMat color={pt.ri < 2 ? c : p} isSelected={false} roughness={0.3} />
        </mesh>
      ))}
      {isSelected && (
        <mesh position={[0, -0.06, 0]}>
          <torusGeometry args={[0.32, 0.012, 6, 32]} />
          <meshBasicMaterial color="#e8c875" />
        </mesh>
      )}
    </group>
  );
}

/* ---- TULIP — smooth cupped petals ---- */
function TulipHead({ color, petalColor, isSelected }) {
  const p = isSelected ? '#f0e0a8' : (petalColor || color);
  return (
    <group position={[0, 0.18, 0]}>
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        const inner = i % 2 === 0;
        return (
          <mesh key={i}
            position={[Math.sin(a) * (inner ? 0.06 : 0.085), inner ? 0.1 : 0.06, Math.cos(a) * (inner ? 0.06 : 0.085)]}
            rotation={[inner ? 0.15 : 0.28, a, 0]}
            scale={[1, 2.8, 0.55]}
            castShadow
          >
            <sphereGeometry args={[0.065, 8, 8]} />
            <PetalMat color={p} isSelected={false} roughness={0.25} clearcoat={0.4} />
          </mesh>
        );
      })}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshPhysicalMaterial color={isSelected ? '#e8c875' : color} roughness={0.2} />
      </mesh>
      {isSelected && (
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[0.18, 0.01, 6, 24]} />
          <meshBasicMaterial color="#e8c875" />
        </mesh>
      )}
    </group>
  );
}

/* ---- LILY / ANEMONE — star spreading petals ---- */
function StarHead({ color, petalColor, isSelected, count = 6, dark = false }) {
  const p = isSelected ? '#f0e0a8' : (petalColor || color);
  const c = isSelected ? '#e8c875' : color;
  return (
    <group position={[0, 0.2, 0]}>
      <mesh castShadow>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshPhysicalMaterial color={dark ? '#1a0808' : c} roughness={0.25} clearcoat={0.3} />
      </mesh>
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 2;
        return (
          <mesh key={i}
            position={[Math.sin(a) * 0.17, -0.02, Math.cos(a) * 0.17]}
            rotation={[Math.PI / 2 - 0.25, 0, a + Math.PI / 2]}
            scale={[1, 2.6, 0.28]}
            castShadow
          >
            <sphereGeometry args={[0.065, 7, 7]} />
            <PetalMat color={p} isSelected={false} roughness={0.28} />
          </mesh>
        );
      })}
      {isSelected && (
        <mesh position={[0, -0.02, 0]}>
          <torusGeometry args={[0.25, 0.01, 6, 28]} />
          <meshBasicMaterial color="#e8c875" />
        </mesh>
      )}
    </group>
  );
}

/* ---- ORCHID — asymmetric exotic ---- */
function OrchidHead({ color, petalColor, isSelected }) {
  const p = isSelected ? '#f0e0a8' : (petalColor || color);
  return (
    <group position={[0, 0.18, 0]}>
      {/* Center */}
      <mesh castShadow>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshPhysicalMaterial color="#fff0ff" roughness={0.2} clearcoat={0.5} />
      </mesh>
      {/* 3 large outer petals */}
      {[0, 1, 2].map(i => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <mesh key={i}
            position={[Math.sin(a) * 0.17, 0, Math.cos(a) * 0.17]}
            rotation={[Math.PI / 2 - 0.2, 0, a + Math.PI / 2]}
            scale={[1, 2.8, 0.3]}
            castShadow
          >
            <sphereGeometry args={[0.065, 7, 7]} />
            <PetalMat color={p} isSelected={false} roughness={0.25} clearcoat={0.35} />
          </mesh>
        );
      })}
      {/* 2 narrow inner petals */}
      {[0, 1].map(i => {
        const a = (i / 2) * Math.PI * 2 + Math.PI / 3;
        return (
          <mesh key={i}
            position={[Math.sin(a) * 0.1, 0.03, Math.cos(a) * 0.1]}
            rotation={[0.35, a, 0]}
            scale={[1, 2.2, 0.22]}
            castShadow
          >
            <sphereGeometry args={[0.048, 7, 7]} />
            <PetalMat color={isSelected ? '#e8c875' : color} isSelected={false} />
          </mesh>
        );
      })}
      {isSelected && (
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[0.25, 0.01, 6, 28]} />
          <meshBasicMaterial color="#e8c875" />
        </mesh>
      )}
    </group>
  );
}

/* ---- BABY'S BREATH — airy cluster ---- */
function ClusterHead({ color, isSelected, dense = false }) {
  const c = isSelected ? '#e8c875' : color;
  const count = dense ? 20 : 14;
  const spread = dense ? 0.28 : 0.2;
  const points = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = spread * (0.55 + (i % 3) * 0.15);
      return [
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.55,
        r * Math.sin(phi) * Math.sin(theta),
      ];
    });
  }, [count, spread]);
  return (
    <group position={[0, 0.18, 0]}>
      {points.map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <sphereGeometry args={[dense ? 0.038 : 0.022, 6, 6]} />
          <meshPhysicalMaterial color={c} roughness={0.35} clearcoat={0.2} />
        </mesh>
      ))}
      {isSelected && (
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[dense ? 0.34 : 0.26, 0.01, 6, 28]} />
          <meshBasicMaterial color="#e8c875" />
        </mesh>
      )}
    </group>
  );
}

/* ---- EUCALYPTUS — paired oval leaves ---- */
function EucalyptusHead({ color, isSelected }) {
  const c = isSelected ? '#b0d0a0' : color;
  return (
    <group>
      {Array.from({ length: 7 }).map((_, i) => {
        const side = i % 2 === 0 ? 1 : -1;
        const y = -0.08 + i * 0.11;
        return (
          <mesh key={i}
            position={[side * 0.1, y, 0]}
            rotation={[0.1, side * 0.15, side * 0.58]}
            scale={[1, 2.0, 0.35]}
            castShadow
          >
            <sphereGeometry args={[0.048, 7, 7]} />
            <meshStandardMaterial color={c} roughness={0.65} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
      {isSelected && (
        <mesh position={[0, 0.25, 0]}>
          <torusGeometry args={[0.18, 0.01, 6, 20]} />
          <meshBasicMaterial color="#e8c875" />
        </mesh>
      )}
    </group>
  );
}

/* ---- HEAD SELECTOR ---- */
function FlowerHead({ flower, isSelected }) {
  const { shape, color, petalColor } = flower;
  const props = { color, petalColor, isSelected };
  switch (shape) {
    case 'tulip':   return <TulipHead {...props} />;
    case 'star':    return <StarHead  {...props} count={flower.petalCount || 6} dark={flower.id === 'anemone'} />;
    case 'cluster': return <ClusterHead color={color} isSelected={isSelected} dense={flower.id === 'hydrangea'} />;
    case 'leaf':    return <EucalyptusHead color={color} isSelected={isSelected} />;
    case 'orchid':  return <OrchidHead {...props} />;
    case 'fluffy':  return <PeonyHead  {...props} />;
    default:        return <RoseHead   {...props} />;
  }
}

/* ============================================================
   FLOWER GROUP — individual flower in scene
   ============================================================ */
const FlowerGroup = forwardRef(function FlowerGroup(
  { flowerData, isSelected, onSelect, arrangeKey },
  ref,
) {
  const groupRef = useRef();

  // Merge external ref
  useLayoutEffect(() => {
    if (ref && typeof ref === 'object') ref.current = groupRef.current;
  });

  // Apply position + rotation — re-runs when arrangeKey changes (auto-arrange)
  useLayoutEffect(() => {
    if (!groupRef.current) return;
    const [x, y, z] = flowerData.position;
    groupRef.current.position.set(x, y, z);
    if (flowerData.rotation) {
      const [rx, ry, rz] = flowerData.rotation;
      groupRef.current.rotation.set(rx, ry, rz);
    }
  }, [arrangeKey]); // eslint-disable-line

  // Set once on mount
  useLayoutEffect(() => {
    if (!groupRef.current) return;
    const [x, y, z] = flowerData.position;
    groupRef.current.position.set(x, y, z);
    if (flowerData.rotation) {
      const [rx, ry, rz] = flowerData.rotation;
      groupRef.current.rotation.set(rx, ry, rz);
    }
  }, []); // eslint-disable-line

  const catalog = FLOWER_CATALOG.find(f => f.id === flowerData.catalogId);
  if (!catalog) return null;

  return (
    <group
      ref={groupRef}
      onClick={e => { e.stopPropagation(); onSelect(flowerData.id); }}
    >
      <Stem stemColor={catalog.stemColor} />
      {catalog.shape !== 'leaf' && <Leaf stemColor={catalog.stemColor} />}
      <FlowerHead flower={catalog} isSelected={isSelected} />
    </group>
  );
});

/* ============================================================
   BOUQUET BASE
   ============================================================ */
function BouquetBase() {
  return (
    <group position={[0, -0.88, 0]}>
      {/* Wrap body */}
      <mesh castShadow receiveShadow>
        <coneGeometry args={[0.28, 0.65, 20]} />
        <meshPhysicalMaterial color="#EDE5DB" roughness={0.55} clearcoat={0.1} />
      </mesh>
      {/* Subtle paper texture lines */}
      {[-0.1, 0, 0.1].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <torusGeometry args={[0.22 - i * 0.015, 0.005, 6, 28]} />
          <meshStandardMaterial color="#D8CFC4" roughness={0.8} />
        </mesh>
      ))}
      {/* Burgundy ribbon */}
      <mesh position={[0, 0.25, 0]}>
        <torusGeometry args={[0.3, 0.032, 10, 36]} />
        <meshPhysicalMaterial color="#5A0F1C" roughness={0.4} metalness={0.1} clearcoat={0.2} />
      </mesh>
      {/* Ribbon bow */}
      {[-1, 1].map(s => (
        <mesh key={s}
          position={[s * 0.14, 0.25, 0.18]}
          rotation={[0, 0, s * 0.55]}
          scale={[1, 1, 0.5]}
        >
          <capsuleGeometry args={[0.024, 0.1, 5, 10]} />
          <meshPhysicalMaterial color="#5A0F1C" roughness={0.4} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

/* ============================================================
   SCENE
   ============================================================ */
function BouquetScene({
  flowers, selectedId, flowerRefs,
  onSelect, onPositionChange, arrangeKey,
}) {
  const orbitRef = useRef();
  const selectedObj = selectedId ? flowerRefs.current[selectedId] : null;

  return (
    <>
      {/* Studio lighting */}
      <ambientLight intensity={0.45} color="#FFF8F2" />
      <directionalLight
        position={[3.5, 7, 4]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={22}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-4, 3, -3]} intensity={0.4} color="#F5EDE8" />
      <pointLight position={[0, 4, 3.5]} intensity={0.35} color="#FFF0E8" />
      {/* Fill from below for petal depth */}
      <pointLight position={[0, -1.5, 2]} intensity={0.15} color="#E8D8D0" />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.22, 0]} receiveShadow>
        <planeGeometry args={[16, 16]} />
        <shadowMaterial opacity={0.12} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.21, 0]}>
        <circleGeometry args={[1.4, 40]} />
        <meshStandardMaterial color="#EDE8E3" roughness={1} transparent opacity={0.45} />
      </mesh>

      <BouquetBase />

      {/* Flowers */}
      {flowers.map(f => (
        <FlowerGroup
          key={f.id}
          ref={el => { if (el) flowerRefs.current[f.id] = el; }}
          flowerData={f}
          isSelected={f.id === selectedId}
          onSelect={onSelect}
          arrangeKey={arrangeKey}
        />
      ))}

      {/* Transform controls for selected flower */}
      {selectedObj && (
        <TransformControls
          object={selectedObj}
          mode="translate"
          size={0.6}
          onMouseDown={() => { if (orbitRef.current) orbitRef.current.enabled = false; }}
          onMouseUp={() => {
            if (orbitRef.current) orbitRef.current.enabled = true;
            // Sync position back to state
            if (selectedObj) {
              const { x, y, z } = selectedObj.position;
              onPositionChange(selectedId, [x, y, z]);
            }
          }}
        />
      )}

      <OrbitControls
        ref={orbitRef}
        makeDefault
        minDistance={2.2}
        maxDistance={10}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        autoRotate={flowers.length === 0}
        autoRotateSpeed={0.6}
        target={[0, -0.1, 0]}
      />
    </>
  );
}

/* ============================================================
   CANVAS LOADER
   ============================================================ */
function Loader() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#F7F3EF', gap: '1rem',
    }}>
      <div style={{
        width: 36, height: 36,
        border: '2px solid #E8D8D2',
        borderTop: '2px solid #5A0F1C',
        borderRadius: '50%',
        animation: 'spin 0.75s linear infinite',
      }} />
      <span style={{ fontSize: '0.72rem', fontWeight: 400, letterSpacing: '0.15em',
        textTransform: 'uppercase', color: 'rgba(26,26,26,0.35)' }}>
        Loading bouquet builder
      </span>
    </div>
  );
}

/* ============================================================
   TOAST
   ============================================================ */
function Toast({ message, visible }) {
  return (
    <div className={`toast${visible ? ' visible' : ''}`}>{message}</div>
  );
}

/* ============================================================
   MAIN BUILDER
   ============================================================ */
export default function Builder3D() {
  const [flowers, setFlowers]     = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [history, setHistory]     = useState([]);
  const [arrangeKey, setArrangeKey] = useState(0);
  const [search, setSearch]       = useState('');
  const [toast, setToast]         = useState({ visible: false, message: '' });
  const flowerRefs                = useRef({});

  /* ---- Toast ---- */
  const showToast = useCallback((msg) => {
    setToast({ visible: true, message: msg });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 2800);
  }, []);

  /* ---- History ---- */
  const pushHistory = useCallback((state) => {
    setHistory(prev => [...prev.slice(-20), state]);
  }, []);

  const undo = useCallback(() => {
    setHistory(prev => {
      if (prev.length === 0) return prev;
      const restored = prev[prev.length - 1];
      setFlowers(restored);
      setSelectedId(null);
      // Rebuild refs from scratch on next render
      flowerRefs.current = {};
      setArrangeKey(k => k + 1);
      showToast('Undone.');
      return prev.slice(0, -1);
    });
  }, [showToast]);

  /* ---- Add flower ---- */
  const addFlower = useCallback((catalog) => {
    setFlowers(prev => {
      pushHistory(prev);
      const idx = prev.length;
      const { position, rotation } = bouquetPlacement(idx, idx + 1);
      return [...prev, {
        id: Date.now() + Math.random(),
        catalogId: catalog.id,
        name: catalog.name,
        price: catalog.price,
        color: catalog.color,
        position,
        rotation,
      }];
    });
  }, [pushHistory]);

  /* ---- Remove selected ---- */
  const removeSelected = useCallback(() => {
    if (!selectedId) return;
    setFlowers(prev => {
      pushHistory(prev);
      return prev.filter(f => f.id !== selectedId);
    });
    delete flowerRefs.current[selectedId];
    setSelectedId(null);
    showToast('Flower removed.');
  }, [selectedId, pushHistory, showToast]);

  /* ---- Remove one of a type from summary ---- */
  const removeOneOfType = useCallback((catalogId) => {
    setFlowers(prev => {
      const idx = prev.findIndex(f => f.catalogId === catalogId);
      if (idx === -1) return prev;
      pushHistory(prev);
      const next = [...prev];
      const [removed] = next.splice(idx, 1);
      delete flowerRefs.current[removed.id];
      if (selectedId === removed.id) setSelectedId(null);
      return next;
    });
  }, [selectedId, pushHistory]);

  /* ---- Clear all ---- */
  const clearAll = useCallback(() => {
    if (flowers.length === 0) return;
    pushHistory(flowers);
    setFlowers([]);
    flowerRefs.current = {};
    setSelectedId(null);
    showToast('Bouquet cleared.');
  }, [flowers, pushHistory, showToast]);

  /* ---- Auto arrange ---- */
  const autoArrange = useCallback(() => {
    if (flowers.length === 0) return;
    setFlowers(prev => {
      pushHistory(prev);
      const total = prev.length;
      return prev.map((f, idx) => {
        const { position, rotation } = bouquetPlacement(idx, total);
        return { ...f, position, rotation };
      });
    });
    setArrangeKey(k => k + 1);
    showToast('Bouquet arranged.');
  }, [flowers.length, pushHistory, showToast]);

  /* ---- Position sync from TransformControls ---- */
  const handlePositionChange = useCallback((id, pos) => {
    setFlowers(prev => prev.map(f => f.id === id ? { ...f, position: pos } : f));
  }, []);

  /* ---- Summary ---- */
  const summaryMap = useMemo(() => {
    return flowers.reduce((acc, f) => {
      const k = f.catalogId;
      if (!acc[k]) acc[k] = { name: f.name, price: f.price, color: f.color, qty: 0, total: 0 };
      acc[k].qty++;
      acc[k].total += f.price;
      return acc;
    }, {});
  }, [flowers]);

  const totalPrice  = useMemo(() => flowers.reduce((s, f) => s + f.price, 0), [flowers]);
  const totalStems  = flowers.length;
  const bouquetSize =
    totalStems === 0 ? '—' :
    totalStems <= 5  ? 'Petite' :
    totalStems <= 12 ? 'Medium' :
    totalStems <= 20 ? 'Full'   : 'Grand';

  const filteredCatalog = useMemo(() =>
    FLOWER_CATALOG.filter(f =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.description.toLowerCase().includes(search.toLowerCase())
    ),
  [search]);

  return (
    <div className="builder-page">

      {/* ── Top bar ── */}
      <div className="builder-page__header">
        <div>
          <div className="builder-page__title">Build Your Bouquet</div>
          <div className="builder-page__subtitle">
            Place every stem exactly where you want it.
          </div>
        </div>
        <div className="builder-page__controls">
          {history.length > 0 && (
            <button className="builder-ctrl-btn" onClick={undo} title="Undo last action">
              ↩ Undo
            </button>
          )}
          <button className="builder-ctrl-btn" onClick={autoArrange} title="Auto-arrange into bouquet shape">
            Auto Arrange
          </button>
          {selectedId && (
            <button className="builder-ctrl-btn builder-ctrl-btn--danger" onClick={removeSelected}>
              Remove Selected
            </button>
          )}
          <button className="builder-ctrl-btn" onClick={clearAll}>Clear All</button>
        </div>
      </div>

      {/* ── Main layout ── */}
      <div className="builder-layout">

        {/* LEFT: flower library */}
        <aside className="flower-panel">
          <div className="flower-panel__title">Flower Library</div>
          <div className="flower-panel__search">
            <input
              type="text"
              placeholder="Search flowers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flower-panel__list">
            {filteredCatalog.map(cat => (
              <div
                key={cat.id}
                className="flower-item"
                onClick={() => addFlower(cat)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && addFlower(cat)}
              >
                <div className="flower-item__swatch" style={{ background: cat.color }} />
                <div className="flower-item__info">
                  <div className="flower-item__name">{cat.name}</div>
                  <div className="flower-item__desc">{cat.description}</div>
                </div>
                <div className="flower-item__price">${cat.price}</div>
                <div className="flower-item__add">+</div>
              </div>
            ))}
          </div>
        </aside>

        {/* CENTER: 3D canvas */}
        <div className="canvas-area" onClick={() => setSelectedId(null)}>
          <Suspense fallback={<Loader />}>
            <Canvas
              shadows
              camera={{ position: [0, 1.5, 5.5], fov: 38 }}
              gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
              style={{ background: '#F7F3EF' }}
            >
              <BouquetScene
                flowers={flowers}
                selectedId={selectedId}
                flowerRefs={flowerRefs}
                onSelect={setSelectedId}
                onPositionChange={handlePositionChange}
                arrangeKey={arrangeKey}
              />
            </Canvas>
          </Suspense>

          {selectedId && (
            <div className="canvas-selected-hint">
              Drag arrows to move &middot; Click background to deselect
            </div>
          )}

          {flowers.length === 0 && (
            <div style={{
              position: 'absolute', bottom: '4rem', left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '0.78rem', fontWeight: 300, letterSpacing: '0.08em',
              color: 'rgba(26,26,26,0.3)', textAlign: 'center',
              pointerEvents: 'none',
            }}>
              Click a flower on the left to add it to your bouquet
            </div>
          )}

          <div className="canvas-hint">
            <span>Drag to rotate</span>
            <span>Scroll to zoom</span>
            <span>Click flower to select</span>
          </div>
        </div>

        {/* RIGHT: summary */}
        <aside className="summary-panel">
          <div className="summary-panel__title">Bouquet Summary</div>

          <div className="summary-panel__list">
            {Object.keys(summaryMap).length === 0 ? (
              <div className="summary-empty">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <p>Your bouquet is empty.<br />Add flowers from the left panel.</p>
              </div>
            ) : (
              Object.entries(summaryMap).map(([catalogId, item]) => (
                <div key={catalogId} className="summary-item">
                  <div className="summary-item__dot" style={{ background: item.color }} />
                  <div className="summary-item__name">{item.name}</div>
                  <div className="summary-item__qty">×{item.qty}</div>
                  <div className="summary-item__price">${item.total}</div>
                  <div
                    className="summary-item__remove"
                    role="button"
                    title="Remove one"
                    onClick={() => removeOneOfType(catalogId)}
                  >
                    ×
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="summary-panel__footer">
            <div className="summary-total-row">
              <span className="summary-total-label">Total</span>
              <span className="summary-total-price">${totalPrice}</span>
            </div>
            {totalStems > 0 && (
              <div className="summary-size">
                {totalStems} stem{totalStems !== 1 ? 's' : ''} &middot; {bouquetSize} bouquet
              </div>
            )}
            <div className="summary-panel__actions">
              <button
                className="btn btn--primary"
                onClick={() => {
                  if (!totalStems) { showToast('Add flowers first!'); return; }
                  showToast('Order placed! We\'ll confirm shortly.');
                }}
              >
                Order Custom Bouquet
              </button>
              <button
                className="btn btn--outline"
                onClick={() => {
                  if (!totalStems) { showToast('Add flowers first!'); return; }
                  showToast('Design saved!');
                }}
              >
                Save Design
              </button>
            </div>
          </div>
        </aside>
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}

import { Component, Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import GlobeFallback from './GlobeFallback';

function latLonToVec3(lat, lon, r) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

const HUBS = [
  { name: 'IN-SOC', lat: 14.5, lon: 78.8, color: '#22C55E' },
  { name: 'US-EAST', lat: 39.0, lon: -77.0, color: '#22D3EE' },
  { name: 'EU-WEST', lat: 50.1, lon: 8.6, color: '#C4B5FD' },
  { name: 'AP-SG', lat: 1.3, lon: 103.8, color: '#A855F7' },
  { name: 'SA-BR', lat: -23.5, lon: -46.6, color: '#EF4444' },
  { name: 'AU-SYD', lat: -33.8, lon: 151.2, color: '#22D3EE' },
];

const ARC_PAIRS = [
  [1, 0],
  [2, 0],
  [4, 2],
  [3, 0],
  [5, 3],
  [1, 2],
];

// Approximate continental bounding clusters for clean purple dot-matrix landmass outlines
const LAND_BOXES = [
  [25, 62, -135, -60], // North America
  [-48, 10, -78, -36], // South America
  [36, 66, -10, 42], // Europe
  [-32, 34, -15, 48], // Africa
  [10, 68, 44, 140], // Asia
  [-38, -14, 114, 152], // Australia
];

function GlobeMesh({ paused }) {
  const globeRef = useRef(null);
  const pulseRefs = useRef([]);

  const { landPositions, arcs, hubPositions } = useMemo(() => {
    const pts = [];
    LAND_BOXES.forEach(([latMin, latMax, lonMin, lonMax]) => {
      for (let lat = latMin; lat <= latMax; lat += 6) {
        for (let lon = lonMin; lon <= lonMax; lon += 7) {
          const jitterLat = lat + Math.sin(lon * 0.3) * 1.4;
          const jitterLon = lon + Math.cos(lat * 0.3) * 1.4;
          const v = latLonToVec3(jitterLat, jitterLon, 1.44);
          pts.push(v.x, v.y, v.z);
        }
      }
    });

    const hubs = HUBS.map((h) => ({
      ...h,
      pos: latLonToVec3(h.lat, h.lon, 1.46),
    }));

    const arcList = ARC_PAIRS.map(([aIdx, bIdx]) => {
      const start = hubs[aIdx].pos;
      const end = hubs[bIdx].pos;
      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(2.05);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(36));
      return { curve, geometry };
    });

    return {
      landPositions: new Float32Array(pts),
      arcs: arcList,
      hubPositions: hubs,
    };
  }, []);

  useEffect(
    () => () => {
      arcs.forEach((a) => a.geometry.dispose());
    },
    [arcs]
  );

  useFrame(({ clock }, delta) => {
    if (paused || !globeRef.current) return;
    globeRef.current.rotation.y += delta * 0.18;
    const t = clock.elapsedTime;
    arcs.forEach((arc, i) => {
      const mesh = pulseRefs.current[i];
      if (!mesh) return;
      const u = (t * 0.35 + i * 0.19) % 1;
      const p = arc.curve.getPoint(u);
      mesh.position.copy(p);
    });
  });

  return (
    <group ref={globeRef}>
      {/* Dark translucent digital Earth */}
      <mesh>
        <sphereGeometry args={[1.42, 32, 32]} />
        <meshStandardMaterial
          color="#0a0814"
          transparent
          opacity={0.86}
          roughness={0.55}
          metalness={0.2}
        />
      </mesh>

      {/* Purple Latitude/Longitude Grid Cage */}
      <mesh>
        <sphereGeometry args={[1.43, 20, 14]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Purple Geographical Dot Outlines */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={landPositions.length / 3}
            array={landPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#C4B5FD" size={0.032} transparent opacity={0.8} />
      </points>

      {/* Glowing Network Nodes */}
      {hubPositions.map((h) => (
        <mesh key={h.name} position={h.pos}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshBasicMaterial color={h.color} />
        </mesh>
      ))}

      {/* Animated Threat Arcs & Moving Packets */}
      {arcs.map((arc, i) => (
        <group key={i}>
          <line geometry={arc.geometry}>
            <lineBasicMaterial
              color={i % 2 === 0 ? '#A855F7' : '#22D3EE'}
              transparent
              opacity={0.55}
            />
          </line>
          <mesh
            ref={(el) => {
              pulseRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

class GlobeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function ThreatGlobe3D({ paused }) {
  return (
    <GlobeErrorBoundary fallback={<GlobeFallback />}>
      <Suspense fallback={<GlobeFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.3, 3.9], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.7} />
          <pointLight position={[4, 3, 4]} intensity={1.2} color="#C4B5FD" />
          <pointLight position={[-4, -2, 3]} intensity={0.9} color="#8B5CF6" />
          <GlobeMesh paused={paused} />
          <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />
        </Canvas>
      </Suspense>
    </GlobeErrorBoundary>
  );
}

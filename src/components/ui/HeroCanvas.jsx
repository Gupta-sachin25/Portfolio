import { Component, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback || null;
    return this.props.children;
  }
}

function BfsParticleGraph({ theme }) {
  const pointsRef = useRef(null);
  const linesRef = useRef(null);
  const groupRef = useRef(null);
  const { pointer, viewport } = useThree();

  const { nodes, edges, adj, baseColors, edgeBaseColors } = useMemo(() => {
    const count = 64;
    const pts = [];
    for (let i = 0; i < count; i++) {
      // Deterministic golden-angle-inspired distribution so graph is balanced
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 3.2 + (i % 5) * 0.55;
      const x = r * Math.sin(phi) * Math.cos(theta) * 1.35;
      const y = r * Math.cos(phi) * 0.92;
      const z = r * Math.sin(phi) * Math.sin(theta) * 0.65 - 1.2;
      pts.push(new THREE.Vector3(x, y, z));
    }

    const edgeList = [];
    const adjacency = Array.from({ length: count }, () => []);
    const maxDist = 2.45;

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          edgeList.push([i, j]);
          adjacency[i].push(j);
          adjacency[j].push(i);
        }
      }
    }

    const nodeCol = new Float32Array(count * 3);
    const edgeCol = new Float32Array(edgeList.length * 6);

    return {
      nodes: pts,
      edges: edgeList,
      adj: adjacency,
      baseColors: nodeCol,
      edgeBaseColors: edgeCol,
    };
  }, []);

  const linePositions = useMemo(() => {
    const arr = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], idx) => {
      arr[idx * 6] = nodes[a].x;
      arr[idx * 6 + 1] = nodes[a].y;
      arr[idx * 6 + 2] = nodes[a].z;
      arr[idx * 6 + 3] = nodes[b].x;
      arr[idx * 6 + 4] = nodes[b].y;
      arr[idx * 6 + 5] = nodes[b].z;
    });
    return arr;
  }, [edges, nodes]);

  const pointPositions = useMemo(() => {
    const arr = new Float32Array(nodes.length * 3);
    nodes.forEach((n, idx) => {
      arr[idx * 3] = n.x;
      arr[idx * 3 + 1] = n.y;
      arr[idx * 3 + 2] = n.z;
    });
    return arr;
  }, [nodes]);

  const depthsRef = useRef(new Float32Array(nodes.length).fill(99));

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.08) * 0.14 + pointer.x * 0.12;
      groupRef.current.rotation.x = Math.cos(t * 0.06) * 0.06 - pointer.y * 0.08;
    }

    // Cursor in approximate graph space
    const mx = (pointer.x * viewport.width) / 2;
    const my = (pointer.y * viewport.height) / 2;
    const mouseVec = new THREE.Vector3(mx, my, 0);

    // Find closest node to cursor for BFS seed
    let seed = 0;
    let bestDist = Infinity;
    for (let i = 0; i < nodes.length; i++) {
      const worldPos = nodes[i].clone();
      if (groupRef.current) {
        worldPos.applyEuler(groupRef.current.rotation);
      }
      const d = worldPos.distanceTo(mouseVec);
      if (d < bestDist) {
        bestDist = d;
        seed = i;
      }
    }

    // Run BFS up to 3 hops from cursor's nearest node when cursor is near graph
    const targetDepth = new Int8Array(nodes.length).fill(99);
    if (bestDist < 4.5) {
      const queue = [seed];
      targetDepth[seed] = 0;
      let head = 0;
      while (head < queue.length) {
        const curr = queue[head++];
        const d = targetDepth[curr];
        if (d >= 3) continue;
        for (const nxt of adj[curr]) {
          if (targetDepth[nxt] > d + 1) {
            targetDepth[nxt] = d + 1;
            queue.push(nxt);
          }
        }
      }
    }

    const isLight = theme === "light";
    const baseNode = isLight ? [0.22, 0.34, 0.56] : [0.34, 0.38, 0.48];
    const hopColors = isLight
      ? [
          [0.01, 0.52, 0.78],  // hop 0 deep sky blue
          [0.31, 0.27, 0.9],   // hop 1 rich indigo
          [0.02, 0.59, 0.41],  // hop 2 emerald
          [0.85, 0.47, 0.02],  // hop 3 amber
        ]
      : [
          [1.0, 1.0, 1.0],     // hop 0 pure white spark core
          [0.22, 0.74, 0.97],  // hop 1 electric sky
          [0.2, 0.83, 0.6],    // hop 2 emerald mint
          [0.98, 0.75, 0.14],  // hop 3 warm gold
        ];

    const pointAttr = pointsRef.current?.geometry?.attributes?.color;
    const lineAttr = linesRef.current?.geometry?.attributes?.color;

    if (pointAttr) {
      for (let i = 0; i < nodes.length; i++) {
        const target = targetDepth[i] <= 3 ? targetDepth[i] : 6;
        depthsRef.current[i] += (target - depthsRef.current[i]) * Math.min(1, delta * 8);
        const hop = Math.round(depthsRef.current[i]);
        const c = hop >= 0 && hop <= 3 ? hopColors[hop] : baseNode;
        const sparkle = Math.max(0, Math.sin(t * 2.4 + i * 1.9)) * (isLight ? 0.14 : 0.32);
        const blend = hop <= 3 ? 1 - hop * 0.12 : 0.32 + sparkle;

        pointAttr.array[i * 3] = Math.min(1, baseNode[0] + (c[0] - baseNode[0]) * blend + sparkle * 0.35);
        pointAttr.array[i * 3 + 1] = Math.min(1, baseNode[1] + (c[1] - baseNode[1]) * blend + sparkle * 0.35);
        pointAttr.array[i * 3 + 2] = Math.min(1, baseNode[2] + (c[2] - baseNode[2]) * blend + sparkle * 0.4);
      }
      pointAttr.needsUpdate = true;
    }

    if (lineAttr) {
      for (let idx = 0; idx < edges.length; idx++) {
        const [a, b] = edges[idx];
        const minHop = Math.min(depthsRef.current[a], depthsRef.current[b]);
        const hop = Math.round(minHop);
        const c = hop >= 0 && hop <= 3 ? hopColors[hop] : baseNode;
        const strength = hop <= 3 ? 0.96 - hop * 0.18 : 0.2;

        for (let end = 0; end < 2; end++) {
          const offset = idx * 6 + end * 3;
          lineAttr.array[offset] = baseNode[0] + (c[0] - baseNode[0]) * strength;
          lineAttr.array[offset + 1] = baseNode[1] + (c[1] - baseNode[1]) * strength;
          lineAttr.array[offset + 2] = baseNode[2] + (c[2] - baseNode[2]) * strength;
        }
      }
      lineAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={edges.length * 2}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={edges.length * 2}
            array={edgeBaseColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={theme === "light" ? 0.34 : 0.42} />
      </lineSegments>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodes.length}
            array={pointPositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={nodes.length}
            array={baseColors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.11}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.92}
        />
      </points>
    </group>
  );
}

export default function HeroCanvas({ theme }) {
  return (
    <WebGLErrorBoundary fallback={null}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.2], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", pointerEvents: "auto" }}
      >
        <BfsParticleGraph theme={theme} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}

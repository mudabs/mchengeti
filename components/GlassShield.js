"use client";

import { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Shape, Path, DoubleSide, MathUtils } from "three";

// A three-colour positional gradient (ShaderGradient), an exponential glass rim
// (liquid-glass-js), and a flowing, edge-weighted highlight (liquid-logo).
const vertexShader = `
  varying vec3 vPos, vNormal, vEye;
  void main() {
    vPos = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    vNormal = normalize(normalMatrix * normal);
    vEye = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;
const fragmentShader = `
  uniform float clockTime;
  varying vec3 vPos, vNormal, vEye;
  void main() {
    vec3 n = normalize(vNormal), eye = normalize(vEye);
    float facing = abs(dot(eye, n));
    float rim = exp(-facing * 3.6);
    vec3 reflection = reflect(-eye, n);
    float sweep = dot(reflection, normalize(vec3(-.75, .5, .55)));
    float band = pow(.5 + .5 * sin(sweep * 8.0 + vPos.y * 1.4 + clockTime * .24), 8.);
    vec3 col = mix(mix(vec3(.43,.56,.47), vec3(.79,.86,.76), smoothstep(-2.,2.,vPos.x)), vec3(.93,.97,.88), smoothstep(-1.8,2.,vPos.y)*.5);
    col += rim * vec3(.20,.24,.18) + band * vec3(.45,.48,.38) * (.45 + rim);
    gl_FragColor = vec4(col, .32 + rim * .53 + band * .13);
  }
`;
function outline(path, s) {
  path.moveTo(0, 1.45 * s);
  path.lineTo(1.16 * s, 1.03 * s);
  path.lineTo(1.16 * s, -0.23 * s);
  path.bezierCurveTo(1.16 * s, -0.83 * s, 0.58 * s, -1.22 * s, 0, -1.56 * s);
  path.bezierCurveTo(
    -0.58 * s,
    -1.22 * s,
    -1.16 * s,
    -0.83 * s,
    -1.16 * s,
    -0.23 * s,
  );
  path.lineTo(-1.16 * s, 1.03 * s);
  path.closePath();
}
function Shield({ pointer, reduced }) {
  const mesh = useRef();
  const uniforms = useMemo(() => ({ clockTime: { value: 0 } }), []);
  const shape = useMemo(() => {
    const shape = new Shape(),
      hole = new Path();
    outline(shape, 1);
    outline(hole, 0.8);
    shape.holes.push(hole);
    return shape;
  }, []);
  useFrame((_, delta) => {
    const object = mesh.current;
    const t = (uniforms.clockTime.value += reduced ? 0 : Math.min(delta, 0.06));
    const d = Math.min(delta, 0.08);
    const x = reduced ? 0 : pointer.current.x,
      y = reduced ? 0 : pointer.current.y;
    object.rotation.y = MathUtils.damp(
      object.rotation.y,
      -0.44 + Math.sin(t * 0.16) * 0.4 + x * 0.27,
      4,
      d,
    );
    object.rotation.x = 0.18 + Math.sin(t * 0.2) * 0.05 + y * 0.12;
    object.rotation.z = -0.26 + Math.sin(t * 0.13) * 0.07;
    object.position.y = Math.sin(t * 0.42) * 0.045;
  });
  return (
    <mesh ref={mesh} rotation={[0.18, -0.44, -0.26]} scale={1.22}>
      <extrudeGeometry
        args={[
          shape,
          {
            depth: 0.17,
            bevelEnabled: true,
            bevelThickness: 0.065,
            bevelSize: 0.055,
            bevelSegments: 4,
            curveSegments: 24,
          },
        ]}
      />
      <shaderMaterial
        {...{ vertexShader, fragmentShader, uniforms }}
        transparent
        depthWrite={false}
        side={DoubleSide}
      />
    </mesh>
  );
}
class Fallback extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function GlassShield({ pointer, reduced, visible, onReady }) {
  return (
    <Fallback>
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        frameloop={visible && !reduced ? "always" : "demand"}
        onCreated={onReady}
      >
        <Shield pointer={pointer} reduced={reduced} />
      </Canvas>
    </Fallback>
  );
}

import * as THREE from "three";

/** Everything behind and around the forms: what keeps the world moving when you stop scrolling. */

/**
 * Drifting nebula smoke. It's soft, so it renders small into its own texture and is
 * stretched over the screen: rich to look at, and almost free to draw.
 */
export function createSky() {
  const target = new THREE.WebGLRenderTarget(420, 236, { depthBuffer: false, type: THREE.HalfFloatType });
  const uniforms = {
    uTime: { value: 0 },
    uAspect: { value: 1.7 },
    uDensity: { value: 0.16 },
    uWarm: { value: 0.2 },
    uLight: { value: 0 },
    uScroll: { value: 0 },
    uCenter: { value: new THREE.Vector2() },
    uMouse: { value: new THREE.Vector2() },
    uBase: { value: new THREE.Color() },
    uA: { value: new THREE.Color() },
    uB: { value: new THREE.Color() },
  };
  const scene = new THREE.Scene();
  scene.add(
    new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms,
        depthTest: false,
        depthWrite: false,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime, uAspect, uDensity, uScroll, uWarm, uLight;
          uniform vec2 uCenter, uMouse;
          uniform vec3 uBase, uA, uB;
          varying vec2 vUv;

          float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float noise(vec2 p) {
            vec2 i = floor(p), f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
          }
          float fbm(vec2 p) {
            float v = 0.0, a = 0.5;
            mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
            for (int i = 0; i < 5; i++) { v += a * noise(p); p = turn * p * 2.03; a *= 0.5; }
            return v;
          }

          void main() {
            vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0) * 2.0;
            vec2 at = p + uMouse * 0.05 + vec2(0.0, uScroll);

            // smoke folding through itself: noise warped by more noise
            vec2 q = vec2(fbm(at * 0.85 + uTime * 0.024), fbm(at * 0.85 + vec2(5.2, 1.3) - uTime * 0.019));
            float n = fbm(at * 0.85 + q * 1.7 + uTime * 0.014);
            float cloud = smoothstep(0.36, 0.86, n);

            float glow = exp(-dot(p - uCenter, p - uCenter) * 0.5);
            vec3 cool = mix(uA, vec3(0.30, 0.14, 0.45), 0.55);
            vec3 tint = mix(cool, uB, clamp(q.x * 1.5 - 0.2, 0.0, 1.0) * uWarm);
            vec3 color = uBase + tint * cloud * uDensity * (0.3 + glow);

            // the corners always fall away to black, so the middle has depth
            color *= 1.0 - 0.42 * clamp(dot(p, p) * 0.28, 0.0, 1.0);
            if (uLight > 0.5) {
              // paper: wide pastel washes that drift slowly, with the smoke only as texture
              float t = uTime * 0.05;
              vec2 w = p + (q - 0.5) * 0.9 + uMouse * 0.06;
              vec2 a1 = w - vec2(-uAspect * 0.85 + 0.25 * sin(t), 0.75 + 0.2 * cos(t * 0.8));
              vec2 a2 = w - vec2(uAspect * 0.85 + 0.25 * cos(t * 0.7), -0.45 + 0.25 * sin(t * 0.9));
              vec2 a3 = w - vec2(uAspect * 0.35 * sin(t * 0.6), -1.25);
              color = mix(uBase, vec3(0.93, 0.72, 0.84), 0.45 * exp(-dot(a1, a1) * 0.8));
              color = mix(color, vec3(0.98, 0.76, 0.62), 0.45 * exp(-dot(a2, a2) * 0.8));
              color = mix(color, vec3(0.80, 0.70, 0.93), 0.35 * exp(-dot(a3, a3) * 0.9));
              color = mix(color, vec3(1.0), cloud * 0.22);
            }
            gl_FragColor = vec4(color, 1.0);
          }
        `,
      }),
    ),
  );
  return { target, uniforms, scene, camera: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1) };
}

/** Twinkling stars with a little depth. The whole sky turns slowly as you travel down the page. */
export function createStars(count: number, pixel: number) {
  const position = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const z = Math.random() * 2 - 1;
    const r = 45 + Math.random() * 40;
    const q = Math.sqrt(1 - z * z);
    position.set([Math.cos(a) * q * r, Math.sin(a) * q * r, z * r], i * 3);
    seed[i] = Math.random();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  const uniforms = { uTime: { value: 0 }, uPixel: { value: pixel } };
  const points = new THREE.Points(
    geometry,
    new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute float aSeed;
        uniform float uTime, uPixel;
        varying float vLight;
        void main() {
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          float big = pow(aSeed, 6.0);
          gl_PointSize = (1.0 + big * 2.2) * uPixel;
          vLight = (0.28 + big * 0.7) * (0.6 + 0.4 * sin(uTime * (0.6 + aSeed * 2.2) + aSeed * 90.0));
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vLight;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(vec3(0.78, 0.86, 1.0) * vLight, smoothstep(0.5, 0.1, d));
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  points.frustumCulled = false;
  return { points, uniforms };
}

/** Out-of-focus motes hanging close to the lens: they slide past and sell the depth of every shot. */
export function createDust(count: number, pixel: number) {
  const position = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    position.set([Math.random() * 14, Math.random() * 10, Math.random() * 16], i * 3);
    seed[i] = Math.random();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  const uniforms = { uTime: { value: 0 }, uPixel: { value: pixel }, uColor: { value: new THREE.Color() }, uOpacity: { value: 1 } };
  const points = new THREE.Points(
    geometry,
    new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute float aSeed;
        uniform float uTime, uPixel;
        varying float vFade;
        void main() {
          vec3 box = vec3(14.0, 10.0, 16.0);
          vec3 drift = vec3(sin(uTime * 0.05 + aSeed * 40.0) * 0.8, uTime * (0.03 + aSeed * 0.05), cos(uTime * 0.04 + aSeed * 20.0) * 0.8);
          // wraps around the camera, so the same motes follow you the whole way down
          vec3 rel = mod(position + drift - cameraPosition * 0.7, box) - box * 0.5;
          vec4 mv = viewMatrix * vec4(cameraPosition + rel, 1.0);
          gl_Position = projectionMatrix * mv;
          float depth = max(0.6, -mv.z);
          gl_PointSize = clamp((26.0 + aSeed * 42.0) * uPixel / depth, 2.0, 96.0 * uPixel);
          vFade = smoothstep(0.3, 2.0, -mv.z) * smoothstep(8.0, 4.5, -mv.z);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; uniform float uOpacity;
        varying float vFade;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(uColor, smoothstep(0.5, 0.18, d) * vFade * uOpacity * 0.075);
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  points.frustumCulled = false;
  return { points, uniforms };
}

/** Every so often, a shooting star. Rare enough that catching one feels lucky. */
export function createMeteor() {
  const uniforms = { uHead: { value: 0 }, uOpacity: { value: 0 } };
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float across = 1.0 - abs(vUv.y - 0.5) * 2.0;
          gl_FragColor = vec4(vec3(1.0, 0.96, 0.88), pow(vUv.x, 3.0) * across * across * uOpacity);
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.renderOrder = -1;

  let next = 7;
  let born = 0;
  const from = new THREE.Vector3();
  const heading = new THREE.Vector3();
  const LIFE = 0.85;

  const update = (time: number, camera: THREE.Camera, allowed: boolean) => {
    if (!mesh.visible && time > next && allowed) {
      born = time;
      next = time + 8 + Math.random() * 11;
      const angle = -0.35 - Math.random() * 0.5;
      const left = Math.random() < 0.5;
      heading.set(Math.cos(angle) * (left ? 1 : -1), Math.sin(angle), 0);
      from.set((left ? -1 : 1) * (10 + Math.random() * 14), 7 + Math.random() * 7, -24).add(camera.position);
      mesh.rotation.z = left ? angle : Math.PI - angle;
      mesh.scale.set(7, 0.05, 1);
      mesh.visible = true;
    }
    if (!mesh.visible) return;
    const t = (time - born) / LIFE;
    if (t >= 1) {
      mesh.visible = false;
      return;
    }
    mesh.position.copy(from).addScaledVector(heading, t * 32);
    uniforms.uOpacity.value = Math.sin(t * Math.PI);
  };

  return { mesh, update };
}

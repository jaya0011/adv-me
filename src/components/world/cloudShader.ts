import { LOOP_A, TUNNEL_LENGTH } from "./shapes";

export const SHAPES = 5;

const float = (n: number) => n.toFixed(4);

/**
 * The cloud's vertex shader. Each form is alive in its own way, so nothing is ever
 * parked: the ∞ streams, the orbits turn, data pulses through the plates, the tunnel
 * flows at you and the planet rotates. The forms are computed here rather than stored,
 * which is what lets a particle keep moving while it also pours into the next form.
 */
export const VERTEX = /* glsl */ `
  attribute vec3 aLoop; attribute vec3 aS1; attribute vec3 aOrbit; attribute vec3 aS2; attribute vec3 aS3; attribute vec3 aS4;
  attribute float aSeed; attribute float aLayer;
  uniform float uFrom[${SHAPES}]; uniform float uTo[${SHAPES}];
  uniform float uMorph, uTime, uPixel, uReveal, uLayer, uStack, uBoost, uPush, uFlow, uLight;
  uniform vec2 uMouse;
  uniform vec3 uA, uB;
  varying vec3 vColor; varying float vAlpha;

  vec3 loopBase(float t) {
    float s = sin(t), c = cos(t), d = 1.0 + s * s;
    return vec3(${float(LOOP_A)} * c / d, ${float(LOOP_A * 1.15)} * s * c / d, 0.55 * sin(t * 2.0 + 0.6));
  }

  /** ∞: a river. Faster particles overtake slower ones along the ribbon. */
  vec3 formLoop() {
    float t = aLoop.x + uTime * (0.07 + aSeed * 0.09);
    vec3 p = loopBase(t);
    vec2 along = normalize(loopBase(t + 0.01).xy - p.xy + 0.00001);
    p.xy += vec2(-along.y, along.x) * aLoop.y;
    p.z += aLoop.z;
    return p;
  }

  /** Spark: a boiling surface, and orbits that actually orbit. */
  vec3 formSpark() {
    if (aOrbit.y < 0.5) return aS1 * (1.0 + 0.06 * sin(dot(aS1, vec3(2.1, 3.3, 1.7)) + uTime * 1.2 + aSeed * 3.0));
    float a = aOrbit.x + uTime * (1.4 / aOrbit.y) * (0.75 + aSeed * 0.5);
    float z = sin(a) * aOrbit.y;
    return vec3(cos(a) * aOrbit.y, z * sin(aOrbit.z), z * cos(aOrbit.z));
  }

  /** Tunnel: ribs keep coming towards you, faster when you scroll. */
  vec3 formTunnel() {
    float z = 8.0 - mod(8.0 - aS3.z - uFlow, ${float(TUNNEL_LENGTH)});
    return vec3(aS3.xy, z);
  }

  /** Horizon: the planet turns beneath you. */
  vec3 formHorizon() {
    float a = uTime * 0.014;
    float c = cos(a), s = sin(a);
    return vec3(aS4.x * c - aS4.z * s, aS4.y, aS4.x * s + aS4.z * c);
  }

  void main() {
    vec3 a = vec3(0.0), b = vec3(0.0);
    float crest = 0.0;
    if (uFrom[0] + uTo[0] > 0.0) { vec3 f = formLoop(); a += f * uFrom[0]; b += f * uTo[0]; }
    if (uFrom[1] + uTo[1] > 0.0) { vec3 f = formSpark(); a += f * uFrom[1]; b += f * uTo[1]; }
    if (uFrom[2] + uTo[2] > 0.0) {
      // a signal rippling out across each plate
      float wave = sin(length(aS2.xz) * 2.6 - uTime * 1.9 + aLayer * 0.9);
      crest = smoothstep(0.9, 1.0, wave);
      vec3 f = aS2 + vec3(0.0, wave * 0.04, 0.0);
      a += f * uFrom[2];
      b += f * uTo[2];
    }
    if (uFrom[3] + uTo[3] > 0.0) { vec3 f = formTunnel(); a += f * uFrom[3]; b += f * uTo[3]; }
    if (uFrom[4] + uTo[4] > 0.0) { vec3 f = formHorizon(); a += f * uFrom[4]; b += f * uTo[4]; }

    // each particle leaves at its own moment, so forms pour into each other
    float t = smoothstep(0.0, 1.0, clamp((uMorph * 1.5 - aSeed * 0.5), 0.0, 1.0));
    vec3 p = mix(a, b, t);

    // a slow swirl at rest, a storm in flight
    float flight = sin(t * 3.14159);
    float ph = aSeed * 6.2831;
    p += vec3(sin(ph * 3.0 + uTime * 0.7), cos(ph * 2.0 + uTime * 0.6), sin(ph * 5.0 - uTime * 0.5)) * (0.035 + flight * 0.9);

    // the cursor parts them like a hand through smoke
    vec2 away = p.xy - uMouse;
    float near = exp(-dot(away, away) * 1.5) * uPush;
    p.xy += normalize(away + 0.0001) * near * (0.35 + aSeed * 0.85);
    p.z += near * (aSeed - 0.5) * 1.6;

    p *= uReveal;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float lit = 1.0;
    if (uLayer >= 0.0) lit = mix(1.0, abs(aLayer - uLayer) < 0.5 ? 2.0 : 0.42, uStack) + crest * uStack * 1.5;

    float twinkle = 0.85 + 0.15 * sin(uTime * 1.4 + ph * 7.0);
    float size = (0.8 + aSeed * aSeed * 1.7) * twinkle * uBoost;
    gl_PointSize = clamp(size * uPixel * 24.0 / max(0.8, -mv.z), 1.0, 20.0 * uPixel);

    // colour flows across the form instead of being scattered through it
    float flow = smoothstep(-4.6, 4.6, p.x + p.y * 0.7 + p.z * 0.25);
    vColor = mix(uA, uB, clamp(flow + (aSeed - 0.5) * 0.14, 0.0, 1.0)) * mix(lit + near * 1.4, 1.0, uLight);
    vAlpha = clamp(1.0 - (-mv.z) / 46.0, 0.05, 1.0) * clamp(-mv.z * 0.7, 0.0, 1.0) * uReveal * uBoost;
    // on paper a highlight means more ink, not more brightness
    vAlpha *= mix(1.0, min(lit, 1.8), uLight);
  }
`;

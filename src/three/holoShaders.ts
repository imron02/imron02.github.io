/**
 * GLSL for the single WebGL scene. Kept in one file so the lazy chunk has no
 * string duplication between the globe body, its land mask, and the halo.
 *
 * The globe is one sphere: land masks displace the surface by population, so a
 * scroll progress of 0 is a smooth planet and 1 pops every country out.
 */

export const globeVertexShader = /* glsl */ `
  uniform sampler2D uLand;
  uniform sampler2D uHeight;
  uniform sampler2D uStagger;
  uniform float uRadius;
  uniform float uExtrude;

  varying vec2 vUv;
  varying float vLand;
  varying float vPop;
  varying vec3 vWorld;

  void main() {
    vec3 dir = normalize(position);
    float lon = atan(-dir.z, dir.x);
    float lat = asin(clamp(dir.y, -1.0, 1.0));
    vUv = vec2((lon + 3.14159265) / 6.28318530, (1.57079632 - lat) / 3.14159265);

    float land = texture2D(uLand, vUv).r;
    float lift = texture2D(uHeight, vUv).r;
    float stagger = texture2D(uStagger, vUv).r;

    float local = clamp(uExtrude * 1.7 - stagger * 0.7, 0.0, 1.0);
    float eased = local * local * (3.0 - 2.0 * local);

    vec3 pos = dir * (uRadius + land * eased * lift);

    vLand = land;
    vPop = clamp(lift / 0.28, 0.0, 1.0);
    vec3 world = (modelMatrix * vec4(pos, 1.0)).xyz;
    vWorld = world;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`;

export const globeFragmentShader = /* glsl */ `
  uniform sampler2D uLand;
  uniform vec3 uDeep;
  uniform vec3 uTint;
  uniform vec3 uRim;
  uniform vec3 uLandLow;
  uniform vec3 uLandHigh;
  uniform float uExtrude;

  varying vec2 vUv;
  varying float vLand;
  varying float vPop;
  varying vec3 vWorld;

  void main() {
    vec3 n = normalize(vWorld);
    vec3 view = normalize(cameraPosition - vWorld);
    float lambert = max(dot(n, normalize(vec3(0.42, 0.5, 0.76))), 0.0);
    float fresnel = pow(1.0 - clamp(dot(n, view), 0.0, 1.0), 2.6);

    vec3 ocean = uDeep * (0.34 + 0.5 * lambert);
    ocean = mix(ocean, uTint, fresnel * 0.28);
    ocean = mix(ocean, uRim, fresnel * 0.85);

    vec3 plates = mix(uLandLow, uLandHigh, vPop);
    plates *= 0.62 + 0.66 * lambert;
    plates += plates * fresnel * 0.5;

    vec2 texel = vec2(1.0 / 1024.0, 1.0 / 512.0);
    float spread = texture2D(uLand, vUv + texel).r + texture2D(uLand, vUv - texel).r
      + texture2D(uLand, vUv + vec2(texel.x, -texel.y)).r
      + texture2D(uLand, vUv + vec2(-texel.x, texel.y)).r;
    float edge = clamp(1.0 - spread * 0.25, 0.0, 1.0) * vLand;

    vec3 coast = mix(uRim, vec3(1.0), 0.12) * (0.4 + 0.6 * vPop);
    coast *= 0.55 + 0.6 * lambert;

    vec3 color = mix(ocean, plates, vLand);
    color = mix(color, coast, edge * (0.3 + 0.7 * uExtrude));

    gl_FragColor = vec4(color, 1.0);
  }
`;

export const haloVertexShader = /* glsl */ `
  uniform float uSize;
  varying float vDepth;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec4 view = viewMatrix * world;
    vDepth = -view.z;
    float pointSize = uSize * (28.0 / max(vDepth, 0.001));
    gl_PointSize = min(pointSize, 16.0);
    gl_Position = projectionMatrix * view;
  }
`;

export const haloFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vDepth;

  void main() {
    vec2 delta = gl_PointCoord - vec2(0.5);
    float dist = length(delta);
    if (dist > 0.5) discard;
    float alpha = (1.0 - smoothstep(0.1, 0.5, dist)) * uOpacity;
    float depthFade = clamp(1.4 - vDepth * 0.18, 0.15, 1.0);
    gl_FragColor = vec4(uColor, alpha * depthFade);
  }
`;

export const rimVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const rimFragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    float fresnel = pow(1.0 - clamp(dot(vNormal, vView), 0.0, 1.0), 3.4);
    vec3 color = mix(uColorA, uColorB, fresnel);
    gl_FragColor = vec4(color, fresnel * uIntensity);
  }
`;

export const atmosphereVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const atmosphereFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    float intensity = pow(clamp(dot(vNormal, vView), 0.0, 1.0), 3.2);
    gl_FragColor = vec4(uColor, intensity * uIntensity);
  }
`;

export const ringVertexShader = /* glsl */ `
  void main() {
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  }
`;

export const ringFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  void main() {
    gl_FragColor = vec4(uColor, 0.38);
  }
`;

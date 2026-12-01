#version 300 es
precision highp float;

// Fundo Prisma (DESIGN.md, seção 8): raymarching de sete objetos de vidro
// iridescente, em profundidades diferentes, atrás de toda a interface.
// uRes: resolução do canvas; uT: tempo em segundos; uM: x e y do paralaxe do
// cursor e z a intensidade (0 a 1); uDark: 1 no escuro, 0 no claro;
// uMix: quanto do vidro se mistura ao fundo (token --scene-intensity).
uniform vec2 uRes;
uniform float uT;
uniform vec3 uM;
uniform float uDark;
uniform float uMix;
out vec4 o;

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.) / k;
  return min(a, b) - h * h * k * .25;
}

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float torus(vec3 p, float R, float r) {
  return length(vec2(length(p.xz) - R, p.y)) - r;
}

float rbox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r;
}

float map(vec3 p) {
  float t = uT * .12;
  float d = 1e5;

  // A: pequeno cluster que se funde, alto à esquerda
  vec3 a = p - vec3(-2.7 + sin(t * .8) * .25, 1.0 + cos(t * 1.1) * .2, -.6);
  d = min(d, smin(length(a) - .50, length(a - vec3(.62 + sin(t * 1.3) * .10, .36, .25)) - .34, .45));

  // B: toro girando, esquerda embaixo
  vec3 b = p - vec3(-1.35 + sin(t * .7) * .2, -1.05 + cos(t * .9) * .12, .35);
  b.yz = rot(t * .9) * b.yz;
  b.xz = rot(t * .6) * b.xz;
  d = min(d, torus(b, .52, .17));

  // C: caixa arredondada, topo ao centro
  vec3 c = p - vec3(.25 + cos(t * .6) * .3, 1.15 + sin(t * .8) * .12, -.9);
  c.xy = rot(t * .7) * c.xy;
  c.xz = rot(t * .5) * c.xz;
  d = min(d, rbox(c, vec3(.20), .09));

  // D: cluster maior que se funde, à direita
  vec3 e = p - vec3(2.35, -.5, 0.);
  float dd = length(e - vec3(sin(t) * .55, cos(t * 1.3) * .32, 0.)) - .58;
  dd = smin(dd, length(e - vec3(cos(t * .8) * .75, sin(t * 1.1) * .5, .3)) - .42, .65);
  dd = smin(dd, length(e - vec3(sin(t * 1.4 + 2.) * .6, cos(t * .7 + 1.) * .6, -.2)) - .36, .65);
  d = min(d, dd);

  // E: esfera pequena flutuando, ao centro
  d = min(d, length(p - vec3(1.1 + sin(t * .9) * .2, .35 + cos(t * 1.2) * .25, -1.3)) - .2);

  // F: toro pequeno e distante, topo à direita
  vec3 f = p - vec3(2.9, 1.25 + sin(t * .7) * .1, -1.1);
  f.yz = rot(t * 1.1) * f.yz;
  f.xy = rot(t * .5) * f.xy;
  d = min(d, torus(f, .3, .09));

  // G: esfera embaixo, centro à esquerda
  d = min(d, length(p - vec3(-.1 + cos(t * .7) * .25, -1.5 + sin(t * .9) * .08, .5)) - .3);

  return d;
}

// Reflexo de estúdio: gradiente com duas fontes de luz.
vec3 env(vec3 r) {
  float y = r.y * .5 + .5;
  vec3 c = mix(vec3(.05, .04, .12), vec3(.55, .62, .95), y);
  c += vec3(1., .95, .9) * pow(max(dot(r, normalize(vec3(.5, .8, .35))), 0.), 18.) * 1.1;
  c += vec3(.5, .7, 1.) * pow(max(dot(r, normalize(vec3(-.7, .2, .5))), 0.), 10.) * .5;
  return c;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - .5 * uRes) / uRes.y;
  uv += uM.xy * .05 * uM.z;
  vec3 ro = vec3(0., 0., 5.2);
  vec3 rd = normalize(vec3(uv, -1.5));

  float t = 0.;
  float glow = 0.;
  bool hit = false;
  vec3 p;
  for (int i = 0; i < 72; i++) {
    p = ro + rd * t;
    float d = map(p);
    glow += exp(-d * 2.6) * .02;
    if (d < .003) {
      hit = true;
      break;
    }
    t += d * .9;
    if (t > 12.) break;
  }

  vec3 bD = vec3(.03, .032, .05);
  vec3 bL = vec3(.965, .962, .985);
  vec3 base = mix(bL, bD, uDark);
  vec3 col = base;

  float gl = glow * .55;
  col += mix(vec3(-.05, -.04, -.01), vec3(.10, .07, .28), uDark) * gl;

  if (hit) {
    vec2 e = vec2(.004, 0.);
    vec3 n = normalize(vec3(
      map(p + e.xyy) - map(p - e.xyy),
      map(p + e.yxy) - map(p - e.yxy),
      map(p + e.yyx) - map(p - e.yyx)
    ));
    float f = pow(1. - max(dot(n, -rd), 0.), 2.2);
    vec3 r = reflect(rd, n);
    // Iridescência nas bordas do vidro.
    vec3 irid = .5 + .5 * cos(6.2831 * (f * .9 + n.y * .25 + vec3(0., .33, .67)));
    vec3 sc = env(r) * .55 + irid * f * .55;
    vec3 scL = mix(vec3(.985, .985, 1.), sc * 1.25 + vec3(.12), .30) * .99 + irid * f * .10;
    vec3 surf = mix(scL, sc, uDark);
    col = mix(base, surf, uMix);
  }

  // Vinheta suave nas bordas.
  float v = length(gl_FragCoord.xy / uRes - .5);
  col = mix(col, base, smoothstep(.45, 1.0, v) * .5);
  o = vec4(col, 1.);
}

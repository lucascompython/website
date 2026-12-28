// WebGL adaptation of https://github.com/lucascompython/pretty-shader (see LICENSE.txt)
const canvas = document.querySelector("canvas");
const label = document.querySelector("output");
const gl = canvas.getContext("webgl2");
if (!gl) {
    label.textContent = "Pretty Shader Toy needs WebGL 2.";
    throw new Error(label.textContent);
}

const program = gl.createProgram();
function attach(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
}

attach(gl.VERTEX_SHADER, `#version 300 es
void main() {
    vec2 position = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
    gl_Position = vec4(position, 0.0, 1.0);
}`);

attach(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;
uniform vec2 i_resolution;
uniform float time;
out vec4 color;
uniform float color_speed;
uniform float brightness;
uniform float complexity;
uniform float periodicity;
uniform float fractal_force;
uniform float speed;
uniform float out_time;
uniform vec3 a;
uniform vec3 b;
uniform vec3 c;
uniform vec3 d;

//https://iquilezles.org/articles/palettes/
vec3 palette(float t) { return a + b * cos(6.28318 * (c * t * d)); }

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - i_resolution.xy) / i_resolution.y;
  vec2 uv0 = uv;
  vec3 finalColor = vec3(0.0);

  for (float i = 0.0; i < complexity; i++) {
    uv = (fract(uv * fractal_force) - 0.5);

    float dist = length(uv) * exp(-length(uv0));
    vec3 col = palette(length(uv0) + i * .4 + time * color_speed);

    float cur_speed = speed;
    if (cur_speed == 0.0) {
      cur_speed = 1.0;
    }

    dist = sin(dist * periodicity + (out_time * cur_speed)) / periodicity;
    dist = abs(dist);
    dist = pow(brightness / dist, 1.2);
    finalColor += col * dist;
  }

  color = vec4(finalColor, 1.0);
}`);
gl.linkProgram(program);
if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
gl.useProgram(program);
const uniform = name => gl.getUniformLocation(program, name);

const palettes = {
    EMBER: [0.914, 0.832, 0.920, 0.701, 0.468, 0.573, 0.534, 1.034, 1.222, 5.992, 2.194, 1.858],
    RAINBOW: [0.500, 0.500, 0.500, 0.500, 0.500, 0.500, 1.000, 1.000, 1.000, 0.000, 0.333, 0.667],
    BMO: [0.938, 0.328, 0.718, 0.659, 0.438, 0.328, 0.388, 0.388, 0.296, 2.538, 2.478, 0.168],
    GBO: [0.892, 0.725, 0.000, 0.878, 0.278, 0.725, 0.332, 0.518, 0.545, 2.440, 5.043, 0.732],
    YMC: [1.000, 0.500, 0.500, 0.500, 0.500, 0.500, 0.750, 1.000, 0.667, 0.800, 1.000, 0.333],
    RANDOM: null,
    PURPLE: [0.216, 0.153, 0.895, 0.695, 0.621, 0.554, 0.814, 1.381, 1.127, 3.871, 0.115, 0.124],
};
const names = Object.keys(palettes);
const settings = [
    { name: "complexity", value: 3, min: 1, max: 10, step: 1 },
    { name: "periodicity", value: 8, min: 1, max: 50, step: 1 },
    { name: "fractal_force", value: 1.5, min: 0, max: 2, step: 0.1 },
    { name: "color_spectrum", value: names.indexOf("PURPLE") },
    { name: "color_speed", value: 0.1, min: 0, max: 1, step: 0.1 },
    { name: "brightness", value: 0.01, min: 0.005, max: 0.08, step: 0.005 },
    { name: "speed", value: 1, min: 0, max: 20, step: 1 },
];

function apply(setting) {
    if (setting.name !== "color_spectrum") {
        gl.uniform1f(uniform(setting.name), setting.value);
        return;
    }
    const palette = palettes[names[setting.value]] ??
        Array.from({ length: 12 }, () => (Math.random() * 2 - 1) * Math.PI);
    ["a", "b", "c", "d"].forEach((name, i) => gl.uniform3fv(uniform(name), palette.slice(i * 3, i * 3 + 3)));
}
settings.forEach(apply);

let selected = 0;
function adjust(horizontal, vertical) {
    selected = (selected + horizontal + settings.length) % settings.length;
    const setting = settings[selected];
    const spectrum = setting.name === "color_spectrum";
    if (vertical) {
        if (spectrum) {
            setting.value = (setting.value + vertical + names.length) % names.length;
        } else {
            const next = Number((setting.value + vertical * setting.step).toFixed(3));
            setting.value = Math.max(setting.min, Math.min(setting.max, next));
        }
        apply(setting);
    }
    label.textContent = `← ${setting.name.replaceAll("_", " ")} →   ↑ ${spectrum ? names[setting.value] : setting.value} ↓`;
}
addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    adjust(Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft"),
        Number(event.key === "ArrowUp") - Number(event.key === "ArrowDown"));
});

let start;
canvas.onpointerdown = event => {
    canvas.setPointerCapture(event.pointerId);
    start = event;
};
canvas.onpointerup = event => {
    if (start?.pointerId !== event.pointerId) return;
    const x = event.clientX - start.clientX;
    const y = start.clientY - event.clientY;
    if (Math.max(Math.abs(x), Math.abs(y)) < 30) return;
    if (Math.abs(x) > Math.abs(y)) adjust(Math.sign(x), 0);
    else adjust(0, Math.sign(y));
};

function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    gl.viewport(0, 0, innerWidth, innerHeight);
    gl.uniform2f(uniform("i_resolution"), innerWidth, innerHeight);
}
addEventListener("resize", resize);
resize();

const time = uniform("time");
const motion = uniform("out_time");
const speed = settings.find(setting => setting.name === "speed");
let elapsed = 0;
let last = performance.now();
function draw(now) {
    if (speed.value) elapsed += (now - last) / 1000;
    last = now;
    gl.uniform1f(time, now / 1000);
    gl.uniform1f(motion, elapsed);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

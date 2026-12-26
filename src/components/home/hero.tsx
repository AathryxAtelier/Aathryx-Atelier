"use client";

import { Mesh, Program, Renderer, Texture, Triangle } from "ogl";
import { useEffect, useRef, useState } from "react";
import { useIntroDone } from "@/components/intro";
import { Wordmark } from "@/components/logo";
import { mark } from "@/data/brand";
import { clamp, lerp, prefersStill, runWhileVisible, smoothstep, stickyProgress, watchFrames } from "@/lib/motion";

const VERTEX = /* glsl */ `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

/**
 * The logo as a window. Showreel footage plays inside the mark, bent at the
 * edges like cut glass; the orb is a lens that magnifies it. `uZoom` pushes
 * the camera into the orb until the footage fills the screen.
 *
 * Everything is measured in logo units (the 1000 x 865 field), y down.
 */
const FRAGMENT = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 color;

uniform sampler2D uMap;    // r: sail + wave, g: soft edge, b: wide glow
uniform sampler2D uVideo;
uniform vec2 uRes;
uniform vec2 uVideoSize;
uniform vec2 uCenter;      // logo point at the middle of the screen
uniform float uScale;      // px per logo unit
uniform vec2 uLight;       // pointer, in logo units
uniform float uOpen;       // 0 logo, 1 footage fills the screen
uniform float uTime;

const vec2 ORB = vec2(${mark.orb.cx.toFixed(1)}, ${mark.orb.cy.toFixed(1)});
const float R = ${mark.orb.r.toFixed(1)};

vec3 footage(vec2 uv) {
  float screen = uRes.x / uRes.y;
  float video = uVideoSize.x / uVideoSize.y;
  vec2 fit = screen > video ? vec2(1.0, video / screen) : vec2(screen / video, 1.0);
  return texture(uVideo, clamp((uv - 0.5) * fit + 0.5, 0.002, 0.998)).rgb;
}

vec3 map(vec2 q) {
  vec2 uv = (q + 200.0) / vec2(1400.0, 1265.0);
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec3(0.0);
  return texture(uMap, uv).rgb;
}

void main() {
  vec2 s = (vUv - 0.5) * uRes;
  vec2 q = uCenter + vec2(s.x, -s.y) / uScale;
  vec3 m = map(q);

  // Orb, drawn exactly so it stays sharp however close the camera gets.
  vec2 n = (q - ORB) / R;
  float d = length(n);
  float px = 1.0 / (uScale * R);
  float orb = 1.0 - smoothstep(1.0 - px, 1.0 + px, d);

  // Sail and wave: bend the footage along the bevelled edge.
  vec2 slope = vec2(
    map(q + vec2(5.0, 0.0)).g - map(q - vec2(5.0, 0.0)).g,
    map(q + vec2(0.0, 5.0)).g - map(q - vec2(0.0, 5.0)).g
  );
  float closed = 1.0 - uOpen;
  vec2 bend = vec2(slope.x, -slope.y) * 0.16;
  vec3 cloth = vec3(
    footage(vUv + bend * 1.15).r,
    footage(vUv + bend).g,
    footage(vUv + bend * 0.85).b
  );

  vec2 toLight = normalize(uLight - q + 0.001);
  float near = exp(-length(uLight - q) / 330.0);
  cloth += max(dot(-slope, toLight), 0.0) * (0.35 + 1.5 * near);
  cloth *= 0.92 + 0.5 * near;

  // The bright crease that folds across the wave in the logo.
  float fold = 488.0 + 44.0 * pow((q.y - 610.0) / 125.0, 2.0) + (uLight.x - 500.0) * 0.06;
  float crease = smoothstep(-190.0, 0.0, q.x - fold) * step(q.x, fold) * step(440.0, q.y);
  // Held back over bright footage, which would burn out to white.
  cloth += crease * crease * 0.42 * (1.0 - 0.8 * clamp(dot(cloth, vec3(0.33)), 0.0, 1.0));

  // Orb: a thick lens, clearing to plain footage as the camera goes through.
  vec2 lens = vec2(n.x, -n.y) * R * uScale / uRes;
  float curve = d * d * 0.55;
  vec2 at = vUv - lens * mix(0.55 - curve, 0.0, uOpen);
  vec2 fringe = lens * d * 0.05 * closed;
  vec3 glass = vec3(footage(at + fringe).r, footage(at).g, footage(at - fringe).b);
  float rim = smoothstep(0.72, 1.0, d);
  float facing = 0.5 + 0.5 * dot(normalize(n + 0.001), normalize(uLight - ORB + 0.001));
  glass *= 1.0 - rim * 0.55 * closed;
  glass += pow(rim, 3.0) * facing * facing * 0.9 * closed;

  // The dark room: footage spills out as light, strongest by the orb.
  vec3 spill = (footage(vec2(0.3, 0.5)) + footage(vec2(0.5, 0.35)) + footage(vec2(0.7, 0.55)) + footage(vec2(0.5, 0.75))) * 0.25;
  float halo = m.b * 0.55 + exp(-max(d - 1.0, 0.0) * 1.1) * 0.5;
  vec3 room = vec3(0.0196) + spill * halo * 0.5 + spill * near * 0.16;
  room += (fract(sin(dot(gl_FragCoord.xy + uTime, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.018;

  color = vec4(mix(mix(room, cloth, m.r), glass, orb), 1.0);
}`;

export function Hero() {
  const introDone = useIntroDone();
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const pausedByVisitor = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const sectionElement = section.current;
    const canvasElement = canvas.current;
    const videoElement = video.current;
    const frameElement = frame.current;
    if (!sectionElement || !canvasElement || !videoElement || !frameElement) return;

    const still = prefersStill();
    let renderer: Renderer;
    try {
      renderer = new Renderer({
        canvas: canvasElement,
        dpr: Math.min(window.devicePixelRatio, 1.75),
        webgl: 2,
      });
    } catch {
      return; // The still logo underneath stays.
    }
    const { gl } = renderer;
    if (!gl) return;
    // The library pins the canvas to a size of its own; hand that back to CSS.
    canvasElement.style.width = "";
    canvasElement.style.height = "";

    // Phones may drop the canvas in the background. The still logo takes over.
    let lost = false;
    const lose = () => {
      lost = true;
      canvasElement.style.opacity = "0";
    };
    canvasElement.addEventListener("webglcontextlost", lose);

    const map = new Texture(gl, { generateMipmaps: false, minFilter: gl.LINEAR, flipY: false });
    const footage = new Texture(gl, { generateMipmaps: false, minFilter: gl.LINEAR });
    const uniforms = {
      uMap: { value: map },
      uVideo: { value: footage },
      uRes: { value: [1, 1] },
      uVideoSize: { value: [1280, 720] },
      uCenter: { value: [500, 430] },
      uScale: { value: 1 },
      uLight: { value: [700, 100] },
      uOpen: { value: 0 },
      uTime: { value: 0 },
    };
    const mesh = new Mesh(gl, {
      geometry: new Triangle(gl),
      program: new Program(gl, { vertex: VERTEX, fragment: FRAGMENT, uniforms, depthTest: false }),
    });

    let mapReady = false;
    let footageReady = false;
    const load = (src: string, texture: Texture, onLoad: () => void) => {
      const image = new Image();
      image.onload = () => {
        // The film may have started before its poster arrived.
        if (texture.image) return;
        texture.image = image;
        onLoad();
      };
      image.src = src;
    };
    load("/reel/mark-map.webp", map, () => (mapReady = true));
    load("/reel/reel.jpg", footage, () => (footageReady = true));

    const pointer = { x: 0.35, y: -0.5 };
    const light = { ...pointer };
    let steered = false;
    const move = (event: PointerEvent) => {
      steered = true;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move);

    let shown = false;
    const frames = watchFrames(videoElement);
    const stop = runWhileVisible(
      sectionElement,
      (time, delta) => {
        const width = canvasElement.clientWidth;
        const height = canvasElement.clientHeight;
        if (renderer.width !== width || renderer.height !== height) {
          renderer.setSize(width, height);
          canvasElement.style.width = "";
          canvasElement.style.height = "";
        }

        const progress = still ? 0 : stickyProgress(sectionElement);
        if (!steered && !still) {
          pointer.x = Math.cos(time * 0.5) * 0.6;
          pointer.y = Math.sin(time * 0.7) * 0.5;
        }
        const ease = 1 - Math.exp(-delta * 5);
        light.x = lerp(light.x, pointer.x, ease);
        light.y = lerp(light.y, pointer.y, ease);

        // The mark's box in the page decides where the camera starts.
        const base = frameElement.offsetWidth / mark.width;
        const markY = height / 2 - frameElement.offsetTop;
        const reach = (Math.hypot(width, height) / 2) * 1.08;
        const zoom = clamp(progress / 0.62);
        const travel = smoothstep(0, 0.75, zoom);
        const scale = base * Math.pow(reach / (mark.orb.r * base), zoom * zoom);
        const sway = (1 - travel) * (still ? 0 : 14);
        uniforms.uCenter.value = [
          lerp(500, mark.orb.cx, travel) + light.x * sway,
          lerp(432.5 + markY / base, mark.orb.cy, travel) + light.y * sway,
        ];
        uniforms.uScale.value = scale * renderer.dpr;
        uniforms.uOpen.value = smoothstep(0.55, 1, zoom);
        uniforms.uLight.value = [
          uniforms.uCenter.value[0] + (light.x * width) / 2 / scale,
          uniforms.uCenter.value[1] + (light.y * height) / 2 / scale,
        ];
        uniforms.uRes.value = [width * renderer.dpr, height * renderer.dpr];
        uniforms.uTime.value = still ? 0 : time % 10;

        if (videoElement.readyState >= 2) {
          footage.image = videoElement;
          if (frames.take()) footage.needsUpdate = true;
          footageReady = true;
          uniforms.uVideoSize.value = [videoElement.videoWidth, videoElement.videoHeight];
        }

        if (title.current) {
          const out = smoothstep(0.02, 0.22, progress);
          title.current.style.opacity = String(1 - out);
          title.current.style.visibility = out === 1 ? "hidden" : "visible";
          title.current.style.translate = `0 ${out * 80}px`;
        }
        if (line.current && !still) {
          const amount = smoothstep(0.62, 0.9, progress);
          line.current.style.opacity = String(smoothstep(0.6, 0.72, progress));
          line.current.style.fontStretch = `${lerp(50, 135, amount)}%`;
        }

        if (lost || !mapReady || !footageReady) return;
        renderer.render({ scene: mesh });
        if (!shown) {
          shown = true;
          canvasElement.style.opacity = "1";
        }
      },
      (visible) => {
        if (!visible) videoElement.pause();
        // Browsers may refuse, e.g. to save power. The poster frame stays.
        else if (!still && !pausedByVisitor.current) videoElement.play().catch(() => {});
      },
    );

    return () => {
      stop();
      frames.stop();
      canvasElement.removeEventListener("webglcontextlost", lose);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  function togglePlay() {
    const element = video.current;
    if (!element) return;
    pausedByVisitor.current = !element.paused;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  }

  return (
    <section ref={section} aria-label="Aathryx Atelier" className="relative h-[340svh] motion-reduce:h-auto">
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:relative">
        <div ref={frame} className="hero-mark">
          <StillMark />
        </div>
        <canvas
          ref={canvas}
          aria-hidden
          className="absolute inset-0 size-full opacity-0 transition-opacity duration-500"
        />
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          width={1280}
          height={720}
          aria-hidden
          tabIndex={-1}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          // Safari hands WebGL the video at the size it has on the page, so it
          // keeps its full size here, unseen.
          className="pointer-events-none absolute top-0 left-0 h-[720px] w-[1280px] max-w-none opacity-0"
        >
          <source src="/reel/reel-small.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/reel/reel.mp4" type="video/mp4" />
        </video>

        <div
          ref={title}
          className="absolute inset-x-0 bottom-0 gutter pb-[max(1.5rem,env(safe-area-inset-bottom))] md:pb-10 short:pb-5"
        >
          <h1 className="mx-auto w-full max-w-[min(86vw,165svh,max(1100px,58vw))]">
            <Wordmark className="w-full" />
          </h1>
          <div
            className={`mt-7 flex items-end justify-between gap-4 pr-20 text-sm md:mt-10 md:pr-28 md:text-base short:mt-3 short:text-sm ${
              introDone ? "motion-safe:animate-rise" : "motion-safe:opacity-0"
            }`}
          >
            <p>
              An ad agency for things
              <br className="max-[350px]:hidden" /> worth looking at.
            </p>
            <button type="button" onClick={togglePlay} className="-m-3 p-3 whitespace-nowrap text-muted hover:text-bone">
              {paused ? "Play reel" : "Pause reel"}
            </button>
          </div>
        </div>

        <div
          ref={line}
          className="headline pointer-events-none absolute inset-0 grid place-content-center px-5 text-center text-[clamp(min(2.75rem,12.8vw),min(10.5vw,26svh),11.9rem)] text-white text-shadow-[0_2px_60px_rgb(0_0_0/0.55)] motion-safe:opacity-0 motion-reduce:hidden"
        >
          <p>
            Attention
            <br />
            is a light.
          </p>
        </div>
      </div>
      <p className="headline hidden px-5 py-32 text-center text-[clamp(min(2.75rem,12.8vw),min(10vw,26svh),10.6rem)] motion-reduce:block">
        Attention is a light.
      </p>
    </section>
  );
}

/** Shown until the canvas is ready, and wherever WebGL is not available. */
function StillMark() {
  return (
    <svg viewBox={`0 0 ${mark.width} ${mark.height}`} aria-hidden className="size-full">
      <clipPath id="still-mark">
        <path d={mark.sail} />
        <path d={mark.wave} />
        <circle {...mark.orb} />
      </clipPath>
      <g clipPath="url(#still-mark)">
        <rect width="1000" height="865" fill="#fff" />
        <image
          href="/reel/reel.jpg"
          width="1000"
          height="865"
          preserveAspectRatio="xMidYMid slice"
        />
      </g>
    </svg>
  );
}

"use client";

import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from "ogl";
import { useEffect, useRef, useState } from "react";
import { FilmViewer } from "@/components/film-viewer";
import { scrollPage } from "@/components/smooth-scroll";
import { filmLoop, filmPoster, films, filmSize } from "@/data/films";
import { clamp, lerp, prefersStill, runWhileVisible, stickyProgress, watchFrames } from "@/lib/motion";
import { useNear } from "@/lib/use-near";

const VERTEX = /* glsl */ `#version 300 es
in vec3 position;
in vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform vec2 uSize;
uniform float uOffset;
uniform float uHalf;    // half the visible width
uniform float uSpeed;
uniform float uTime;
out vec2 vUv;
out float vFar;

// The film runs along the wave of the logo: up over a crest on the left, flat
// and square to the eye in the middle, down through a trough on the right,
// thinning to a point at both ends.
void main() {
  vUv = uv;
  float x = uOffset + position.x * uSize.x;
  float t = x / uHalf;
  float far = smoothstep(0.3, 1.15, abs(t));
  float taper = mix(1.0, 0.12, smoothstep(0.5, 1.75, abs(t)));
  float y = position.y * uSize.y * taper;
  float turn = far * clamp(t, -1.6, 1.6) * 0.85 + uSpeed * 0.25;
  vec3 p = vec3(
    x + y * uSpeed * 0.35,
    y * cos(turn) - sin(t * 2.1) * 0.42 * far + sin(t * 3.0 + uTime * 0.8) * 0.02 * far,
    y * sin(turn) - far * abs(t) * 0.5
  );
  vFar = far;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const FRAGMENT = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform float uReady;
uniform vec3 uTint;
in vec2 vUv;
in float vFar;
out vec4 color;
void main() {
  vec3 image = mix(uTint * 0.15, texture(uImage, vUv).rgb, uReady);
  float grey = dot(image, vec3(0.3, 0.59, 0.11));
  image = mix(image, mix(vec3(grey), uTint * grey, 0.6), vFar * 0.75);
  color = vec4(image * mix(1.0, 0.5, vFar), 1.0);
}`;

const GAP = 0.035;
const LAST = films.length - 1;
const toRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export function Campaigns() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const reels = useRef<HTMLDivElement>(null);
  const layout = useRef<{ widths: number[]; centers: number[]; half: number; shift: number } | null>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<number | null>(null);
  const near = useNear(section);

  // The film in the middle sets the colour of the light on the page.
  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.style.setProperty("--light", films[active].light);
        else root.style.removeProperty("--light");
      },
      { rootMargin: "-45% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--light");
    };
  }, [active]);

  useEffect(() => {
    const sectionElement = section.current;
    const canvasElement = canvas.current;
    const captionElement = caption.current;
    const reelsElement = reels.current;
    if (!near || !sectionElement || !canvasElement || !captionElement || !reelsElement) return;

    const still = prefersStill();
    let renderer: Renderer;
    try {
      renderer = new Renderer({
        canvas: canvasElement,
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio, 1.75),
        webgl: 2,
      });
    } catch {
      stage.current?.setAttribute("data-flat", "");
      return;
    }
    const { gl } = renderer;
    // The library pins the canvas to a size of its own; hand that back to CSS.
    canvasElement.style.width = "";
    canvasElement.style.height = "";

    // Phones may drop the canvas in the background. The posters take over.
    const lose = () => {
      stage.current?.setAttribute("data-flat", "");
      canvasElement.style.visibility = "hidden";
    };
    canvasElement.addEventListener("webglcontextlost", lose);

    const camera = new Camera(gl, { fov: 28 });
    camera.position.z = 1 / Math.tan((14 * Math.PI) / 180); // 2 units tall
    const scene = new Transform();
    const strip = new Transform();
    strip.setParent(scene);
    const geometry = new Plane(gl, { widthSegments: 48, heightSegments: 8 });

    const items = films.map((film, index) => {
      const texture = new Texture(gl, { generateMipmaps: false, minFilter: gl.LINEAR });
      const uniforms = {
        uImage: { value: texture },
        uReady: { value: 0 },
        uTint: { value: toRgb(film.light) },
        uSize: { value: [1, 1] },
        uOffset: { value: 0 },
        uHalf: { value: 1 },
        uSpeed: { value: 0 },
        uTime: { value: 0 },
      };
      const mesh = new Mesh(gl, {
        geometry,
        program: new Program(gl, { vertex: VERTEX, fragment: FRAGMENT, uniforms, cullFace: false }),
        frustumCulled: false,
      });
      mesh.setParent(strip);
      return { film, index, texture, uniforms, mesh, video: null as HTMLVideoElement | null, frames: null as ReturnType<typeof watchFrames> | null, asked: false };
    });

    const place = () => {
      const width = canvasElement.clientWidth;
      const height = canvasElement.clientHeight;
      renderer.setSize(width, height);
      canvasElement.style.width = "";
      canvasElement.style.height = "";
      camera.perspective({ aspect: width / height });
      const half = width / height;

      // The film sits in the room above the title. On a phone held sideways
      // there is none, so it moves to the right and the title keeps the left.
      const beside = window.matchMedia("(max-height: 31rem) and (orientation: landscape)").matches;
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const line = parseFloat(getComputedStyle(captionElement.querySelector(".headline")!).lineHeight);
      const title = captionElement.getBoundingClientRect().bottom - canvasElement.getBoundingClientRect().top;
      const top = (beside ? 3.5 : 4.5) * rem;
      // Titles run to two lines on a narrow screen.
      const bottom = beside ? height - 1.5 * rem : title - line * (width < 768 ? 2 : 1) - 2.5 * rem;
      const boxWidth = half * 2 * (beside ? 0.45 : half > 1 ? 0.56 : 0.84);
      const boxHeight = clamp(((bottom - top) / height) * 2, 0.6, beside ? 1.4 : 1.12);
      const shift = beside ? half * 0.38 : 0;
      strip.position.x = shift;
      strip.position.y = 1 - (top + bottom) / height;

      const widths = items.map(({ film, uniforms }) => {
        const size = filmSize(film);
        const fit = Math.min(boxWidth / size.width, boxHeight / size.height);
        uniforms.uSize.value = [size.width * fit, size.height * fit];
        uniforms.uHalf.value = Math.max(half, 0.8);
        return size.width * fit;
      });
      let edge = 0;
      const centers = widths.map((itemWidth) => {
        const center = edge + itemWidth / 2;
        edge += itemWidth + GAP;
        return center;
      });
      layout.current = { widths, centers, half, shift };
    };
    const resize = new ResizeObserver(place);
    resize.observe(canvasElement);
    place();

    const pointer = { x: 0, y: 0 };
    const move = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move);

    let at = stickyProgress(sectionElement) * LAST;
    let speed = 0;
    let shown = -1;

    const loadPoster = (item: (typeof items)[number]) => {
      item.asked = true;
      const image = new Image();
      image.onload = () => {
        if (item.uniforms.uReady.value) return;
        item.texture.image = image;
        item.uniforms.uReady.value = 1;
      };
      image.src = filmPoster(item.film);
    };

    const stop = runWhileVisible(
      sectionElement,
      (time, delta) => {
        const { centers } = layout.current!;
        const target = stickyProgress(sectionElement) * LAST;
        const before = at;
        at = still ? Math.round(target) : lerp(at, target, 1 - Math.exp(-delta * 7));
        speed = lerp(speed, clamp((at - before) / Math.max(delta, 0.001) / 6, -1, 1), 0.15);

        // Rest squarely on a film for a while, then move quickly to the next.
        const from = Math.min(Math.floor(at), LAST - 1);
        const between = at - from;
        const eased = between < 0.5 ? 4 * between ** 3 : 1 - (-2 * between + 2) ** 3 / 2;
        const position = lerp(centers[from], centers[from + 1], eased);

        const current = clamp(Math.round(at), 0, LAST);
        if (current !== shown) {
          shown = current;
          setActive(current);
        }

        if (!still) {
          strip.rotation.y = lerp(strip.rotation.y, pointer.x * 0.07, 0.06);
          strip.rotation.x = lerp(strip.rotation.x, pointer.y * 0.05, 0.06);
        }

        for (const item of items) {
          const distance = Math.abs(item.index - current);
          if (!item.asked && distance <= 4) loadPoster(item);

          // Only the film in the middle runs; its neighbours hold their frame.
          if (!still && distance === 0 && !item.video) {
            const video = document.createElement("video");
            const { width, height } = filmSize(item.film);
            Object.assign(video, { muted: true, loop: true, playsInline: true, src: filmLoop(item.film), width, height });
            // Safari only hands frames to WebGL from a video that is on the page.
            reelsElement.append(video);
            item.video = video;
            item.frames = watchFrames(video);
          }
          if (item.video) {
            if (distance === 0 && item.video.paused) item.video.play().catch(() => {});
            if (distance !== 0 && !item.video.paused) item.video.pause();
            if (item.video.readyState >= 2 && !item.video.paused) {
              item.texture.image = item.video;
              if (item.frames?.take()) item.texture.needsUpdate = true;
              item.uniforms.uReady.value = 1;
            }
          }
          item.uniforms.uOffset.value = centers[item.index] - position;
          item.uniforms.uSpeed.value = speed;
          item.uniforms.uTime.value = still ? 0 : time % 1000;
          item.mesh.visible = distance <= 5;
        }
        renderer.render({ scene, camera });
      },
      (visible) => {
        if (!visible) for (const { video } of items) video?.pause();
      },
    );

    return () => {
      stop();
      resize.disconnect();
      canvasElement.removeEventListener("webglcontextlost", lose);
      window.removeEventListener("pointermove", move);
      for (const { video, frames } of items) {
        frames?.stop();
        video?.pause();
        video?.remove();
      }
    };
  }, [near]);

  /** Page position at which a film sits in the middle. */
  function scrollFor(index: number) {
    const element = section.current!;
    const travel = element.offsetHeight - window.innerHeight;
    return element.getBoundingClientRect().top + window.scrollY + (index / LAST) * travel;
  }

  // Dragging the film sideways moves the page, so there is only one position.
  const drag = useRef<{ x: number; start: number; from: number; moved: boolean } | null>(null);

  function release(event: React.PointerEvent) {
    const gesture = drag.current;
    drag.current = null;
    if (!gesture) return;
    if (gesture.moved) {
      // A short pull is enough to turn to the next film.
      const position = stickyProgress(section.current!) * LAST;
      const pulled = position - gesture.from;
      const next = Math.abs(pulled) < 0.12 ? gesture.from : pulled > 0 ? Math.ceil(position) : Math.floor(position);
      scrollPage(scrollFor(clamp(next, 0, LAST)));
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const plan = layout.current;
    if (!plan) return setPlaying(active);
    const x = (((event.clientX - box.left) / box.width) * 2 - 1) * plan.half - plan.shift + plan.centers[active];
    const hit = plan.centers.findIndex((center, i) => Math.abs(x - center) <= plan.widths[i] / 2 + GAP);
    if (hit === active) setPlaying(active);
    else if (hit !== -1) scrollPage(scrollFor(hit));
  }

  const film = films[active];

  return (
    <section
      ref={section}
      id="work"
      aria-labelledby="work-title"
      className="relative"
      style={{ height: `${100 + LAST * 55}svh` }}
    >
      <div
        ref={stage}
        className="group/stage sticky top-0 h-svh overflow-hidden bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,color-mix(in_srgb,var(--light)_20%,transparent),transparent)]"
      >
        <h2 id="work-title" className="sr-only">
          Campaigns
        </h2>
        <div ref={reels} aria-hidden className="pointer-events-none absolute top-0 left-0 opacity-0 *:absolute *:max-w-none" />
        <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
        {/* Stands in for the wave where WebGL is not available. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- already sized for this slot */}
        <img
          src={filmPoster(film)}
          alt=""
          loading="lazy"
          {...filmSize(film)}
          className="absolute inset-x-0 top-[12svh] mx-auto hidden h-[50svh] w-auto max-w-[90vw] object-contain group-data-flat/stage:block short:left-[46vw] short:h-[64svh] short:max-w-[42vw]"
        />
        <div
          data-cursor="Play"
          className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
          onPointerDown={(event) => {
            drag.current = { x: event.clientX, start: window.scrollY, from: active, moved: false };
          }}
          onPointerMove={(event) => {
            const gesture = drag.current;
            if (!gesture) return;
            const distance = gesture.x - event.clientX;
            if (!gesture.moved && Math.abs(distance) < 8) return;
            if (!gesture.moved) event.currentTarget.setPointerCapture(event.pointerId);
            gesture.moved = true;
            const reach = (window.innerHeight * 0.55 * 2.2) / window.innerWidth;
            scrollPage(
              clamp(gesture.start + distance * reach, scrollFor(0), scrollFor(LAST)),
              { immediate: true },
            );
          }}
          onPointerUp={release}
          onPointerCancel={() => (drag.current = null)}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-24 gutter md:bottom-9 short:bottom-5">
          <div ref={caption} className="md:max-w-[70vw] short:max-w-[42vw]">
            <div key={film.slug} className="flex flex-col gap-2">
              <p className="text-sm text-(--light) motion-safe:animate-fade">{film.kind}</p>
              <p className="headline text-[clamp(min(2.375rem,9.4vw),7.2vw,7.75rem)] short:text-[4vw] motion-safe:animate-widen">
                {film.title}
              </p>
            </div>
          </div>
          <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-x-6 gap-y-1 short:mt-3 short:max-w-[42vw]">
            <button
              type="button"
              onClick={() => setPlaying(active)}
              className="min-h-11 rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-(--light)"
            >
              Play with sound
            </button>
            <ul className="flex basis-full md:max-w-90 md:flex-1 short:max-w-none short:flex-none short:basis-full" aria-label="All campaigns">
              {films.map(({ slug, title }, index) => (
                <li key={slug} className="flex-1">
                  <button
                    type="button"
                    aria-label={title}
                    aria-current={index === active}
                    onClick={() => scrollPage(scrollFor(index))}
                    className="group grid h-11 w-full items-center"
                  >
                    <span className="block h-0.5 bg-bone/25 transition-[background-color,scale] duration-300 group-hover:bg-bone group-aria-current:scale-y-250 group-aria-current:bg-(--light)" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <FilmViewer films={films} index={playing} onIndexChange={setPlaying} />
    </section>
  );
}

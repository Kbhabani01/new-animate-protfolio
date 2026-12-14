import React, { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AVAILABLE_IMAGE_PATHS, PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

type Point = { x: number; y: number };
type FilmGeometry = { width: number; height: number; curve: THREE.CatmullRomCurve3 };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const filmWidthFor = (viewportWidth: number) => Math.min(85, Math.max(40, viewportWidth * 0.045));

const createContactSheet = (onReady: (texture: THREE.CanvasTexture) => void) => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 2480;
  const context = canvas.getContext('2d');
  if (!context) return;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const frameHeight = 188;
  const frameGap = 18;
  const frameTop = 24;
  const frameLeft = 58;
  const frameWidth = 396;
  const cropColours = ['#403a77', '#8a5a42', '#334f4a', '#a86b39', '#454c70', '#6b4b56'];

  context.fillStyle = '#171513';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#29251f';
  context.fillRect(28, 0, 456, canvas.height);
  context.strokeStyle = '#51493d';
  context.lineWidth = 2;
  context.strokeRect(32, 0, 448, canvas.height);
  for (let index = 0; index < 12; index += 1) {
    const y = frameTop + index * (frameHeight + frameGap);
    context.fillStyle = '#0c0b0a';
    context.fillRect(frameLeft, y, frameWidth, frameHeight);
    context.fillStyle = cropColours[index % cropColours.length];
    context.fillRect(frameLeft + 5, y + 5, frameWidth - 10, frameHeight - 10);
    context.fillStyle = '#f4ede1';
    context.font = '700 13px ui-monospace, monospace';
    context.fillText(PROJECTS[index % PROJECTS.length].title.slice(0, 22).toUpperCase(), frameLeft + 18, y + frameHeight - 22);
    context.font = '11px ui-monospace, monospace';
    context.fillText(String(index + 1).padStart(2, '0'), frameLeft + frameWidth - 32, y + frameHeight - 22);
  }
  for (let y = 18; y < canvas.height; y += 30) {
    context.fillStyle = '#eee6d8';
    context.fillRect(9, y, 24, 13);
    context.fillRect(canvas.width - 33, y, 24, 13);
  }
  context.globalAlpha = 0.09;
  context.fillStyle = '#fff8e9';
  for (let index = 0; index < 900; index += 1) context.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1, 1);
  context.globalAlpha = 1;
  texture.needsUpdate = true;
  onReady(texture);

  PROJECTS.slice(0, 6).forEach((project, projectIndex) => {
    if (!AVAILABLE_IMAGE_PATHS.has(project.image)) return;
    const image = new Image();
    image.onload = () => {
      for (let frameIndex = projectIndex; frameIndex < 12; frameIndex += 6) {
        const y = frameTop + frameIndex * (frameHeight + frameGap);
        context.save();
        context.beginPath();
        context.rect(frameLeft + 5, y + 5, frameWidth - 10, frameHeight - 10);
        context.clip();
        const scale = Math.max((frameWidth - 10) / image.width, (frameHeight - 10) / image.height);
        const drawWidth = image.width * scale;
        const drawHeight = image.height * scale;
        context.drawImage(image, frameLeft + (frameWidth - drawWidth) / 2, y + (frameHeight - drawHeight) / 2, drawWidth, drawHeight);
        context.restore();
        context.fillStyle = '#f4ede1';
        context.font = '700 13px ui-monospace, monospace';
        context.fillText(PROJECTS[frameIndex % PROJECTS.length].title.slice(0, 22).toUpperCase(), frameLeft + 18, y + frameHeight - 22);
      }
      texture.needsUpdate = true;
    };
    image.src = project.image;
  });
};

const buildRibbonGeometry = (geometry: FilmGeometry, width: number, segments = 520) => {
  const positions = new Float32Array((segments + 1) * 2 * 3);
  const uvs = new Float32Array((segments + 1) * 2 * 2);
  const indices: number[] = [];
  for (let index = 0; index <= segments; index += 1) {
    const t = index / segments;
    const point = geometry.curve.getPointAt(t);
    const tangent = geometry.curve.getTangentAt(t);
    const normal = new THREE.Vector3(-tangent.y, tangent.x, 0).normalize();
    const left = point.clone().addScaledVector(normal, width / 2);
    const right = point.clone().addScaledVector(normal, -width / 2);
    const offset = index * 6;
    positions[offset] = left.x;
    positions[offset + 1] = left.y;
    positions[offset + 3] = right.x;
    positions[offset + 4] = right.y;
    const uvOffset = index * 4;
    uvs[uvOffset + 1] = t;
    uvs[uvOffset + 2] = 1;
    uvs[uvOffset + 3] = t;
    if (index < segments) {
      const vertex = index * 2;
      indices.push(vertex, vertex + 1, vertex + 2, vertex + 1, vertex + 3, vertex + 2);
    }
  }
  const buffer = new THREE.BufferGeometry();
  buffer.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  buffer.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  buffer.setIndex(indices);
  buffer.computeBoundingSphere();
  return buffer;
};

/** A transparent WebGL canvas containing one continuous photographic ribbon mesh. */
export const CassetteFilmstripController: React.FC = () => {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -100, 100);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      host.dataset.webglFallback = 'true';
      const fallback = document.createElement('canvas');
      fallback.className = 'webgl-filmstrip-canvas webgl-filmstrip-fallback';
      fallback.setAttribute('aria-hidden', 'true');
      host.appendChild(fallback);
      const context = fallback.getContext('2d');
      const drawFallback = () => {
        const width = window.innerWidth;
        const height = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        const origin = document.querySelector<HTMLElement>('.cassette-film-origin')?.getBoundingClientRect();
        const story = document.querySelector<HTMLElement>('#story')?.getBoundingClientRect();
        if (!context || !origin || !story) return;
        const scale = Math.min(window.devicePixelRatio || 1, 1.5);
        fallback.width = width * scale;
        fallback.height = height * scale;
        fallback.style.width = `${width}px`;
        fallback.style.height = `${height}px`;
        context.setTransform(scale, 0, 0, scale, 0, 0);
        context.clearRect(0, 0, width, height);
        context.strokeStyle = '#211b16';
        context.lineWidth = filmWidthFor(width);
        context.lineCap = 'butt';
        context.beginPath();
        context.moveTo(origin.left + origin.width / 2, origin.top + origin.height / 2 + window.scrollY);
        context.bezierCurveTo(width * .2, story.top + window.scrollY - 140, width * .9, story.top + window.scrollY + 160, width * .55, story.top + window.scrollY + 500);
        context.stroke();
      };
      drawFallback();
      window.addEventListener('resize', drawFallback);
      return () => { window.removeEventListener('resize', drawFallback); fallback.remove(); };
    }
    camera.position.z = 10;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = 'webgl-filmstrip-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.appendChild(renderer.domElement);

    const filmMaterial = new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false });
    const magneticMaterial = new THREE.MeshBasicMaterial({ color: 0x39251a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
    const filmMesh = new THREE.Mesh(new THREE.BufferGeometry(), filmMaterial);
    const magneticMesh = new THREE.Mesh(new THREE.BufferGeometry(), magneticMaterial);
    scene.add(magneticMesh, filmMesh);

    let filmGeometry: FilmGeometry | null = null;
    let progress = { value: 0 };
    let timeline: gsap.core.Timeline | undefined;
    let frameId = 0;

    createContactSheet((texture) => {
      filmMaterial.map = texture;
      filmMaterial.needsUpdate = true;
    });

    const measure = () => {
      const origin = document.querySelector<HTMLElement>('.cassette-film-origin');
      const story = document.querySelector<HTMLElement>('#story');
      const beyond = document.querySelector<HTMLElement>('#beyond');
      if (!origin || !story) return;
      const width = window.innerWidth;
      const height = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      const originBox = origin.getBoundingClientRect();
      const storyBox = story.getBoundingClientRect();
      const beyondBox = beyond?.getBoundingClientRect();
      const sx = originBox.left + originBox.width / 2;
      const sy = originBox.top + originBox.height / 2 + window.scrollY;
      const storyY = storyBox.top + window.scrollY;
      const points: Point[] = [
        { x: sx, y: height - sy },
        { x: sx + width * 0.07, y: height - (sy + 150) },
        { x: width * 0.32, y: height - (storyY - 40) },
        { x: width * 0.78, y: height - (storyY + 280) },
        { x: width * 0.60, y: height - (storyY + 620) },
        { x: width * 0.24, y: height - (storyY + 760) },
        { x: width * 0.32, y: height - (storyY + 980) },
        { x: width * 0.82, y: height - ((beyondBox?.top ?? storyBox.bottom) + window.scrollY + 120) },
      ];
      filmGeometry = { width, height, curve: new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(point.x, point.y, 0)), false, 'centripetal', 0.5) };
      camera.left = 0;
      camera.right = width;
      camera.top = height;
      camera.bottom = 0;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      filmMesh.geometry.dispose();
      magneticMesh.geometry.dispose();
      filmMesh.geometry = buildRibbonGeometry(filmGeometry, filmWidthFor(width));
      magneticMesh.geometry = buildRibbonGeometry(filmGeometry, 7);
    };

    const renderProgress = (rawProgress: number) => {
      const activated = document.querySelector('.hero-pencil')?.getAttribute('aria-pressed') === 'true';
      const value = activated ? clamp01(rawProgress) : 0;
      const tapeProgress = clamp01((value - 0.12) / 0.28);
      const filmProgress = clamp01((value - 0.28) / 0.58);
      const segments = 520;
      filmMesh.geometry.setDrawRange(0, Math.floor(segments * 6 * filmProgress));
      magneticMesh.geometry.setDrawRange(0, Math.floor(segments * 6 * tapeProgress));
      magneticMaterial.opacity = tapeProgress * (1 - filmProgress);
      filmMaterial.opacity = filmProgress;
      document.querySelectorAll<SVGElement>('.hero-reel').forEach((reel) => {
        reel.style.transformOrigin = '50% 50%';
        reel.style.transform = `rotate(${tapeProgress * 720}deg)`;
      });
      document.documentElement.style.setProperty('--cassette-unwind-progress', String(value));
    };

    const setup = () => {
      measure();
      timeline?.kill();
      if (reducedMotion) {
        renderProgress(1);
        return;
      }
      const story = document.querySelector<HTMLElement>('#story');
      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: () => `+=${Math.max(window.innerHeight * 2.8, story?.offsetTop ?? window.innerHeight * 3)}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progress.value = self.progress;
            renderProgress(self.progress);
          },
        },
      });
      timeline.to(progress, { value: 1, duration: 1, ease: 'none' });
      renderProgress(0);
    };

    const pencilObserver = new MutationObserver(() => renderProgress(progress.value));
    const pencil = document.querySelector('.hero-pencil');
    if (pencil) pencilObserver.observe(pencil, { attributes: true, attributeFilter: ['aria-pressed'] });
    setup();
    const resizeObserver = new ResizeObserver(() => {
      measure();
      ScrollTrigger.refresh();
      renderProgress(progress.value);
    });
    resizeObserver.observe(document.body);
    window.addEventListener('resize', measure);

    const animate = () => {
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      pencilObserver.disconnect();
      window.removeEventListener('resize', measure);
      timeline?.kill();
      filmMesh.geometry.dispose();
      magneticMesh.geometry.dispose();
      filmMaterial.dispose();
      magneticMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="webgl-filmstrip-layer" aria-hidden="true" />;
};

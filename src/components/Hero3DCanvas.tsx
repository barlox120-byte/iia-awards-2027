import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  buildAwardPlaqueGroup,
  buildCrownStarEmblemGroup,
  buildStarHaloGroup,
  buildTrophyGroup,
  createHeroMaterials,
  detectSoftwareGl,
} from '../three/heroModels';

interface Hero3DFloatingLayerProps {
  className?: string;
}

function disposeGroupGeometries(root: THREE.Object3D) {
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      (obj as THREE.Mesh).geometry.dispose();
    }
  });
}

function setupStudioLights(scene: THREE.Scene) {
  // Refined gala lighting rig: warm champagne key + deep emerald ambient balance + crisp white rim
  const hemi = new THREE.HemisphereLight('#FFFBF0', '#045E21', 0.92);
  scene.add(hemi);

  const key = new THREE.DirectionalLight('#FFF0C2', 2.75);
  key.position.set(4.5, 6.5, 5.8);
  scene.add(key);

  const fill = new THREE.DirectionalLight('#B8F0C8', 0.92);
  fill.position.set(-5.2, 2.2, 4.2);
  scene.add(fill);

  const rim = new THREE.DirectionalLight('#FFFFFF', 1.65);
  rim.position.set(0.4, 4.8, -5.0);
  scene.add(rim);
}

/**
 * Static, full-hero transparent WebGL layer rendering the 3 royal-blue & gold 3D gala awards objects:
 * Trophy Cup (left), Faceted Gold Star in Royal Halo (top-right), and Crystal Award Plaque (mid-right).
 * Strictly static (renders on mount and resize only — zero motion, zero mouse parallax).
 */
export const Hero3DFloatingLayer: React.FC<Hero3DFloatingLayerProps> = ({
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    setupStudioLights(scene);

    const frustumH = 10;
    const aspect = width / height;
    const camera = new THREE.OrthographicCamera(
      (-frustumH * aspect) / 2,
      (frustumH * aspect) / 2,
      frustumH / 2,
      -frustumH / 2,
      0.1,
      50
    );
    camera.position.set(0, 0, 12);

    const mats = createHeroMaterials(isSoftwareGl);

    const trophy = buildTrophyGroup(mats);
    const starHalo = buildStarHaloGroup(mats);
    const plaque = buildAwardPlaqueGroup(mats);

    // Sculpted static presentation angles
    trophy.rotation.set(0.14, 0.34, 0.10);
    starHalo.rotation.set(0.18, -0.26, -0.14);
    plaque.rotation.set(-0.08, -0.32, 0.10);

    scene.add(trophy, starHalo, plaque);

    const layoutObjects = (w: number, h: number) => {
      const a = w / Math.max(1, h);
      const halfW = (frustumH * a) / 2;
      const halfH = frustumH / 2;

      camera.left = -halfW;
      camera.right = halfW;
      camera.top = halfH;
      camera.bottom = -halfH;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const s = w < 920 ? 0.56 : w < 1180 ? 0.72 : w < 1360 ? 0.86 : 1.0;

      trophy.scale.setScalar(s * 0.92);
      starHalo.scale.setScalar(s * 0.72);
      plaque.scale.setScalar(s * 0.88);

      trophy.position.set(
        -Math.min(Math.max(halfW - 1.5 * s, 3.65), 6.25),
        w < 1180 ? halfH * 0.04 : halfH * 0.12,
        0
      );
      starHalo.position.set(
        Math.min(Math.max(halfW * 0.74, 3.8), 5.25),
        w < 1180 ? halfH * 0.44 : halfH * 0.58,
        0.4
      );
      plaque.position.set(
        Math.min(Math.max(halfW - 1.55 * s, 3.75), 5.5),
        w < 1180 ? -halfH * 0.05 : halfH * 0.03,
        0.2
      );
    };

    layoutObjects(width, height);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (renderDirty) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width < 1 || rect.height < 1) return;
      layoutObjects(rect.width, rect.height);
      requestRender();
    });
    ro.observe(container);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      disposeGroupGeometries(trophy);
      disposeGroupGeometries(starHalo);
      disposeGroupGeometries(plaque);
      mats.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
};

interface CrownEmblem3DCanvasProps {
  className?: string;
}

/**
 * Static inline 3D brushed-gold star emblem sitting between "Awards" and "2027".
 */
export const CrownEmblem3DCanvas: React.FC<CrownEmblem3DCanvasProps> = ({
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    setupStudioLights(scene);

    const camera = new THREE.PerspectiveCamera(26, width / height, 0.1, 30);
    camera.position.set(0, 0.15, 4.1);
    camera.lookAt(0, 0, 0);

    const mats = createHeroMaterials(isSoftwareGl);
    const emblem = buildCrownStarEmblemGroup(mats);
    emblem.rotation.set(0.14, 0.18, 0);
    scene.add(emblem);

    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (renderDirty) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width < 1 || rect.height < 1) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height);
      requestRender();
    });
    ro.observe(container);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      disposeGroupGeometries(emblem);
      mats.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <span
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none inline-block align-middle ${className}`}
    />
  );
};

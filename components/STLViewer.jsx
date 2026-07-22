import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { AsciiEffect } from 'three/examples/jsm/effects/AsciiEffect.js';

const STLViewer = ({ url }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;

    // Size everything to the CONTAINER, not the window. The old code rendered the
    // ASCII effect at full window size with the window's aspect ratio, so on a
    // phone the logo was (a) distorted by the tall/narrow portrait aspect and
    // (b) clipped, because the effect was 100vh tall inside a much shorter banner.
    // Measuring the container gives the logo the right aspect and lets it fill —
    // and stay centered — at any size or orientation.
    const size = () => ({
      w: Math.max(1, mount.clientWidth),
      h: Math.max(1, mount.clientHeight),
    });
    let { w, h } = size();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const FOV = 75;
    const MODEL_SIZE = 15; // the mesh is scaled to ~15 units below
    const FILL = 0.7; // logo fills ~70% of the tighter axis, at any aspect
    const camera = new THREE.PerspectiveCamera(FOV, w / h, 0.1, 1000);

    // Pull the camera back just enough that the logo fills the SAME fraction of
    // the frame regardless of shape. Vertical FOV alone made the logo tiny on a
    // wide-short landscape banner and near edge-to-edge on the tall desktop
    // column; fitting to the tighter axis keeps it consistent everywhere.
    const fitCamera = () => {
      const aspect = w / h;
      const halfFov = (FOV / 2) * (Math.PI / 180);
      let visibleHeight = MODEL_SIZE / FILL; // enough for a vertical fit
      if (aspect < 1) visibleHeight /= aspect; // width is tighter → zoom out more
      const dist = visibleHeight / (2 * Math.tan(halfFov));
      camera.aspect = aspect;
      camera.position.set(0, -dist, 0);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    fitCamera();

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);

    const effect = new AsciiEffect(renderer, ' .-+', { invert: true });
    effect.setSize(w, h);
    effect.domElement.style.color = '#aaaaaa';
    effect.domElement.style.backgroundColor = '#111111';
    effect.domElement.style.fontFamily = 'monospace';
    effect.domElement.style.fontSize = '12px';
    effect.domElement.style.lineHeight = '12px';
    effect.domElement.style.letterSpacing = '0px';
    mount.appendChild(effect.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    const controls = new OrbitControls(camera, effect.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableRotate = false;
    controls.dampingFactor = 0.05;

    let mesh = null;
    let raf = null;
    const loader = new STLLoader();
    loader.load(
      url,
      (geometry) => {
        const material = new THREE.MeshPhongMaterial({
          color: 0xcccccc,
          specular: 0x111111,
          shininess: 200,
        });
        mesh = new THREE.Mesh(geometry, material);

        // Center the model at the origin. The camera looks at the origin, so with
        // the effect sized to the container the logo is automatically centered in
        // the frame at every aspect ratio — no per-viewport x nudge needed (the
        // old -9 offset is what shoved it off the left edge on phones).
        geometry.computeBoundingBox();
        const boundingBox = geometry.boundingBox;
        const center = new THREE.Vector3();
        boundingBox.getCenter(center);
        mesh.position.sub(center);

        const maxDim = Math.max(
          boundingBox.max.x - boundingBox.min.x,
          boundingBox.max.y - boundingBox.min.y,
          boundingBox.max.z - boundingBox.min.z
        );
        const scale = 15 / maxDim;
        mesh.scale.set(scale, scale, scale);
        scene.add(mesh);

        const animate = () => {
          raf = requestAnimationFrame(animate);
          mesh.rotation.z += 0.002;
          controls.update();
          effect.render(scene, camera);
        };
        animate();
      },
      undefined,
      (error) => {
        console.error('Error loading STL:', error);
      }
    );

    // Re-fit to the container whenever it changes size — orientation flips, the
    // 960px layout breakpoint, browser resize. ResizeObserver catches container
    // resizes a window 'resize' listener would miss (e.g. the media-query flip
    // from banner to full-height doesn't fire a window resize).
    const handleResize = () => {
      ({ w, h } = size());
      renderer.setSize(w, h);
      effect.setSize(w, h);
      fitCamera(); // re-fit for the new aspect (orientation flip, layout change)
    };
    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    if (ro) ro.observe(mount);
    window.addEventListener('resize', handleResize);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', handleResize);
      mount?.removeChild(effect.domElement);
      effect.domElement.remove();
      renderer.dispose();
    };
  }, [url]);

  // Height is class-driven (see .stl-viewer in globals.css): full-height on
  // desktop, a shorter banner on mobile so the title/description sit above the fold.
  return <div ref={mountRef} className="stl-viewer" />;
};

export default STLViewer;

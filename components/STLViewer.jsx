import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { AsciiEffect } from 'three/examples/jsm/effects/AsciiEffect.js';

const STLViewer = ({ url }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, -22, 0); // Adjusted camera position to better see axes
    camera.lookAt(0, 0, 0);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // ASCII effect setup with more characters for better detail
    const effect = new AsciiEffect(renderer, ' .-+', { invert: true });
    effect.setSize(window.innerWidth, window.innerHeight);
    effect.domElement.style.color = '#aaaaaa';
    effect.domElement.style.backgroundColor = '#111111';
    effect.domElement.style.fontFamily = 'monospace';
    effect.domElement.style.fontSize = '12px';
    effect.domElement.style.lineHeight = '12px';
    effect.domElement.style.letterSpacing = '0px';
    mountRef.current.appendChild(effect.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Increased intensity
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7);
    directionalLight.position.set(1, 1, 1); // Adjusted light position
    scene.add(directionalLight);

    // Add OrbitControls
    const controls = new OrbitControls(camera, effect.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableRotate = false;
    controls.dampingFactor = 0.05;

    // Load STL file
    const loader = new STLLoader();
    loader.load(
      url,
      (geometry) => {
        const material = new THREE.MeshPhongMaterial({
          color: 0xcccccc,
          specular: 0x111111,
          shininess: 200
        });
        const mesh = new THREE.Mesh(geometry, material);

        // Center the model
        geometry.computeBoundingBox();
        const boundingBox = geometry.boundingBox;
        const center = new THREE.Vector3();
        boundingBox.getCenter(center);
        mesh.position.sub(center);
        // On desktop the logo lives in a wide left column, so it's nudged left
        // (-9) to sit centered within that column. On a narrow phone there is no
        // side column — the same offset shoved the logo off the left edge, so
        // center it (0) there instead.
        mesh.position.x = window.innerWidth < 768 ? 0 : -9;

        // Scale model to fit view but keep it smaller than axes
        const maxDim = Math.max(
          boundingBox.max.x - boundingBox.min.x,
          boundingBox.max.y - boundingBox.min.y,
          boundingBox.max.z - boundingBox.min.z
        );
        const scale = 15 / maxDim; // Reduced scale to make model smaller than axes
        mesh.scale.set(scale, scale, scale);
        scene.add(mesh);

        // Optional: add slow rotation for dynamic effect
        const autoRotate = () => {
          mesh.rotation.z += 0.002;
        };

        // Animation loop
        const animate = () => {
          requestAnimationFrame(animate);
          autoRotate();
          controls.update();
          effect.render(scene, camera);
        };
        animate();
      },
      (xhr) => {
        console.log((xhr.loaded / xhr.total) * 100 + '% loaded');
      },
      (error) => {
        console.error('Error loading STL:', error);
      }
    );

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      effect.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      mountRef.current?.removeChild(effect.domElement);
      effect.domElement.remove();
      renderer.dispose();
    };
  }, [url]);

  // Height is class-driven (see .stl-viewer in globals.css) so it can shrink on
  // mobile — a full 100vh logo pushed the title/description below the fold.
  return <div ref={mountRef} className="stl-viewer" />;
};

export default STLViewer;

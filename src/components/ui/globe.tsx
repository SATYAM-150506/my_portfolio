"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const Globe: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer, sphere: THREE.Mesh;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const init = () => {
      // Scene
      scene = new THREE.Scene();

      // Camera
      camera = new THREE.PerspectiveCamera(75, mountRef.current!.clientWidth / mountRef.current!.clientHeight, 0.1, 1000);
      camera.position.z = 2.5;

      // Renderer
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(mountRef.current!.clientWidth, mountRef.current!.clientHeight);
      mountRef.current!.appendChild(renderer.domElement);

      // Globe Geometry
      const geometry = new THREE.SphereGeometry(1.5, 64, 64);

      // Material with wireframe
      const material = new THREE.MeshStandardMaterial({
        color: 0x1e40af, // A shade of blue
        wireframe: true,
      });

      sphere = new THREE.Mesh(geometry, material);
      scene.add(sphere);
      
      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
      directionalLight.position.set(5, 3, 5);
      scene.add(directionalLight);

      // Handle window resize
      const handleResize = () => {
        if (!mountRef.current) return;
        const width = mountRef.current.clientWidth;
        const height = mountRef.current.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };
      window.addEventListener('resize', handleResize);

      // Mouse controls
      const onMouseDown = (event: MouseEvent) => {
        isDragging = true;
        previousMousePosition = { x: event.clientX, y: event.clientY };
      };
      const onMouseMove = (event: MouseEvent) => {
        if (!isDragging) return;
        const deltaMove = {
          x: event.clientX - previousMousePosition.x,
          y: event.clientY - previousMousePosition.y
        };

        sphere.rotation.y += deltaMove.x * 0.005;
        sphere.rotation.x += deltaMove.y * 0.005;

        previousMousePosition = { x: event.clientX, y: event.clientY };
      };
      const onMouseUp = () => {
        isDragging = false;
      };
      
      renderer.domElement.addEventListener('mousedown', onMouseDown, false);
      renderer.domElement.addEventListener('mousemove', onMouseMove, false);
      renderer.domElement.addEventListener('mouseup', onMouseUp, false);
      renderer.domElement.addEventListener('mouseleave', onMouseUp, false);


      // Animation loop
      const animate = () => {
        requestAnimationFrame(animate);
        if(!isDragging) {
            sphere.rotation.y += 0.0005;
        }
        renderer.render(scene, camera);
      };

      animate();

      return () => {
        window.removeEventListener('resize', handleResize);
        if (renderer.domElement.parentElement) {
          renderer.domElement.removeEventListener('mousedown', onMouseDown);
          renderer.domElement.removeEventListener('mousemove', onMouseMove);
          renderer.domElement.removeEventListener('mouseup', onMouseUp);
          renderer.domElement.removeEventListener('mouseleave', onMouseUp);
          renderer.domElement.parentElement.removeChild(renderer.domElement);
        }
      };
    };

    const cleanup = init();

    return cleanup;
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default Globe;

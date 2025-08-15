"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Robot Component
const Robot: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer, robot: THREE.Group;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const init = () => {
      // Scene
      scene = new THREE.Scene();

      // Camera
      camera = new THREE.PerspectiveCamera(75, mountRef.current!.clientWidth / mountRef.current!.clientHeight, 0.1, 1000);
      camera.position.z = 5;

      // Renderer
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(mountRef.current!.clientWidth, mountRef.current!.clientHeight);
      mountRef.current!.appendChild(renderer.domElement);

      // Robot Model
      robot = new THREE.Group();

      const primaryColor = 0x3b82f6; // Matching blue theme color

      // Head
      const headGeometry = new THREE.BoxGeometry(1, 1, 1);
      const headMaterial = new THREE.MeshStandardMaterial({ color: primaryColor, metalness: 0.7, roughness: 0.3 });
      const head = new THREE.Mesh(headGeometry, headMaterial);
      head.position.y = 1.5;
      robot.add(head);

      // Eyes
      const eyeGeometry = new THREE.SphereGeometry(0.15, 16, 16);
      const eyeMaterial = new THREE.MeshStandardMaterial({ color: 0x00ffff, emissive: 0x00ffff, emissiveIntensity: 1 });
      const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
      leftEye.position.set(-0.25, 1.6, 0.5);
      robot.add(leftEye);

      const rightEye = leftEye.clone();
      rightEye.position.x = 0.25;
      robot.add(rightEye);

      // Body
      const bodyGeometry = new THREE.CylinderGeometry(0.8, 1, 2, 32);
      const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.8, roughness: 0.4 });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      robot.add(body);

      // Arms
      const armGeometry = new THREE.BoxGeometry(0.4, 1.5, 0.4);
      const armMaterial = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.6, roughness: 0.5 });
      const leftArm = new THREE.Mesh(armGeometry, armMaterial);
      leftArm.position.set(-1.2, 0, 0);
      leftArm.rotation.z = 0.2;
      robot.add(leftArm);
      
      const rightArm = leftArm.clone();
      rightArm.position.x = 1.2;
      rightArm.rotation.z = -0.2;
      robot.add(rightArm);

      // Legs
      const legGeometry = new THREE.BoxGeometry(0.5, 2, 0.5);
      const legMaterial = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.5, roughness: 0.6 });
      const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
      leftLeg.position.set(-0.5, -2, 0);
      robot.add(leftLeg);

      const rightLeg = leftLeg.clone();
      rightLeg.position.x = 0.5;
      robot.add(rightLeg);
      
      scene.add(robot);
      
      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      scene.add(ambientLight);

      const pointLight = new THREE.PointLight(0xffffff, 1);
      pointLight.position.set(5, 5, 5);
      scene.add(pointLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
      directionalLight.position.set(-5, -5, -5);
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

        robot.rotation.y += deltaMove.x * 0.005;
        robot.rotation.x += deltaMove.y * 0.005;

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
            robot.rotation.y += 0.005;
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

export default Robot;

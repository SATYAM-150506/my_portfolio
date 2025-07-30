"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function Globe() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
        mountRef.current.appendChild(renderer.domElement);

        const geometry = new THREE.SphereGeometry(2, 32, 32);
        
        // Use the primary theme color for the globe
        const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
        const material = new THREE.MeshBasicMaterial({ color: `hsl(${primaryColor})`, wireframe: true });

        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

        camera.position.z = 5;

        const animate = function () {
            requestAnimationFrame(animate);
            sphere.rotation.x += 0.001;
            sphere.rotation.y += 0.005;
            renderer.render(scene, camera);
        };
        
        animate();
        
        const handleResize = () => {
            if (mountRef.current) {
                camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
            }
        }
        
        window.addEventListener('resize', handleResize);

        let currentRef = mountRef.current;
        return () => {
            window.removeEventListener('resize', handleResize);
            if (currentRef && renderer.domElement) {
               try {
                currentRef.removeChild(renderer.domElement);
               } catch (e) {
                console.error("Failed to remove Globe canvas.", e)
               }
            }
        };
    }, []);

    return <div ref={mountRef} className="w-full h-full" />;
}

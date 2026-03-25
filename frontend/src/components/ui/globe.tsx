"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Globe() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 2;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const img = new Image();
    img.src = "/map.png";

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d")!;

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, img.width, img.height).data;

      const positions: number[] = [];

      for (let y = 0; y < img.height; y += 6) {
        for (let x = 0; x < img.width; x += 6) {
          const i = (y * img.width + x) * 4;

          const r = imageData[i];
          const g = imageData[i + 1];
          const b = imageData[i + 2];
          const a = imageData[i + 3];

          const isLand = r < 60 && g < 60 && b < 60 && a > 0;

          if (isLand) {
            const lat = (y / img.height) * Math.PI;
            const lon = (x / img.width) * Math.PI * 2;

            const radius = 1;

            const px = radius * Math.sin(lat) * Math.cos(lon);
            const py = radius * Math.cos(lat);
            const pz = radius * Math.sin(lat) * Math.sin(lon);

            positions.push(px, py, pz);
          }
        }
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
      );

      const material = new THREE.PointsMaterial({
        color: "#FFD700",
        size: 0.01,
        depthTest: true,
        depthWrite: true,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const coreSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.99, 64, 64),
        new THREE.MeshBasicMaterial({
          color: "#000000",
        })
      );
      scene.add(coreSphere);

      const animate = () => {
        requestAnimationFrame(animate);

        points.rotation.y += 0.002;
        coreSphere.rotation.y += 0.002;

        renderer.render(scene, camera);
      };

      animate();
    };

    img.onerror = () => {
      console.error("❌ Failed to load /map.png");
    };

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="
        w-full h-full
drop-shadow-[0_0_120px_rgba(255,215,0,0.5)]
drop-shadow-[0_0_180px_rgba(255,215,0,0.3)]
      "
      style={{
        minWidth: "900px",
        minHeight: "900px",
      }}
    />
  );
}
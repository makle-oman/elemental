
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface VisualShellsProps {
  shells: number[]; // e.g. [2, 8, 1]
  symbol: string;
}

const VisualShells: React.FC<VisualShellsProps> = ({ shells, symbol }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 防止 StrictMode 下重复初始化
    if (initializedRef.current) return;
    initializedRef.current = true;
    
    container.innerHTML = '';

    // 等待容器有尺寸
    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;

    // Setup
    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 5, 30);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    // Nucleus
    const nucleus = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 32, 32),
      new THREE.MeshPhongMaterial({ color: 0xff4444, emissive: 0x550000, specular: 0xffffff, shininess: 50 })
    );
    scene.add(nucleus);

    // Electron group
    const electronGroup = new THREE.Group();
    scene.add(electronGroup);

    // Create shells and electrons
    const electronGeo = new THREE.SphereGeometry(0.4, 16, 16);
    const electronMat = new THREE.MeshPhongMaterial({ color: 0x60a5fa, emissive: 0x1e40af });
    
    const electronsData: Array<{ mesh: THREE.Mesh; angle: number; radius: number; speed: number; tiltX: number; tiltZ: number }> = [];
    const baseRadius = 4;
    const gap = 2.5;

    shells.forEach((count, i) => {
      const radius = baseRadius + i * gap;
      
      // Ring
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.05, 16, 100),
        new THREE.MeshBasicMaterial({ color: 0xffffff, opacity: 0.15, transparent: true })
      );
      const tiltX = Math.PI / 2 + (Math.random() - 0.5) * 0.5;
      const tiltZ = (Math.random() - 0.5) * 0.5;
      ring.rotation.x = tiltX;
      ring.rotation.z = tiltZ;
      electronGroup.add(ring);

      // Electrons
      for (let j = 0; j < count; j++) {
        const mesh = new THREE.Mesh(electronGeo, electronMat);
        electronsData.push({
          mesh,
          angle: (j / count) * Math.PI * 2,
          radius,
          speed: (0.02 - i * 0.002) * (i % 2 === 0 ? 1 : -1),
          tiltX,
          tiltZ
        });
        electronGroup.add(mesh);
      }
    });

    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    container.addEventListener('mousemove', onMouseMove);

    // Animation
    let running = true;
    let targetRotX = 0, targetRotY = 0;
    
    const animate = () => {
      if (!running) return;
      
      // Mouse rotation
      targetRotX = mouseY * 0.5;
      targetRotY = mouseX * 0.5;
      electronGroup.rotation.x += (targetRotX - electronGroup.rotation.x) * 0.05;
      electronGroup.rotation.y += (targetRotY - electronGroup.rotation.y) * 0.05;

      // Animate electrons
      electronsData.forEach(e => {
        e.angle += e.speed;
        const vec = new THREE.Vector3(
          Math.cos(e.angle) * e.radius,
          0,
          Math.sin(e.angle) * e.radius
        );
        vec.applyEuler(new THREE.Euler(e.tiltX, 0, e.tiltZ));
        e.mesh.position.copy(vec);
      });

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    
    // 启动动画
    requestAnimationFrame(animate);

    // 清理函数
    return () => {
      running = false;
      initializedRef.current = false;
      container.removeEventListener('mousemove', onMouseMove);
      renderer.dispose();
      electronGeo.dispose();
      electronMat.dispose();
    };
  }, [shells.join('-')]);

  return (
    <div className="flex flex-col items-center bg-slate-900/50 rounded-xl border border-slate-700/50 overflow-hidden relative group">
        <div className="absolute top-2 left-3 z-10">
             <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                3D 电子层 (Three.js)
             </h4>
        </div>
        <div 
            ref={containerRef} 
            className="w-full h-[300px] cursor-move active:cursor-grabbing relative"
            style={{ touchAction: 'none' }}
            title="移动鼠标旋转模型"
        />
        <div className="absolute bottom-2 right-3 text-[10px] font-mono text-slate-500 bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
            {shells.join(' - ')}
        </div>
    </div>
  );
};

export default VisualShells;

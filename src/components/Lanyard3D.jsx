import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createStrapTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#061128';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle woven fabric grain
  ctx.fillStyle = 'rgba(229, 255, 245, 0.03)';
  for (let y = 0; y < canvas.height; y += 6) {
    ctx.fillRect(0, y, canvas.width, 2);
  }

  // Repeated vertical KAYLA ATARANI /// text
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.font = '700 28px Sora, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#E5FFF5';
  ctx.fillText('KAYLA ATARANI    ///    KAYLA ATARANI    ///', 0, 0);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 2);
  return texture;
}

function drawCardFront(ctx, w, h, photoImg) {
  // Background gradient (Deep Space Blue #071A3D -> #030C1E)
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#091E48');
  bg.addColorStop(0.55, '#061430');
  bg.addColorStop(1, '#040D21');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle diagonal light sheen
  const sheen = ctx.createLinearGradient(0, 0, w, h * 0.7);
  sheen.addColorStop(0, 'rgba(22, 166, 182, 0.08)');
  sheen.addColorStop(0.45, 'rgba(115, 217, 194, 0.12)');
  sheen.addColorStop(1, 'rgba(7, 26, 61, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Outer technical corner border frame
  ctx.strokeStyle = 'rgba(229, 255, 245, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, w - 84, h - 84);

  // Top-left </> mark
  ctx.fillStyle = 'rgba(229, 255, 245, 0.75)';
  ctx.font = '700 28px "JetBrains Mono", monospace';
  ctx.fillText('</>', 68, 92);

  // Top-right /// diagonal slashes
  ctx.fillStyle = '#73D9C2';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    const sx = w - 135 + i * 22;
    ctx.moveTo(sx, 94);
    ctx.lineTo(sx + 12, 70);
    ctx.lineTo(sx + 20, 70);
    ctx.lineTo(sx + 8, 94);
    ctx.closePath();
    ctx.fill();
  }

  // Punch hole slot at top center
  ctx.fillStyle = '#030916';
  ctx.beginPath();
  ctx.roundRect(w / 2 - 58, 58, 116, 22, 11);
  ctx.fill();

  // Orbital swoop behind KAYLA ATARANI wordmark
  ctx.save();
  ctx.translate(w / 2, 235);
  ctx.rotate(-0.18);
  ctx.strokeStyle = 'rgba(115, 217, 194, 0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 290, 56, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Stylized KAYLA ATARANI wordmark
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E5FFF5';
  ctx.font = 'italic 800 78px Sora, Inter, sans-serif';
  ctx.fillText('KAYLA', w / 2, 220);
  ctx.fillStyle = '#73D9C2';
  ctx.font = 'italic 800 70px Sora, Inter, sans-serif';
  ctx.fillText('ATARANI', w / 2, 292);

  // Left-middle Mini Code Snippet Window
  const codeX = 68;
  const codeY = 430;
  const codeW = 415;
  const codeH = 225;
  ctx.fillStyle = 'rgba(5, 16, 38, 0.88)';
  ctx.strokeStyle = 'rgba(115, 217, 194, 0.32)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(codeX, codeY, codeW, codeH, 16);
  ctx.fill();
  ctx.stroke();

  // Window header dots
  ['#73D9C2', '#16A6B6', '#174EA6'].forEach((c, idx) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(codeX + 26 + idx * 20, codeY + 24, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Code lines
  ctx.textAlign = 'left';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  const lines = [
    { text: 'const about = {', color: '#73D9C2' },
    { text: '  name: "Kayla Alia",', color: '#E5FFF5' },
    { text: '  role: "UI/UX & Mobile",', color: '#8EB2D9' },
    { text: '  tech: ["Flutter","Figma"]', color: '#E5FFF5' },
    { text: '};', color: '#73D9C2' },
  ];
  lines.forEach((l, idx) => {
    ctx.fillStyle = l.color;
    ctx.fillText(l.text, codeX + 24, codeY + 74 + idx * 32);
  });

  // Right-middle Vertical Stack of 4 Tech Icon Tiles
  const stackIcons = [
    { label: 'Fg', accent: '#73D9C2' },
    { label: 'Fl', accent: '#16A6B6' },
    { label: 'IoT', accent: '#8EB2D9' },
    { label: 'Cn', accent: '#E5FFF5' },
  ];
  stackIcons.forEach((item, idx) => {
    const bx = w - 160;
    const by = 410 + idx * 105;
    ctx.fillStyle = 'rgba(7, 26, 61, 0.9)';
    ctx.strokeStyle = 'rgba(229, 255, 245, 0.32)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(bx, by, 84, 84, 18);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = item.accent;
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText(item.label, bx + 42, by + 52);
  });

  // Bold Background Role Typography Behind Portrait
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(229, 255, 245, 0.85)';
  ctx.font = 'italic 800 84px Sora, Inter, sans-serif';
  ctx.fillText('UI/UX &', w / 2, 1000);

  ctx.strokeStyle = 'rgba(115, 217, 194, 0.55)';
  ctx.lineWidth = 3;
  ctx.font = 'italic 800 86px Sora, Inter, sans-serif';
  ctx.strokeText('MOBILE DEV', w / 2, 1095);

  // Foreground Portrait Cutout
  if (photoImg && photoImg.complete && photoImg.naturalWidth > 0) {
    const targetH = 760;
    const aspect = photoImg.naturalWidth / photoImg.naturalHeight;
    const targetW = targetH * aspect;
    const px = (w - targetW) / 2;
    const py = h - targetH - 55;
    ctx.save();
    ctx.beginPath();
    ctx.rect(45, 500, w - 90, h - 545);
    ctx.clip();
    ctx.drawImage(photoImg, px, py, targetW, targetH);
    ctx.restore();
  }

  // Bottom Gradient Fade so Capsule Reads Clearly
  const bottomGrad = ctx.createLinearGradient(0, h - 250, 0, h - 42);
  bottomGrad.addColorStop(0, 'rgba(4, 13, 33, 0)');
  bottomGrad.addColorStop(1, 'rgba(4, 13, 33, 0.96)');
  ctx.fillStyle = bottomGrad;
  ctx.fillRect(44, h - 250, w - 88, 208);

  // Bottom Capsule Pill: Portofolio | kayla.dev
  const pillW = 540;
  const pillH = 70;
  const pillX = (w - pillW) / 2;
  const pillY = h - 145;
  ctx.fillStyle = 'rgba(7, 26, 61, 0.92)';
  ctx.strokeStyle = 'rgba(115, 217, 194, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 35);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#E5FFF5';
  ctx.font = '600 26px Sora, Inter, sans-serif';
  ctx.fillText('Portofolio   |   kayla.dev', w / 2, pillY + 44);
}

function createCardBackTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1536;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 1024, 1536);
  bg.addColorStop(0, '#071A3D');
  bg.addColorStop(1, '#040D21');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1536);

  ctx.strokeStyle = 'rgba(115, 217, 194, 0.3)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, 1024 - 84, 1536 - 84);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#E5FFF5';
  ctx.font = '800 68px Sora, Inter, sans-serif';
  ctx.fillText('KAYLA ALIA', 512, 680);
  ctx.fillStyle = '#73D9C2';
  ctx.fillText('ATARANI', 512, 760);

  ctx.fillStyle = '#8EB2D9';
  ctx.font = '500 28px "JetBrains Mono", monospace';
  ctx.fillText('D4 TRPL · POLITEKNIK NEGERI LAMPUNG', 512, 840);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function Lanyard3D() {
  const containerRef = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 8.8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(4, 6, 8);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x16a6b6, 3.2, 14);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // Dynamic Canvas Card Front Texture
    const frontCanvas = document.createElement('canvas');
    frontCanvas.width = 1024;
    frontCanvas.height = 1536;
    const frontCtx = frontCanvas.getContext('2d');
    const frontTexture = new THREE.CanvasTexture(frontCanvas);
    frontTexture.colorSpace = THREE.SRGBColorSpace;
    frontTexture.minFilter = THREE.LinearFilter;

    const photoImg = new Image();
    photoImg.crossOrigin = 'anonymous';
    photoImg.src = '/images/kayla-cutout.png';
    drawCardFront(frontCtx, 1024, 1536, null);
    photoImg.onload = () => {
      drawCardFront(frontCtx, 1024, 1536, photoImg);
      frontTexture.needsUpdate = true;
    };

    const backTexture = createCardBackTexture();
    const strapTexture = createStrapTexture();

    const cardW = 2.25;
    const cardH = 3.38;
    const cardThick = 0.045;
    const cardGroup = new THREE.Group();

    const frameGeo = new THREE.BoxGeometry(cardW, cardH, cardThick);
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x0b2352,
      metalness: 0.75,
      roughness: 0.25,
    });
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.castShadow = true;
    frameMesh.receiveShadow = true;
    cardGroup.add(frameMesh);

    const faceGeo = new THREE.PlaneGeometry(cardW - 0.02, cardH - 0.02);
    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTexture,
      roughness: 0.32,
      metalness: 0.12,
      side: THREE.FrontSide,
    });
    const frontMesh = new THREE.Mesh(faceGeo, frontMat);
    frontMesh.position.z = cardThick / 2 + 0.002;
    cardGroup.add(frontMesh);

    const backMat = new THREE.MeshStandardMaterial({
      map: backTexture,
      roughness: 0.35,
      metalness: 0.12,
      side: THREE.FrontSide,
    });
    const backMesh = new THREE.Mesh(faceGeo, backMat);
    backMesh.position.z = -(cardThick / 2 + 0.002);
    backMesh.rotation.y = Math.PI;
    cardGroup.add(backMesh);

    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      metalness: 0.95,
      roughness: 0.18,
    });

    const eyeletMesh = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 16, 24), metalMat);
    eyeletMesh.position.set(0, cardH / 2 - 0.04, 0);
    cardGroup.add(eyeletMesh);

    const hookMesh = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.032, 16, 24, Math.PI * 1.5), metalMat);
    hookMesh.rotation.z = Math.PI * 0.25;
    hookMesh.position.set(0, cardH / 2 + 0.09, 0);
    cardGroup.add(hookMesh);

    const barrelMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.18, 16), metalMat);
    barrelMesh.position.set(0, cardH / 2 + 0.23, 0);
    cardGroup.add(barrelMesh);

    const strapLoopMesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.06), metalMat);
    strapLoopMesh.position.set(0, cardH / 2 + 0.33, 0);
    cardGroup.add(strapLoopMesh);

    const crimpMesh = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.08), metalMat);
    crimpMesh.position.set(0, cardH / 2 + 0.39, 0);
    cardGroup.add(crimpMesh);

    const strapAnchor = new THREE.Object3D();
    strapAnchor.position.set(0, cardH / 2 + 0.4, 0);
    cardGroup.add(strapAnchor);

    cardGroup.position.set(0, -0.4, 0);
    scene.add(cardGroup);

    const strapMat = new THREE.MeshStandardMaterial({
      map: strapTexture,
      roughness: 0.78,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });

    const neckLeft = new THREE.Vector3(-0.36, 4.2, -0.35);
    const neckRight = new THREE.Vector3(0.36, 4.2, -0.35);

    cardGroup.updateMatrixWorld(true);
    const initialHookPos = new THREE.Vector3();
    strapAnchor.getWorldPosition(initialHookPos);

    const midLeft = new THREE.Vector3(
      (neckLeft.x + initialHookPos.x) * 0.5 - 0.05,
      (neckLeft.y + initialHookPos.y) * 0.5 - 0.12,
      (neckLeft.z + initialHookPos.z) * 0.5 + 0.1
    );
    const curveLeft = new THREE.QuadraticBezierCurve3(neckLeft, midLeft, initialHookPos);
    const leftStrapMesh = new THREE.Mesh(new THREE.TubeGeometry(curveLeft, 20, 0.055, 8, false), strapMat);
    scene.add(leftStrapMesh);

    const midRight = new THREE.Vector3(
      (neckRight.x + initialHookPos.x) * 0.5 + 0.05,
      (neckRight.y + initialHookPos.y) * 0.5 - 0.12,
      (neckRight.z + initialHookPos.z) * 0.5 + 0.1
    );
    const curveRight = new THREE.QuadraticBezierCurve3(neckRight, midRight, initialHookPos);
    const rightStrapMesh = new THREE.Mesh(new THREE.TubeGeometry(curveRight, 20, 0.055, 8, false), strapMat);
    scene.add(rightStrapMesh);

    let isDragging = false;
    let targetX = 0;
    let targetY = -0.4;
    let currentX = 0;
    let currentY = -0.4;
    let velX = 0;
    let velY = 0;

    let rotX = 0;
    let rotY = 0;
    let rotZ = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let targetRotZ = 0;

    function updateLanyardStraps() {
      leftStrapMesh.rotation.z = currentX * 0.07;
      leftStrapMesh.rotation.y = currentX * 0.04;
      rightStrapMesh.rotation.z = currentX * 0.07;
      rightStrapMesh.rotation.y = currentX * 0.04;
    }
    updateLanyardStraps();

    const onPointerDown = (e) => {
      isDragging = true;
      setIsInteracting(true);
      container.style.cursor = 'grabbing';
      onPointerMove(e);
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const rect = container.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      targetX = Math.max(-1.8, Math.min(1.8, mouseX * 2.8));
      targetY = Math.max(-1.5, Math.min(0.5, mouseY * 2.2 - 0.4));

      targetRotZ = -targetX * 0.35;
      targetRotY = targetX * 0.45;
      targetRotX = (targetY + 0.4) * 0.35;
    };

    const onPointerUp = () => {
      isDragging = false;
      setIsInteracting(false);
      container.style.cursor = 'grab';
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let reqId;
    const clock = new THREE.Clock();
    let isVisible = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const time = clock.getElapsedTime();

      if (!isDragging) {
        const springK = 0.075;
        const damping = 0.88;

        const forceX = (0 - currentX) * springK;
        const forceY = (-0.4 - currentY) * springK;

        velX = (velX + forceX) * damping;
        velY = (velY + forceY) * damping;

        currentX += velX;
        currentY += velY;

        targetRotZ = -currentX * 0.25 + Math.sin(time * 1.4) * 0.05;
        targetRotY = Math.sin(time * 0.8) * 0.14 + velX * 1.8;
        targetRotX = Math.cos(time * 1.2) * 0.04;
      } else {
        currentX += (targetX - currentX) * 0.25;
        currentY += (targetY - currentY) * 0.25;
      }

      rotX += (targetRotX - rotX) * 0.18;
      rotY += (targetRotY - rotY) * 0.18;
      rotZ += (targetRotZ - rotZ) * 0.18;

      cardGroup.position.set(currentX, currentY, 0);
      cardGroup.rotation.set(rotX, rotY, rotZ);

      updateLanyardStraps();
      renderer.render(scene, camera);
    };

    animate();

    const handleContextLost = (e) => {
      e.preventDefault();
      cancelAnimationFrame(reqId);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || 380;
      const newHeight = container.clientHeight || 520;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(reqId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full max-w-sm sm:max-w-md mx-auto h-[480px] sm:h-[530px] flex flex-col items-center justify-center">
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing select-none touch-none"
        title="Tarik atau ayunkan ID Card 3D"
      />
      <p className="absolute bottom-2 text-xs font-mono text-[#8EB2D9] pointer-events-none">
        {isInteracting ? 'Lepaskan untuk mengayun' : 'Tarik atau ayunkan ID Card'}
      </p>
    </div>
  );
}

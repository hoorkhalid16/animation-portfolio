import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const HeroScene = () => {
  const canvasReference = useRef(null);

  useEffect(() => {
    const canvas = canvasReference.current;
    const parent = canvas.parentElement;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const clock = new THREE.Clock();

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    camera.position.set(0, 0.4, 7);

    const group = new THREE.Group();
    scene.add(group);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    const keyLight = new THREE.PointLight(0x77ffd5, 18, 20);
    const fillLight = new THREE.PointLight(0xffa86a, 12, 18);
    keyLight.position.set(3, 3, 3);
    fillLight.position.set(-3, -2, 2);
    scene.add(ambientLight, keyLight, fillLight);

    const coreMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.3, 1),
      new THREE.MeshPhysicalMaterial({
        color: 0x7af0d0,
        roughness: 0.14,
        metalness: 0.2,
        transmission: 0.3,
        transparent: true,
        opacity: 0.94
      })
    );

    const wireMesh = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.72, 1)),
      new THREE.LineBasicMaterial({
        color: 0xffbe86,
        transparent: true,
        opacity: 0.5
      })
    );

    const ringMesh = new THREE.Mesh(
      new THREE.TorusGeometry(2.3, 0.045, 20, 180),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35
      })
    );

    ringMesh.rotation.x = 1.2;
    group.add(coreMesh, wireMesh, ringMesh);

    // Scatter a small particle field around the hero object to add depth without heavy geometry.
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);

    for (let index = 0; index < particleCount; index += 1) {
      const radius = 3 + Math.random() * 2.5;
      const angle = Math.random() * Math.PI * 2;
      const verticalSpread = (Math.random() - 0.5) * 4;

      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = verticalSpread;
      positions[index * 3 + 2] = Math.sin(angle) * radius;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xe8fff8,
        size: 0.05,
        transparent: true,
        opacity: 0.75
      })
    );

    scene.add(particles);

    const resizeScene = () => {
      const width = parent.clientWidth;
      const height = parent.clientHeight;

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resizeScene();

    let animationFrame = 0;

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      group.rotation.y = elapsedTime * 0.45;
      group.rotation.x = Math.sin(elapsedTime * 0.8) * 0.18;
      coreMesh.position.y = Math.sin(elapsedTime * 1.2) * 0.18;
      ringMesh.rotation.z = elapsedTime * 0.35;
      particles.rotation.y = elapsedTime * 0.08;

      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener('resize', resizeScene);

    return () => {
      window.removeEventListener('resize', resizeScene);
      window.cancelAnimationFrame(animationFrame);
      particleGeometry.dispose();
      renderer.dispose();
      coreMesh.geometry.dispose();
      coreMesh.material.dispose();
      wireMesh.geometry.dispose();
      wireMesh.material.dispose();
      ringMesh.geometry.dispose();
      ringMesh.material.dispose();
      particles.material.dispose();
      scene.clear();
    };
  }, []);

  return (
    <div className="hero-scene">
      <canvas ref={canvasReference} aria-hidden="true" />
    </div>
  );
};

export default HeroScene;


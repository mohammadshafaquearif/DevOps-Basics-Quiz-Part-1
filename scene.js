(function initZyvotrixScene() {
  const canvas = document.getElementById("cyber-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0xf5f7fb, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xf5f7fb, 0.035);

  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    200
  );
  camera.position.set(0, 4.2, 12);

  const ambient = new THREE.AmbientLight(0xffffff, 0.9);
  scene.add(ambient);

  const blueLight = new THREE.PointLight(0x2563eb, 1.1, 50);
  blueLight.position.set(-5, 8, 4);
  scene.add(blueLight);

  const skyLight = new THREE.PointLight(0x38bdf8, 0.8, 50);
  skyLight.position.set(6, 5, 2);
  scene.add(skyLight);

  const grid = new THREE.GridHelper(60, 40, 0x93c5fd, 0xdbeafe);
  grid.position.y = -1.5;
  if (Array.isArray(grid.material)) {
    grid.material.forEach((mat) => {
      mat.transparent = true;
      mat.opacity = 0.55;
    });
  } else {
    grid.material.transparent = true;
    grid.material.opacity = 0.55;
  }
  scene.add(grid);

  const waveGeo = new THREE.PlaneGeometry(40, 40, 56, 56);
  const waveMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    emissive: 0x93c5fd,
    emissiveIntensity: 0.08,
    metalness: 0.15,
    roughness: 0.45,
    wireframe: true,
    transparent: true,
    opacity: 0.35,
  });
  const wave = new THREE.Mesh(waveGeo, waveMat);
  wave.rotation.x = -Math.PI / 2;
  wave.position.y = -1.4;
  scene.add(wave);
  const wavePositions = waveGeo.attributes.position;

  const shapes = [];
  const geos = [
    new THREE.IcosahedronGeometry(0.65, 0),
    new THREE.OctahedronGeometry(0.6, 0),
    new THREE.TetrahedronGeometry(0.75, 0),
    new THREE.DodecahedronGeometry(0.5, 0),
  ];
  const colors = [0x2563eb, 0x38bdf8, 0x34d399, 0xfbbf24];

  for (let i = 0; i < 14; i += 1) {
    const geo = geos[i % geos.length];
    const color = colors[i % colors.length];
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.12,
      metalness: 0.35,
      roughness: 0.35,
      wireframe: i % 3 === 0,
      transparent: true,
      opacity: 0.55,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 16,
      Math.random() * 5 + 0.8,
      (Math.random() - 0.5) * 12 - 2
    );
    mesh.userData = {
      speed: 0.15 + Math.random() * 0.35,
      drift: 0.3 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
    };
    scene.add(mesh);
    shapes.push(mesh);
  }

  const particleCount = 450;
  const particleGeo = new THREE.BufferGeometry();
  const particlePos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    particlePos[i * 3] = (Math.random() - 0.5) * 36;
    particlePos[i * 3 + 1] = Math.random() * 14 - 1;
    particlePos[i * 3 + 2] = (Math.random() - 0.5) * 28;
  }
  particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
  const particles = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({
      color: 0x60a5fa,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    })
  );
  scene.add(particles);

  const ringA = new THREE.Mesh(
    new THREE.TorusGeometry(3, 0.035, 12, 80),
    new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.28,
      wireframe: true,
    })
  );
  ringA.position.set(-3, 3, -2);
  scene.add(ringA);

  const ringB = new THREE.Mesh(
    new THREE.TorusGeometry(2.2, 0.03, 12, 80),
    new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.25,
      wireframe: true,
    })
  );
  ringB.position.set(4, 3.8, -3);
  scene.add(ringB);

  let pointerX = 0;
  let pointerY = 0;

  window.addEventListener("pointermove", (event) => {
    pointerX = (event.clientX / window.innerWidth) * 2 - 1;
    pointerY = (event.clientY / window.innerHeight) * 2 - 1;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    for (let i = 0; i < wavePositions.count; i += 1) {
      const x = wavePositions.getX(i);
      const y = wavePositions.getY(i);
      const z =
        Math.sin(x * 0.32 + t * 1.2) * 0.22 +
        Math.cos(y * 0.28 + t * 0.95) * 0.18;
      wavePositions.setZ(i, z);
    }
    wavePositions.needsUpdate = true;
    wave.geometry.computeVertexNormals();

    shapes.forEach((mesh, index) => {
      const { speed, drift, phase } = mesh.userData;
      mesh.rotation.x += 0.003 * speed;
      mesh.rotation.y += 0.005 * speed;
      mesh.position.y += Math.sin(t * drift + phase) * 0.003;
      mesh.position.x += Math.cos(t * 0.18 + index) * 0.0015;
    });

    ringA.rotation.x = t * 0.28;
    ringA.rotation.y = t * 0.2;
    ringB.rotation.x = -t * 0.22;
    ringB.rotation.z = t * 0.32;

    particles.rotation.y = t * 0.02;
    grid.position.z = (t * 0.45) % 1.5;

    camera.position.x += (pointerX * 1.2 - camera.position.x) * 0.03;
    camera.position.y += (4.2 - pointerY * 0.9 - camera.position.y) * 0.03;
    camera.lookAt(0, 2, 0);

    blueLight.intensity = 1 + Math.sin(t * 1.5) * 0.12;
    skyLight.intensity = 0.75 + Math.cos(t * 1.2) * 0.1;

    renderer.render(scene, camera);
  }

  animate();
})();

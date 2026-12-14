// ==========================================
// 1. بيانات الإعلانات واللوحات
// ==========================================
const ADS_DATA = [
  {
    title: "إعلان فيلم الخيال العلمي - الأفق",
    desc: "تجربة سينمائية فريدة تأخذك إلى أعماق الفضاء والزمن بتقنية IMAX.",
    type: "image",
    src: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    link: "#"
  },
  {
    title: "عرض السيارات الكهربائية المستقبلية",
    desc: "اكتشف الجيل الجديد من السرعة والذكاء الاصطناعي على الطرقات.",
    type: "image",
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    link: "#"
  },
  {
    title: "مهرجان الأضواء والموسيقى",
    desc: "عروض بصرية ثلاثية الأبعاد وحفلات حية في قلب المدينة.",
    type: "image",
    src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    link: "#"
  },
  {
    title: "تطوير التطبيقات والواقع الافتراضي",
    desc: "نصمم لك تجارب تفاعلية ومواقع ثلاثية الأبعاد بأحدث التقنيات.",
    type: "image",
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    link: "#"
  },
  {
    title: "عالم الألعاب الإلكترونية",
    desc: "بطولات حماسية وجوائز ضخمة لأقوى اللاعبين.",
    type: "image",
    src: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
    link: "#"
  },
  {
    title: "تصميم معماري حديث",
    desc: "إبداع هندسي يجمع بين الفخامة والتكنولوجيا الذكية.",
    type: "image",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    link: "#"
  }
];

// ==========================================
// 2. إعداد المشهد والكاميرا
// ==========================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x030308, 0.017);

const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 200);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0x00f0ff, 2.5, 45);
scene.add(pointLight);

// ==========================================
// 3. بناء الممر الدائري + نيون محروق يرمش
// ==========================================
const RADIUS = 55;
const CORRIDOR_WIDTH = 9;
const CORRIDOR_HEIGHT = 6;
const SEGMENTS = 72;

const corridorGroup = new THREE.Group();
scene.add(corridorGroup);

const floorMat = new THREE.MeshStandardMaterial({
  color: 0x090d16,
  roughness: 0.15,
  metalness: 0.85
});

const wallMat = new THREE.MeshStandardMaterial({
  color: 0x060811,
  roughness: 0.5,
  metalness: 0.4
});

// مصفوفة لحفظ أضواء النيون المحروقة التي ترمش
const flickeringNeons = [];
const floorGuides = [];

for (let i = 0; i < SEGMENTS; i++) {
  const angle = (i / SEGMENTS) * Math.PI * 2;
  const segLength = (2 * Math.PI * RADIUS) / SEGMENTS + 0.2;

  const pivot = new THREE.Group();
  pivot.position.set(Math.cos(angle) * RADIUS, 0, Math.sin(angle) * RADIUS);
  pivot.rotation.y = -angle;

  // الأرضية
  const floor = new THREE.Mesh(new THREE.BoxGeometry(CORRIDOR_WIDTH, 0.2, segLength), floorMat);
  floor.position.y = -CORRIDOR_HEIGHT / 2;
  pivot.add(floor);

  // السقف
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(CORRIDOR_WIDTH, 0.2, segLength), wallMat);
  ceiling.position.y = CORRIDOR_HEIGHT / 2;
  pivot.add(ceiling);

  // الجدران
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, CORRIDOR_HEIGHT, segLength), wallMat);
  rightWall.position.x = CORRIDOR_WIDTH / 2;
  pivot.add(rightWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, CORRIDOR_HEIGHT, segLength), wallMat);
  leftWall.position.x = -CORRIDOR_WIDTH / 2;
  pivot.add(leftWall);

  // خطوط نيون أرضية جانبية (بعضها سليم وبعضها محروق يرمش)
  const leftNeonMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const leftNeon = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, segLength), leftNeonMat);
  leftNeon.position.set(-CORRIDOR_WIDTH / 2 + 0.3, -CORRIDOR_HEIGHT / 2 + 0.15, 0);
  pivot.add(leftNeon);

  const rightNeonMat = new THREE.MeshBasicMaterial({ color: 0x9d00ff });
  const rightNeon = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, segLength), rightNeonMat);
  rightNeon.position.set(CORRIDOR_WIDTH / 2 - 0.3, -CORRIDOR_HEIGHT / 2 + 0.15, 0);
  pivot.add(rightNeon);

  if (i % 5 === 0) {
    flickeringNeons.push({
      mat: leftNeonMat,
      baseColor: 0x00f0ff,
      deadColor: 0x111622,
      phase: Math.random() * 100
    });
  }
  if (i % 7 === 0) {
    flickeringNeons.push({
      mat: rightNeonMat,
      baseColor: 0x9d00ff,
      deadColor: 0x160b24,
      phase: Math.random() * 100
    });
  }

  // إشارات التوجيه الأرضية
  if (i % 2 === 0) {
    const guideMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.4
    });
    const guideBar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.05, 0.25), guideMat);
    guideBar.position.set(0, -CORRIDOR_HEIGHT / 2 + 0.13, 0);
    guideBar.userData = { index: i };
    pivot.add(guideBar);
    floorGuides.push(guideBar);
  }

  // أضواء نيون سقفية (جزء كبير منها محروق وبيرمش بشكل غير منتظم)
  if (i % 3 === 0) {
    const isFlickerArch = (i % 6 === 0) || (i % 9 === 0);
    const archColor = isFlickerArch ? 0xff2a6d : 0x00f0ff;
    const archMat = new THREE.MeshBasicMaterial({ color: archColor });
    const archLight = new THREE.Mesh(new THREE.BoxGeometry(CORRIDOR_WIDTH - 1, 0.09, 0.16), archMat);
    archLight.position.set(0, CORRIDOR_HEIGHT / 2 - 0.15, 0);
    pivot.add(archLight);

    if (isFlickerArch) {
      flickeringNeons.push({
        mat: archMat,
        baseColor: archColor,
        deadColor: 0x1b0710,
        phase: Math.random() * 100
      });
    }
  }

  corridorGroup.add(pivot);
}

// دالة تحاكي رمش لمبة نيون محروقة (تقطيع سريع + فترات طفي)
function updateFlickeringNeons(time) {
  for (let i = 0; i < flickeringNeons.length; i++) {
    const item = flickeringNeons[i];
    const t = time * 14 + item.phase;

    const wave1 = Math.sin(t * 1.7);
    const wave2 = Math.sin(t * 7.3 + item.phase);
    const burst = Math.sin(time * 1.1 + item.phase);

    const isLit = (burst > 0.55) || (wave1 > 0.65 && wave2 > 0.2);
    item.mat.color.setHex(isLit ? item.baseColor : item.deadColor);
  }
}

// ==========================================
// 4. توزيع اللوحات + مؤشرات التفاعل النابضة
// ==========================================
const clickableBoards = [];
const boardBeacons = [];
const textureLoader = new THREE.TextureLoader();
textureLoader.setCrossOrigin('anonymous');
const TOTAL_BOARDS = 24;

for (let i = 0; i < TOTAL_BOARDS; i++) {
  const angle = (i / TOTAL_BOARDS) * Math.PI * 2;
  const isRightSide = i % 2 === 0;
  const adInfo = ADS_DATA[i % ADS_DATA.length];

  const boardGroup = new THREE.Group();
  boardGroup.position.set(Math.cos(angle) * RADIUS, 0, Math.sin(angle) * RADIUS);
  boardGroup.rotation.y = -angle;

  const accentColor = isRightSide ? 0x00f0ff : 0x9d00ff;

  const frameGeo = new THREE.BoxGeometry(0.15, 2.7, 4.2);
  const frameMat = new THREE.MeshBasicMaterial({ color: accentColor });
  const frame = new THREE.Mesh(frameGeo, frameMat);

  const screenGeo = new THREE.PlaneGeometry(4.0, 2.5);
  const texture = textureLoader.load(adInfo.src);
  const screenMat = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
  const screen = new THREE.Mesh(screenGeo, screenMat);

  const beaconGeo = new THREE.RingGeometry(0.18, 0.3, 24);
  const beaconMat = new THREE.MeshBasicMaterial({
    color: accentColor,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9
  });
  const beacon = new THREE.Mesh(beaconGeo, beaconMat);

  const wallOffset = (CORRIDOR_WIDTH / 2) - 0.25;
  if (isRightSide) {
    frame.position.set(wallOffset, 0.2, 0);
    screen.position.set(wallOffset - 0.1, 0.2, 0);
    screen.rotation.y = -Math.PI / 2;

    beacon.position.set(wallOffset - 0.15, -1.55, 0);
    beacon.rotation.y = -Math.PI / 2;
  } else {
    frame.position.set(-wallOffset, 0.2, 0);
    screen.position.set(-wallOffset + 0.1, 0.2, 0);
    screen.rotation.y = Math.PI / 2;

    beacon.position.set(-wallOffset + 0.15, -1.55, 0);
    beacon.rotation.y = Math.PI / 2;
  }

  screen.userData = { adInfo, frame, baseScale: 1 };
  clickableBoards.push(screen);
  boardBeacons.push(beacon);

  boardGroup.add(frame);
  boardGroup.add(screen);
  boardGroup.add(beacon);
  corridorGroup.add(boardGroup);
}

// ==========================================
// 5. بناء نفق متاهة السرعة الشبكية
// ==========================================
const warpGroup = new THREE.Group();
warpGroup.visible = false;
scene.add(warpGroup);

const warpLines = [];
const LINE_COUNT = 220;

for (let i = 0; i < LINE_COUNT; i++) {
  const points = [];
  const radius = 1.5 + Math.random() * 6;
  const theta = Math.random() * Math.PI * 2;
  const x = Math.cos(theta) * radius;
  const y = Math.sin(theta) * radius;

  points.push(new THREE.Vector3(x, y, 0));
  points.push(new THREE.Vector3(
    x + (Math.random() - 0.5) * 2.5,
    y + (Math.random() - 0.5) * 2.5,
    -25 - Math.random() * 35
  ));

  const geo = new THREE.BufferGeometry().setFromPoints(points);
  const mat = new THREE.LineBasicMaterial({
    color: i % 2 === 0 ? 0x00f0ff : 0xb84dff,
    transparent: true,
    opacity: 0.85
  });

  const line = new THREE.Line(geo, mat);
  line.position.z = -Math.random() * 60;
  warpGroup.add(line);
  warpLines.push(line);
}

for (let j = 0; j < 18; j++) {
  const ringGeo = new THREE.RingGeometry(2.2, 2.35, 8);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.5
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.z = -j * 6;
  ring.rotation.z = j * 0.4;
  warpGroup.add(ring);
  warpLines.push(ring);
}

// ==========================================
// 6. منطق الحركة للأمام فقط والتفاعل
// ==========================================
let currentAngle = 0;
let targetSpeed = 0.004;
let currentSpeed = 0.004;
let isWarping = false;
let warpTimer = 0;
let selectedAd = null;
let hoveredBoard = null;

const moveBtn = document.getElementById('move-btn');
let isHoldingMove = false;

moveBtn.addEventListener('mousedown', () => (isHoldingMove = true));
moveBtn.addEventListener('mouseup', () => (isHoldingMove = false));
moveBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  isHoldingMove = true;
});
moveBtn.addEventListener('touchend', () => (isHoldingMove = false));

window.addEventListener('wheel', (e) => {
  if (isWarping) return;
  const impulse = Math.abs(e.deltaY) * 0.00018;
  targetSpeed = Math.min(targetSpeed + impulse, 0.025);
});

let pointerDownPos = { x: 0, y: 0 };
let isDragging = false;
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

container.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
  isDragging = true;
});

container.addEventListener('pointermove', (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

  if (!isDragging || isWarping) return;
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (dist > 8) {
    targetSpeed = 0.014;
  }
});

container.addEventListener('pointerup', (e) => {
  isDragging = false;
  const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (moveDist < 8 && !isWarping) {
    checkBoardClick(e);
  }
});

function checkBoardClick(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(clickableBoards);

  if (intersects.length > 0) {
    selectedAd = intersects[0].object.userData.adInfo;
    startSpiderwebWarp();
  } else {
    targetSpeed = Math.min(targetSpeed + 0.015, 0.025);
  }
}

function startSpiderwebWarp() {
  isWarping = true;
  warpTimer = 0;
  corridorGroup.visible = false;
  warpGroup.visible = true;
  scene.fog.density = 0.01;
}

function finishWarpAndOpenModal() {
  isWarping = false;
  warpGroup.visible = false;
  corridorGroup.visible = true;
  scene.fog.density = 0.017;

  const modal = document.getElementById('content-modal');
  const mediaBox = document.getElementById('modal-media');
  document.getElementById('modal-title').innerText = selectedAd.title;
  document.getElementById('modal-desc').innerText = selectedAd.desc;
  document.getElementById('modal-link').href = selectedAd.link;

  if (selectedAd.type === 'video') {
    mediaBox.innerHTML = `<video src="${selectedAd.src}" controls autoplay></video>`;
  } else {
    mediaBox.innerHTML = `<img src="${selectedAd.src}" alt="${selectedAd.title}" />`;
  }

  modal.classList.remove('hidden');
}

document.getElementById('close-modal').addEventListener('click', () => {
  document.getElementById('content-modal').classList.add('hidden');
  document.getElementById('modal-media').innerHTML = '';
});

// ==========================================
// 7. حلقة التحديث المستمرة (Animation Loop)
// ==========================================
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsed = clock.getElapsedTime();

  updateFlickeringNeons(elapsed);

  if (isWarping) {
    warpTimer += 0.016;
    warpLines.forEach((item, idx) => {
      item.position.z += 2.2;
      item.rotation.z += (idx % 2 === 0 ? 0.03 : -0.03);
      if (item.position.z > 5) {
        item.position.z = -65;
      }
    });

    if (warpTimer >= 1.4) {
      finishWarpAndOpenModal();
    }
  } else {
    if (isHoldingMove) {
      targetSpeed = 0.014;
    }

    currentSpeed += (targetSpeed - currentSpeed) * 0.08;
    targetSpeed *= 0.92;
    currentAngle += currentSpeed;

    if (currentAngle >= Math.PI * 2) {
      currentAngle -= Math.PI * 2;
    }

    const camX = Math.cos(currentAngle

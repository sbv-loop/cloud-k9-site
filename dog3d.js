// The scan step in real 3D. The dog model turns on a stage; a scan plane travels from the
// head down to the paws. Below the plane the dog is a glowing wireframe, above it the finished,
// textured twin. Progress comes from the --s variable that site.js writes on the .scan block,
// so the scan follows the scroll. If WebGL or the model is unavailable, nothing changes and
// the painted scan underneath stays.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const stage = document.querySelector(".scan");
if (stage) start().catch(function (err) { console.warn("3D scan is off:", err); });

async function start() {
  const canvas = document.createElement("canvas");
  canvas.className = "scan__3d";
  canvas.setAttribute("role", "img");

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.autoClear = false;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const sun = new THREE.DirectionalLight(0xfff1dc, 1.6);
  sun.position.set(2.5, 4, 3);
  scene.add(sun);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);

  const gltf = await new GLTFLoader().loadAsync("models/dog.glb?v=2");
  const dog = gltf.scene;
  const turntable = new THREE.Group();
  turntable.add(dog);
  scene.add(turntable);

  // centre the dog over the turntable axis and measure it
  const box = new THREE.Box3().setFromObject(dog);
  const centre = box.getCenter(new THREE.Vector3());
  dog.position.x -= centre.x;
  dog.position.z -= centre.z;
  dog.position.y -= box.min.y;
  const height = box.max.y - box.min.y;
  const radius = 0.5 * Math.hypot(box.max.x - box.min.x, box.max.z - box.min.z);

  const meshes = [];
  dog.traverse(function (o) { if (o.isMesh) { o.frustumCulled = false; meshes.push(o); } });
  const skin = meshes.map(function (m) { return m.material; });

  // the two looks of the dog, cut apart by one horizontal plane
  const above = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);    // keeps what is above the scan
  const below = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);   // keeps what is below it
  renderer.localClippingEnabled = true;
  skin.forEach(function (m) { m.clippingPlanes = [above]; });
  const shell = new THREE.MeshBasicMaterial({
    color: 0x0f2f66, transparent: true, opacity: 0.55, clippingPlanes: [below],
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
  });
  const wire = new THREE.MeshBasicMaterial({
    color: 0x8fe8ff, wireframe: true, transparent: true, opacity: 0.7, clippingPlanes: [below],
  });

  // the scan plane itself: a faint disc with a bright rim
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(radius * 1.25, 64),
    new THREE.MeshBasicMaterial({ color: 0x9decff, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
  );
  const rim = new THREE.Mesh(
    new THREE.RingGeometry(radius * 1.22, radius * 1.25, 96),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false })
  );
  disc.rotation.x = rim.rotation.x = -Math.PI / 2;
  const plate = new THREE.Group();
  plate.add(disc, rim);
  scene.add(plate);

  // a soft contact shadow under the paws
  const blob = document.createElement("canvas");
  blob.width = blob.height = 128;
  const g = blob.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, "rgba(10,20,50,0.5)");
  grad.addColorStop(1, "rgba(10,20,50,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 2.6, radius * 2.6),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(blob), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.002;
  scene.add(shadow);

  // the dog breathes and looks around while it stands
  const mixer = new THREE.AnimationMixer(dog);
  const idle = THREE.AnimationClip.findByName(gltf.animations, "Idle") || gltf.animations[0];
  if (idle) mixer.clipAction(idle).play();

  const still = !document.documentElement.classList.contains("motion");
  const clock = new THREE.Clock();
  let spin = 0;          // slow turn that keeps going once the scan is finished
  let drag = 0;          // turn added by the visitor's finger or mouse
  let visible = false;
  let raf = 0;

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // far enough to keep the whole dog in view at any turn, in a wide or a tall frame
    const half = THREE.MathUtils.degToRad(camera.fov / 2);
    const fitTall = (height * 0.6) / Math.tan(half);
    const fitWide = (radius * 1.2) / (Math.tan(half) * camera.aspect);
    const d = Math.max(fitTall, fitWide) + radius * 0.35;
    camera.position.set(0, height * 0.72, d);
    camera.lookAt(0, height * 0.47, 0);
    camera.updateProjectionMatrix();
  }

  function draw() {
    const dt = Math.min(clock.getDelta(), 0.1);
    const style = stage.style.getPropertyValue("--s");
    const s = style === "" ? 1 : Math.min(1, Math.max(0, parseFloat(style)));
    if (!still) {
      mixer.update(dt);
      if (s >= 1) spin += dt * 0.35;
    }
    turntable.rotation.y = -0.75 + s * Math.PI * 1.5 + spin + drag;

    const y = (1 - s) * height * 1.04 - 0.01;      // the scan plane, from above the head to the ground
    above.constant = -y;
    below.constant = y;
    plate.position.y = y;
    const glow = s <= 0 ? 0 : s >= 1 ? 0 : Math.min(1, s * 12, (1 - s) * 12);
    disc.material.opacity = 0.16 * glow;
    rim.material.opacity = 0.9 * glow;
    plate.visible = glow > 0;
    shadow.material.opacity = 0.35 + 0.65 * s;

    renderer.clear();
    if (s < 1) {
      plate.visible = false;
      shadow.visible = false;
      meshes.forEach(function (m) { m.material = shell; });
      renderer.render(scene, camera);
      meshes.forEach(function (m) { m.material = wire; });
      renderer.render(scene, camera);
      plate.visible = glow > 0;
      shadow.visible = true;
    }
    meshes.forEach(function (m, i) { m.material = skin[i]; });
    renderer.render(scene, camera);
  }

  function loop() {
    raf = 0;
    if (!visible || document.hidden) return;
    draw();
    if (!still) raf = requestAnimationFrame(loop);
  }
  function wake() { if (!raf) raf = requestAnimationFrame(loop); }

  // draw only while the scan step is on screen
  new IntersectionObserver(function (entries) {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) { clock.getDelta(); wake(); }
  }).observe(stage);
  document.addEventListener("visibilitychange", wake);
  window.addEventListener("scroll", wake, { passive: true });
  new ResizeObserver(function () { resize(); wake(); }).observe(stage);

  // turn the dog by dragging sideways; vertical swipes still scroll the page
  let grabbed = null;
  canvas.addEventListener("pointerdown", function (e) {
    grabbed = { x: e.clientX, from: drag };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", function (e) {
    if (!grabbed) return;
    drag = grabbed.from + (e.clientX - grabbed.x) * 0.01;
    wake();
  });
  ["pointerup", "pointercancel"].forEach(function (name) {
    canvas.addEventListener(name, function () { grabbed = null; });
  });

  // the canvas takes over the description of the picture it replaces, in the current language
  const picture = stage.querySelector(".scan__color");
  function label() { if (picture) canvas.setAttribute("aria-label", picture.alt); }
  label();
  if (picture) new MutationObserver(label).observe(picture, { attributes: true, attributeFilter: ["alt"] });

  stage.appendChild(canvas);
  stage.classList.add("scan--3d");
  resize();
  wake();
  window.__dog3d = { draw: draw, renderer: renderer, scene: scene };   // for checks from the console
}

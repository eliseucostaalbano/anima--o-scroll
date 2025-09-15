import * as THREE from 'three';
import getLayer from './getLayer.js';
import { OBJLoader } from "jsm/loaders/OBJLoader.js";
import getConstelação from './getConstelação.js';

const w = window.innerWidth;
const h = window.innerHeight;
const cena = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 5;
const canvas = document.getElementById('three-canvas');
const renderer = new THREE.WebGLRenderer({ antialias: true, canvas});
renderer.setSize(w, h);

let scrollPosY = 0;
function initScene({ geo }) {

const geometria = geo;
geometria.center()
const texLoader = new THREE.TextureLoader();
const material = new THREE.MeshMatcapMaterial({ 
  matcap: texLoader.load('./assets/blue.jpg'),
  });

const astro = new THREE.Mesh(geometria, material);
astro.position.set(1.5, -0.5, 0);
cena.add(astro);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444);
cena.add(hemiLight);

// Sprites BG
const gradientBackground = getLayer({
  hue: 0.5,
  numSprites: 8,
  opacity: 0.2,
  radius: 10,
  size: 24,
  z: -15.5,
});
cena.add(gradientBackground);

const constelação = getConstelação({ numEstrelas: 4500 });
cena.add(constelação);

let goalPos = 0;
const rate = 0.1;

function animate() {
  requestAnimationFrame(animate);
  goalPos = Math.PI * scrollPosY;
  astro.rotation.y -= (astro.rotation.y - (goalPos * 1.0)) * rate;
  constelação.position.z -=  (constelação.position.z - goalPos * 8) * rate;
  renderer.render(cena, camera);
}

animate();
}

const manager = new THREE.LoadingManager();
const loader = new OBJLoader(manager);
let sceneData = {};
manager.onLoad = () => initScene(sceneData);

loader.load('./assets/astronaut.obj', (obj) => {
  let geometria;
  obj.traverse((child) => {
    if (child.type === "Mesh") {
      geometria = child.geometry;
    }
  });
  sceneData.geo = geometria;
});


window.addEventListener("scroll", () => {
  scrollPosY = (window.scrollY / document.body.clientHeight);
});


function handleWindowResize () {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', handleWindowResize, false);
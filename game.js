
import * as THREE from 'three';
import { PointerLockControls } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/PointerLockControls.js';

try {
// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080d0b);
scene.fog = new THREE.FogExp2(0x080d0b, 0.035);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);
camera.position.set(0, 1.7, 5);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'low-power' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
document.getElementById('game').appendChild(renderer.domElement);

// LIGHTING
scene.add(new THREE.HemisphereLight(0x8899aa, 0x172014, 1));

const moon = new THREE.DirectionalLight(0x9aaacc, 1.2);
moon.position.set(-5, 10, 5);
scene.add(moon);

// GROUND
const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshStandardMaterial({ color: 0x172018 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = 0;
scene.add(ground);

// PATH
const path = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 100),
    new THREE.MeshStandardMaterial({ color: 0x29251d })
);
path.rotation.x = -Math.PI / 2;
path.position.set(0, 0.02, -20);
scene.add(path);

// TREES
function createTree(x, z) {
    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.3, 3, 7),
        new THREE.MeshStandardMaterial({ color: 0x38271b })
    );
    trunk.position.set(x, 1.5, z);
    scene.add(trunk);

    const leaves = new THREE.Mesh(
        new THREE.ConeGeometry(1.5, 4, 7),
        new THREE.MeshStandardMaterial({ color: 0x102719 })
    );
    leaves.position.set(x, 4, z);
    scene.add(leaves);
}

for (let i = 0; i < 45; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (5 + Math.random() * 12);
    const z = -Math.random() * 65;
    createTree(x, z);
}

// SMALL VILLAGE HOUSE
function createHouse(x, z) {
    const house = new THREE.Mesh(
        new THREE.BoxGeometry(4, 2.8, 4),
        new THREE.MeshStandardMaterial({ color: 0x49392b })
    );
    house.position.set(x, 1.4, z);
    scene.add(house);

    const roof = new THREE.Mesh(
        new THREE.ConeGeometry(3.2, 2, 4),
        new THREE.MeshStandardMaterial({ color: 0x211713 })
    );
    roof.position.set(x, 3.8, z);
    roof.rotation.y = Math.PI / 4;
    scene.add(roof);
}

createHouse(-8, -15);
createHouse(9, -28);

// FLASHLIGHT
const flashlight = new THREE.SpotLight(
    0xffe6b0, 5, 25, Math.PI / 7, 0.4, 1
);
camera.add(flashlight);
flashlight.position.set(0, 0, 0);
flashlight.target.position.set(0, 0, -1);
camera.add(flashlight.target);
scene.add(camera);

// FIRST PERSON CONTROLS
const controls = new PointerLockControls(camera, renderer.domElement);

const overlay = document.getElementById('instructions');

document.getElementById('start').addEventListener('click', () => {
    controls.lock();
});

controls.addEventListener('lock', () => {
    overlay.style.display = 'none';
});

controls.addEventListener('unlock', () => {
    overlay.style.display = 'grid';
});

// MOVEMENT
const keys = {};
const velocity = 7;

window.addEventListener('keydown', (event) => {
    keys[event.code] = true;
});

window.addEventListener('keyup', (event) => {
    keys[event.code] = false;
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    if (controls.isLocked) {
        if (keys['KeyW']) controls.moveForward(velocity * delta);
        if (keys['KeyS']) controls.moveForward(-velocity * delta);
        if (keys['KeyA']) controls.moveRight(-velocity * delta);
        if (keys['KeyD']) controls.moveRight(velocity * delta);

        camera.position.y = 1.7;
    }

    renderer.render(scene, camera);
}

animate();

// RESIZE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
} catch (error) {
    console.error('The 3D prototype could not start:', error);
    const errorScreen = document.getElementById('game-error');
    if (errorScreen) errorScreen.style.display = 'grid';
}

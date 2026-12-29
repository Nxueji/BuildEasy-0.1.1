import * as THREE from 'three';
import { player } from "../user";

let baseWidth = 160; //基准宽(改比例改这里)
let viewHeight = 0;
let viewWidth = baseWidth;

let aspect = window.innerWidth / window.innerHeight;

if (aspect >= 1) {
    viewHeight = baseWidth / aspect;
} if (aspect < 1) {
    //占位
}

export const camera = new THREE.OrthographicCamera(
    -(viewWidth / 2),
    viewWidth / 2,
    viewHeight / 2,
    -(viewHeight / 2),
    0.1, 1000);

export function updateCamera() {
    camera.position.set(player.x, 100, player.z + 17.6);
    camera.up.set(0, 0, -1);
    camera.lookAt(player.x, 0, player.z);
}


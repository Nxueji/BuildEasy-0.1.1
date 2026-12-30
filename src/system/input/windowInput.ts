
import * as THREE from 'three';
import { updateRaycaster } from "../../render/raycaster";
import { creatFloor } from "../../objects/objects/floor";
import { updateScene } from "../../render/scene";
//keyboard

export const keyboard: any = {};
window.addEventListener("keydown", (event) => {
    keyboard[event.code] = true;
})
window.addEventListener("keyup", (event) => {
    keyboard[event.code] = false;
})

//mouse

const LEFT = 0;
const MIDDLE = 1;
const RIGHT = 2;

export let mouseRecord = {
    x: 0,
    y: 0,
    left: false,
    middle: false,
    right: false,
}

window.addEventListener("mousedown", (event) => {
    mouseRecord.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouseRecord.y = -(event.clientY / window.innerHeight) * 2 + 1;
    if (event.button === LEFT) {
        mouseRecord.left = true;
        updateRaycaster();
        creatFloor();
        updateScene();
    }
    if (event.button === MIDDLE) {
        mouseRecord.middle = true;
        updateRaycaster();
    }
    if (event.button === RIGHT) {
        mouseRecord.right = true;
        updateRaycaster();
    }
})

window.addEventListener("mouseup", (event) => {
    if (event.button === LEFT) {
        mouseRecord.left = false;
    }
    if (event.button === MIDDLE) {
        mouseRecord.middle = false;
    }
    if (event.button === RIGHT) {
        mouseRecord.right = false;
    }
})

export const vector2 = new THREE.Vector2();
export function record() {
    vector2.set(mouseRecord.x, mouseRecord.y)
}
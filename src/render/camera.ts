import * as THREE from 'three';

let baseWidth = 160; //基准宽(改比例改这里)
let viewHeight = 0;
let viewWidth = baseWidth;

const aspect = window.innerWidth / window.innerHeight;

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


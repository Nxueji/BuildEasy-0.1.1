import * as THREE from 'three';
import { creatFromFloor } from "../objects/objects/floor";

export const scene = new THREE.Scene();

scene.background = new THREE.Color('#8dd1de');

//tets
const gr = new THREE.GridHelper(100, 100, '#ad6060', '#4d4d4d')
scene.add(gr);
//break

export function updateScene() {
    scene.add(creatFromFloor[creatFromFloor.length-1]);
}

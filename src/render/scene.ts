import * as THREE from 'three';
import { creatFromFloor } from "../objects/objects/floor";

export const scene = new THREE.Scene();

scene.add(creatFromFloor[0]);

scene.background = new THREE.Color('#8dd1de');

//tets
const gr = new THREE.GridHelper(100,100,'none','#4d4d4d')
scene.add(gr);
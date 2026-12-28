import * as THREE from 'three';

export const scene = new THREE.Scene();

scene.background = new THREE.Color('#5b5151');

//tets
const gr = new THREE.GridHelper(100,100,'none','#bdbdbd')
scene.add(gr);
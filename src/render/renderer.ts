import * as THREE from 'three';
import { camera } from "./camera";
import { scene } from "./scene";

const renderer = new THREE.WebGLRenderer({antialias:true});

renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.render(scene,camera);
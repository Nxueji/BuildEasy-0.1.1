import * as THREE from 'three';
import { creatFloor } from "../objects/objects/floor";
import { scene } from './scene';

export const renderer = new THREE.WebGLRenderer({antialias:true});

renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);


scene.add(creatFloor()!);
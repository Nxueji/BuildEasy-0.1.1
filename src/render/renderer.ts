import * as THREE from 'three';

export const renderer = new THREE.WebGLRenderer({antialias:true});

renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);


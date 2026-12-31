
import * as THREE from 'three';

export const ambient = new THREE.AmbientLight('#d8dfb4',0.4);

export const dirLight = new THREE.DirectionalLight('#d8dfb4',0.4)
dirLight.position.set(-5,10,5)
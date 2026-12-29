import * as THREE from 'three';
import { camera } from "./camera";
import { vector2 } from "../system/input/windowInput";

const raycaster = new THREE.Raycaster();
export function updateRaycaster() {
    raycaster.setFromCamera(vector2, camera);
}


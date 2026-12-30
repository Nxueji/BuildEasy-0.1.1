import * as THREE from 'three';
import { camera } from "./camera";
import { vector2,mouseRecord } from "../system/input/windowInput";

const raycaster = new THREE.Raycaster();
export const target = new THREE.Vector3();
const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

export function updateRaycaster() {

    raycaster.setFromCamera(vector2, camera);

    raycaster.ray.intersectPlane(plane, target)
}
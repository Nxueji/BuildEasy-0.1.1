import * as THREE from 'three';
import { camera } from "./camera";
import { mouseRecord } from "../system/input/windowInput";


const vector2 = new THREE.Vector2();
const raycaster = new THREE.Raycaster();
export const target = new THREE.Vector3();
const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

export function updateRaycaster() {
    vector2.set(mouseRecord.x, mouseRecord.y)

    raycaster.setFromCamera(vector2, camera);

    raycaster.ray.intersectPlane(plane, target)

    console.log(`x:${target.x},y:${target.y},z:${target.z}`)
}

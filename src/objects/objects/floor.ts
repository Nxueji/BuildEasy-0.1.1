import * as THREE from 'three';
import { sceneObject } from "./floorRegistry";
import { target } from "../../render/raycaster";

export let creatFromFloor: any[] = [];

let floorId: string

export function creatFloor() {
    for (const item of sceneObject) {
        floorId = item.id

        const geometry = new THREE.PlaneGeometry(4, 4);

        const baseColorURL = new URL(`../../assets/textures/floor/${floorId}/${floorId}_BaseColor.png`,import.meta.url).href;
        const roughnessURL = new URL(`../../assets/textures/floor/${floorId}/${floorId}_Roughness.png`,import.meta.url).href;
        const normalURL = new URL(`../../assets/textures/floor/${floorId}/${floorId}_Normal.png`,import.meta.url).href;
        const aoURL = new URL(`../../assets/textures/floor/${floorId}/${floorId}_AO.png`,import.meta.url).href;

        const loader = new THREE.TextureLoader();
        const baseColor = loader.load(`${baseColorURL}`);
        const roughness = loader.load(`${roughnessURL}`);
        const normal = loader.load(`${normalURL}`);
        const ao = loader.load(`${aoURL}`);
        baseColor.colorSpace = THREE.SRGBColorSpace;

        geometry.setAttribute(`uv1`,geometry.attributes.uv)

        const material = new THREE.MeshStandardMaterial({
            map: baseColor,
            normalMap: normal,
            roughnessMap: roughness,
            aoMap: ao
        })

        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.set(target.x,target.y,target.z);

        creatFromFloor.push(mesh);
    }
}
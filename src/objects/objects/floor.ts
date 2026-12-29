import * as THREE from 'three';
import { sceneObject } from "./floorRegistry";

export let creatFromFloor: any[] = [];

let floorId: string
export function creatFloor() {
    for (const item of sceneObject) {
        floorId = item.id

        const geometry = new THREE.PlaneGeometry(4, 4);

        const loader = new THREE.TextureLoader();
        const baseColor = loader.load(`assets/textures/floor/${floorId}/${floorId}_BaseColor.png`);
        const roughness = loader.load(`assets/textures/floor/${floorId}/${floorId}_Roughness.png`);
        const normal = loader.load(`assets/textures/floor/${floorId}/${floorId}_Normal.png`);
        const ao = loader.load(`assets/textures/floor/${floorId}/${floorId}_AO.png`);
        baseColor.colorSpace = THREE.SRGBColorSpace;

        const material = new THREE.MeshStandardMaterial({
            map: baseColor,
            normalMap: normal,
            roughnessMap: roughness,
            aoMap: ao
        })

        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.x = -Math.PI / 2;

        creatFromFloor.push(mesh);
    }
}

function go() {
    const ok = true;
    if (ok === true) {
        creatFloor();
    } else (console.log("false"))
}

go();



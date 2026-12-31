
import { target } from "../render/raycaster";

let putX: number;
let putZ: number;

//floor
export interface SceneObject {
    name: string,
    id: string,
    sizeX: number,
    sizeZ: number,
}

const base22 = {
    x: 2,
    z: 2,
}
const base44NotPut = {
    x: 4,
    z: 4,
}

export function put22_44(): boolean { //应用于floor

    const posX = target.x //获取位置
    const posZ = target.z //获取位置

    let mathX: number = 0;
    let mathZ: number = 0;

    //not put
    if (posX > 0) { mathX = Math.floor(posX / base44NotPut.x) };
    if (posZ > 0) { mathZ = Math.floor(posZ / base44NotPut.z) };
    if (posX === 0) { mathX = 0 };
    if (posZ === 0) { mathZ = 0 };
    if (posX < 0) { mathX = Math.ceil(posX / base44NotPut.x) };
    if (posZ < 0) { mathZ = Math.ceil(posZ / base44NotPut.z) };
    //math notPut
    if (mathX * base44NotPut.x === posX || mathZ * base44NotPut.z === posZ) {
        return false;
    } else {
        
    }

    console.log(`distanceBase,x:${putX},y:${putZ},
        targetX:${target.x}`);

    return false;
}
import { entities } from "../base/npc";
import { renderer } from "../../render/renderer";
import { camera } from "../../render/camera";
import { updateCamera } from "../../render/camera";
import { scene } from "../../render/scene";
import { record } from "../input/windowInput";
import { updateRaycaster } from "../../render/raycaster";
let LAST_TIME = Date.now();
const TICK_TIME = 1/20;
let accumulator = 0;

export function worldLoop(){
    let NOW_TIME = Date.now();
    let dt = Math.min((NOW_TIME - LAST_TIME)/1000,0.1);
    LAST_TIME = NOW_TIME;
    accumulator += dt;
    while (accumulator >= TICK_TIME) {
        for (const item of entities) {
            item.move(TICK_TIME);
        }
        accumulator -= TICK_TIME;
    }

    updateCamera();
    record();
    updateRaycaster();
    renderer.render(scene,camera)

    requestAnimationFrame(worldLoop);
}
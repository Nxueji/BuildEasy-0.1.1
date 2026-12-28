import { CreatNpc } from "../../base/npc";
import { keyboard } from "../../input/windowInput";

export class Player extends CreatNpc {

    move(dt: number) {
        const dis = this.getStep(dt)
        if (keyboard["KeyW"]) this.z -= dis;
        if (keyboard["KeyS"]) this.z += dis;
        if (keyboard["KeyA"]) this.x -= dis;
        if (keyboard["KeyD"]) this.x += dis;

    }
}


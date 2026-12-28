import { CreatNpc } from "../../base/npc";
import { keyboard } from "../../input/windowInput";


class Player extends CreatNpc {

    move(dt:number) {
        const dis = this.getStep(dt)
        if (keyboard === "w") {
            this.z = this.z - dis
        }
    }

}

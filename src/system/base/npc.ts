
export const entities: CreatNpc[] = [];

export class CreatNpc {
    name:string;
    x:number;
    y:number = 0;
    z:number;
    speed:number;

    constructor(name:string,x:number,y:number,z:number,speed:number) {
        this.name = name;
        this.x = x;
        this.z = z;
        this.speed = speed;
        entities.push(this);
    }
    
    getStep(dt:number){
        return this.speed * dt;
    }
    move(dt:number){

    }
}


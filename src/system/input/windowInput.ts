
//keyboard

export const keyboard:any = {};
window.addEventListener("keydown",(event)=>{
    keyboard[event.code] = true;
})
window.addEventListener("keyup",(event)=>{
    keyboard[event.code] = false;
})
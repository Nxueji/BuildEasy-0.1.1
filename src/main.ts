import './style.css'; 
import { worldLoop } from "./system/main/worldLoop";
import { renderer } from "./render/renderer";

document.body.appendChild(renderer.domElement);

worldLoop();


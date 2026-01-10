import { DisplayObject } from "pixi.js";
import { scene } from "../globals";
import { StepOrder } from "../objects/step-order";

export function mxnClampToLevel(obj: DisplayObject) {
    return obj
        .step(() => {
            obj.position.set(
                Math.max(0, Math.min(obj.x, scene.level.width)),
                Math.max(0, Math.min(obj.y, scene.level.height)),
            );
        }, StepOrder.BeforeCamera);
}

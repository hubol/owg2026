import { DisplayObject } from "pixi.js";

export function mxnReceivesSwordDamage(obj: DisplayObject) {
    return obj
        .dispatches<"damage_received:sword">()
        .track(mxnReceivesSwordDamage);
}

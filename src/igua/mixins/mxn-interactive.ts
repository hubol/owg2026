import { DisplayObject } from "pixi.js";

export function mxnInteractive(obj: DisplayObject, title: string) {
    return obj
        .merge({ mxnInteractive: { title } })
        .dispatches<"interactive:interact">()
        .track(mxnInteractive);
}

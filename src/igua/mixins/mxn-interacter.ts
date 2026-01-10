import { Container } from "pixi.js";
import { objText } from "../../assets/fonts";
import { Instances } from "../../lib/game-engine/instances";
import { Key } from "../globals";
import { mxnBoilSeed } from "./mxn-boil-seed";
import { mxnInteractive } from "./mxn-interactive";

export function mxnInteracter(obj: Container) {
    const collisionObj = obj.children.last;

    const textObj = objText.XLargeIrregular("", { tint: 0xffffff, align: "center" })
        .mixin(mxnBoilSeed)
        .anchored(0.5, 1)
        .zIndexed(100)
        .show(obj)
        .at(0, -64);

    return obj
        .autoSorted()
        .step(() => {
            const interactiveObj = collisionObj.collidesOne(Instances(mxnInteractive));

            textObj.text = interactiveObj?.mxnInteractive.title ?? "";

            if (interactiveObj && Key.justWentDown("Space")) {
                interactiveObj.dispatch("interactive:interact");
            }
        });
}

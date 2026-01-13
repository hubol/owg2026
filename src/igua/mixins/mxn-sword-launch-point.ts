import { DisplayObject } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Instances } from "../../lib/game-engine/instances";
import { Rng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { objPlayer } from "../objects/obj-player";
import { objSword } from "../objects/obj-sword";
import { Progress } from "../systems/progress";
import { mxnInteractive } from "./mxn-interactive";

export function mxnSwordLaunchPoint(obj: DisplayObject) {
    return obj
        .mixin(mxnInteractive, "Good place to launch a sword")
        .handles("interactive:interact", () => {
            if (!Progress.hasSwordOfHolyLight) {
                Sfx.Fail.play();
                return;
            }

            Progress.hasSwordOfHolyLight = false;
            const facingX = Math.sign(Instances(objPlayer)[0]?.objPlayerPuppet?.facingPolar?.x ?? Rng.intp())
                || Rng.intp();

            objSword(vnew(facingX, 0).scale(4)).at(obj.getWorldCenter()).show();
        });
}

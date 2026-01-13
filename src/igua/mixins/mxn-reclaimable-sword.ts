import { DisplayObject, Sprite } from "pixi.js";
import { Coro } from "../../lib/game-engine/routines/coro";
import { factor, interp, interpvr } from "../../lib/game-engine/routines/interp";
import { cyclic } from "../../lib/math/number";
import { Progress } from "../systems/progress";
import { mxnInteractive } from "./mxn-interactive";

export function mxnReclaimableSword(obj: Sprite) {
    return obj
        .track(mxnReclaimableSword)
        .mixin(mxnInteractive, "")
        .dispatchesValue<"sword:reclaim", DisplayObject>()
        .handles("interactive:interact", (self) => {
            if (self.visible) {
                Progress.hasSwordOfHolyLight = true;
                self.visible = false;
                self.mxnInteractive.title = "";
            }
        })
        .invisible()
        .coro(function* (self) {
            const angle = self.angle;
            const position = self.vcpy();

            self.handles("sword:reclaim", (_, projectileSwordObj) => {
                self.at(projectileSwordObj);
                self.angle = cyclic(projectileSwordObj.angle, 0, 360);
                projectileSwordObj.visible = false;
                self.visible = true;

                self.coro(function* () {
                    yield* Coro.all([
                        interp(self, "angle").steps(16).to(cyclic(angle, 0, 360) + 720).over(450),
                        interpvr(self).factor(factor.sine).to(position).over(600),
                    ]);
                    projectileSwordObj.destroy();
                });

                self.mxnInteractive.title = "Retrieve sword";
            });
        });
}

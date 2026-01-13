import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { container } from "../../lib/pixi/container";
import { mxnBoilFlip } from "../mixins/mxn-boil-flip";
import { mxnBoilPivot } from "../mixins/mxn-boil-pivot";
import { mxnFacePivotToPlayer } from "../mixins/mxn-face-pivot-to-player";
import { objSolidBlock } from "./obj-terrain";

const [txTail, txBody, txMouthAndForearms, txPupil, txShield] = Tx.Characters.GuardianCat.split({ width: 160 });

export function objGuardianCat() {
    return container(
        Sprite.from(txTail).mixin(mxnBoilPivot),
        Sprite.from(txBody),
        Sprite.from(txMouthAndForearms).mixin(mxnFacePivotToPlayer, 5),
        Sprite.from(txPupil).mixin(mxnFacePivotToPlayer, 8),
        Sprite.from(txShield).mixin(mxnBoilFlip),
    )
        .coro(function* (self) {
            const blockObj = objSolidBlock().at(self).invisible().scaled(self.width, self.height);
            self.on("destroyed", () => {
                if (!blockObj.destroyed) {
                    blockObj.destroy();
                }
            });
        })
        .pivoted(0, 11);
}

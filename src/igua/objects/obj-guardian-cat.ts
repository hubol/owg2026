import { Container, Sprite } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { factor, interpvr } from "../../lib/game-engine/routines/interp";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Rng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { mxnBoilFlip } from "../mixins/mxn-boil-flip";
import { mxnBoilPivot } from "../mixins/mxn-boil-pivot";
import { mxnFacePivotToPlayer } from "../mixins/mxn-face-pivot-to-player";
import { mxnReceivesSwordDamage } from "../mixins/mxn-receives-sword-damage";
import { objSolidBlock } from "./obj-terrain";

const [txTail, txBody, txMouthAndForearms, txPupil, txShield] = Tx.Characters.GuardianCat.split({ width: 160 });

export function objGuardianCat() {
    const shieldObj = Sprite.from(txShield).mixin(mxnBoilFlip);

    return container<Container>(
        Sprite.from(txTail).mixin(mxnBoilPivot),
        Sprite.from(txBody),
        Sprite.from(txMouthAndForearms).mixin(mxnFacePivotToPlayer, 5),
        Sprite.from(txPupil).mixin(mxnFacePivotToPlayer, 8),
        shieldObj,
    )
        .mixin(mxnReceivesSwordDamage)
        .handles("damage_received:sword", (self) => {
            if (shieldObj.destroyed) {
                return;
            }
            self.play(Sfx.GuardianCatDefeat.rate(0.95, 1.05));
            shieldObj.destroy();
            for (const childObj of self.children) {
                childObj
                    .step(self => {
                        self.y += Rng.intc(1, 3);
                    });
            }

            self.flipV(-1);
            const speed = vnew(Rng.intp() * 4, -5);
            self
                .step(self => {
                    self.add(speed);
                    speed.x *= 0.9;
                    speed.y += 0.4;
                })
                .coro(function* () {
                    yield sleep(1500);
                    self.destroy();
                });
        })
        .coro(function* (self) {
            const blockObj = objSolidBlock().at(self).invisible().scaled(self.width, self.height);
            yield () => shieldObj.destroyed;
            blockObj.enabled = false;
        })
        .pivoted(0, 11);
}

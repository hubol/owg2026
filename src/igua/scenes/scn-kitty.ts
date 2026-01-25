import { Sprite } from "pixi.js";
import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { Tx } from "../../assets/textures";
import { factor, interpvr } from "../../lib/game-engine/routines/interp";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Rng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { renderer } from "../current-pixi-renderer";
import { Key, scene } from "../globals";
import { mxnBoilPivot } from "../mixins/mxn-boil-pivot";
import { objIndexedSprite } from "../objects/utils/obj-indexed-sprite";

export function scnKitty() {
    const lvl = Lvl.Kitty();

    {
        lvl.PlanetGroup.mixin(mxnBoilPivot);
    }

    {
        objKitty().at(lvl.KittyStartMarker).show();
    }

    {
        scene.stage
            .coro(function* () {
                while (true) {
                    objUfo().show();
                    yield sleep(Rng.intc(5000, 9000));
                }
            });
    }
}

function objKitty() {
    let unit = 0;
    let nextRotation = 0;

    let jumpOffset = 0;
    let jumpSpeed = 0;

    return objIndexedSprite(Tx.Kitty.Runnin.split({ count: 2 }))
        .pivoted(33, 62)
        .coro(function* (self) {
            while (true) {
                yield sleep(300);
                self.textureIndex = (self.textureIndex + 1) % self.textures.length;
                self.rotation = nextRotation;
            }
        })
        .coro(function* (self) {
            const start = self.vcpy();
            const radius = 70;
            const origin = start.add(0, radius);

            self.step(() => {
                if (Key.isDown("Space") && jumpOffset === 0) {
                    jumpSpeed = 4;
                }

                jumpOffset += jumpSpeed;
                jumpSpeed -= 0.3;
                if (jumpOffset <= 0) {
                    jumpOffset = 0;
                    jumpSpeed = 0;
                }

                unit += 0.005;

                nextRotation = (1 - Math.round(unit * 4) / 4) * Math.PI;
                const radians = unit * Math.PI;
                self.at(origin).add(vnew(Math.sin(radians), Math.cos(radians)), radius + jumpOffset);
            });
        });
}

function objUfo() {
    return Sprite.from(Tx.Kitty.Ufo)
        .mixin(mxnBoilPivot)
        .coro(function* (self) {
            const unit = Rng.vunit();
            self.at(unit.vcpy().scale(600).add(renderer.width / 2, renderer.height / 2).vround());
            const target = unit.vcpy().scale(-600).add(renderer.width / 2, renderer.height / 2).vround();
            yield interpvr(self).factor(factor.sine).to(target).over(Rng.intc(5000, 9000));
            self.destroy();
        });
}

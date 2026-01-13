import { Sprite } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Rng } from "../../lib/math/rng";
import { Vector } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { scene } from "../globals";
import { mxnCameraSubject } from "../mixins/mxn-camera-subject";
import { mxnReceivesSwordDamage } from "../mixins/mxn-receives-sword-damage";
import { mxnReclaimableSword } from "../mixins/mxn-reclaimable-sword";

export function objSword(speed: Vector) {
    let angle = 0;
    const soundInstance = Sfx.SwordFlight.loop().rate(0.99, 1.01).playInstance();

    let isDisposing = false;
    function dispose() {
        if (isDisposing) {
            return;
        }
        isDisposing = true;
        soundInstance.linearRamp("gain", 0, 0.3);
        scene.stage.coro(function* () {
            yield sleep(400);
            soundInstance.stop();
        });
    }

    return Sprite.from(Tx.World.Sword)
        .track(mxnCameraSubject)
        .anchored(0.5, 0.5)
        .coro(function* (self) {
            while (true) {
                const duration = Rng.intc(300, 900);
                soundInstance.linearRamp("rate", Rng.float(0.99, 1.01), duration / 1000);
                yield sleep(duration);
            }
        })
        .coro(function* (self) {
            self.play(Sfx.SwordThrow.rate(0.95, 1.05));

            const movementObj = container()
                .step(() => {
                    for (const collidedObj of self.collidesAll(Instances(mxnReceivesSwordDamage))) {
                        collidedObj.dispatch("damage_received:sword");
                    }
                    self.add(speed);
                    angle += speed.vlength * (Math.sign(speed.x) || 1);
                    self.angle = Math.round(angle / 45) * 45;

                    if (
                        self.x < 0 || self.y < 0 || self.x > scene.level.width
                        || self.y > scene.level.height
                    ) {
                        self.destroy();
                    }
                })
                .show(self);

            yield () => {
                const collidedObj = self.collidesOne(Instances(mxnReclaimableSword));
                if (collidedObj) {
                    dispose();
                    collidedObj.dispatch("sword:reclaim", self);
                    return true;
                }

                return false;
            };

            movementObj.destroy();
        })
        .on("destroyed", dispose);
}

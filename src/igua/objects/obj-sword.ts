import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { Vector } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { scene } from "../globals";
import { mxnCameraSubject } from "../mixins/mxn-camera-subject";
import { mxnReceivesSwordDamage } from "../mixins/mxn-receives-sword-damage";
import { mxnReclaimableSword } from "../mixins/mxn-reclaimable-sword";

export function objSword(speed: Vector) {
    let angle = 0;

    return Sprite.from(Tx.World.Sword)
        .track(mxnCameraSubject)
        .anchored(0.5, 0.5)
        .coro(function* (self) {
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
                    collidedObj.dispatch("sword:reclaim", self);
                    return true;
                }

                return false;
            };

            movementObj.destroy();
        });
}

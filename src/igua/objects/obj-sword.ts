import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { Vector } from "../../lib/math/vector-type";
import { scene } from "../globals";
import { mxnCameraSubject } from "../mixins/mxn-camera-subject";
import { mxnReceivesSwordDamage } from "../mixins/mxn-receives-sword-damage";

export function objSword(speed: Vector) {
    let angle = 0;

    return Sprite.from(Tx.World.Sword)
        .track(mxnCameraSubject)
        .anchored(0.5, 0.5)
        .step(self => {
            let collided = false;
            for (const collidedObj of self.collidesAll(Instances(mxnReceivesSwordDamage))) {
                collidedObj.dispatch("damage_received:sword");
                collided = true;
            }
            self.add(speed);
            angle += speed.vlength * (Math.sign(speed.x) || 1);
            self.angle = Math.round(angle / 45) * 45;

            // TODO
            if (collided || self.x < 0 || self.y < 0 || self.x > scene.level.width || self.y > scene.level.height) {
                self.destroy();
            }
        });
}

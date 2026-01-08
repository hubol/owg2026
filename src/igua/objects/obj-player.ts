import { Graphics, Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { approachLinear, nlerp } from "../../lib/math/number";
import { vnew } from "../../lib/math/vector-type";
import { CollisionShape } from "../../lib/pixi/collision";
import { container } from "../../lib/pixi/container";
import { Key } from "../globals";
import { mxnPhysics } from "../mixins/mxn-physics";
import { StepOrder } from "./step-order";

const [
    txTail0,
    txBody0,
    txWhiskerLeft,
    txWhiskerRight,
    txEyes0,
    txMouth0,
    txFeet0,
    txArms0,
    txArms1,
    txArms2,
    txFeet1,
    txFeet2,
    txFeetAirborne,
    txArmsFalling,
] = Tx.Oddwarg.Player.split({ width: 112 });

const v = vnew();

export function objPlayer() {
    return objPlayerPuppet()
        .pivoted(55, 80)
        .mixin(mxnPhysics, { debug: false, gravity: 0.3, physicsRadius: 20 })
        .step(self => {
            let dx = 0;
            if (Key.isDown("ArrowRight")) {
                dx += 1;
            }
            if (Key.isDown("ArrowLeft")) {
                dx -= 1;
            }
            if (Key.justWentDown("Space") && self.isOnGround) {
                self.speed.y = -7;
            }

            self.speed.x = approachLinear(self.speed.x, dx * 4, 0.2);

            if (self.speed.isZero) {
                self.objPlayerPuppet.pedometer = 0;
            }
            else {
                v.at(self.speed).normalize();
                self.objPlayerPuppet.pedometer += Math.abs(self.speed.x / 60);
            }
            self.objPlayerPuppet.facingPolar.moveTowards(v, 0.1);

            if (!self.isOnGround) {
                self.objPlayerPuppet.airborneDirection = self.speed.y === 0 ? 1 : Math.sign(self.speed.y);
            }
            else {
                self.objPlayerPuppet.airborneDirection = 0;
            }
        })
        .track(objPlayer);
}

function objPlayerPuppet() {
    const api = {
        airborneDirection: 0,
        facingPolar: vnew(1, 0),
        pedometer: 0,
    };

    const mouthObj = Sprite.from(txMouth0);
    const eyesObj = Sprite.from(txEyes0);
    const whiskerRightObj = Sprite.from(txWhiskerRight);
    const whiskerLeftObj = Sprite.from(txWhiskerLeft);
    const tailObj = Sprite.from(txTail0).pivoted(37, 0).at(37, 0);
    const armsObj = Sprite.from(txArms0).pivoted(55, 0).at(55, 0);
    const feetObj = Sprite.from(txFeet0).pivoted(55, 0).at(55, 0);

    const rootObj = container(
        tailObj,
        Sprite.from(txBody0),
        feetObj,
        armsObj,
        whiskerLeftObj,
        whiskerRightObj,
        eyesObj,
        mouthObj,
    );

    const collisionObj = new Graphics()
        .beginFill(0xff0000)
        .drawRect(26, 14, 56, 80)
        .invisible();

    return container(
        rootObj,
        collisionObj,
    )
        .collisionShape(CollisionShape.DisplayObjects, [collisionObj])
        .merge({ objPlayerPuppet: api })
        .step(() => {
            {
                let { x, y } = api.facingPolar;
                x = (x + 1) / 2;
                y = (y + 1) / 2;

                eyesObj.at(nlerp(-11, 0, x), nlerp(-2, 2, y));
                mouthObj.at(nlerp(-15, 4, x), nlerp(-2, 2, y));
                whiskerLeftObj.at(nlerp(-2, 4, x), nlerp(-4, 4, y));
                whiskerRightObj.at(nlerp(-6, -2, x), nlerp(-4, 4, y));
                tailObj.x = approachLinear(tailObj.x, api.facingPolar.x < 0 ? 77 : 37, 4);
                tailObj.scale.x = tailObj.x > 57 ? -1 : 1;
            }

            {
                if (api.pedometer === 0 || api.airborneDirection !== 0) {
                    armsObj.texture = txArms0;
                    feetObj.texture = txFeet0;
                    rootObj.pivot.y = 0;
                }
                else {
                    const unit = api.pedometer % 1;
                    armsObj.texture = unit < 0.5 ? txArms1 : txArms2;
                    feetObj.texture = unit < 0.5 ? txFeet2 : txFeet1;
                    rootObj.pivot.y = Math.abs(unit - 0.25) < 0.2 ? 3 : 0;
                }

                armsObj.scale.x = tailObj.scale.x;
                feetObj.scale.x = armsObj.scale.x;
            }

            {
                if (api.airborneDirection === 0) {
                    return;
                }

                feetObj.texture = txFeetAirborne;
                armsObj.texture = api.airborneDirection > 0 ? txArmsFalling : txArms0;
            }
        }, StepOrder.BeforeCamera);
}

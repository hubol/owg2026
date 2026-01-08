import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { approachLinear, nlerp } from "../../lib/math/number";
import { vnew } from "../../lib/math/vector-type";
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

            if (!self.speed.isZero) {
                v.at(self.speed).normalize();
            }
            self.objPlayerPuppet.facingPolar.moveTowards(v, 0.1);
        });
}

function objPlayerPuppet() {
    const api = {
        facingPolar: vnew(1, 0),
    };

    const mouthObj = Sprite.from(txMouth0);
    const eyesObj = Sprite.from(txEyes0);
    const whiskerRightObj = Sprite.from(txWhiskerRight);
    const whiskerLeftObj = Sprite.from(txWhiskerLeft);
    const tailObj = Sprite.from(txTail0).pivoted(37, 0).at(37, 0);

    return container(
        tailObj,
        Sprite.from(txBody0),
        Sprite.from(txFeet0),
        Sprite.from(txArms0),
        whiskerLeftObj,
        whiskerRightObj,
        eyesObj,
        mouthObj,
    )
        .merge({ objPlayerPuppet: api })
        .step(() => {
            let { x, y } = api.facingPolar;
            x = (x + 1) / 2;
            y = (y + 1) / 2;

            eyesObj.at(nlerp(-11, 0, x), nlerp(-2, 2, y));
            mouthObj.at(nlerp(-15, 4, x), nlerp(-2, 2, y));
            whiskerLeftObj.at(nlerp(-2, 4, x), nlerp(-4, 4, y));
            whiskerRightObj.at(nlerp(-6, -2, x), nlerp(-4, 4, y));
            tailObj.x = approachLinear(tailObj.x, api.facingPolar.x < 0 ? 77 : 37, 4);
            tailObj.scale.x = tailObj.x > 57 ? -1 : 1;
        }, StepOrder.BeforeCamera);
}

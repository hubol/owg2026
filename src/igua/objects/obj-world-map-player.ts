import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { Key } from "../globals";
import { mxnCameraSubject } from "../mixins/mxn-camera-subject";
import { mxnClampToLevel } from "../mixins/mxn-clamp-to-level";
import { mxnInteracter } from "../mixins/mxn-interacter";
import { objPlayerPuppet } from "./obj-player";

export function objWorldMapPlayer() {
    const puppetObj = objPlayerPuppet();

    const input = vnew();
    const speed = vnew();

    return container(puppetObj)
        .mixin(mxnInteracter, [0, -64])
        .mixin(mxnCameraSubject)
        .mixin(mxnClampToLevel)
        .step(self => {
            input.at(0, 0);

            if (Key.isDown("ArrowRight")) {
                input.x += 1;
            }
            if (Key.isDown("ArrowLeft")) {
                input.x -= 1;
            }
            if (Key.isDown("ArrowDown")) {
                input.y += 1;
            }
            if (Key.isDown("ArrowUp")) {
                input.y -= 1;
            }

            if (!input.isZero) {
                puppetObj.objPlayerPuppet.facingPolar.moveTowards(input, 0.2);
            }

            speed.moveTowards(input.isZero ? input : input.normalize().scale(4), 0.2);

            if (speed.isZero) {
                puppetObj.objPlayerPuppet.pedometer = 0;
            }
            else {
                puppetObj.objPlayerPuppet.pedometer += speed.vlength / 60;
            }

            self.add(speed);
        });
}

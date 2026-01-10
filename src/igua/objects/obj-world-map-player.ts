import { objText } from "../../assets/fonts";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { Key } from "../globals";
import { mxnCameraSubject } from "../mixins/mxn-camera-subject";
import { objPlayerPuppet } from "./obj-player";

export function objWorldMapPlayer() {
    const puppetObj = objPlayerPuppet();
    const textObj = objText.XLargeIrregular("", { tint: 0xffffff, align: "center" })
        .anchored(0.5, 1);

    const input = vnew();
    const speed = vnew();

    return container(
        puppetObj,
        textObj,
    )
        .mixin(mxnCameraSubject)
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

            speed.moveTowards(input.isZero ? input : input.normalize().scale(2), 0.3);

            if (speed.isZero) {
                puppetObj.objPlayerPuppet.pedometer = 0;
            }
            else {
                puppetObj.objPlayerPuppet.pedometer += speed.vlength / 30;
            }

            self.add(speed);
        });
}

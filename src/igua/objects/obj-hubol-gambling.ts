import { Graphics, Sprite } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { approachLinear } from "../../lib/math/number";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { mxnBoilPivot } from "../mixins/mxn-boil-pivot";

const [
    txMachine,
    txHappyBody,
    txHappyFace,
    txSadBody,
    txSadFace,
    txGloss,
    txHubolBody,
    txHubolArm0,
    txHubolArm1,
    txChair,
] = Tx.Characters.HubolGambling.split({ width: 166 });

export function objHubolGambling() {
    const screenMaskObj = new Graphics()
        .beginFill(0xffffff)
        .drawRect(82, 25, 63, 82);

    let screen: "empty" | "happy" | "sad" = "empty";

    const happyObj = container(
        Sprite.from(txHappyBody).mixin(mxnBoilPivot),
        Sprite.from(txHappyFace).mixin(mxnBoilPivot),
    )
        .at(0, 90);

    const sadObj = container(
        Sprite.from(txSadBody).mixin(mxnBoilPivot),
        Sprite.from(txSadFace).mixin(mxnBoilPivot),
    )
        .at(0, 90);

    const screenObj = container(
        happyObj,
        sadObj,
    )
        .masked(screenMaskObj);

    const hubolArmObj = Sprite.from(txHubolArm0);

    const hubolObj = container(
        Sprite.from(txHubolBody),
        hubolArmObj,
    )
        .mixin(mxnBoilPivot);

    const api = {
        outcomes: new Array<"win" | "lose">(),
    };

    return container(
        Sprite.from(txMachine),
        screenObj,
        screenMaskObj,
        Sprite.from(txGloss),
        hubolObj,
        Sprite.from(txChair),
    )
        .merge({ objHubolGambling: api })
        .step(() => {
            happyObj.y = approachLinear(happyObj.y, screen === "happy" ? 0 : 90, 10);
            sadObj.y = approachLinear(sadObj.y, screen === "sad" ? 0 : 90, 10);
        })
        .coro(function* () {
            while (true) {
                yield () => api.outcomes.length > 0;

                screen = "empty";

                hubolArmObj.texture = txHubolArm1;
                yield sleep(100);
                Sfx.Gamble.rate(0.95, 1.05).play();
                hubolArmObj.texture = txHubolArm0;
                yield sleep(100);
                const outcome = api.outcomes.some(value => value === "win") ? "win" : "lose";
                api.outcomes.length = 0;
                screen = outcome === "win" ? "happy" : "sad";
                yield sleep(400);
            }
        });
}

import { Container, Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { container } from "../../lib/pixi/container";
import { objCollectibleFruit } from "../objects/obj-collectible-fruit";
import { objPlayer } from "../objects/obj-player";
import { LocalFruits } from "../systems/spawn-collectible-fruits";

const txFail = Tx.World.SecretFail;
const txPass = Tx.World.SecretPass;

export function mxnSecret(obj: Container) {
    const secretCheckObj0 = objSecretCheck(() => {
        const playerFruitValue = Instances(objPlayer)[0]?.objPlayerPuppet?.heldFruitAppearance?.value ?? -1;
        return playerFruitValue >= LocalFruits.value.bestPossible;
    })
        .at(0, -10);
    const secretCheckObj1 = objSecretCheck(() => Instances(objCollectibleFruit).length == 0)
        .at(0, 10);

    container(secretCheckObj0, secretCheckObj1)
        .at(24, 0)
        .show(obj);

    return obj
        .dispatches<"secret:conditions_met">()
        .coro(function* (self) {
            yield () => secretCheckObj0.texture === txPass && secretCheckObj1.texture === txPass;
            self.dispatch("secret:conditions_met");
        });
}

function objSecretCheck(isPassed: () => boolean) {
    return Sprite.from(txFail)
        .anchored(0.5, 0.5)
        .step(self => {
            // TODO sfx
            self.texture = isPassed() ? txPass : txFail;
        });
}

import { Container, DisplayObject, Sprite } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { EscapeTickerAndExecute } from "../../lib/game-engine/asshat-ticker";
import { sleepf } from "../../lib/game-engine/routines/sleep";
import { Null } from "../../lib/types/null";
import { ZIndex } from "../core/scene/z-index";
import { sceneStack } from "../globals";
import { Progress } from "../systems/progress";
import { mxnInteractive } from "./mxn-interactive";

export function mxnGateway(obj: Container, title: string, sceneFn: () => void) {
    const isClosed = Progress.disabledGates.has(sceneFn.name);
    let disabledObj = Null<Sprite>();

    return obj
        .mixin(mxnInteractive, isClosed ? `${title}\nClosed` : title)
        .handles("interactive:interact", () => {
            if (isClosed) {
                Sfx.Fail.play();
                disabledObj?.coro(function* (self) {
                    self.scale.at(1.2, 1.2);
                    yield sleepf(10);
                    self.scale.at(1, 1);
                });
                return;
            }

            obj
                .coro(function* () {
                    Sfx.Gateway.rate(0.95, 1.05).play();
                    throw new EscapeTickerAndExecute(() => sceneStack.replace(sceneFn, { useGameplay: false }));
                });
        })
        .coro(function* () {
            if (isClosed) {
                disabledObj = Sprite.from(Tx.World.Disabled)
                    .anchored(0.5, 0.5)
                    .at(obj instanceof Sprite ? obj : [obj.width / 2, obj.height / 2].vround().add(obj))
                    .zIndexed(ZIndex.BackDecals)
                    .show();
            }
        });
}

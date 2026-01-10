import { DisplayObject } from "pixi.js";
import { EscapeTickerAndExecute } from "../../lib/game-engine/asshat-ticker";
import { sceneStack } from "../globals";
import { mxnInteractive } from "./mxn-interactive";

export function mxnGateway(obj: DisplayObject, title: string, sceneFn: () => void) {
    return obj
        .mixin(mxnInteractive, title)
        .handles("interactive:interact", () =>
            obj
                .coro(function* () {
                    throw new EscapeTickerAndExecute(() => sceneStack.replace(sceneFn, { useGameplay: false }));
                }));
}

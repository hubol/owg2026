import { Sprite, TilingSprite } from "pixi.js";
import { NoAtlasTx } from "../../assets/no-atlas-textures";
import { scene } from "../globals";

export function objFinishLine() {
    return new TilingSprite(NoAtlasTx.FinishLine, 32, scene.level.height)
        .track(objFinishLine)
        .coro(function* (self) {
            self.y = 0;
        });
}

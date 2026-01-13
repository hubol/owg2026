import { Sprite, TilingSprite } from "pixi.js";
import { OgmoEntities } from "../../assets/generated/levels/generated-ogmo-project-data";
import { NoAtlasTx } from "../../assets/no-atlas-textures";
import { ZIndex } from "../core/scene/z-index";
import { scene } from "../globals";

export function objFinishLine({ values: { stealsSword } }: OgmoEntities.FinishLine) {
    return new TilingSprite(NoAtlasTx.FinishLine, 32, scene.level.height)
        .merge({ objFinishLine: { stealsSword } })
        .track(objFinishLine)
        .coro(function* (self) {
            self.y = 0;
        })
        .zIndexed(ZIndex.BackDecals - 1);
}

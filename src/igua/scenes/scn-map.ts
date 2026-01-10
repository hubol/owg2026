import { Graphics, Sprite } from "pixi.js";
import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { Tx } from "../../assets/textures";
import { interpvr } from "../../lib/game-engine/routines/interp";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { container } from "../../lib/pixi/container";
import { renderer } from "../current-pixi-renderer";
import { layers } from "../globals";
import { mxnGateway } from "../mixins/mxn-gateway";
import { objWorldMapPlayer } from "../objects/obj-world-map-player";
import { Progress } from "../systems/progress";
import { scnForest } from "./scn-forest";
import { scnGallery } from "./scn-gallery";
import { scnHole } from "./scn-hole";

export function scnMap() {
    const lvl = Lvl.Map();

    {
        objWorldMapPlayer().at(lvl.OddwargMarker).show();
    }

    {
        lvl.Hole0
            .mixin(mxnGateway, "Hole World", scnHole);
    }

    {
        lvl.ForestRegion
            .mixin(mxnGateway, "Forest", scnForest);
    }

    {
        lvl.MyHouseDoor
            .mixin(mxnGateway, "I have " + Progress.items.length + " items here", scnGallery);
    }

    objTitle().at(renderer.width, renderer.height).show(layers.overlay.localObj);
}

function objTitle() {
    const tx = Tx.Title;
    const maskObj = new Graphics()
        .beginFill(0xffffff)
        .drawRect(0, 0, tx.width, tx.height)
        .at(tx.width, tx.height);

    return container(
        Sprite.from(tx).masked(maskObj),
        maskObj,
    )
        .pivoted(tx.width, tx.height)
        .coro(function* () {
            yield interpvr(maskObj).to(0, 0).over(1000);
            yield sleep(1000);
            yield interpvr(maskObj).to(-tx.width, -tx.height).over(1000);
        });
}

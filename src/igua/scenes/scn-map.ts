import { Graphics, Sprite } from "pixi.js";
import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { Mzk } from "../../assets/music";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { interpvr } from "../../lib/game-engine/routines/interp";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { Jukebox } from "../core/igua-audio";
import { ZIndex } from "../core/scene/z-index";
import { renderer } from "../current-pixi-renderer";
import { layers } from "../globals";
import { mxnCameraSubject } from "../mixins/mxn-camera-subject";
import { mxnGateway } from "../mixins/mxn-gateway";
import { mxnInteractive } from "../mixins/mxn-interactive";
import { objHubol } from "../objects/obj-hubol";
import { objWorldMapPlayer } from "../objects/obj-world-map-player";
import { DataItem, Progress, SaveFile } from "../systems/progress";
import { scnDojo } from "./scn-dojo";
import { scnForest } from "./scn-forest";
import { scnGallery } from "./scn-gallery";
import { scnHole } from "./scn-hole";

export function scnMap() {
    SaveFile.save();
    Jukebox.play(Mzk.Misk);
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
        lvl.DojoRegion
            .mixin(mxnGateway, "Feline Lair", scnDojo);
    }

    {
        lvl.MyHouseDoor
            .mixin(mxnGateway, "I have " + Progress.items.length + " items here", scnGallery);
    }

    {
        objHubol()
            .at(lvl.HubolMarker)
            .mixin(mxnInteractive, "Talk to Hubol")
            .handles("interactive:interact", self => {
                if (self.objHubol.isSpeaking) {
                    return;
                }

                const mapSfx = Sfx.Dialog.Hubol.Map;
                const sound = Rng.choose(
                    mapSfx.Misc0,
                    mapSfx.Misc1,
                    mapSfx.Misc2,
                    mapSfx.Misc3,
                    mapSfx.Misc4,
                    mapSfx.Misc5,
                );
                self.coro(function* () {
                    yield* self.objHubol.speak(sound);
                });
            })
            .step(self => {
                const dx = self.x - Instances(mxnCameraSubject)[0].x;

                if (dx !== 0) {
                    self.scale.x = Math.sign(dx);
                }
            })
            .zIndexed(ZIndex.BackDecals)
            .show();
    }

    {
        lvl.CompleteStar.visible = new Set(Progress.items).size >= DataItem.ids.length;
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

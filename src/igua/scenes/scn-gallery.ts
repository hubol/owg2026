import { Sprite } from "pixi.js";
import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { Mzk } from "../../assets/music";
import { NoAtlasTx } from "../../assets/no-atlas-textures";
import { Jukebox } from "../core/igua-audio";
import { mxnGateway } from "../mixins/mxn-gateway";
import { mxnInteractive } from "../mixins/mxn-interactive";
import { LocalPipeMesh } from "../objects/obj-terrain";
import { DataItem, Progress } from "../systems/progress";
import { scnMap } from "./scn-map";

export function scnGallery() {
    LocalPipeMesh.value.texture = NoAtlasTx.PipeGallery;
    const lvl = Lvl.Gallery();

    {
        lvl.ExitDoor
            .mixin(mxnGateway, "Done here", scnMap);
    }

    {
        Object.entries(lvl).forEach(([maybeItemId, obj]) => {
            if (!(obj instanceof Sprite && DataItem.isId(maybeItemId))) {
                return;
            }

            let count = 0;
            for (let i = 0; i < Progress.items.length; i++) {
                if (Progress.items[i] === maybeItemId) {
                    count += 1;
                }
            }

            if (count === 0) {
                obj.destroy();
            }
            else {
                const interactiveObj = obj.mixin(mxnInteractive, "I have " + count + " of those.");
                if (maybeItemId === "Boombox") {
                    interactiveObj.mxnInteractive.title += "\nPlays low quality music.";
                    interactiveObj.handles("interactive:interact", () => Jukebox.play(Mzk.Gaol));
                }
            }
        });
    }
}

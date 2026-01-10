import { Sprite } from "pixi.js";
import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { mxnGateway } from "../mixins/mxn-gateway";
import { mxnInteracter } from "../mixins/mxn-interacter";
import { mxnInteractive } from "../mixins/mxn-interactive";
import { DataItem, Progress } from "../systems/progress";
import { scnMap } from "./scn-map";

export function scnGallery() {
    const lvl = Lvl.Gallery();

    {
        lvl.ExitDoor
            .mixin(mxnGateway, "Done here", scnMap);
    }

    {
        lvl.Oddwarg
            .mixin(mxnInteracter, [54, 8]);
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
                obj.mixin(mxnInteractive, "I have " + count + " of those.");
            }
        });
    }
}

import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { mxnGateway } from "../mixins/mxn-gateway";
import { mxnInteractive } from "../mixins/mxn-interactive";
import { objWorldMapPlayer } from "../objects/obj-world-map-player";
import { Progress } from "../systems/progress";
import { scnForest } from "./scn-forest";
import { scnTest } from "./scn-test";

export function scnMap() {
    const lvl = Lvl.Map();

    {
        objWorldMapPlayer().at(lvl.OddwargMarker).show();
    }

    {
        lvl.Hole0
            .mixin(mxnGateway, "Hole World", scnTest);
    }

    {
        lvl.ForestRegion
            .mixin(mxnGateway, "Forest", scnForest);
    }

    {
        lvl.MyHouseDoor
            .mixin(mxnInteractive, "I have " + Progress.items.length + " items here");
    }
}

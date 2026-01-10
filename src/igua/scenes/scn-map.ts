import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { mxnGateway } from "../mixins/mxn-gateway";
import { objWorldMapPlayer } from "../objects/obj-world-map-player";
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
}

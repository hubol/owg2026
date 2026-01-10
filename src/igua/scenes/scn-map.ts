import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { objWorldMapPlayer } from "../objects/obj-world-map-player";

export function scnMap() {
    const lvl = Lvl.Map();

    {
        objWorldMapPlayer().at(lvl.OddwargMarker).show();
    }
}

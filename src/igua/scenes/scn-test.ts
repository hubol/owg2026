import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { objPlayer } from "../objects/obj-player";

export function scnTest() {
    const lvl = Lvl.Test();
    objPlayer().at(lvl.PlayerMarker).show();
}

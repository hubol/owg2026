import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { objPlayer } from "../objects/obj-player";
import { spawnCollectibleFruits } from "../systems/spawn-collectible-fruits";

export function scnTest() {
    const lvl = Lvl.Test();
    objPlayer().at(lvl.PlayerMarker).show();
    spawnCollectibleFruits("few_traps");
}

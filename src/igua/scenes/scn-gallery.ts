import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { mxnGateway } from "../mixins/mxn-gateway";
import { mxnInteracter } from "../mixins/mxn-interacter";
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
}

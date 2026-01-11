import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { mxnSecret } from "../mixins/mxn-secret";

export function scnHole() {
    const lvl = Lvl.Hole();

    {
        lvl.WorldSecret.mixin(mxnSecret);
        lvl.WorldHolyLight.visible = false;
    }
}

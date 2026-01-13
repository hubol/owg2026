import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { mxnReclaimableSword } from "../mixins/mxn-reclaimable-sword";
import { mxnSwordLaunchPoint } from "../mixins/mxn-sword-launch-point";

export function scnDojo() {
    const lvl = Lvl.Dojo();

    {
        lvl.LaunchSwordSpot0
            .mixin(mxnSwordLaunchPoint);

        lvl.SwordReclaimLeft
            .mixin(mxnReclaimableSword);

        lvl.SwordReclaimRight
            .mixin(mxnReclaimableSword);
    }
}

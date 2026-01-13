import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { Key, scene } from "../globals";
import { mxnSwordLaunchPoint } from "../mixins/mxn-sword-launch-point";
import { Progress } from "../systems/progress";

export function scnDojo() {
    const lvl = Lvl.Dojo();

    {
        lvl.LaunchSwordSpot0
            .mixin(mxnSwordLaunchPoint);
    }

    scene.stage.step(() => {
        if (Key.justWentDown("KeyH")) {
            Progress.hasSwordOfHolyLight = true;
        }
    });
}

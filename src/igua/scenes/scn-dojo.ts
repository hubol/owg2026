import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { NoAtlasTx } from "../../assets/no-atlas-textures";
import { Environment } from "../../lib/environment";
import { Key, scene } from "../globals";
import { mxnReclaimableSword } from "../mixins/mxn-reclaimable-sword";
import { mxnSwordLaunchPoint } from "../mixins/mxn-sword-launch-point";
import { LocalPipeMesh } from "../objects/obj-terrain";
import { Progress } from "../systems/progress";

export function scnDojo() {
    LocalPipeMesh.value.texture = NoAtlasTx.PipeDojo;
    const lvl = Lvl.Dojo();

    {
        lvl.LaunchSwordSpot0
            .mixin(mxnSwordLaunchPoint);

        lvl.SwordReclaimLeft
            .mixin(mxnReclaimableSword);

        lvl.SwordReclaimRight
            .mixin(mxnReclaimableSword);

        lvl.SwordReclaimFinishLine
            .mixin(mxnReclaimableSword);
    }

    scene.stage.step(() => {
        if (Key.justWentDown("KeyH") && Environment.isDev) {
            Progress.hasSwordOfHolyLight = true;
        }
    });
}

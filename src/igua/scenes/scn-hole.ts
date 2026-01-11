import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { interp } from "../../lib/game-engine/routines/interp";
import { mxnInteractive } from "../mixins/mxn-interactive";
import { mxnSecret } from "../mixins/mxn-secret";
import { Progress } from "../systems/progress";

export function scnHole() {
    const lvl = Lvl.Hole();

    {
        lvl.WorldHolyLight.alpha = 0;
        lvl.WorldSecret
            .mixin(mxnSecret)
            .handles("secret:conditions_met", (self) => {
                // TODO sfx
                self.coro(function* () {
                    yield interp(lvl.WorldHolyLight, "alpha").steps(4).to(0.5).over(500);
                    lvl.WorldHolyLight
                        .mixin(mxnInteractive, "Receive Sword of Holy Light")
                        .handles("interactive:interact", (self) => {
                            if (!Progress.hasSwordOfHolyLight) {
                                // TODO sfx
                                Progress.hasSwordOfHolyLight = true;

                                self.coro(function* () {
                                    yield interp(self, "alpha").steps(4).to(0).over(500);
                                    self.destroy();
                                });
                            }

                            self.mxnInteractive.title = "Sword received.";
                        });
                });
            });

        if (Progress.hasSwordOfHolyLight) {
            lvl.WorldSecret.destroy();
        }
    }
}

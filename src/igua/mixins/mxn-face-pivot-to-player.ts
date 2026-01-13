import { Container, DisplayObject } from "pixi.js";
import { Instances } from "../../lib/game-engine/instances";
import { Integer } from "../../lib/math/number-alias-types";
import { objPlayer } from "../objects/obj-player";

export function mxnFacePivotToPlayer(obj: Container, distance: Integer) {
    return obj
        .step(self => {
            const playerObj = Instances(objPlayer)[0];

            if (!playerObj) {
                return;
            }

            const polar = (self.getWorldCenter().x - playerObj.x) / self.width;
            self.pivot.x = Math.round(Math.max(-1, Math.min(1, polar)) * distance);
        });
}

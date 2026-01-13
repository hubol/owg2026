import { Graphics, Sprite } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { EscapeTickerAndExecute } from "../../lib/game-engine/asshat-ticker";
import { Instances } from "../../lib/game-engine/instances";
import { isOnScreen } from "../../lib/game-engine/logic/is-on-screen";
import { holdf } from "../../lib/game-engine/routines/hold";
import { interpv, interpvr } from "../../lib/game-engine/routines/interp";
import { approachLinear, nlerp } from "../../lib/math/number";
import { Rng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { CollisionShape } from "../../lib/pixi/collision";
import { container } from "../../lib/pixi/container";
import { Null } from "../../lib/types/null";
import { ZIndex } from "../core/scene/z-index";
import { Key, scene, sceneStack } from "../globals";
import { mxnCameraSubject } from "../mixins/mxn-camera-subject";
import { mxnInteracter } from "../mixins/mxn-interacter";
import { mxnPhysics } from "../mixins/mxn-physics";
import { scnMap } from "../scenes/scn-map";
import { Progress } from "../systems/progress";
import { objCollectibleFruit } from "./obj-collectible-fruit";
import { objCompleteLevel } from "./obj-complete-level";
import { objFinishLine } from "./obj-finish-line";
import { FruitAttributes, objFruit } from "./obj-fruit";
import { StepOrder } from "./step-order";

const [
    txTail0,
    txBody0,
    txWhiskerLeft,
    txWhiskerRight,
    txEyes0,
    txMouth0,
    txFeet0,
    txArms0,
    txArms1,
    txArms2,
    txFeet1,
    txFeet2,
    txFeetAirborne,
    txArmsFalling,
] = Tx.Oddwarg.Player.split({ width: 112 });

const v = vnew();

export function objPlayer() {
    const puppetObj = objPlayerPuppet();

    const collisionObj = new Graphics()
        .beginFill(0xff0000)
        .drawRect(26, 14, 56, 80)
        .invisible()
        .show(puppetObj);

    // TODO does it need to be exposed?
    const api = {
        hasControl: true,
    };

    return puppetObj
        .collisionShape(CollisionShape.DisplayObjects, [collisionObj])
        .mixin(mxnInteracter, [54, 8])
        .mixin(mxnPhysics, { debug: false, gravity: 0.3, physicsRadius: 20 })
        .mixin(mxnCameraSubject)
        .handles("moved", (self, event) => {
            self.x = Math.max(0, Math.min(scene.level.width, self.x));
            self.y = Math.max(0, self.y);
            if (event.hitGround && !event.previousOnGround && event.previousSpeed.y > 1) {
                self.play(Sfx.Character.Land.rate(0.9, 1.1));
            }
        })
        .step(self => {
            let dx = 0;

            if (api.hasControl) {
                if (Key.isDown("ArrowRight")) {
                    dx += 1;
                }
                if (Key.isDown("ArrowLeft")) {
                    dx -= 1;
                }
                if (Key.justWentDown("Space") && self.isOnGround) {
                    self.play(Sfx.Character.Jump.rate(0.95, 1.05));
                    self.speed.y = -6.5;
                }
                if (Key.isDown("Space") && !self.isOnGround && self.speed.y < 0) {
                    self.speed.y -= 0.175;
                }
            }

            self.speed.x = approachLinear(self.speed.x, dx * 4, 0.2);

            if (self.speed.isZero) {
                self.objPlayerPuppet.pedometer = 0;
            }
            else {
                v.at(self.speed).normalize();
                self.objPlayerPuppet.pedometer += Math.abs(self.speed.x / 60);
            }
            self.objPlayerPuppet.facingPolar.moveTowards(v, 0.1);

            if (!self.isOnGround) {
                self.objPlayerPuppet.airborneDirection = self.speed.y === 0 ? 1 : Math.sign(self.speed.y);
            }
            else {
                self.objPlayerPuppet.airborneDirection = 0;
            }

            collisionObj.scale.y = self.isOnGround ? 0.75 : 1;

            if (!api.hasControl) {
                return;
            }

            {
                const collided = self.collidesOne(Instances(objCollectibleFruit));
                if (collided) {
                    self.play(Rng.choose(Sfx.CollectFruit0, Sfx.CollectFruit1).rate(0.95, 1.05));

                    const fruitAttributes = collided.objFruit.attributes;

                    self.objPlayerPuppet.heldFruitAppearance = self.objPlayerPuppet.heldFruitAppearance
                        ? FruitAttributes.createHybrid(self.objPlayerPuppet.heldFruitAppearance, fruitAttributes)
                        : FruitAttributes.createHybrid({ ...fruitAttributes, value: 0 }, fruitAttributes);

                    collided.destroy();
                }
            }

            const finishLineObj = self.collidesOne(Instances(objFinishLine));
            if (finishLineObj) {
                Sfx.FinishLine.play();
                api.hasControl = false;
                objCompleteLevel(self, finishLineObj.objFinishLine.stealsSword).show();
            }
        })
        .coro(function* (self) {
            yield holdf(() => api.hasControl && self.y >= scene.level.height && !isOnScreen(self), 30);
            throw new EscapeTickerAndExecute(() => sceneStack.replace(scnMap, { useGameplay: false }));
        })
        .track(objPlayer)
        .zIndexed(ZIndex.PlayerEntities);
}

export type ObjPlayer = ReturnType<typeof objPlayer>;

export function objPlayerPuppet() {
    let heldFruitAttributes = Null<FruitAttributes.Model>();
    let heldFruitWritesCount = 0;
    let swordAppearUnit = 0;

    const api = {
        airborneDirection: 0,
        facingPolar: vnew(1, 0),
        pedometer: 0,
        get heldFruitAppearance() {
            return heldFruitAttributes;
        },
        set heldFruitAppearance(value) {
            heldFruitAttributes = value;
            heldFruitWritesCount++;
        },
        // Pretty awkward... I guess it could be overridden with a call to `merge`...
        get hasSword() {
            return Progress.hasSwordOfHolyLight;
        },
    };

    if (api.hasSword) {
        swordAppearUnit = 1;
    }

    const mouthObj = Sprite.from(txMouth0);
    const eyesObj = Sprite.from(txEyes0);
    const whiskerRightObj = Sprite.from(txWhiskerRight);
    const whiskerLeftObj = Sprite.from(txWhiskerLeft);
    const tailObj = Sprite.from(txTail0).pivoted(37, 0).at(37, 0);
    const armsObj = Sprite.from(txArms0).pivoted(55, 0).at(55, 0);
    const feetObj = Sprite.from(txFeet0).pivoted(55, 0).at(55, 0);
    const swordBladeObj = Sprite.from(Tx.Oddwarg.Sword).at(12, 26);
    const swordStrapObj = Sprite.from(Tx.Oddwarg.SwordStrap).at(38, 53);
    const swordStrapMaskObj = new Graphics()
        .beginFill(0xffffff)
        .drawRect(0, 0, swordStrapObj.width, swordStrapObj.height)
        .at(swordStrapObj);
    swordStrapObj.masked(swordStrapMaskObj);

    const heldObj = container()
        .coro(function* (self) {
            let appliedHeldFruitWritesCount = -1;
            while (true) {
                yield () => appliedHeldFruitWritesCount !== heldFruitWritesCount;
                for (const child of self.children) {
                    yield interpvr(child).translate(0, -128).over(250);
                }

                appliedHeldFruitWritesCount = heldFruitWritesCount;

                self.removeAllChildren();
                if (api.heldFruitAppearance) {
                    const fruitObj = objFruit(api.heldFruitAppearance)
                        .pivotedUnit(0.5, 1)
                        .scaled(0, 0)
                        .show(self);

                    yield interpv(fruitObj.scale).steps(3).to(1, 1).over(250);
                }
            }
        })
        .pivoted(-57, -19);

    const rootObj = container(
        swordStrapMaskObj,
        swordBladeObj,
        tailObj,
        Sprite.from(txBody0),
        feetObj,
        swordStrapObj,
        armsObj,
        whiskerLeftObj,
        whiskerRightObj,
        eyesObj,
        mouthObj,
        heldObj,
    );

    return container(rootObj)
        .pivoted(55, 80)
        .merge({ objPlayerPuppet: api })
        .step((self) => {
            {
                let { x, y } = api.facingPolar;
                x = (x + 1) / 2;
                y = (y + 1) / 2;

                eyesObj.at(nlerp(-11, 0, x), nlerp(-2, 2, y));
                mouthObj.at(nlerp(-15, 4, x), nlerp(-2, 2, y));
                whiskerLeftObj.at(nlerp(-2, 4, x), nlerp(-4, 4, y));
                whiskerRightObj.at(nlerp(-6, -2, x), nlerp(-4, 4, y));
                tailObj.x = approachLinear(tailObj.x, api.facingPolar.x < 0 ? 77 : 37, 4);
                heldObj.x = nlerp(-8, 2, x);
                tailObj.scale.x = tailObj.x > 57 ? -1 : 1;
            }

            {
                if (api.pedometer === 0 || api.airborneDirection !== 0) {
                    armsObj.texture = txArms0;
                    feetObj.texture = txFeet0;
                    rootObj.pivot.y = 0;
                }
                else {
                    const previousFeetTexture = feetObj.texture;

                    const unit = api.pedometer % 1;
                    armsObj.texture = unit < 0.5 ? txArms1 : txArms2;
                    feetObj.texture = unit < 0.5 ? txFeet2 : txFeet1;
                    rootObj.pivot.y = Math.abs(unit - 0.25) < 0.2 ? 3 : 0;

                    if (previousFeetTexture !== feetObj.texture) {
                        self.play(
                            (feetObj.texture === txFeet1 ? Sfx.Character.Step0 : Sfx.Character.Step1).rate(0.95, 1.05),
                        );
                    }
                }

                armsObj.scale.x = tailObj.scale.x;
                feetObj.scale.x = armsObj.scale.x;
            }

            {
                if (api.airborneDirection === 0) {
                    return;
                }

                feetObj.texture = txFeetAirborne;
                armsObj.texture = api.airborneDirection > 0 ? txArmsFalling : txArms0;
            }
        }, StepOrder.BeforeCamera)
        .step(() => {
            if (api.hasSword && swordAppearUnit === 0) {
                Sfx.SwordAcquire.rate(0.95, 1.05).play();
            }

            swordAppearUnit = approachLinear(swordAppearUnit, api.hasSword ? 1 : 0, api.hasSword ? 0.03 : 0.05);

            {
                const strapAppearUnit = Math.max(0, Math.min(swordAppearUnit * 2, 1));

                swordStrapObj.visible = strapAppearUnit > 0;
                swordStrapObj.pivot.at(-30 * (1 - strapAppearUnit), -30 * (1 - strapAppearUnit)).vround();
            }

            {
                const bladeAppearUnit = Math.max(0, Math.min((swordAppearUnit - 0.5) * 2, 1));

                swordBladeObj.visible = bladeAppearUnit > 0;
                swordBladeObj.alpha = Math.round(Math.min(1, bladeAppearUnit * 2) * 2) / 2;
                swordBladeObj.pivot.at(50 * (1 - bladeAppearUnit), 50 * (1 - bladeAppearUnit)).vround();
            }
        }, StepOrder.BeforeCamera);
}

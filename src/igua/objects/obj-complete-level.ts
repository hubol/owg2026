import { Graphics } from "pixi.js";
import { objText } from "../../assets/fonts";
import { Sfx } from "../../assets/sounds";
import { EscapeTickerAndExecute } from "../../lib/game-engine/asshat-ticker";
import { Coro } from "../../lib/game-engine/routines/coro";
import { interpvr } from "../../lib/game-engine/routines/interp";
import { sleep, sleepf } from "../../lib/game-engine/routines/sleep";
import { approachLinear } from "../../lib/math/number";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { renderer } from "../current-pixi-renderer";
import { layers, scene, sceneStack } from "../globals";
import { scnMap } from "../scenes/scn-map";
import { DataItem, Progress } from "../systems/progress";
import { FruitAttributes, objFruit } from "./obj-fruit";
import { objHubol } from "./obj-hubol";
import { getLevelConfig } from "./obj-level-config";
import { ObjPlayer } from "./obj-player";

export function objCompleteLevel(playerObj: ObjPlayer) {
    return container()
        .coro(function* () {
            yield* Coro.race([
                Coro.chain([
                    () => playerObj.speed.y === 0 && playerObj.isOnGround,
                    sleep(1000),
                ]),
                sleep(5000),
            ]);

            const offscreenX = scene.camera.x + renderer.width + 60;
            const onscreenX = playerObj.x + 100;

            const hubolObj = objHubol().at(offscreenX, playerObj.y + 24).show();
            yield interpvr(hubolObj).to(onscreenX, hubolObj.y).over(2000);

            let attributes = playerObj.objPlayerPuppet.heldFruitAppearance;

            if (attributes) {
                yield* hubolObj.objHubol.speak(
                    Rng.choose(
                        Sfx.Dialog.Hubol.Complete.Nonzero0,
                        Sfx.Dialog.Hubol.Complete.Nonzero1,
                    ),
                );

                playerObj.objPlayerPuppet.heldFruitAppearance = null;
            }
            else {
                yield* hubolObj.objHubol.speak(Sfx.Dialog.Hubol.Complete.Null);
                attributes = { ...FruitAttributes.create(), value: Rng.intc(0, 5) };
            }

            yield sleep(500);

            const v = vnew();

            const fruitObj = objFruit(attributes)
                .step(self => self.moveTowards(v.at(hubolObj).add(0, -100), 4))
                .pivotedUnit(0.5, 1)
                .at(hubolObj)
                .show();

            yield sleep(500);

            yield interpvr(hubolObj).to(offscreenX, hubolObj.y).over(2000);
            fruitObj.destroy();

            const gameOutcomesObj = objGameOutcomes().show(layers.overlay.localObj);

            let prizesCount = 0;

            for (let i = 0; i < attributes.value; i++) {
                const outcome = Rng.float() < getLevelConfig().slotMachineChance ? "win" : "lose";
                if (outcome === "win") {
                    Progress.items.push(Rng.item(DataItem.ids));
                    prizesCount += 1;
                }
                // TODO sfx stuff
                gameOutcomesObj.objGameOutcomes.push(outcome);
                yield* sleepBasedOnIteration(i);
            }

            yield sleep(500);
            gameOutcomesObj.destroy();

            yield interpvr(hubolObj).to(onscreenX, hubolObj.y).over(2000);
            yield* hubolObj.objHubol.speak(
                prizesCount > 0
                    ? Rng.choose(
                        Sfx.Dialog.Hubol.Complete.Prizes0,
                        Sfx.Dialog.Hubol.Complete.Prizes0,
                    )
                    : Sfx.Dialog.Hubol.Complete.Noprizes,
            );
            yield sleep(500);

            throw new EscapeTickerAndExecute(() => sceneStack.replace(scnMap, { useGameplay: false }));
        });
}

function* sleepBasedOnIteration(i: Integer) {
    if (i < 15) {
        yield sleep(Math.max(50, 500 - i * 33));
    }
    else if (i < 50) {
        yield sleepf(3);
    }
    else if (i < 100) {
        yield sleepf(2);
    }
    else if (i < 150) {
        yield sleepf(1);
    }
    else {
        const denominator = 2 + Math.floor(i / 250);
        if (i % denominator === 0) {
            yield sleepf(1);
        }
    }
}

type Outcome = "win" | "lose";

function objGameOutcomes() {
    let winsCount = 0;
    let gamesCount = 0;

    const barObj = new Graphics();
    const barFrontObj = new Graphics();

    {
        const width = 256;
        const height = 32;

        barObj
            .beginFill(0xa00000)
            .drawRect(0, 0, width, height);

        barFrontObj
            .beginFill(0x008000)
            .drawRect(0, 0, width, height)
            .scaled(0, 1)
            .step(self => self.scale.x = approachLinear(self.scale.x, winsCount / gamesCount, 0.01));
    }

    const winsObj = objText.XLargeIrregular("", { tint: 0x808080 }).at(200, 200);
    const gamesObj = objText.XLargeIrregular("", { tint: 0x808080 }).at(200, 240);

    const api = {
        push(outcome: Outcome) {
            if (outcome === "win") {
                winsCount += 1;
            }
            gamesCount += 1;

            winsObj.text = " Wins: " + winsCount;
            gamesObj.text = "Games: " + gamesCount;
        },
    };

    return container(
        container(barObj, barFrontObj)
            .pivoted(barObj.width / 2, barObj.height / 2)
            .at(250, 100),
        winsObj,
        gamesObj,
    )
        .merge({ objGameOutcomes: api });
}

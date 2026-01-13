import { objText } from "../../assets/fonts";
import { Sfx } from "../../assets/sounds";
import { EscapeTickerAndExecute } from "../../lib/game-engine/asshat-ticker";
import { Coro } from "../../lib/game-engine/routines/coro";
import { interpvr } from "../../lib/game-engine/routines/interp";
import { sleep, sleepf } from "../../lib/game-engine/routines/sleep";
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
import { objHubolGambling } from "./obj-hubol-gambling";
import { getLevelConfig } from "./obj-level-config";
import { ObjPlayer } from "./obj-player";
import { objSword } from "./obj-sword";

export function objCompleteLevel(playerObj: ObjPlayer, stealSword: boolean) {
    return container()
        .coro(function* () {
            yield* Coro.race([
                Coro.chain([
                    () => playerObj.speed.y === 0 && playerObj.isOnGround,
                    sleep(1000),
                ]),
                sleep(5000),
            ]);

            if (stealSword && Progress.hasSwordOfHolyLight) {
                Progress.hasSwordOfHolyLight = false;
                const swordObj = objSword(vnew(0, -4)).at(playerObj).show();
                yield () => swordObj.destroyed;
            }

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
                    const itemId = DataItem.ids[Math.floor(Math.pow(Rng.float(), 10) * DataItem.ids.length)]
                        ?? DataItem.ids[0];
                    Progress.items.push(itemId);
                    prizesCount += 1;
                }
                // TODO sfx stuff
                gameOutcomesObj.objGameOutcomes.push(outcome);
                yield* sleepBasedOnIteration(i);
            }

            yield sleep(1500);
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

            if (Progress.disabledGates.size >= 2) {
                Progress.disabledGates.clear();
            }
            Progress.disabledGates.add(scene.source.name);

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

    const winsObj = objText.XLargeIrregular("", { tint: 0x808080 }).at(200, 200);
    const gamesObj = objText.XLargeIrregular("", { tint: 0x808080 }).at(200, 240);

    const hubolGamblingObj = objHubolGambling();

    const api = {
        push(outcome: Outcome) {
            hubolGamblingObj.objHubolGambling.outcomes.push(outcome);

            if (outcome === "win") {
                winsCount += 1;
            }
            gamesCount += 1;

            winsObj.text = " Wins: " + winsCount;
            gamesObj.text = "Games: " + gamesCount;
        },
    };

    return container(
        hubolGamblingObj.at(150, 20),
        winsObj,
        gamesObj,
    )
        .merge({ objGameOutcomes: api })
        .coro(function* (self) {
            let previousWinsCount = 0;
            self.step(() => {
                if (scene.ticker.ticks % 2 === 0 && winsCount > previousWinsCount) {
                    Sfx.Win.rate(0.95, 1 + Math.min(1, winsCount * 0.01)).play();
                    previousWinsCount = winsCount;
                }
            });
        });
}

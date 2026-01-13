import { Sprite } from "pixi.js";
import { objText } from "../../assets/fonts";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { EscapeTickerAndExecute } from "../../lib/game-engine/asshat-ticker";
import { Coro } from "../../lib/game-engine/routines/coro";
import { interp, interpvr } from "../../lib/game-engine/routines/interp";
import { sleep, sleepf } from "../../lib/game-engine/routines/sleep";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { ForceTintFilter } from "../../lib/pixi/filters/force-tint-filter";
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

            const overlayObj = container().show(layers.overlay.localObj);

            const gameOutcomesObj = objGameOutcomes().show(overlayObj);
            const prizeItemsObj = container().filtered(new ForceTintFilter(0x4E3E7F)).show(overlayObj);

            let prizesCount = 0;

            for (let i = 0; i < attributes.value; i++) {
                const outcome = Rng.float() < getLevelConfig().slotMachineChance ? "win" : "lose";
                if (outcome === "win") {
                    const itemId = DataItem.ids[Math.floor(Math.pow(Rng.float(), 4) * DataItem.ids.length)]
                        ?? DataItem.ids[0];
                    objPrizeItem(itemId).show(prizeItemsObj);
                    Progress.items.push(itemId);
                    prizesCount += 1;
                }
                gameOutcomesObj.objGameOutcomes.push(outcome);
                yield* sleepBasedOnIteration(i);
            }

            yield sleep(1500);
            overlayObj.destroy();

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

function objPrizeItem(id: DataItem.Id) {
    const tx = Tx.Items[id];
    const position = vnew(
        Rng.bool() ? Rng.intc(0, 150) : Rng.intc(300, renderer.width - tx.width),
        Rng.intc(0, renderer.height - tx.height),
    );
    return Sprite.from(tx)
        .coro(function* (self) {
            yield sleep(1000);
            yield interp(self, "alpha").steps(3).to(0).over(250);
            self.destroy();
        })
        .at(position);
}

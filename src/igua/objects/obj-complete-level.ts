import { Container, Sprite } from "pixi.js";
import { objText } from "../../assets/fonts";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { EscapeTickerAndExecute } from "../../lib/game-engine/asshat-ticker";
import { Sound } from "../../lib/game-engine/audio/sound";
import { Coro } from "../../lib/game-engine/routines/coro";
import { interpvr } from "../../lib/game-engine/routines/interp";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { approachLinear } from "../../lib/math/number";
import { Rng } from "../../lib/math/rng";
import { distance, vequals } from "../../lib/math/vector";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { renderer } from "../current-pixi-renderer";
import { layers, scene, sceneStack } from "../globals";
import { scnMap } from "../scenes/scn-map";
import { DataItem, Progress } from "../systems/progress";
import { FruitAttributes, objFruit } from "./obj-fruit";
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
                yield sleep(Math.max(50, 500 - i * 33));
            }

            yield () => gameOutcomesObj.objGameOutcomes.isScrolled;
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

type Outcome = "win" | "lose";

function objGameOutcomes() {
    let isScrolled = true;

    const scrollingObj = container<Container>()
        .step((self) => {
            {
                let y = 0;
                for (let i = 0; i < self.children.length; i++) {
                    const child = self.children[i];
                    child.visible = true;
                    child.y = y;
                    y += child.height + 2;
                }
            }

            {
                const target = Math.max(0, self.height - (renderer.height - 40));
                self.pivot.y = approachLinear(self.pivot.y, target, 4);
                isScrolled = self.pivot.y === target;
            }
        });

    const api = {
        get isScrolled() {
            return isScrolled;
        },
        push(outcome: Outcome) {
            objGameOutcome(outcome).invisible().show(scrollingObj);
        },
    };

    return container(scrollingObj)
        .merge({ objGameOutcomes: api });
}

function objGameOutcome(outcome: Outcome) {
    return objText.XLargeIrregular(
        outcome === "win" ? "Congratulations! You won." : "Game over. Play again.",
        {
            tint: 0x808080,
        },
    );
}

const [txHubolBody0, txHubolBody1, txHubolFace0, txHubolFace1] = Tx.Characters.Hubol.split({ count: 4 });

function objHubol() {
    let pedometer = 0;
    const bodyObj = Sprite.from(txHubolBody0);
    const faceObj = Sprite.from(txHubolFace0);

    const rootObj = container(
        bodyObj,
        faceObj,
    );

    const api = {
        *speak(sound: Sound) {
            faceObj.texture = txHubolFace1;
            const instance = faceObj.playInstance(sound);
            yield () => instance.ended;
            faceObj.texture = txHubolFace0;
        },
    };

    return container(rootObj)
        .merge({ objHubol: api })
        .pivoted(50, 114)
        .coro(function* (self) {
            const previous = self.vcpy();
            self.step(() => {
                if (vequals(self, previous)) {
                    pedometer = 0;
                }
                else {
                    pedometer += distance(self, previous);
                    const dx = self.x - previous.x;
                    if (dx !== 0) {
                        self.scale.x = Math.sign(-dx);
                    }
                    previous.at(self);
                }

                bodyObj.texture = (pedometer === 0 || pedometer % 50 > 25)
                    ? txHubolBody0
                    : txHubolBody1;

                rootObj.pivot.y = bodyObj.texture === txHubolBody1 ? 1 : 0;
            });
        })
        .coro(function* () {
            while (true) {
                yield sleep(333);
                if (faceObj.texture === txHubolFace1) {
                    faceObj.pivot.y = faceObj.pivot.y === 1 ? 0 : 1;
                }
                else {
                    faceObj.pivot.y = 0;
                }
            }
        });
}

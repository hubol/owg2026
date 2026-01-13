import { objText } from "../../assets/fonts";
import { Instances } from "../../lib/game-engine/instances";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { scene } from "../globals";
import { objCollectibleFruitSpawner } from "../objects/obj-collectible-fruit-spawner";
import { getLevelConfig } from "../objects/obj-level-config";
import { DataItem } from "../systems/progress";
import { FruitScenario, LocalFruits } from "../systems/spawn-collectible-fruits";
import { scnDojo } from "./scn-dojo";
import { scnForest } from "./scn-forest";
import { scnHole } from "./scn-hole";

export function scnTestRates() {
    const sceneFns = [
        scnHole,
        scnForest,
        scnDojo,
    ];

    const testerObjs = sceneFns.map((sceneFn, i) => objTester(sceneFn).at(0, i * 80));

    scene.stage.removeAllChildren();
    scene.camera.at(0, 0);
    container(...testerObjs)
        .show();

    let simulations = 0;
    let count = 0;

    objText.MediumBold("")
        .step(self => {
            for (let i = 0; i < 100; i++) {
                const index = Math.floor(Math.pow(Rng.float(), 4) * DataItem.ids.length);
                const rolledLast = index === DataItem.ids.length - 1;
                if (rolledLast) {
                    count++;
                }
                simulations++;
            }

            self.text = "Rolled last: " + count + " / " + simulations;
        })
        .at(300, 250)
        .show();
}

function objTester(sceneFn: Function) {
    scene.stage.removeAllChildren();
    sceneFn();

    const { name } = sceneFn;
    const totalFruitCount = Instances(objCollectibleFruitSpawner).length;
    const config = getLevelConfig();

    const fruitConfigStatistics = new StatisticsTracker<"bestPossibleFruitValue" | "wins" | "uniques">();

    function simulate() {
        const variants = FruitScenario.generateLevelFruitVariants(totalFruitCount, config);
        const bestPossibleFruitValue = FruitScenario.computeBestPossibleFruitValue(variants);

        const uniques = new Set<Integer>();
        let wins = 0;
        for (let i = 0; i < bestPossibleFruitValue; i++) {
            if (Rng.float() < config.slotMachineChance) {
                wins += 1;
                uniques.add(Math.floor(Math.pow(Rng.float(), 4) * DataItem.ids.length));
            }
        }

        fruitConfigStatistics.submit({ bestPossibleFruitValue, wins, uniques: uniques.size });
    }

    function simulatePreventingFrameDrops() {
        const start = performance.now();
        while (performance.now() < (start + 2)) {
            simulate();
        }
    }

    return objText.Medium("", { tint: 0xffffff })
        .step((self) => {
            simulatePreventingFrameDrops();
            self.text = `-- ${name}
             Min / Average / Max
fruit value: ${fruitConfigStatistics.minimum.bestPossibleFruitValue} / ${
                Math.round(fruitConfigStatistics.average.bestPossibleFruitValue)
            } / ${fruitConfigStatistics.maximum.bestPossibleFruitValue}
       wins: ${fruitConfigStatistics.minimum.wins} / ${
                Math.round(fruitConfigStatistics.average.wins)
            } / ${fruitConfigStatistics.maximum.wins}
    uniques: ${fruitConfigStatistics.minimum.uniques} / ${
                fruitConfigStatistics.average.uniques.toFixed(1)
            } / ${fruitConfigStatistics.maximum.uniques}
simulations: ${fruitConfigStatistics.submissions}`;
        });
}

class StatisticsTracker<T extends string, TValues extends Record<T, number> = Record<T, number>> {
    submissions: Integer = 0;
    readonly minimum: TValues = {} as any;
    readonly maximum: TValues = {} as any;
    readonly total: TValues = {} as any;

    get average(): TValues {
        if (this.submissions === 0) {
            return this.total;
        }

        return Object.fromEntries(
            Object.entries(this.total).map(([key, value]) => [key, (value as Integer) / this.submissions]),
        ) as TValues;
    }

    submit(values: TValues) {
        for (const key in values) {
            const value = values[key];
            if (this.minimum[key] === undefined || this.minimum[key] > value) {
                this.minimum[key] = value;
            }
            if (this.maximum[key] === undefined || this.maximum[key] < value) {
                this.maximum[key] = value;
            }
            // @ts-expect-error Go away
            this.total[key] = (this.total[key] ?? 0) + value;
        }
        this.submissions += 1;
    }
}

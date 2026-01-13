import { Instances } from "../../lib/game-engine/instances";
import { Logger } from "../../lib/game-engine/logger";
import { SceneLocal } from "../../lib/game-engine/scene-local";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { range } from "../../lib/range";
import { objCollectibleFruit } from "../objects/obj-collectible-fruit";
import { objCollectibleFruitSpawner } from "../objects/obj-collectible-fruit-spawner";
import { FruitAttributes } from "../objects/obj-fruit";
import { objFruitDirectory, objFruitDirectoryPlaceholder } from "../objects/obj-fruit-directory";
import { objLevelConfig } from "../objects/obj-level-config";

// The way information is shared is becoming spaghetti
export const LocalFruits = new SceneLocal(() => ({ bestPossible: 0 }), "LocalFruits");

export function spawnCollectibleFruits(config: objLevelConfig.Type) {
    const spawnerObjs = Instances(objCollectibleFruitSpawner);
    const variants = _generateLevelFruitVariants(spawnerObjs.length, config);
    const attributes = variants
        .flatMap(variant => range(variant.count).map(() => variant.attributes));

    Rng.shuffle(attributes);

    for (let i = 0; i < spawnerObjs.length; i++) {
        objCollectibleFruit(attributes[i] ?? attributes[0])
            .at(spawnerObjs[i])
            .show();
    }

    Instances(objFruitDirectoryPlaceholder).forEach(obj => objFruitDirectory(variants).at(obj).show());
    LocalFruits.value.bestPossible = _computeBestPossibleFruitValue(variants);
}

export namespace FruitScenario {
    export const generateLevelFruitVariants = _generateLevelFruitVariants;
    export const computeBestPossibleFruitValue = _computeBestPossibleFruitValue;
}

function _computeBestPossibleFruitValue(variants: Array<FruitVariant>) {
    const usedSet = new WeakSet<FruitVariant>();
    let currentFruitAttributes: FruitAttributes.Model.Constant = { ...FruitAttributes.create(), value: 0 };

    function use(variant: FruitVariant) {
        if (usedSet.has(variant)) {
            Logger.logAssertError("computeBestPossibleFruitValue", new Error("Trying to use already used fruit"), {
                variant,
            });
            return;
        }

        for (let i = 0; i < variant.count; i++) {
            currentFruitAttributes = FruitAttributes.createHybrid(currentFruitAttributes, variant.attributes);
        }
        usedSet.add(variant);
    }

    const negativeMultipliers = variants
        .filter(x => x.attributes.operation === "multiply" && x.attributes.value < 0)
        .flatMap(x => range(x.count).map(() => x.attributes.value))
        .sort((a, b) => b - a);

    const hasSubtractFruit = variants.some(x => x.attributes.operation === "subtract");

    if (hasSubtractFruit && negativeMultipliers.length > 0) {
        variants.filter(x => x.attributes.operation === "multiply" && x.attributes.value === 0).forEach(use);
    }

    variants.filter(x => x.attributes.operation === "subtract").forEach(use);

    if (negativeMultipliers.length === 0) {
        variants.filter(x => x.attributes.operation === "multiply" && x.attributes.value === 0).forEach(use);
    }
    else {
        const start = (negativeMultipliers.length + 1) % 2;
        negativeMultipliers.slice(start).forEach(x => currentFruitAttributes.value *= x);
    }

    variants.filter(x => x.attributes.operation === "add").forEach(use);
    variants.filter(x => x.attributes.operation === "multiply" && x.attributes.value > 0).forEach(use);

    return currentFruitAttributes.value;
}

export interface FruitVariant {
    attributes: FruitAttributes.Model.Operation;
    count: Integer;
}

type Mood = objLevelConfig.Type["mood"];

function _generateLevelFruitVariants(
    totalFruitCount: Integer,
    config: objLevelConfig.Type,
): Array<FruitVariant> {
    const result = new Array<FruitVariant>();

    let remainingFruitCount = totalFruitCount;

    function push(operation: FruitAttributes.Model.Operation["operation"], value: Integer, count: Integer) {
        if (count > remainingFruitCount || count <= 0) {
            Logger.logAssertError("generateLevelFruitVariants", new Error("count outside expected bounds"), {
                count,
                remainingFruitCount,
            });
        }
        result.push({ attributes: { ...FruitAttributes.create(), operation, value }, count });
        remainingFruitCount -= count;
    }

    const variantsCount = Math.max(
        config.mood === "reversible_traps" ? 3 : 2,
        Math.min(8, Math.round(totalFruitCount / 4) + Rng.intc(0, 2)),
    );

    {
        const trapVariantsCount = Math.min(variantsCount - 1, Rng.intc(config.mood === "reversible_traps" ? 2 : 1, 3));
        let remainingTrapFruitCount = Math.min(
            totalFruitCount - 1,
            Math.max(trapVariantsCount, getTrapFruitCount(totalFruitCount, config.mood)),
        );

        const pushTrap: typeof push = function (operation, value, count) {
            push(operation, value, count);
            remainingTrapFruitCount -= count;
        };

        for (let i = 0; i < trapVariantsCount; i++) {
            const count = i === trapVariantsCount - 1
                ? remainingTrapFruitCount
                : Math.min(
                    remainingTrapFruitCount - (trapVariantsCount - i - 1),
                    Math.round(remainingTrapFruitCount * Rng.float(0.3, 0.5)),
                );

            if (config.mood === "many_irreversible_traps") {
                if (i === 0) {
                    pushTrap("multiply", 0, count);
                }
                else {
                    pushTrap("subtract", Rng.intc(1, 5) * Rng.intc(3, 5), count);
                }
            }
            else {
                if (i === 1) {
                    pushTrap("multiply", -1, count);
                }
                else {
                    pushTrap("subtract", Rng.intc(3, 6) * Rng.intc(3, 6), count);
                }
            }
        }
    }

    {
        const goodVariantsCount = variantsCount - result.length;

        for (let i = 0; i < goodVariantsCount; i++) {
            const isAdd = i === 0 || Rng.float() > config.multiplyFruitChance;

            const count = i === goodVariantsCount - 1
                ? remainingFruitCount
                : Math.min(
                    remainingFruitCount - (goodVariantsCount - i - 1),
                    Math.max(1, isAdd ? (1 + Math.round(remainingFruitCount * Rng.float(0.3, 0.5))) : Rng.intc(1, 3)),
                );

            if (isAdd) {
                push("add", Rng.intc(i + 5, i + 9), count);
            }
            else {
                push("multiply", Rng.intc(config.multiplyMin, config.multiplyMax), count);
            }
        }
    }

    return result;
}

function getTrapFruitCount(totalFruitCount: Integer, mood: Mood) {
    if (mood === "few_traps") {
        return Math.round(totalFruitCount / Rng.float(3, 5));
    }
    return Math.round(totalFruitCount / Rng.float(2, 3));
}

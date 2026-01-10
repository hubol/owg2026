import { Graphics, Sprite } from "pixi.js";
import { objText } from "../../assets/fonts";
import { Tx } from "../../assets/textures";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";

const txsFruit = Tx.Fruit.split({ width: 44 });

const txsFruitFlesh = txsFruit.slice(0, 4);
const txsFruitStem = txsFruit.slice(txsFruitFlesh.length);

const fleshTints = [0xEA4438, 0xE87C20, 0xE8C920, 0xA7C920, 0x74C920, 0x2B3C7F, 0x9F5299];
const stemTints = [0x4D703D, 0x849954, 0xB0BA23];

export function objFruit<TFruitAttributes extends FruitAttributes.Model>(attributes: TFruitAttributes) {
    const textObj = objText.LargeDigits(getText(attributes), { tint: 0x000000 });
    return container(
        Sprite.from(txsFruitFlesh[attributes.fleshTextureIndex] ?? txsFruitFlesh[0])
            .tinted(fleshTints[attributes.fleshTintIndex] ?? fleshTints[0]),
        Sprite.from(txsFruitStem[attributes.stemTextureIndex] ?? txsFruitStem[0])
            .tinted(stemTints[attributes.stemTintIndex] ?? stemTints[0]),
        container(
            new Graphics()
                .beginFill(0xffffff)
                .drawRect(-1, -1, textObj.width + 2, textObj.height + 2)
                .at(textObj.width / -2 - 1, textObj.height / -2 - 1)
                .vround(),
            textObj
                .anchored(0.5, 0.5),
        ).at(24, 35),
    )
        .merge({ objFruit: { attributes } });
}

function getText(attributes: FruitAttributes.Model) {
    if ("operation" in attributes) {
        if (attributes.operation === "add") {
            return "+" + Math.abs(attributes.value);
        }
        if (attributes.operation === "subtract") {
            return "-" + Math.abs(attributes.value);
        }
        return "x" + attributes.value;
    }

    return String(attributes.value);
}

export namespace FruitAttributes {
    export type Model = Model.Constant | Model.Operation;

    export namespace Model {
        export interface Appearance {
            fleshTextureIndex: Integer;
            stemTextureIndex: Integer;
            fleshTintIndex: Integer;
            stemTintIndex: Integer;
        }

        export interface Constant extends Appearance {
            value: Integer;
        }

        export interface Operation extends Constant {
            operation: "add" | "subtract" | "multiply";
        }
    }

    export function createHybrid(a: Model.Constant, b: Model.Operation): Model.Constant {
        let blendFleshTintIndex = -1;

        const minFleshTintIndex = Math.min(a.fleshTintIndex, b.fleshTintIndex);
        const maxFleshTintIndex = Math.max(a.fleshTintIndex, b.fleshTintIndex);

        if (minFleshTintIndex === 0 && maxFleshTintIndex === 2) {
            blendFleshTintIndex = 1;
        }
        else if (minFleshTintIndex === 2 && maxFleshTintIndex === 4) {
            blendFleshTintIndex = 3;
        }
        else if (minFleshTintIndex === 2 && maxFleshTintIndex === 5) {
            blendFleshTintIndex = Rng.intc(3, 4);
        }
        else if (minFleshTintIndex === 0 && maxFleshTintIndex === 5) {
            blendFleshTintIndex = 6;
        }

        const fleshTintIndex = blendFleshTintIndex === -1
            ? Rng.choose(minFleshTintIndex, maxFleshTintIndex)
            : Rng.choose(minFleshTintIndex, blendFleshTintIndex, maxFleshTintIndex);

        let value = a.value;

        if (b.operation === "add") {
            value += Math.abs(b.value);
        }
        else if (b.operation === "subtract") {
            value -= Math.abs(b.value);
        }
        else if (b.operation === "multiply") {
            value *= b.value;
        }

        return {
            fleshTintIndex,
            fleshTextureIndex: Rng.choose(a.fleshTextureIndex, b.fleshTextureIndex),
            stemTextureIndex: Rng.choose(a.stemTextureIndex, b.stemTextureIndex),
            stemTintIndex: Rng.choose(a.stemTintIndex, b.stemTintIndex),
            value,
        };
    }

    export function create(): Model.Appearance {
        return {
            fleshTextureIndex: Rng.int(txsFruitFlesh.length),
            fleshTintIndex: Rng.int(fleshTints.length),
            stemTextureIndex: Rng.int(txsFruitStem.length),
            stemTintIndex: Rng.int(stemTints.length),
        };
    }
}

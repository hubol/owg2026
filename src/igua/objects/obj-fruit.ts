import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";

const txsFruit = Tx.Fruit.split({ width: 44 });

const txsFruitFlesh = txsFruit.slice(0, 4);
const txsFruitStem = txsFruit.slice(txsFruitFlesh.length);

const fleshTints = [0xEA4438, 0xE87C20, 0xE8C920, 0xA7C920, 0x74C920, 0x2B3C7F, 0x9F5299];
const stemTints = [0x4D703D, 0x849954, 0xB0BA23];

export function objFruit(appearance: FruitAppearance.Model = FruitAppearance.create()) {
    return container(
        Sprite.from(txsFruitFlesh[appearance.fleshTextureIndex] ?? txsFruitFlesh[0])
            .tinted(fleshTints[appearance.fleshTintIndex] ?? fleshTints[0]),
        Sprite.from(txsFruitStem[appearance.stemTextureIndex] ?? txsFruitStem[0])
            .tinted(stemTints[appearance.stemTintIndex] ?? stemTints[0]),
    )
        .merge({ objFruit: { appearance } });
}

export namespace FruitAppearance {
    export interface Model {
        fleshTextureIndex: Integer;
        stemTextureIndex: Integer;
        fleshTintIndex: Integer;
        stemTintIndex: Integer;
    }

    export function createHybrid(a: Model, b: Model): Model {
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

        return {
            fleshTintIndex,
            fleshTextureIndex: Rng.choose(a.fleshTextureIndex, b.fleshTextureIndex),
            stemTextureIndex: Rng.choose(a.stemTextureIndex, b.stemTextureIndex),
            stemTintIndex: Rng.choose(a.stemTintIndex, b.stemTintIndex),
        };
    }

    export function create(): Model {
        return {
            fleshTextureIndex: Rng.int(txsFruitFlesh.length),
            fleshTintIndex: Rng.int(fleshTints.length),
            stemTextureIndex: Rng.int(txsFruitStem.length),
            stemTintIndex: Rng.int(stemTints.length),
        };
    }
}

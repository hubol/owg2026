import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { PseudoRng, Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";

const txsFruit = Tx.Fruit.split({ width: 44 });

const txsFruitFlesh = txsFruit.slice(0, 4);
const txsFruitStem = txsFruit.slice(txsFruitFlesh.length);

const fleshTints = [0xEA4438, 0xE87C20, 0xE8C920, 0xA7C920, 0x74C920, 0x2B3C7F, 0x9F5299];
const stemTints = [0x4D703D, 0x849954, 0xB0BA23];

const prng = new PseudoRng();

export function objFruit() {
    prng.seed = Rng.intc(999_999, 999_999_999);

    return container(
        Sprite.from(Rng.item(txsFruitFlesh))
            .tinted(Rng.item(fleshTints)),
        Sprite.from(Rng.item(txsFruitStem))
            .tinted(Rng.item(stemTints)),
    );
}

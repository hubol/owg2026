import { Rng } from "../../lib/math/rng";
import { FruitAttributes, objFruit } from "./obj-fruit";

export function objCollectibleFruit() {
    return objFruit({
        ...FruitAttributes.create(),
        operation: Rng.choose("add", "subtract", "multiply"),
        value: Rng.intc(0, 10),
    })
        .track(objCollectibleFruit);
}

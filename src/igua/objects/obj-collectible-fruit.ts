import { FruitAttributes, objFruit } from "./obj-fruit";

export function objCollectibleFruit(attributes: FruitAttributes.Model.Operation) {
    return objFruit(attributes)
        .track(objCollectibleFruit);
}

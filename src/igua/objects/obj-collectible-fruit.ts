import { FruitAttributes, objFruit } from "./obj-fruit";

export function objCollectibleFruit(attributes: FruitAttributes.Model.Operation) {
    return objFruit(attributes)
        .pivotedUnit(0.5, 0.5)
        .track(objCollectibleFruit);
}

import { objFruit } from "./obj-fruit";

export function objCollectibleFruit() {
    return objFruit()
        .track(objCollectibleFruit);
}

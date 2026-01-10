import { Graphics } from "pixi.js";
import { objText } from "../../assets/fonts";
import { container } from "../../lib/pixi/container";
import { ZIndex } from "../core/scene/z-index";
import { FruitVariant } from "../systems/spawn-collectible-fruits";
import { objFruit } from "./obj-fruit";

export function objFruitDirectory(variants: Array<FruitVariant>) {
    return container(
        new Graphics()
            .beginFill(0xffffff)
            .drawRect(0, 0, 80, variants.length * 55),
        ...variants.map((variant, i) =>
            container(
                objFruit(variant.attributes).at(4, 2),
                objText.LargeDigits("... " + variant.count, { tint: 0x000000 }).at(54, 24),
            )
                .at(0, i * 55)
        ),
    )
        .pivotedUnit(0, 1)
        .zIndexed(ZIndex.Entities);
}

export function objFruitDirectoryPlaceholder() {
    return container()
        .track(objFruitDirectoryPlaceholder);
}

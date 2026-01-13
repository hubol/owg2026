import { Graphics } from "pixi.js";
import { OgmoEntityResolverBase } from "../../assets/generated/levels/generated-ogmo-project-data";
import { objCollectibleFruitSpawner } from "../objects/obj-collectible-fruit-spawner";
import { objFinishLine } from "../objects/obj-finish-line";
import { objFruitDirectoryPlaceholder } from "../objects/obj-fruit-directory";
import { objGuardianCat } from "../objects/obj-guardian-cat";
import { objLevelConfig } from "../objects/obj-level-config";
import { objPlayer } from "../objects/obj-player";
import { objPipe, objPipeSlope, objSolidBlock, objSolidSlope } from "../objects/obj-terrain";
import { objMarker } from "../objects/utils/obj-marker";

export const OgmoEntityResolvers = {
    "Block": objSolidBlock,
    "Slope": objSolidSlope,
    "Marker": objMarker,
    "Region": () => new Graphics().beginFill(0x00ff00).drawRect(0, 0, 1, 1).invisible(),
    Fruit: objCollectibleFruitSpawner,
    FinishLine: objFinishLine,
    LevelConfig: objLevelConfig,
    Oddwarg: () => objPlayer().at(0, -1),
    FruitDirectory: objFruitDirectoryPlaceholder,
    Pipe: objPipe,
    PipeSlope: objPipeSlope,
    GuardianCat: objGuardianCat,
} satisfies OgmoEntityResolverBase;

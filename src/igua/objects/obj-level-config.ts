import { OgmoEntities } from "../../assets/generated/levels/generated-ogmo-project-data";
import { Instances } from "../../lib/game-engine/instances";
import { container } from "../../lib/pixi/container";
import { spawnCollectibleFruits } from "../systems/spawn-collectible-fruits";

export function objLevelConfig({ values }: OgmoEntities.LevelConfig) {
    return container()
        .merge({ objLevelConfig: values })
        .coro(function* () {
            spawnCollectibleFruits(values);
        }, -1000)
        .track(objLevelConfig);
}

export namespace objLevelConfig {
    export type Type = Omit<OgmoEntities.LevelConfig["values"], "name">;
}

const fallbackConfig: objLevelConfig.Type = {
    mood: "few_traps",
    slotMachineChance: 0.5,
    multiplyFruitChance: 0.5,
    multiplyMax: 4,
    multiplyMin: 2,
};

export function getLevelConfig(): objLevelConfig.Type {
    return Instances(objLevelConfig)[0]?.objLevelConfig ?? fallbackConfig;
}

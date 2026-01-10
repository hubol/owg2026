import { OgmoEntities } from "../../assets/generated/levels/generated-ogmo-project-data";
import { Instances } from "../../lib/game-engine/instances";
import { container } from "../../lib/pixi/container";
import { spawnCollectibleFruits } from "../systems/spawn-collectible-fruits";

type Config = Omit<OgmoEntities.LevelConfig["values"], "name">;

export function objLevelConfig({ values: { mood, slotMachineChance } }: OgmoEntities.LevelConfig) {
    return container()
        .merge({ objLevelConfig: { mood, slotMachineChance } })
        .coro(function* () {
            spawnCollectibleFruits(mood);
        }, -1000)
        .track(objLevelConfig);
}

const fallbackConfig: Config = { mood: "few_traps", slotMachineChance: 0.5 };

export function getLevelConfig(): Config {
    return Instances(objLevelConfig)[0]?.objLevelConfig ?? fallbackConfig;
}

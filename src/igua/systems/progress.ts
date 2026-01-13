import { Tx } from "../../assets/textures";
import { scnDojo } from "../scenes/scn-dojo";
import { scnForest } from "../scenes/scn-forest";

export namespace DataItem {
    export const ids = Object.keys(Tx.Items) as Array<Id>;

    export function isId(maybeId: string): maybeId is DataItem.Id {
        return idsSet.has(maybeId as DataItem.Id);
    }

    const idsSet = new Set(ids);

    export type Id = keyof typeof Tx["Items"];
}

export const Progress = {
    disabledGates: new Set([scnDojo.name, scnForest.name]),
    items: new Array<DataItem.Id>(),
    hasSwordOfHolyLight: false,
};

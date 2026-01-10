import { Tx } from "../../assets/textures";

export namespace DataItem {
    export const ids = Object.keys(Tx.Items) as Array<Id>;

    export function isId(maybeId: string): maybeId is DataItem.Id {
        return idsSet.has(maybeId as DataItem.Id);
    }

    const idsSet = new Set(ids);

    export type Id = keyof typeof Tx["Items"];
}

export const Progress = {
    items: new Array<DataItem.Id>(),
};

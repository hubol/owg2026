import { Tx } from "../../assets/textures";
import { StorageEntry } from "../../lib/browser/storage-entry";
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

const fallbackProgress = {
    disabledGates: new Set([scnDojo.name, scnForest.name]),
    items: new Array<DataItem.Id>(),
    hasSwordOfHolyLight: false,
};

const saveFileLocalStorage = new StorageEntry.Local<Progress.Type>("owg26_save_file");

export namespace SaveFile {
    export function save() {
        saveFileLocalStorage.value = Progress;
    }

    export function load(): Progress.Type {
        if (saveFileLocalStorage.value) {
            return saveFileLocalStorage.value;
        }

        return fallbackProgress;
    }
}

export const Progress: Progress.Type = SaveFile.load();

export namespace Progress {
    export type Type = typeof fallbackProgress;
}

export namespace DataItem {
    export const ids = ["item"] as const;

    export type Id = typeof ids[number];
}

export const Progress = {
    items: new Array<DataItem.Id>(),
};

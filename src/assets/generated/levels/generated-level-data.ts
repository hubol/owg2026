// This file is generated

import { OgmoEntityResolvers as r } from "../../../igua/ogmo/entity-resolvers";
import { OgmoFactory } from "../../../igua/ogmo/factory";
import { Tx } from "../../../assets/textures";

const { createEntity: e, createDecal: d, applyLevel, createDecalGroup: dg } = OgmoFactory;

export const Lvl = {
  Map: () => {
    applyLevel({ width: 872, height: 776, backgroundTint: 0x408000 });
    return {
      ShapesSquare16px: d(Tx.Shapes.Square16px, { x: 424, y: 400, scaleX: 15, scaleY: 10, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x659570 }, "BackDecals"),
      ShapesSquare16px_1: d(Tx.Shapes.Square16px, { x: 568, y: 504, scaleX: 15, scaleY: 10, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x224f2c }, "BackDecals"),
      ShapesSquare16px_2: d(Tx.Shapes.Square16px, { x: 216, y: 504, scaleX: 15, scaleY: 10, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x224f2c }, "BackDecals"),
      ShapesSquare16px_3: d(Tx.Shapes.Square16px, { x: 232, y: 280, scaleX: 15, scaleY: 10, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x224f2c }, "BackDecals"),
      ShapesSquare16px_4: d(Tx.Shapes.Square16px, { x: 328, y: 264, scaleX: 1.1, scaleY: 2.9, rotation: 0, originX: 0, originY: 0, tint: 0x7ea66c }, "BackDecals"),
      ShapesSquare16px_5: d(Tx.Shapes.Square16px, { x: 640, y: 272, scaleX: 15, scaleY: 10, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x224f2c }, "BackDecals"),
      Hole0: d(Tx.Shapes.Ellipse64px24px, { x: 560, y: 496, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x05160b }, "BackDecals"),
      WorldHouse: d(Tx.World.House, { x: 296, y: 320, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xa7c19b }, "BackDecals"),
      ShapesSquare16px_6: d(Tx.Shapes.Square16px, { x: 260, y: 322, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x71b0cb }, "BackDecals"),
      ShapesSquare16px_7: d(Tx.Shapes.Square16px, { x: 332, y: 322, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x71b0cb }, "BackDecals"),
      MyHouseDoor: d(Tx.Shapes.HalfEllipse48px48px, { x: 295, y: 344, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x172a0e }, "BackDecals"),
      OddwargMarker: e(r["Marker"], { x: 432, y: 400, values: { name: "OddwargMarker", depth: 0 }, tint: 0x2a66ba }, "MarkerEntities"),
    };
  },
  Placeholder: () => {
    applyLevel({ width: 500, height: 280, backgroundTint: 0x408000 });
    return {
      FontFlaccid: d(Tx.Font.Flaccid, { x: 160, y: 216, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      Group1: dg(320, 192, "Group 1", "BackDecals"),
      FontErotixLight: d(Tx.Font.ErotixLight, { x: 320, y: 192, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, groupName: "Group 1", tint: 0xffffff }, "BackDecals"),
      FontErotix: d(Tx.Font.Erotix, { x: 328, y: 232, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, groupName: "Group 1", tint: 0xffffff }, "BackDecals"),
      Block: e(r["Block"], { x: 0, y: 192, width: 176, height: 88, values: { name: "", visible: true }, tint: 0x000000 }, "Entities"),
      FontDiggit: d(Tx.Font.Diggit, { x: 408, y: 32, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "FrontDecals"),
      Region: e(r["Region"], { x: 72, y: 40, width: 240, height: 120, values: { name: "", depth: 0 }, tint: 0x00ff00 }, "RegionEntities"),
      Marker: e(r["Marker"], { x: 120, y: 88, values: { name: "", depth: 0 }, tint: 0x00ff00 }, "MarkerEntities"),
      Marker_1: e(r["Marker"], { x: 184, y: 120, values: { name: "", depth: 0 }, tint: 0x00ff00 }, "MarkerEntities"),
      Marker_2: e(r["Marker"], { x: 280, y: 112, values: { name: "", depth: 0 }, tint: 0x00ff00 }, "MarkerEntities"),
      Marker_3: e(r["Marker"], { x: 272, y: 64, values: { name: "", depth: 0 }, tint: 0x00ff00 }, "MarkerEntities"),
    };
  },
  Test: () => {
    applyLevel({ width: 2040, height: 1176, backgroundTint: 0x408000 });
    return {
      Block: e(r["Block"], { x: 0, y: 520, width: 504, height: 104, values: { name: "", visible: true }, tint: 0x000000 }, "Entities"),
      Slope: e(r["Slope"], { x: 360, y: 448, width: 144, height: 72, flippedX: false, flippedY: false, values: { name: "", visible: true }, tint: 0x000000 }, "Entities"),
      Block_1: e(r["Block"], { x: 504, y: 448, width: 192, height: 176, values: { name: "", visible: true }, tint: 0x000000 }, "Entities"),
      Slope_1: e(r["Slope"], { x: 696, y: 448, width: 288, height: 176, flippedX: true, flippedY: false, values: { name: "", visible: true }, tint: 0x000000 }, "Entities"),
      Slope_2: e(r["Slope"], { x: 984, y: 624, width: 288, height: 176, flippedX: true, flippedY: false, values: { name: "", visible: true }, tint: 0x000000 }, "Entities"),
      Slope_3: e(r["Slope"], { x: 1272, y: 800, width: 288, height: 176, flippedX: true, flippedY: false, values: { name: "", visible: true }, tint: 0x000000 }, "Entities"),
      Fruit: e(r["Fruit"], { x: 304, y: 472, values: { name: "" } }, "Entities"),
      Fruit_1: e(r["Fruit"], { x: 448, y: 392, values: { name: "" } }, "Entities"),
      Fruit_2: e(r["Fruit"], { x: 640, y: 376, values: { name: "" } }, "Entities"),
      Fruit_3: e(r["Fruit"], { x: 808, y: 464, values: { name: "" } }, "Entities"),
      Fruit_4: e(r["Fruit"], { x: 952, y: 557, values: { name: "" } }, "Entities"),
      Fruit_5: e(r["Fruit"], { x: 1088, y: 592, values: { name: "" } }, "Entities"),
      Block_2: e(r["Block"], { x: 0, y: 256, width: 120, height: 72, values: { name: "", visible: true }, tint: 0x000000 }, "Entities"),
      Block_3: e(r["Block"], { x: 248, y: 360, width: 120, height: 72, values: { name: "", visible: true }, tint: 0x000000 }, "Entities"),
      FinishLine: e(r["FinishLine"], { x: 1416, y: 768, values: { name: "" } }, "Entities"),
      LevelConfig: e(r["LevelConfig"], { x: 152, y: 128, values: { mood: "many_irreversible_traps", slotMachineChance: 0.25, name: "" } }, "Entities"),
      Oddwarg: e(r["Oddwarg"], { x: 112, y: 520, values: { name: "" } }, "Entities"),
      FruitDirectory: e(r["FruitDirectory"], { x: 24, y: 240, values: { name: "" } }, "Entities"),
    };
  },
};

export namespace LvlType {
  export type Map = ReturnType<(typeof Lvl)["Map"]>;
  export type Placeholder = ReturnType<(typeof Lvl)["Placeholder"]>;
  export type Test = ReturnType<(typeof Lvl)["Test"]>;
}

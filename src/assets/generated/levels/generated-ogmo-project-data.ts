// This file is generated.

import { OgmoFactory } from "../../../igua/ogmo/factory";

export namespace OgmoEntities {
  export type Block = OgmoFactory.EntityBase<{ name: string; visible: boolean }>;
  export type Slope = OgmoFactory.EntityBase<{ name: string; visible: boolean }>;
  export type Marker = OgmoFactory.EntityBase<{ name: string; depth: number }>;
  export type Region = OgmoFactory.EntityBase<{ name: string; depth: number }>;
  export type Fruit = OgmoFactory.EntityBase<{ name: string }>;
  export type FinishLine = OgmoFactory.EntityBase<{ name: string; stealsSword: boolean }>;
  export type LevelConfig = OgmoFactory.EntityBase<{ mood: "many_irreversible_traps" | "possibly_reversible_traps" | "reversible_traps" | "few_traps"; slotMachineChance: number; name: string; multiplyMin: number; multiplyMax: number; multiplyFruitChance: number }>;
  export type Oddwarg = OgmoFactory.EntityBase<{ name: string }>;
  export type FruitDirectory = OgmoFactory.EntityBase<{ name: string }>;
  export type Pipe = OgmoFactory.EntityBase<{ name: string; depth: number }>;
  export type PipeSlope = OgmoFactory.EntityBase<{ name: string; visible: boolean }>;
  export type GuardianCat = OgmoFactory.EntityBase<{ name: string }>;
}

export interface OgmoEntityResolverBase {
  Block: (entity: OgmoEntities.Block) => unknown;
  Slope: (entity: OgmoEntities.Slope) => unknown;
  Marker: (entity: OgmoEntities.Marker) => unknown;
  Region: (entity: OgmoEntities.Region) => unknown;
  Fruit: (entity: OgmoEntities.Fruit) => unknown;
  FinishLine: (entity: OgmoEntities.FinishLine) => unknown;
  LevelConfig: (entity: OgmoEntities.LevelConfig) => unknown;
  Oddwarg: (entity: OgmoEntities.Oddwarg) => unknown;
  FruitDirectory: (entity: OgmoEntities.FruitDirectory) => unknown;
  Pipe: (entity: OgmoEntities.Pipe) => unknown;
  PipeSlope: (entity: OgmoEntities.PipeSlope) => unknown;
  GuardianCat: (entity: OgmoEntities.GuardianCat) => unknown;
}

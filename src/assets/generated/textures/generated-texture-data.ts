// This file is generated

const atlases = [{ url: require("./atlas0.png"), texturesCount: 21 }];

interface TxData {
  id: string;
  atlas: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

function txs<T>(tx: (data: TxData) => T) {
  return {
    Characters: {
      Hubol: tx({ id: "Characters.Hubol", atlas: 0, x: 1569, y: 0, width: 424, height: 114 }),
    },
    FinishLine: tx({ id: "FinishLine", atlas: 0, x: 1523, y: 107, width: 32, height: 128 }),
    Font: {
      Diggit: tx({ id: "Font.Diggit", atlas: 0, x: 480, y: 156, width: 128, height: 8 }),
      ErotixLight: tx({ id: "Font.ErotixLight", atlas: 0, x: 1040, y: 107, width: 160, height: 34 }),
      Erotix: tx({ id: "Font.Erotix", atlas: 0, x: 1201, y: 107, width: 160, height: 34 }),
      Flaccid: tx({ id: "Font.Flaccid", atlas: 0, x: 480, y: 182, width: 102, height: 24 }),
      GoodBoy: tx({ id: "Font.GoodBoy", atlas: 0, x: 618, y: 107, width: 256, height: 128 }),
      OldMaiden: tx({ id: "Font.OldMaiden", atlas: 0, x: 0, y: 107, width: 308, height: 208 }),
      Thickit: tx({ id: "Font.Thickit", atlas: 0, x: 480, y: 165, width: 128, height: 16 }),
    },
    Fruit: tx({ id: "Fruit", atlas: 0, x: 309, y: 107, width: 308, height: 48 }),
    Oddwarg: {
      Player: tx({ id: "Oddwarg.Player", atlas: 0, x: 0, y: 0, width: 1568, height: 106 }),
    },
    Pipe: tx({ id: "Pipe", atlas: 0, x: 309, y: 263, width: 82, height: 18 }),
    Shapes: {
      Ellipse64px24px: tx({ id: "Shapes.Ellipse64px24px", atlas: 0, x: 392, y: 263, width: 64, height: 24 }),
      HalfEllipse48px48px: tx({ id: "Shapes.HalfEllipse48px48px", atlas: 0, x: 1994, y: 0, width: 48, height: 48 }),
      Square16px: tx({ id: "Shapes.Square16px", atlas: 0, x: 374, y: 282, width: 16, height: 16 }),
    },
    World: {
      Brush164px64px: tx({ id: "World.Brush164px64px", atlas: 0, x: 875, y: 107, width: 164, height: 64 }),
      House: tx({ id: "World.House", atlas: 0, x: 1362, y: 107, width: 160, height: 96 }),
      OverworldForest: tx({ id: "World.OverworldForest", atlas: 0, x: 309, y: 156, width: 170, height: 106 }),
      Speckles64px32px: tx({ id: "World.Speckles64px32px", atlas: 0, x: 309, y: 282, width: 64, height: 32 }),
      SquiggleArch102px90px: tx({ id: "World.SquiggleArch102px90px", atlas: 0, x: 480, y: 207, width: 102, height: 90 }),
      SquiggleLine20px56px: tx({ id: "World.SquiggleLine20px56px", atlas: 0, x: 457, y: 263, width: 20, height: 56 }),
    },
  };
}

export const GeneratedTextureData = {
  atlases,
  txs,
};

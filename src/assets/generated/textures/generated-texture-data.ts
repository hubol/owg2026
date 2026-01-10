// This file is generated

const atlases = [{ url: require("./atlas0.png"), texturesCount: 45 }];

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
    FinishLine: tx({ id: "FinishLine", atlas: 0, x: 1994, y: 0, width: 32, height: 128 }),
    Font: {
      Diggit: tx({ id: "Font.Diggit", atlas: 0, x: 480, y: 227, width: 128, height: 8 }),
      ErotixLight: tx({ id: "Font.ErotixLight", atlas: 0, x: 875, y: 107, width: 160, height: 34 }),
      Erotix: tx({ id: "Font.Erotix", atlas: 0, x: 1036, y: 107, width: 160, height: 34 }),
      Flaccid: tx({ id: "Font.Flaccid", atlas: 0, x: 496, y: 156, width: 102, height: 24 }),
      GoodBoy: tx({ id: "Font.GoodBoy", atlas: 0, x: 618, y: 107, width: 256, height: 128 }),
      OldMaiden: tx({ id: "Font.OldMaiden", atlas: 0, x: 0, y: 107, width: 308, height: 208 }),
      Thickit: tx({ id: "Font.Thickit", atlas: 0, x: 165, y: 316, width: 128, height: 16 }),
    },
    Fruit: tx({ id: "Fruit", atlas: 0, x: 309, y: 107, width: 308, height: 48 }),
    Items: {
      BallRed: tx({ id: "Items.BallRed", atlas: 0, x: 561, y: 200, width: 28, height: 26 }),
      Banaan: tx({ id: "Items.Banaan", atlas: 0, x: 1086, y: 193, width: 30, height: 36 }),
      BlindProphet: tx({ id: "Items.BlindProphet", atlas: 0, x: 89, y: 381, width: 66, height: 50 }),
      BogusSculpture: tx({ id: "Items.BogusSculpture", atlas: 0, x: 875, y: 142, width: 44, height: 50 }),
      BorgusSculpture: tx({ id: "Items.BorgusSculpture", atlas: 0, x: 1358, y: 152, width: 50, height: 56 }),
      DassmannSculpture: tx({ id: "Items.DassmannSculpture", atlas: 0, x: 1435, y: 107, width: 66, height: 56 }),
      Digit0: tx({ id: "Items.Digit0", atlas: 0, x: 268, y: 333, width: 36, height: 50 }),
      Digit1: tx({ id: "Items.Digit1", atlas: 0, x: 599, y: 156, width: 18, height: 50 }),
      Digit2: tx({ id: "Items.Digit2", atlas: 0, x: 920, y: 142, width: 38, height: 50 }),
      Digit3: tx({ id: "Items.Digit3", atlas: 0, x: 959, y: 142, width: 38, height: 50 }),
      Digit4: tx({ id: "Items.Digit4", atlas: 0, x: 998, y: 142, width: 44, height: 50 }),
      Digit5: tx({ id: "Items.Digit5", atlas: 0, x: 1043, y: 142, width: 38, height: 50 }),
      Digit6: tx({ id: "Items.Digit6", atlas: 0, x: 1082, y: 142, width: 38, height: 50 }),
      Digit7: tx({ id: "Items.Digit7", atlas: 0, x: 1121, y: 142, width: 38, height: 50 }),
      Digit8: tx({ id: "Items.Digit8", atlas: 0, x: 1160, y: 142, width: 36, height: 50 }),
      Digit9: tx({ id: "Items.Digit9", atlas: 0, x: 875, y: 193, width: 36, height: 50 }),
      FireManHotDog: tx({ id: "Items.FireManHotDog", atlas: 0, x: 1358, y: 107, width: 76, height: 44 }),
      Hemmaball: tx({ id: "Items.Hemmaball", atlas: 0, x: 1008, y: 228, width: 34, height: 32 }),
      Onefifteen: tx({ id: "Items.Onefifteen", atlas: 0, x: 1043, y: 228, width: 34, height: 34 }),
      SulphurSculpture: tx({ id: "Items.SulphurSculpture", atlas: 0, x: 0, y: 381, width: 88, height: 54 }),
      Untitled1: tx({ id: "Items.Untitled1", atlas: 0, x: 1008, y: 193, width: 38, height: 34 }),
      Untitled2: tx({ id: "Items.Untitled2", atlas: 0, x: 1047, y: 193, width: 38, height: 34 }),
    },
    Oddwarg: {
      Player: tx({ id: "Oddwarg.Player", atlas: 0, x: 0, y: 0, width: 1568, height: 106 }),
    },
    Pipe: tx({ id: "Pipe", atlas: 0, x: 496, y: 181, width: 82, height: 18 }),
    Shapes: {
      Ellipse64px24px: tx({ id: "Shapes.Ellipse64px24px", atlas: 0, x: 496, y: 200, width: 64, height: 24 }),
      HalfEllipse48px48px: tx({ id: "Shapes.HalfEllipse48px48px", atlas: 0, x: 912, y: 193, width: 48, height: 48 }),
      Square16px: tx({ id: "Shapes.Square16px", atlas: 0, x: 579, y: 181, width: 16, height: 16 }),
    },
    Title: tx({ id: "Title", atlas: 0, x: 309, y: 156, width: 186, height: 70 }),
    World: {
      Brush164px64px: tx({ id: "World.Brush164px64px", atlas: 0, x: 0, y: 316, width: 164, height: 64 }),
      House: tx({ id: "World.House", atlas: 0, x: 1197, y: 107, width: 160, height: 96 }),
      OverworldForest: tx({ id: "World.OverworldForest", atlas: 0, x: 309, y: 227, width: 170, height: 106 }),
      Pedestal: tx({ id: "World.Pedestal", atlas: 0, x: 961, y: 193, width: 46, height: 46 }),
      Speckles64px32px: tx({ id: "World.Speckles64px32px", atlas: 0, x: 1502, y: 107, width: 64, height: 32 }),
      SquiggleArch102px90px: tx({ id: "World.SquiggleArch102px90px", atlas: 0, x: 165, y: 333, width: 102, height: 90 }),
      SquiggleLine20px56px: tx({ id: "World.SquiggleLine20px56px", atlas: 0, x: 2027, y: 0, width: 20, height: 56 }),
    },
  };
}

export const GeneratedTextureData = {
  atlases,
  txs,
};

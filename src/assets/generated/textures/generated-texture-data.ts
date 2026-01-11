// This file is generated

const atlases = [{ url: require("./atlas0.png"), texturesCount: 58 }];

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
      HubolGambling: tx({ id: "Characters.HubolGambling", atlas: 0, x: 0, y: 0, width: 1660, height: 212 }),
      Hubol: tx({ id: "Characters.Hubol", atlas: 0, x: 1569, y: 213, width: 424, height: 114 }),
    },
    FinishLine: tx({ id: "FinishLine", atlas: 0, x: 1994, y: 0, width: 32, height: 128 }),
    Font: {
      Diggit: tx({ id: "Font.Diggit", atlas: 0, x: 171, y: 440, width: 128, height: 8 }),
      ErotixLight: tx({ id: "Font.ErotixLight", atlas: 0, x: 731, y: 320, width: 160, height: 34 }),
      Erotix: tx({ id: "Font.Erotix", atlas: 0, x: 892, y: 320, width: 160, height: 34 }),
      Flaccid: tx({ id: "Font.Flaccid", atlas: 0, x: 187, y: 369, width: 102, height: 24 }),
      GoodBoy: tx({ id: "Font.GoodBoy", atlas: 0, x: 309, y: 320, width: 256, height: 128 }),
      OldMaiden: tx({ id: "Font.OldMaiden", atlas: 0, x: 1661, y: 0, width: 308, height: 208 }),
      Thickit: tx({ id: "Font.Thickit", atlas: 0, x: 731, y: 355, width: 128, height: 16 }),
    },
    Fruit: tx({ id: "Fruit", atlas: 0, x: 0, y: 320, width: 308, height: 48 }),
    Items: {
      Animal: tx({ id: "Items.Animal", atlas: 0, x: 187, y: 394, width: 80, height: 40 }),
      BallRed: tx({ id: "Items.BallRed", atlas: 0, x: 464, y: 449, width: 28, height: 26 }),
      Banaan: tx({ id: "Items.Banaan", atlas: 0, x: 700, y: 385, width: 30, height: 36 }),
      BlindProphet: tx({ id: "Items.BlindProphet", atlas: 0, x: 566, y: 385, width: 66, height: 50 }),
      BogusSculpture: tx({ id: "Items.BogusSculpture", atlas: 0, x: 1994, y: 319, width: 44, height: 50 }),
      BorgusSculpture: tx({ id: "Items.BorgusSculpture", atlas: 0, x: 1994, y: 207, width: 50, height: 56 }),
      DassmannSculpture: tx({ id: "Items.DassmannSculpture", atlas: 0, x: 633, y: 385, width: 66, height: 56 }),
      Digit0: tx({ id: "Items.Digit0", atlas: 0, x: 692, y: 442, width: 36, height: 50 }),
      Digit1: tx({ id: "Items.Digit1", atlas: 0, x: 290, y: 369, width: 18, height: 50 }),
      Digit2: tx({ id: "Items.Digit2", atlas: 0, x: 800, y: 419, width: 38, height: 50 }),
      Digit3: tx({ id: "Items.Digit3", atlas: 0, x: 729, y: 443, width: 38, height: 50 }),
      Digit4: tx({ id: "Items.Digit4", atlas: 0, x: 1214, y: 320, width: 44, height: 50 }),
      Digit5: tx({ id: "Items.Digit5", atlas: 0, x: 1259, y: 320, width: 38, height: 50 }),
      Digit6: tx({ id: "Items.Digit6", atlas: 0, x: 1298, y: 320, width: 38, height: 50 }),
      Digit7: tx({ id: "Items.Digit7", atlas: 0, x: 1337, y: 320, width: 38, height: 50 }),
      Digit8: tx({ id: "Items.Digit8", atlas: 0, x: 1376, y: 320, width: 36, height: 50 }),
      Digit9: tx({ id: "Items.Digit9", atlas: 0, x: 1413, y: 320, width: 36, height: 50 }),
      FireManHotDog: tx({ id: "Items.FireManHotDog", atlas: 0, x: 1970, y: 129, width: 76, height: 44 }),
      Flower: tx({ id: "Items.Flower", atlas: 0, x: 392, y: 449, width: 36, height: 34 }),
      Hemmaball: tx({ id: "Items.Hemmaball", atlas: 0, x: 1534, y: 320, width: 34, height: 32 }),
      Klyde: tx({ id: "Items.Klyde", atlas: 0, x: 1450, y: 320, width: 42, height: 50 }),
      Knuckles: tx({ id: "Items.Knuckles", atlas: 0, x: 1994, y: 264, width: 54, height: 54 }),
      Mister: tx({ id: "Items.Mister", atlas: 0, x: 220, y: 449, width: 46, height: 34 }),
      Onefifteen: tx({ id: "Items.Onefifteen", atlas: 0, x: 429, y: 449, width: 34, height: 34 }),
      Pottery: tx({ id: "Items.Pottery", atlas: 0, x: 768, y: 443, width: 30, height: 28 }),
      Sonic: tx({ id: "Items.Sonic", atlas: 0, x: 1493, y: 320, width: 40, height: 48 }),
      Spinosaurus: tx({ id: "Items.Spinosaurus", atlas: 0, x: 800, y: 372, width: 56, height: 46 }),
      SulphurSculpture: tx({ id: "Items.SulphurSculpture", atlas: 0, x: 963, y: 355, width: 88, height: 54 }),
      Tails: tx({ id: "Items.Tails", atlas: 0, x: 631, y: 442, width: 60, height: 44 }),
      Untitled1: tx({ id: "Items.Untitled1", atlas: 0, x: 314, y: 449, width: 38, height: 34 }),
      Untitled2: tx({ id: "Items.Untitled2", atlas: 0, x: 353, y: 449, width: 38, height: 34 }),
    },
    Oddwarg: {
      Player: tx({ id: "Oddwarg.Player", atlas: 0, x: 0, y: 213, width: 1568, height: 106 }),
    },
    Pipe: tx({ id: "Pipe", atlas: 0, x: 963, y: 410, width: 82, height: 18 }),
    Shapes: {
      Ellipse64px24px: tx({ id: "Shapes.Ellipse64px24px", atlas: 0, x: 566, y: 436, width: 64, height: 24 }),
      HalfEllipse48px48px: tx({ id: "Shapes.HalfEllipse48px48px", atlas: 0, x: 171, y: 449, width: 48, height: 48 }),
      Square16px: tx({ id: "Shapes.Square16px", atlas: 0, x: 268, y: 420, width: 16, height: 16 }),
    },
    Title: tx({ id: "Title", atlas: 0, x: 0, y: 369, width: 186, height: 70 }),
    World: {
      Brush164px64px: tx({ id: "World.Brush164px64px", atlas: 0, x: 566, y: 320, width: 164, height: 64 }),
      Disabled: tx({ id: "World.Disabled", atlas: 0, x: 731, y: 372, width: 68, height: 70 }),
      House: tx({ id: "World.House", atlas: 0, x: 1053, y: 320, width: 160, height: 96 }),
      OverworldForest: tx({ id: "World.OverworldForest", atlas: 0, x: 0, y: 440, width: 170, height: 106 }),
      Pedestal: tx({ id: "World.Pedestal", atlas: 0, x: 267, y: 449, width: 46, height: 46 }),
      Pedestal1: tx({ id: "World.Pedestal1", atlas: 0, x: 220, y: 484, width: 46, height: 46 }),
      Pedestal2: tx({ id: "World.Pedestal2", atlas: 0, x: 171, y: 498, width: 46, height: 46 }),
      Speckles64px32px: tx({ id: "World.Speckles64px32px", atlas: 0, x: 1970, y: 174, width: 64, height: 32 }),
      SquiggleArch102px90px: tx({ id: "World.SquiggleArch102px90px", atlas: 0, x: 860, y: 355, width: 102, height: 90 }),
      SquiggleLine20px56px: tx({ id: "World.SquiggleLine20px56px", atlas: 0, x: 2027, y: 0, width: 20, height: 56 }),
    },
  };
}

export const GeneratedTextureData = {
  atlases,
  txs,
};

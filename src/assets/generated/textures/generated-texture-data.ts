// This file is generated

const atlases = [{ url: require("./atlas0.png"), texturesCount: 100 }];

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
      GuardianCat: tx({ id: "Characters.GuardianCat", atlas: 0, x: 0, y: 320, width: 800, height: 144 }),
      HubolGambling: tx({ id: "Characters.HubolGambling", atlas: 0, x: 0, y: 0, width: 1660, height: 212 }),
      Hubol: tx({ id: "Characters.Hubol", atlas: 0, x: 801, y: 320, width: 424, height: 114 }),
    },
    FinishLine: tx({ id: "FinishLine", atlas: 0, x: 1535, y: 320, width: 32, height: 128 }),
    Font: {
      Diggit: tx({ id: "Font.Diggit", atlas: 0, x: 1814, y: 632, width: 128, height: 8 }),
      ErotixLight: tx({ id: "Font.ErotixLight", atlas: 0, x: 1814, y: 465, width: 160, height: 34 }),
      Erotix: tx({ id: "Font.Erotix", atlas: 0, x: 1814, y: 500, width: 160, height: 34 }),
      Flaccid: tx({ id: "Font.Flaccid", atlas: 0, x: 1943, y: 632, width: 102, height: 24 }),
      GoodBoy: tx({ id: "Font.GoodBoy", atlas: 0, x: 1782, y: 0, width: 256, height: 128 }),
      OldMaiden: tx({ id: "Font.OldMaiden", atlas: 0, x: 1226, y: 320, width: 308, height: 208 }),
      Thickit: tx({ id: "Font.Thickit", atlas: 0, x: 1814, y: 641, width: 128, height: 16 }),
    },
    Fruit: tx({ id: "Fruit", atlas: 0, x: 801, y: 435, width: 308, height: 48 }),
    Items: {
      Animal: tx({ id: "Items.Animal", atlas: 0, x: 1569, y: 287, width: 80, height: 40 }),
      BallRed: tx({ id: "Items.BallRed", atlas: 0, x: 1782, y: 195, width: 28, height: 26 }),
      Banaan: tx({ id: "Items.Banaan", atlas: 0, x: 1782, y: 129, width: 30, height: 36 }),
      BlindProphet: tx({ id: "Items.BlindProphet", atlas: 0, x: 1979, y: 382, width: 66, height: 50 }),
      BogusSculpture: tx({ id: "Items.BogusSculpture", atlas: 0, x: 1222, y: 529, width: 44, height: 50 }),
      BorgusSculpture: tx({ id: "Items.BorgusSculpture", atlas: 0, x: 1175, y: 435, width: 50, height: 56 }),
      DassmannSculpture: tx({ id: "Items.DassmannSculpture", atlas: 0, x: 1975, y: 567, width: 66, height: 56 }),
      Digit0: tx({ id: "Items.Digit0", atlas: 0, x: 1267, y: 529, width: 36, height: 50 }),
      Digit1: tx({ id: "Items.Digit1", atlas: 0, x: 1953, y: 293, width: 18, height: 50 }),
      Digit2: tx({ id: "Items.Digit2", atlas: 0, x: 1304, y: 529, width: 38, height: 50 }),
      Digit3: tx({ id: "Items.Digit3", atlas: 0, x: 1343, y: 529, width: 38, height: 50 }),
      Digit4: tx({ id: "Items.Digit4", atlas: 0, x: 1382, y: 529, width: 44, height: 50 }),
      Digit5: tx({ id: "Items.Digit5", atlas: 0, x: 1427, y: 529, width: 38, height: 50 }),
      Digit6: tx({ id: "Items.Digit6", atlas: 0, x: 1466, y: 529, width: 38, height: 50 }),
      Digit7: tx({ id: "Items.Digit7", atlas: 0, x: 0, y: 465, width: 38, height: 50 }),
      Digit8: tx({ id: "Items.Digit8", atlas: 0, x: 39, y: 465, width: 36, height: 50 }),
      Digit9: tx({ id: "Items.Digit9", atlas: 0, x: 76, y: 465, width: 36, height: 50 }),
      FireManHotDog: tx({ id: "Items.FireManHotDog", atlas: 0, x: 1568, y: 328, width: 76, height: 44 }),
      Flower: tx({ id: "Items.Flower", atlas: 0, x: 1138, y: 500, width: 36, height: 34 }),
      Hemmaball: tx({ id: "Items.Hemmaball", atlas: 0, x: 1484, y: 580, width: 34, height: 32 }),
      Klyde: tx({ id: "Items.Klyde", atlas: 0, x: 113, y: 465, width: 42, height: 50 }),
      Knuckles: tx({ id: "Items.Knuckles", atlas: 0, x: 1928, y: 748, width: 54, height: 54 }),
      LetterA: tx({ id: "Items.LetterA", atlas: 0, x: 156, y: 465, width: 44, height: 50 }),
      LetterB: tx({ id: "Items.LetterB", atlas: 0, x: 201, y: 465, width: 44, height: 50 }),
      LetterC: tx({ id: "Items.LetterC", atlas: 0, x: 246, y: 465, width: 48, height: 50 }),
      LetterD: tx({ id: "Items.LetterD", atlas: 0, x: 295, y: 465, width: 44, height: 50 }),
      LetterE: tx({ id: "Items.LetterE", atlas: 0, x: 340, y: 465, width: 42, height: 50 }),
      LetterF: tx({ id: "Items.LetterF", atlas: 0, x: 383, y: 465, width: 42, height: 50 }),
      LetterG: tx({ id: "Items.LetterG", atlas: 0, x: 426, y: 465, width: 48, height: 50 }),
      LetterH: tx({ id: "Items.LetterH", atlas: 0, x: 475, y: 465, width: 42, height: 50 }),
      LetterI: tx({ id: "Items.LetterI", atlas: 0, x: 1953, y: 344, width: 24, height: 50 }),
      LetterJ: tx({ id: "Items.LetterJ", atlas: 0, x: 518, y: 465, width: 44, height: 50 }),
      LetterK: tx({ id: "Items.LetterK", atlas: 0, x: 563, y: 465, width: 38, height: 50 }),
      LetterL: tx({ id: "Items.LetterL", atlas: 0, x: 602, y: 465, width: 42, height: 50 }),
      LetterM: tx({ id: "Items.LetterM", atlas: 0, x: 645, y: 465, width: 46, height: 50 }),
      LetterN: tx({ id: "Items.LetterN", atlas: 0, x: 692, y: 465, width: 38, height: 50 }),
      LetterO: tx({ id: "Items.LetterO", atlas: 0, x: 731, y: 465, width: 46, height: 50 }),
      LetterP: tx({ id: "Items.LetterP", atlas: 0, x: 778, y: 484, width: 40, height: 50 }),
      LetterQ: tx({ id: "Items.LetterQ", atlas: 0, x: 1983, y: 769, width: 52, height: 50 }),
      LetterR: tx({ id: "Items.LetterR", atlas: 0, x: 819, y: 484, width: 42, height: 50 }),
      LetterS: tx({ id: "Items.LetterS", atlas: 0, x: 1175, y: 492, width: 46, height: 52 }),
      LetterT: tx({ id: "Items.LetterT", atlas: 0, x: 862, y: 484, width: 46, height: 50 }),
      LetterU: tx({ id: "Items.LetterU", atlas: 0, x: 909, y: 484, width: 46, height: 50 }),
      LetterV: tx({ id: "Items.LetterV", atlas: 0, x: 956, y: 484, width: 46, height: 50 }),
      LetterW: tx({ id: "Items.LetterW", atlas: 0, x: 1814, y: 691, width: 56, height: 50 }),
      LetterX: tx({ id: "Items.LetterX", atlas: 0, x: 1003, y: 484, width: 40, height: 50 }),
      LetterY: tx({ id: "Items.LetterY", atlas: 0, x: 1044, y: 484, width: 46, height: 50 }),
      LetterZ: tx({ id: "Items.LetterZ", atlas: 0, x: 1091, y: 500, width: 46, height: 50 }),
      Mister: tx({ id: "Items.Mister", atlas: 0, x: 1228, y: 580, width: 46, height: 34 }),
      Onefifteen: tx({ id: "Items.Onefifteen", atlas: 0, x: 1447, y: 599, width: 34, height: 34 }),
      Pottery: tx({ id: "Items.Pottery", atlas: 0, x: 1782, y: 166, width: 30, height: 28 }),
      Sonic: tx({ id: "Items.Sonic", atlas: 0, x: 1138, y: 545, width: 40, height: 48 }),
      Spinosaurus: tx({ id: "Items.Spinosaurus", atlas: 0, x: 1871, y: 703, width: 56, height: 46 }),
      SulphurSculpture: tx({ id: "Items.SulphurSculpture", atlas: 0, x: 1569, y: 213, width: 88, height: 54 }),
      Tails: tx({ id: "Items.Tails", atlas: 0, x: 1879, y: 658, width: 60, height: 44 }),
      Untitled1: tx({ id: "Items.Untitled1", atlas: 0, x: 1179, y: 545, width: 38, height: 34 }),
      Untitled2: tx({ id: "Items.Untitled2", atlas: 0, x: 1369, y: 580, width: 38, height: 34 }),
    },
    Oddwarg: {
      Player: tx({ id: "Oddwarg.Player", atlas: 0, x: 0, y: 213, width: 1568, height: 106 }),
      SwordStrap: tx({ id: "Oddwarg.SwordStrap", atlas: 0, x: 1408, y: 601, width: 34, height: 30 }),
      Sword: tx({ id: "Oddwarg.Sword", atlas: 0, x: 1110, y: 435, width: 64, height: 64 }),
    },
    PipeDojo: tx({ id: "PipeDojo", atlas: 0, x: 1983, y: 748, width: 54, height: 20 }),
    PipeGallery: tx({ id: "PipeGallery", atlas: 0, x: 1447, y: 580, width: 36, height: 18 }),
    Pipe: tx({ id: "Pipe", atlas: 0, x: 1569, y: 268, width: 82, height: 18 }),
    Shapes: {
      Ellipse64px24px: tx({ id: "Shapes.Ellipse64px24px", atlas: 0, x: 1979, y: 433, width: 64, height: 24 }),
      HalfEllipse48px48px: tx({ id: "Shapes.HalfEllipse48px48px", atlas: 0, x: 1179, y: 580, width: 48, height: 48 }),
      Square16px: tx({ id: "Shapes.Square16px", atlas: 0, x: 1972, y: 293, width: 16, height: 16 }),
    },
    Title: tx({ id: "Title", atlas: 0, x: 1814, y: 222, width: 186, height: 70 }),
    World: {
      Blob278px253px: tx({ id: "World.Blob278px253px", atlas: 0, x: 1535, y: 459, width: 278, height: 254 }),
      Brush164px64px: tx({ id: "World.Brush164px64px", atlas: 0, x: 1814, y: 400, width: 164, height: 64 }),
      CompleteStar: tx({ id: "World.CompleteStar", atlas: 0, x: 1975, y: 465, width: 72, height: 42 }),
      Disabled: tx({ id: "World.Disabled", atlas: 0, x: 1979, y: 311, width: 68, height: 70 }),
      EngeniuxIdea: tx({ id: "World.EngeniuxIdea", atlas: 0, x: 1568, y: 373, width: 76, height: 74 }),
      Grass0: tx({ id: "World.Grass0", atlas: 0, x: 1408, y: 580, width: 38, height: 20 }),
      GuardianCat: tx({ id: "World.GuardianCat", atlas: 0, x: 1975, y: 508, width: 72, height: 58 }),
      HolyLight: tx({ id: "World.HolyLight", atlas: 0, x: 1661, y: 0, width: 120, height: 458 }),
      House: tx({ id: "World.House", atlas: 0, x: 1814, y: 535, width: 160, height: 96 }),
      Lair: tx({ id: "World.Lair", atlas: 0, x: 1814, y: 129, width: 232, height: 92 }),
      OverworldForest: tx({ id: "World.OverworldForest", atlas: 0, x: 1782, y: 293, width: 170, height: 106 }),
      Pedestal: tx({ id: "World.Pedestal", atlas: 0, x: 1275, y: 580, width: 46, height: 46 }),
      Pedestal1: tx({ id: "World.Pedestal1", atlas: 0, x: 1228, y: 615, width: 46, height: 46 }),
      Pedestal2: tx({ id: "World.Pedestal2", atlas: 0, x: 1322, y: 580, width: 46, height: 46 }),
      SecretFail: tx({ id: "World.SecretFail", atlas: 0, x: 2036, y: 769, width: 12, height: 12 }),
      SecretPass: tx({ id: "World.SecretPass", atlas: 0, x: 1928, y: 703, width: 14, height: 12 }),
      Secret: tx({ id: "World.Secret", atlas: 0, x: 1505, y: 529, width: 20, height: 32 }),
      Speckles64px32px: tx({ id: "World.Speckles64px32px", atlas: 0, x: 1814, y: 658, width: 64, height: 32 }),
      SquiggleArch102px90px: tx({ id: "World.SquiggleArch102px90px", atlas: 0, x: 1943, y: 657, width: 102, height: 90 }),
      SquiggleLine20px56px: tx({ id: "World.SquiggleLine20px56px", atlas: 0, x: 1782, y: 400, width: 20, height: 56 }),
      Sword: tx({ id: "World.Sword", atlas: 0, x: 2001, y: 222, width: 42, height: 88 }),
    },
  };
}

export const GeneratedTextureData = {
  atlases,
  txs,
};

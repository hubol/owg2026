// This file is generated

const atlases = [{ url: require("./atlas0.png"), texturesCount: 92 }];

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
    FinishLine: tx({ id: "FinishLine", atlas: 0, x: 1969, y: 129, width: 32, height: 128 }),
    Font: {
      Diggit: tx({ id: "Font.Diggit", atlas: 0, x: 1535, y: 459, width: 128, height: 8 }),
      ErotixLight: tx({ id: "Font.ErotixLight", atlas: 0, x: 1782, y: 372, width: 160, height: 34 }),
      Erotix: tx({ id: "Font.Erotix", atlas: 0, x: 1782, y: 407, width: 160, height: 34 }),
      Flaccid: tx({ id: "Font.Flaccid", atlas: 0, x: 1943, y: 372, width: 102, height: 24 }),
      GoodBoy: tx({ id: "Font.GoodBoy", atlas: 0, x: 1782, y: 0, width: 256, height: 128 }),
      OldMaiden: tx({ id: "Font.OldMaiden", atlas: 0, x: 1226, y: 320, width: 308, height: 208 }),
      Thickit: tx({ id: "Font.Thickit", atlas: 0, x: 1535, y: 468, width: 128, height: 16 }),
    },
    Fruit: tx({ id: "Fruit", atlas: 0, x: 801, y: 435, width: 308, height: 48 }),
    Items: {
      Animal: tx({ id: "Items.Animal", atlas: 0, x: 1569, y: 287, width: 80, height: 40 }),
      BallRed: tx({ id: "Items.BallRed", atlas: 0, x: 1599, y: 587, width: 28, height: 26 }),
      Banaan: tx({ id: "Items.Banaan", atlas: 0, x: 1629, y: 485, width: 30, height: 36 }),
      BlindProphet: tx({ id: "Items.BlindProphet", atlas: 0, x: 1947, y: 307, width: 66, height: 50 }),
      BogusSculpture: tx({ id: "Items.BogusSculpture", atlas: 0, x: 1177, y: 488, width: 44, height: 50 }),
      BorgusSculpture: tx({ id: "Items.BorgusSculpture", atlas: 0, x: 1729, y: 459, width: 50, height: 56 }),
      DassmannSculpture: tx({ id: "Items.DassmannSculpture", atlas: 0, x: 1110, y: 435, width: 66, height: 56 }),
      Digit0: tx({ id: "Items.Digit0", atlas: 0, x: 2012, y: 488, width: 36, height: 50 }),
      Digit1: tx({ id: "Items.Digit1", atlas: 0, x: 2030, y: 218, width: 18, height: 50 }),
      Digit2: tx({ id: "Items.Digit2", atlas: 0, x: 1590, y: 485, width: 38, height: 50 }),
      Digit3: tx({ id: "Items.Digit3", atlas: 0, x: 1629, y: 524, width: 38, height: 50 }),
      Digit4: tx({ id: "Items.Digit4", atlas: 0, x: 1668, y: 524, width: 44, height: 50 }),
      Digit5: tx({ id: "Items.Digit5", atlas: 0, x: 1590, y: 536, width: 38, height: 50 }),
      Digit6: tx({ id: "Items.Digit6", atlas: 0, x: 1782, y: 539, width: 38, height: 50 }),
      Digit7: tx({ id: "Items.Digit7", atlas: 0, x: 1713, y: 567, width: 38, height: 50 }),
      Digit8: tx({ id: "Items.Digit8", atlas: 0, x: 2012, y: 539, width: 36, height: 50 }),
      Digit9: tx({ id: "Items.Digit9", atlas: 0, x: 1629, y: 575, width: 36, height: 50 }),
      FireManHotDog: tx({ id: "Items.FireManHotDog", atlas: 0, x: 1953, y: 258, width: 76, height: 44 }),
      Flower: tx({ id: "Items.Flower", atlas: 0, x: 1451, y: 613, width: 36, height: 34 }),
      Hemmaball: tx({ id: "Items.Hemmaball", atlas: 0, x: 1529, y: 587, width: 34, height: 32 }),
      Klyde: tx({ id: "Items.Klyde", atlas: 0, x: 1666, y: 575, width: 42, height: 50 }),
      Knuckles: tx({ id: "Items.Knuckles", atlas: 0, x: 1535, y: 485, width: 54, height: 54 }),
      LetterA: tx({ id: "Items.LetterA", atlas: 0, x: 1821, y: 539, width: 44, height: 50 }),
      LetterB: tx({ id: "Items.LetterB", atlas: 0, x: 1866, y: 539, width: 44, height: 50 }),
      LetterC: tx({ id: "Items.LetterC", atlas: 0, x: 1911, y: 559, width: 48, height: 50 }),
      LetterD: tx({ id: "Items.LetterD", atlas: 0, x: 1960, y: 559, width: 44, height: 50 }),
      LetterE: tx({ id: "Items.LetterE", atlas: 0, x: 2005, y: 590, width: 42, height: 50 }),
      LetterF: tx({ id: "Items.LetterF", atlas: 0, x: 1752, y: 590, width: 42, height: 50 }),
      LetterG: tx({ id: "Items.LetterG", atlas: 0, x: 1795, y: 590, width: 48, height: 50 }),
      LetterH: tx({ id: "Items.LetterH", atlas: 0, x: 1709, y: 618, width: 42, height: 50 }),
      LetterI: tx({ id: "Items.LetterI", atlas: 0, x: 1844, y: 590, width: 24, height: 50 }),
      LetterJ: tx({ id: "Items.LetterJ", atlas: 0, x: 1869, y: 610, width: 44, height: 50 }),
      LetterK: tx({ id: "Items.LetterK", atlas: 0, x: 1914, y: 610, width: 38, height: 50 }),
      LetterL: tx({ id: "Items.LetterL", atlas: 0, x: 1953, y: 610, width: 42, height: 50 }),
      LetterM: tx({ id: "Items.LetterM", atlas: 0, x: 1996, y: 641, width: 46, height: 50 }),
      LetterN: tx({ id: "Items.LetterN", atlas: 0, x: 1752, y: 641, width: 38, height: 50 }),
      LetterO: tx({ id: "Items.LetterO", atlas: 0, x: 1791, y: 641, width: 46, height: 50 }),
      LetterP: tx({ id: "Items.LetterP", atlas: 0, x: 1838, y: 661, width: 40, height: 50 }),
      LetterQ: tx({ id: "Items.LetterQ", atlas: 0, x: 1729, y: 516, width: 52, height: 50 }),
      LetterR: tx({ id: "Items.LetterR", atlas: 0, x: 1879, y: 661, width: 42, height: 50 }),
      LetterS: tx({ id: "Items.LetterS", atlas: 0, x: 1177, y: 435, width: 46, height: 52 }),
      LetterT: tx({ id: "Items.LetterT", atlas: 0, x: 1922, y: 661, width: 46, height: 50 }),
      LetterU: tx({ id: "Items.LetterU", atlas: 0, x: 1969, y: 692, width: 46, height: 50 }),
      LetterV: tx({ id: "Items.LetterV", atlas: 0, x: 1222, y: 529, width: 46, height: 50 }),
      LetterW: tx({ id: "Items.LetterW", atlas: 0, x: 1600, y: 373, width: 56, height: 50 }),
      LetterX: tx({ id: "Items.LetterX", atlas: 0, x: 1269, y: 529, width: 40, height: 50 }),
      LetterY: tx({ id: "Items.LetterY", atlas: 0, x: 1310, y: 529, width: 46, height: 50 }),
      LetterZ: tx({ id: "Items.LetterZ", atlas: 0, x: 1357, y: 529, width: 46, height: 50 }),
      Mister: tx({ id: "Items.Mister", atlas: 0, x: 1592, y: 424, width: 46, height: 34 }),
      Onefifteen: tx({ id: "Items.Onefifteen", atlas: 0, x: 1564, y: 587, width: 34, height: 34 }),
      Pottery: tx({ id: "Items.Pottery", atlas: 0, x: 2016, y: 692, width: 30, height: 28 }),
      Sonic: tx({ id: "Items.Sonic", atlas: 0, x: 1404, y: 529, width: 40, height: 48 }),
      Spinosaurus: tx({ id: "Items.Spinosaurus", atlas: 0, x: 1535, y: 386, width: 56, height: 46 }),
      SulphurSculpture: tx({ id: "Items.SulphurSculpture", atlas: 0, x: 1569, y: 213, width: 88, height: 54 }),
      Tails: tx({ id: "Items.Tails", atlas: 0, x: 1600, y: 328, width: 60, height: 44 }),
      Untitled1: tx({ id: "Items.Untitled1", atlas: 0, x: 1451, y: 578, width: 38, height: 34 }),
      Untitled2: tx({ id: "Items.Untitled2", atlas: 0, x: 1490, y: 587, width: 38, height: 34 }),
    },
    Oddwarg: {
      Player: tx({ id: "Oddwarg.Player", atlas: 0, x: 0, y: 213, width: 1568, height: 106 }),
      SwordStrap: tx({ id: "Oddwarg.SwordStrap", atlas: 0, x: 1529, y: 620, width: 34, height: 30 }),
      Sword: tx({ id: "Oddwarg.Sword", atlas: 0, x: 1664, y: 459, width: 64, height: 64 }),
    },
    Pipe: tx({ id: "Pipe", atlas: 0, x: 1569, y: 268, width: 82, height: 18 }),
    Shapes: {
      Ellipse64px24px: tx({ id: "Shapes.Ellipse64px24px", atlas: 0, x: 1535, y: 328, width: 64, height: 24 }),
      HalfEllipse48px48px: tx({ id: "Shapes.HalfEllipse48px48px", atlas: 0, x: 1445, y: 529, width: 48, height: 48 }),
      Square16px: tx({ id: "Shapes.Square16px", atlas: 0, x: 2030, y: 269, width: 16, height: 16 }),
    },
    Title: tx({ id: "Title", atlas: 0, x: 1782, y: 129, width: 186, height: 70 }),
    World: {
      Brush164px64px: tx({ id: "World.Brush164px64px", atlas: 0, x: 1782, y: 307, width: 164, height: 64 }),
      Disabled: tx({ id: "World.Disabled", atlas: 0, x: 1943, y: 488, width: 68, height: 70 }),
      HolyLight: tx({ id: "World.HolyLight", atlas: 0, x: 1661, y: 0, width: 120, height: 458 }),
      House: tx({ id: "World.House", atlas: 0, x: 1782, y: 442, width: 160, height: 96 }),
      OverworldForest: tx({ id: "World.OverworldForest", atlas: 0, x: 1782, y: 200, width: 170, height: 106 }),
      Pedestal: tx({ id: "World.Pedestal", atlas: 0, x: 1494, y: 540, width: 46, height: 46 }),
      Pedestal1: tx({ id: "World.Pedestal1", atlas: 0, x: 1541, y: 540, width: 46, height: 46 }),
      Pedestal2: tx({ id: "World.Pedestal2", atlas: 0, x: 1404, y: 578, width: 46, height: 46 }),
      SecretFail: tx({ id: "World.SecretFail", atlas: 0, x: 1947, y: 358, width: 12, height: 12 }),
      SecretPass: tx({ id: "World.SecretPass", atlas: 0, x: 1953, y: 200, width: 14, height: 12 }),
      Secret: tx({ id: "World.Secret", atlas: 0, x: 1639, y: 424, width: 20, height: 32 }),
      Speckles64px32px: tx({ id: "World.Speckles64px32px", atlas: 0, x: 1535, y: 353, width: 64, height: 32 }),
      SquiggleArch102px90px: tx({ id: "World.SquiggleArch102px90px", atlas: 0, x: 1943, y: 397, width: 102, height: 90 }),
      SquiggleLine20px56px: tx({ id: "World.SquiggleLine20px56px", atlas: 0, x: 2014, y: 303, width: 20, height: 56 }),
      Sword: tx({ id: "World.Sword", atlas: 0, x: 2002, y: 129, width: 42, height: 88 }),
    },
  };
}

export const GeneratedTextureData = {
  atlases,
  txs,
};

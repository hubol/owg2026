// This file is generated

async function sfxs<T>(sfx: (ogg: string) => Promise<T>) {
  const sounds = await Promise.all(
    [
      "character/land.ogg",
      "character/step0.ogg",
      "character/step1.ogg",
      "collect fruit 0.ogg",
      "collect fruit 1.ogg",
      "dialog/hubol/complete/nonzero0.ogg",
      "dialog/hubol/complete/nonzero1.ogg",
      "dialog/hubol/complete/noprizes.ogg",
      "dialog/hubol/complete/null.ogg",
      "dialog/hubol/complete/prizes0.ogg",
      "dialog/hubol/complete/prizes1.ogg",
      "dialog/hubol/complete/zero.ogg",
      "dialog/hubol/map/misc0.ogg",
      "dialog/hubol/map/misc1.ogg",
      "dialog/hubol/map/misc2.ogg",
      "dialog/hubol/map/misc3.ogg",
      "dialog/hubol/map/misc4.ogg",
      "dialog/hubol/map/misc5.ogg",
      "fail.ogg",
      "finish line.ogg",
      "gamble.ogg",
      "gateway.ogg",
      "guardian cat defeat.ogg",
      "placeholder.ogg",
      "sword acquire.ogg",
      "sword flight.ogg",
      "sword land.ogg",
      "sword throw.ogg",
      "win.ogg",
    ].map(sfx),
  );
  return {
    Character: {
      Land: sounds[0],
      Step0: sounds[1],
      Step1: sounds[2],
    },
    CollectFruit0: sounds[3],
    CollectFruit1: sounds[4],
    Dialog: {
      Hubol: {
        Complete: {
          Nonzero0: sounds[5],
          Nonzero1: sounds[6],
          Noprizes: sounds[7],
          Null: sounds[8],
          Prizes0: sounds[9],
          Prizes1: sounds[10],
          Zero: sounds[11],
        },
        Map: {
          Misc0: sounds[12],
          Misc1: sounds[13],
          Misc2: sounds[14],
          Misc3: sounds[15],
          Misc4: sounds[16],
          Misc5: sounds[17],
        },
      },
    },
    Fail: sounds[18],
    FinishLine: sounds[19],
    Gamble: sounds[20],
    Gateway: sounds[21],
    GuardianCatDefeat: sounds[22],
    Placeholder: sounds[23],
    SwordAcquire: sounds[24],
    SwordFlight: sounds[25],
    SwordLand: sounds[26],
    SwordThrow: sounds[27],
    Win: sounds[28],
  };
}

export const GeneratedSfxData = {
  sfxs,
};

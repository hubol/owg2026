// This file is generated

async function sfxs<T>(sfx: (ogg: string) => Promise<T>) {
  const sounds = await Promise.all(
    [
      "character/jump.ogg",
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
      Jump: sounds[0],
      Land: sounds[1],
      Step0: sounds[2],
      Step1: sounds[3],
    },
    CollectFruit0: sounds[4],
    CollectFruit1: sounds[5],
    Dialog: {
      Hubol: {
        Complete: {
          Nonzero0: sounds[6],
          Nonzero1: sounds[7],
          Noprizes: sounds[8],
          Null: sounds[9],
          Prizes0: sounds[10],
          Prizes1: sounds[11],
          Zero: sounds[12],
        },
        Map: {
          Misc0: sounds[13],
          Misc1: sounds[14],
          Misc2: sounds[15],
          Misc3: sounds[16],
          Misc4: sounds[17],
          Misc5: sounds[18],
        },
      },
    },
    Fail: sounds[19],
    FinishLine: sounds[20],
    Gamble: sounds[21],
    Gateway: sounds[22],
    GuardianCatDefeat: sounds[23],
    Placeholder: sounds[24],
    SwordAcquire: sounds[25],
    SwordFlight: sounds[26],
    SwordLand: sounds[27],
    SwordThrow: sounds[28],
    Win: sounds[29],
  };
}

export const GeneratedSfxData = {
  sfxs,
};

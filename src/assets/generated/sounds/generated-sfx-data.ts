// This file is generated

async function sfxs<T>(sfx: (ogg: string) => Promise<T>) {
  const sounds = await Promise.all(
    [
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
      "placeholder.ogg",
    ].map(sfx),
  );
  return {
    Dialog: {
      Hubol: {
        Complete: {
          Nonzero0: sounds[0],
          Nonzero1: sounds[1],
          Noprizes: sounds[2],
          Null: sounds[3],
          Prizes0: sounds[4],
          Prizes1: sounds[5],
          Zero: sounds[6],
        },
        Map: {
          Misc0: sounds[7],
          Misc1: sounds[8],
          Misc2: sounds[9],
          Misc3: sounds[10],
          Misc4: sounds[11],
          Misc5: sounds[12],
        },
      },
    },
    Placeholder: sounds[13],
  };
}

export const GeneratedSfxData = {
  sfxs,
};

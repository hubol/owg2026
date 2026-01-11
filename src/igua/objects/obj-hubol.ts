import { Sprite } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { Sound, SoundInstance } from "../../lib/game-engine/audio/sound";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { distance, vequals } from "../../lib/math/vector";
import { container } from "../../lib/pixi/container";
import { Null } from "../../lib/types/null";

const [txHubolBody0, txHubolBody1, txHubolFace0, txHubolFace1] = Tx.Characters.Hubol.split({ count: 4 });

export function objHubol() {
    let pedometer = 0;
    const bodyObj = Sprite.from(txHubolBody0);
    const faceObj = Sprite.from(txHubolFace0);

    const rootObj = container(
        bodyObj,
        faceObj,
    );

    let soundInstanceToStop = Null<SoundInstance>();

    const api = {
        *speak(sound: Sound) {
            faceObj.texture = txHubolFace1;
            const instance = faceObj.playInstance(sound);
            soundInstanceToStop = instance;
            yield () => instance.ended;
            faceObj.texture = txHubolFace0;
        },
        get isSpeaking() {
            return faceObj.texture === txHubolFace1;
        },
    };

    return container(rootObj)
        .merge({ objHubol: api })
        .pivoted(50, 114)
        .coro(function* (self) {
            const previous = self.vcpy();
            self.step(() => {
                if (vequals(self, previous)) {
                    pedometer = 0;
                }
                else {
                    pedometer += distance(self, previous);
                    const dx = self.x - previous.x;
                    if (dx !== 0) {
                        self.scale.x = Math.sign(-dx);
                    }
                    previous.at(self);
                }

                const previousBodyTexture = bodyObj.texture;

                bodyObj.texture = (pedometer === 0 || pedometer % 50 > 25)
                    ? txHubolBody0
                    : txHubolBody1;

                if (pedometer !== 0 && previousBodyTexture !== bodyObj.texture) {
                    self.play(
                        (bodyObj.texture === txHubolBody0 ? Sfx.Character.Step0 : Sfx.Character.Step1).rate(0.95, 1.05),
                    );
                }

                rootObj.pivot.y = bodyObj.texture === txHubolBody1 ? 1 : 0;
            });
        })
        .coro(function* () {
            while (true) {
                yield sleep(333);
                if (faceObj.texture === txHubolFace1) {
                    faceObj.pivot.y = faceObj.pivot.y === 1 ? 0 : 1;
                }
                else {
                    faceObj.pivot.y = 0;
                }
            }
        })
        .on("destroyed", () => soundInstanceToStop?.stop());
}

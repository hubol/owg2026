import { OggVorbisDecoderWebWorker } from "@wasm-audio-decoders/ogg-vorbis";
import { intervalWait } from "../../browser/interval-wait";
import { RethrownError } from "../../rethrown-error";
import { Null } from "../../types/null";
import { Logger } from "../logger";

class NativeOggDecoder implements OggDecoder.Type {
    async decode(context: AudioContext, buffer: ArrayBuffer) {
        return await context.decodeAudioData(buffer);
    }
}

class DisposingOggVorbisDecoder {
    private _worker = Null<OggVorbisDecoderWebWorker>();

    private _decodeRequests = 0;

    constructor() {
        setTimeout(async () => {
            while (true) {
                await intervalWait(() => this._decodeRequests > 0);
                const worker = await DisposingOggVorbisDecoder._createWorker();
                this._worker = worker;
                let lastDecodingTime = performance.now();
                await intervalWait(() => {
                    if (this._decodeRequests === 0) {
                        if (performance.now() > lastDecodingTime + 10_000) {
                            this._worker = null;
                            return true;
                        }
                    }
                    else {
                        lastDecodingTime = performance.now();
                    }

                    return false;
                });
                await worker.free();
                Logger.logInfo("DisposingOggVorbisDecoder", "Disposed worker", worker);
            }
        });
    }

    private async _getWorker() {
        if (this._worker) {
            return this._worker;
        }

        let worker: OggVorbisDecoderWebWorker;
        await intervalWait(() => {
            if (this._worker) {
                worker = this._worker;
                return true;
            }

            return false;
        });
        return worker!;
    }

    private static async _createWorker() {
        const worker = new OggVorbisDecoderWebWorker();
        Logger.logInfo("DisposingOggVorbisDecoder", "Created worker", worker);
        await worker.ready;
        return worker;
    }

    async decode(vorbisData: Uint8Array) {
        this._decodeRequests++;

        try {
            const worker = await this._getWorker();
            const oggAudio = await worker.decodeFile(vorbisData);
            await worker.reset();
            return oggAudio;
        }
        catch (e) {
            throw new RethrownError("Failed to decode", e);
        }
        finally {
            this._decodeRequests--;
        }
    }
}

class WasmOggDecoder implements OggDecoder.Type {
    private readonly _decoder = new DisposingOggVorbisDecoder();

    constructor() {}

    async decode(context: BaseAudioContext, buffer: ArrayBuffer) {
        const data = new Uint8Array(buffer);
        const oggAudio = await this._decoder.decode(data);
        const audioBuffer = context.createBuffer(
            oggAudio.channelData.length,
            oggAudio.samplesDecoded,
            oggAudio.sampleRate,
        );
        for (let i = 0; i < oggAudio.channelData.length; i++) {
            audioBuffer.copyToChannel(oggAudio.channelData[i], i);
        }
        return audioBuffer;
    }
}

export namespace OggDecoder {
    export interface Type {
        decode(context: AudioContext, buffer: ArrayBuffer): Promise<AudioBuffer>;
    }

    export const Instance = new WasmOggDecoder();
    // export const Instance = Capabilities.oggSupport ? new NativeOggDecoder() : new WasmOggDecoder();
}

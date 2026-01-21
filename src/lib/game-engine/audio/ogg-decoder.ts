import type { OggVorbisDecoderWebWorker } from "@wasm-audio-decoders/ogg-vorbis";
import { Capabilities } from "../../browser/capabilities";
import { Null } from "../../types/null";

class NativeOggDecoder implements OggDecoder.Type {
    async decode(context: AudioContext, buffer: ArrayBuffer) {
        return await context.decodeAudioData(buffer);
    }
}

class WasmOggDecoder implements OggDecoder.Type {
    private readonly _getWorker: Promise<OggVorbisDecoderWebWorker>;

    constructor() {
        // If I want the intial JS download to be reduced by 100kb,
        // which is pretty negligible at this point,
        // then I should enable format ESM and splitting for esbuild.
        // But I don't think this is super necessary right now.
        // So maybe remove this import() and import type up top.
        // Also, the worker should be free()'d regularly to stop hogging memory.
        // That should be implemented before this seems OK!
        this._getWorker = import("@wasm-audio-decoders/ogg-vorbis")
            .then(async ({ OggVorbisDecoderWebWorker }) => {
                const worker = new OggVorbisDecoderWebWorker();
                await worker.ready;
                return worker;
            });
    }

    async decode(context: AudioContext, buffer: ArrayBuffer) {
        const data = new Uint8Array(buffer);
        const worker = await this._getWorker;
        const oggAudio = await worker.decodeFile(data);
        await worker.reset();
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

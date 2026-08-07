import { AssemblyAI } from "assemblyai";
import type { Caption } from "@remotion/captions";
import { config } from "../config/env";

const transcribe = async (audioSrc: string, lang_code: 'es' | 'en'): Promise<Caption[]> => {

    const client = new AssemblyAI({
        apiKey: config.tts.ASSEMBLY_KEY
    });

    try {
        console.log('Transcribiendo...');

        const transcript = await client.transcripts.transcribe({
            audio: audioSrc,
            language_code: lang_code
        });

        if (transcript.status === 'error') {
            console.error('Transcription failed:', transcript.error);
            throw new Error(transcript.error);
        };

        if (!transcript.words || transcript.words.length <= 0) {
            console.error('Transcription failed:', 'no words');
            throw new Error('No words');
        }

        const captions = transcript.words.map((i, n) => ({
            text: n === 0 ? i.text : ` ${i.text}`,
            startMs: i.start,
            endMs: i.end,
            confidence: i.confidence,
            timestampMs: i.end - i.start
        }));

        return captions;
    } catch (err) {
        throw err;
    }
};

export { transcribe };
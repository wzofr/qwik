import { ALL_FORMATS, Input, UrlSource } from 'mediabunny';
import type { CalculateMetadataFunction } from 'remotion';
import { InputProps } from './../../../types/index.ts';

const commonFpsValues = [
    24000 / 1001, 24, 25, 30000 / 1001, 30, 50, 60000 / 1001, 60,
];

const snapToCommonFps = (fps: number) => {
    return commonFpsValues.find((c) => Math.abs(fps - c) < 0.01) ?? fps;
};

const calculateMetadata: CalculateMetadataFunction<InputProps> = async ({ props }) => {
    const input = new Input({
        formats: ALL_FORMATS,
        source: new UrlSource(props.project.metadata.video_src, {
            getRetryDelay: () => null,
        }),
    });

    const [durationInSeconds, videoTrack] = await Promise.all([
        input.computeDuration(),
        input.getPrimaryVideoTrack(),
    ]);

    if (videoTrack === null) {
        throw new Error('Not a video file');
    }

    const packetStats = await videoTrack.computePacketStats(50);
    const fps = packetStats
        ? snapToCommonFps(packetStats.averagePacketRate)
        : 30; // fallback

    return {
        durationInFrames: Math.ceil(durationInSeconds * fps),
        fps,
        width: await videoTrack.getDisplayWidth(),
        height: await videoTrack.getDisplayHeight(),
    };
};

export { calculateMetadata };
import { Player as PlayerRemotion } from "@remotion/player";
import { DefaultComposition, type DefaultCompositionProps } from "./compositions/default";
import { useIsMobile } from "@/hooks/useIsMobile";

type PlayerProps = {
    durationInSeconds: number;
    data: DefaultCompositionProps;
};

const Player = ({ durationInSeconds, ...props }: PlayerProps) => {
    const { isMobile } = useIsMobile();
    
    return (
        <PlayerRemotion
            compositionWidth={1080}
            compositionHeight={1920}
            fps={30}
            component={DefaultComposition}
            inputProps={props.data}
            durationInFrames={durationInSeconds * 30}
            controls
            style={{
                width: isMobile ? 179 : 275,
            }}
        />
    )
};

export { Player };
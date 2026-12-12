import Slider from "@react-native-community/slider";
import { VideoPlayer } from "expo-video";
import { useEffect, useState } from "react";
import { View } from "react-native";
import TimeVideo from "./TimeVideo";
import { useAppContext } from "@/context/context";

interface Props {
  player: VideoPlayer;
}

export default function VideoBar({ player }: Props){
  const { setVideoPlayerPause } = useAppContext()
  const [currentTime, setCurrentTime] = useState<number>(0);
  player.timeUpdateEventInterval = 0.25;
  
  useEffect(() => {
    player.timeUpdateEventInterval = 0.25;
    const subscription = player.addListener("timeUpdate", (event) => {
      setCurrentTime(event.currentTime);
    });
    return () => {
      subscription.remove();
    };
  }, [player]);

  const duration = player.duration || 0;
  
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  };
  
  return (
    <View className="flex-1">
      <TimeVideo
        currentTime={formatTime(currentTime)}
        duration={formatTime(duration)}
      />
      <Slider
        style={{ flex: 1, height: 10, margin: 0, padding: 0 }}
        minimumValue={0}
        maximumValue={duration || 1}
        value={currentTime}
        onSlidingStart={() => {
          player.scrubbingModeOptions = {
            scrubbingModeEnabled: true,
          };
        }}
        onValueChange={(value) => {
         player.currentTime = value;
        }}
        onSlidingComplete={(value) => {
          player.currentTime = value;
          player.scrubbingModeOptions = {
            scrubbingModeEnabled: false,
          };
          player.play()
          setVideoPlayerPause(false)
        }}
        minimumTrackTintColor="#ADFF2F"
        maximumTrackTintColor="#ADFF2F"
        thumbTintColor="#ADFF2F"
      />
    </View>
  )
}

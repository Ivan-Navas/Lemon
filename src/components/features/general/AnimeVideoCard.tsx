import { VideoView } from "expo-video";
import { Pressable, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  ReturnIcon,
  Pause,
  CcwTen,
  CwTen,
  Subtitle,
  FullScreen,
  PlayWhite,
} from "@/components/ui/icons/index";
import {
  VideoBar,
  ButtonFuntions,
  PlayBackButton
} from "@/components/features/video/index";
import { useAppContext } from "@/context/context";
import { useCallback, useRef } from "react";
import { useFocusEffect, router } from "expo-router";
import { useFonts } from "expo-font";
import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";

interface Props {
  name: string;
  episode: number;
}

export default function AnimeVideoCard({ name, episode }: Props){
  const { 
    videoPlayer,
    videoPlayerPause,
    setVideoPlayerPause,
    isFullscreen,
    showVideoControls,
    setShowVideoControls,
    handleFullscreenEnter,
    handleFullscreenExit,
  } = useAppContext()
  const videoPlayerRef = useRef<VideoView>(null)
  const [fonLoaded] = useFonts({
    Roboto_800ExtraBold,
  })
  if(!fonLoaded){
    return null
  }

  useFocusEffect(
    useCallback(() => {
      videoPlayer?.play();

      return () => {
        videoPlayer?.pause();
      };
    }, [])
  );

  return (
    <Pressable 
      className={`w-full ${isFullscreen ? "flex-1": "h-[250px]"} relative bg-black`}
      onPress={() => setShowVideoControls(!showVideoControls)}
    >
      {showVideoControls &&
        <LinearGradient
          colors={["#000000", "transparent"]}
          style={{width: "100%", height: 90, zIndex: 20}}
        >
          {isFullscreen ?
            <View className="w-full">
              <Text 
                className="text-center text-[16px] text-[#F0F6FC] mt-[10px]"
                style={{fontFamily: "Roboto_800ExtraBold"}}
              >
                {name} • Capitulo {episode}
              </Text>
            </View>:
            <Pressable 
              className="w-[40px] h-[40px] flex-row items-center justify-center mt-[30px] ml-[10px]"
              onPress={() => {
                router.navigate({
                  pathname: "/anime/[id]/animeInfo",
                  params: {id: 1}
                }
              )}}
            >
              <ReturnIcon
                width={30}
                height={30}
              />
            </Pressable> 
          }
        </LinearGradient>
      }
      <VideoView
        ref={videoPlayerRef}
        player={videoPlayer}
        contentFit={`${isFullscreen ? "contain": "fill"}`}
        style={{width: "100%", height: "100%", position: "absolute", top: 0, left: 0}}
        nativeControls={false}
      />
      {showVideoControls &&
        <View className="w-full absolute bottom-0 left-0">
          <View className="w-full mb-[5px]">
            <VideoBar 
              player={videoPlayer!}
            />
          </View>
          <LinearGradient
            colors={["transparent", "#000000"]}
            style={{width: "100%", height: 60}}
          >
            <View className="w-full flex-row items-center justify-center gap-[20px]">
              <PlayBackButton
                buttonSize={40}
                Icon={CcwTen}
                iconSize={30}
                functionButton={() => videoPlayer?.seekBy(-10)}
              />
              <PlayBackButton
                buttonSize={50}
                Icon={videoPlayerPause ? PlayWhite : Pause}
                iconSize={40}
                functionButton={() => {
                  if(videoPlayerPause){
                    videoPlayer?.play()
                    setVideoPlayerPause(false)
                  }else{
                    videoPlayer?.pause()
                    setVideoPlayerPause(true)
                  }
                }}
              />
              <PlayBackButton
                buttonSize={40}
                Icon={CwTen}
                iconSize={30}
                functionButton={() => videoPlayer?.seekBy(10)}
              />
              <View className="flex-row items-center justify-center gap-[20px] absolute bottom-[10px] right-[10px]">
                <ButtonFuntions
                  Icon={Subtitle}
                  functionButton={() =>{}}
                />
                <ButtonFuntions
                  Icon={FullScreen}
                  functionButton={() => isFullscreen ? handleFullscreenExit(): handleFullscreenEnter()}
                />
              </View>
            </View>
          </LinearGradient>
        </View>
      }
    </Pressable>
  )
}

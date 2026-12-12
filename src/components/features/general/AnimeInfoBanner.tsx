  import { useCallback, useState } from "react";
import { Text, View, Image, Pressable, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Roboto_400Regular, Roboto_600SemiBold, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import Liked from "@/components/ui/icons/Liked";
import { VideoView, useVideoPlayer } from "expo-video";
import { router, useFocusEffect } from "expo-router";
import ReturnIcon from "@/components/ui/icons/ReturnIcon";
import Sound from "@/components/ui/icons/Sound";
import Mute from "@/components/ui/icons/Mute";
import { animeInfo } from "@/helpers/infoTest";

const ratingWhite = require("@/assets/icons/rating_star_white.png")
const playButton = require("@/assets/icons/play-home-button.png")

export default function AnimeInfoBanner(){
  const [fontLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_600SemiBold,
    Roboto_800ExtraBold
  });

  if(!fontLoaded){
    return null
  }

  const [ muted, setMuted] = useState<boolean>(false);

  const player = useVideoPlayer(animeInfo.episodes.season[0].clip, (player) => {
    player.loop = true;
  });

  useFocusEffect(
    useCallback(() => {
      player.play();

      return () => {
        player.pause();
      };
    }, [player])
  );
  return(
    <View className="relative">
      <Pressable 
        className="absolute top-[30px] left-[20px] z-20"
        onPress={() => router.push({
          pathname: "/home"
        })}
      >
        <ReturnIcon 
          width={40}
          height={40}
        />
      </Pressable>
      <View className="w-full h-[417px] relative overflow-hidden">
        <VideoView 
          player={player}
          contentFit="cover"
          style={{width: "100%", height: 500, marginTop: -30}}
          nativeControls={false}
          surfaceType="textureView"
        />
        <View className="absolute w-full h-[203] bottom-0 left-0">
          <LinearGradient 
            colors={["transparent",  "#1f1f1f"]} 
            style={{width: "100%", height: "100%",}}
          >
            <View className="w-full h-full px-5">
              <View className="w-full h-[79px] flex-row items-end justify-between">
                <View className="w-[210px] h-[78px] items-start">
                  <Image
                    source={{uri: animeInfo.title}}
                    className="w-full h-full"
                  />
                </View>
                <Pressable 
                  className="w-10 h-10 rounded-full bg-[#F0F6FC30] flex-row items-center justify-center"
                  style={{borderWidth: 1, borderColor: "#F0F6FC"}}
                  onPress={()=>{
                    setMuted(!muted)
                    player.muted = !muted
                  }}
                > 
                  {muted ?
                    <Sound width={20} height={20}/>: 
                    <Mute width={20} height={20}/>
                  }
                </Pressable>
              </View>
              <View 
                className="flex-row"
                style={{alignItems: "center"}}
              >
                <View 
                  className="h-[15px] px-[5px] bg-[#2f2f2f] rounded-[20px]"
                  style={{alignItems: "center", justifyContent: "center"}}
                >
                  <Text 
                    className="text-[#F0F6FC] text-[12px]"
                    style={{fontFamily: "Roboto_600SemiBold"}}
                    allowFontScaling={false}
                  >
                    +{animeInfo.ageMin}
                  </Text>
                </View>
                <View 
                  className="h-[15px] px-[5px] bg-[#2f2f2f] flex-row rounded-[20px] ml-[5px]"
                  style={{alignItems: "center", justifyContent: "center"}}
                >
                  <Text 
                    className="text-[#F0F6FC] text-[12px]"
                    style={{fontFamily: "Roboto_600SemiBold"}}
                    allowFontScaling={false}
                  >
                    {animeInfo.rating}
                  </Text>
                  <Image
                    source={ratingWhite}
                    className="w-3 h-3"
                  />
                </View>
                {animeInfo.tags.map((tag, index)=>{
                  return (
                    <Text 
                      className="text-[#F0F6FC] text-[12px] ml-[5px]"
                      style={{fontFamily: "Roboto_400Regular"}}
                      allowFontScaling={false}
                      key={tag + index}
                    >
                      {index === animeInfo.tags.length - 1 ?
                        <>{tag}</>:
                        <>{tag},</>
                      }
                    </Text>
                  )
                })

                }
              </View>
              <ScrollView className="flex-1">
                <Text 
                  className="flex-1 w-full text-[14px] text-[#f0f6fc] mt-[5px] mb-[10px]"
                  style={{fontFamily: "Roboto_400Regular"}}
                >
                  {animeInfo.description}
                </Text>
              </ScrollView>
              <View className="flex-1 flex-row items-end">
                <Pressable className="flex-1 flex-row items-center justify-center h-[40px] rounded-[20px] mr-[20px] bg-[#ADFF2F]">
                  <Image
                    source={playButton}
                    className="w-[30px] h-[30px] mr-[10px]"
                  />
                  <Text 
                    className="text-[#1f1f1f] text-[12px]"
                    style={{fontFamily: "Roboto_800ExtraBold"}}
                  > 
                    {animeInfo.lastWatched >= 1 ?
                      <>Seguir viendo C{animeInfo.lastWatched + 1}</>:
                      <>Empezar a ver C{animeInfo.lastWatched + 1}</>
                    }

                  </Text>
                </Pressable>
                <Pressable className="w-[40px] h-[40px] rounded-full bg-[#ADFF2F] flex-row items-center justify-center">
                  <Liked 
                    width={20}
                    height={20}
                  />
                </Pressable>
              </View>
            </View>
          </LinearGradient>
        </View>
      </View>
    </View>
  )
}


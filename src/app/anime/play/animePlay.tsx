import AnimeVideoCard from "@/components/features/general/AnimeVideoCard";
import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { ScrollView, Text, View, StatusBar } from "react-native";
import {
  SelectAnimeSeason,
  EpisodeListCard,
} from "@/components/features/general/index";
import { useAppContext } from "@/context/context";
import { animeInfo } from "@/helpers/infoTest";

export default function AnimePlay(){
  const { showEpisodes, isFullscreen } = useAppContext()
  const [fonLoaded] = useFonts({
    Roboto_800ExtraBold,
  })
  if(!fonLoaded){
    return null
  }

  return (
    <View className="bg-[#1f1f1f] flex-1">
      {isFullscreen &&
        <StatusBar hidden />
      }
      <AnimeVideoCard 
        name="One Piece"
        episode={1015}
      />
      {!isFullscreen &&
        <View className="px-[20px] mt-[10px] flex-1">
          <Text 
            className="text-[#F0F6FC] text-[14px]"
            style={{fontFamily: "Roboto_800ExtraBold"}}
          >
            One piece
          </Text>
          <Text 
            className="text-[#838383] text-[14px]"
            style={{fontFamily: "Roboto_800ExtraBold"}}
          >
            Capitulo 1
          </Text>
          <View className="w-full h-[1px] bg-[#ADFF2F] mt-[10px]">
          </View>
          <SelectAnimeSeason />
          <Text
            className="text-[12px] text-[#F0F6FC] mb-[10px]"
            style={{fontFamily: "Roboto_800ExtraBold"}}
          >
            Capitulos
          </Text>
          {showEpisodes ?
            <ScrollView
              style={{flex: 1}}
              showsVerticalScrollIndicator={false}
            >
              <View className="w-full h-full pb-[20px]">
                {animeInfo.episodes.season[0].episodes.map(episode => {
                  return (
                    <EpisodeListCard
                      key={episode.id}
                      id={episode.id}
                      title={episode.title}
                      image={episode.image}
                      watched={episode.watched}
                      episodeNumber={episode.episodeNumber}
                      downloaded={episode.dowloaded}
                    />
                  )
                })}
              </View>
            </ScrollView>:
            <View>
            </View>
          }
        </View>
      }
    </View>
  )
}

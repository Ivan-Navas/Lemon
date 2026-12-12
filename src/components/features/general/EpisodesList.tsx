import { View } from "react-native";
import AnimeInfoMenu from "./AnimeInfoMenu";
import { useFonts } from "expo-font";
import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import FilterAnimeEpisodes from "./FilterAnimeEpisodes";
import EpisodeListCard from "./EpisodeListCard";
import { animeInfo } from "@/helpers/infoTest";
import React from "react";
import { useAppContext } from "@/context/context";
import SeasonsFilter from "./SeasonsFilter";

export default function EpisodeList(){
  const { episodeOptionShow } = useAppContext();
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold
  })
  if(!fontLoaded){
    return null
  }
  return(
    <View className="pb-[20px]">
      <AnimeInfoMenu 
        episodes={true}
        review={false}
        info={false}
      />
      <FilterAnimeEpisodes
        title={animeInfo.episodes.season[0].name}
      />
      {episodeOptionShow === "episodes" &&
        <View className="px-[20px]">
          {animeInfo.episodes.season[0].episodes.map(anime=>{
            return (
              <React.Fragment key={anime.id}>
                <EpisodeListCard
                  id={anime.id}
                  title={anime.title}
                  image={anime.image}
                  watched={anime.watched}
                  episodeNumber={anime.episodeNumber}
                  downloaded={anime.dowloaded}
                />
              </React.Fragment>
            )
          })}
        </View>
      }
      {episodeOptionShow === "seasons" &&
        <SeasonsFilter
        />
      }
    </View>
  )
}

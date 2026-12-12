import AnimeInfoBanner from "@/components/features/general/AnimeInfoBanner";
import AnimeInfoCard from "@/components/features/general/AnimeInfoCard";
import EpisodeList from "@/components/features/general/EpisodesList";
import ReviewAnime from "@/components/features/general/ReviewAnime";
import { useAppContext } from "@/context/context";
import { ScrollView } from "react-native";
//import * as NavigationBar from "expo-navigation-bar";
//import { useEffect } from "react";

export default function AnimeInfo(){
  const { animeInfoMenuOption } = useAppContext();
  //useEffect(() => {
    //NavigationBar.setVisibilityAsync("hidden");
  //}, []);
  return (
    <ScrollView className="bg-[#1f1f1f]">
      <AnimeInfoBanner/>
      {animeInfoMenuOption === "episodes" && 
        <EpisodeList />
      }
      {animeInfoMenuOption === "review" && 
        <ReviewAnime />
      }
      {animeInfoMenuOption === "info" && 
        <AnimeInfoCard />
      }

    </ScrollView> 
  )
}

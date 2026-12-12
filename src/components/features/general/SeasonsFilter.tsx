import { View } from "react-native";
import SeasonsFilterCard from "./SeasonsFilterCard";
import { animeInfo } from "@/helpers/infoTest";
import React from "react";

export default function SeasonsFilter(){
  return (
    <View className="mt-[20px] px-[20px]">
      {animeInfo.episodes.season.map(season => {
        return(
          <React.Fragment key={season.id}>
            <SeasonsFilterCard
              value={season.name}
            />
          </React.Fragment>
        )
      })}
    </View>
  )
}

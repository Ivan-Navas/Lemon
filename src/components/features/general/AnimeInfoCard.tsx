import { View } from "react-native";
import AnimeInfoMenu from "./AnimeInfoMenu";
import InfoCard from "./InfoCard";
import { animeInfo } from "@/helpers/infoTest";

export default function AnimeInfoCard(){
  return (
    <View>
      <AnimeInfoMenu
        episodes={false}
        review={false}
        info={true}
      />
      <View className="mt-[20px]">
        <InfoCard
          title="Premisa"
          data={animeInfo.description}
        />
        <InfoCard
          title="Temporadas"
          data={animeInfo.episodes.season.length}
        />
        <InfoCard
          title="Capitulos"
          data={animeInfo.episodes.season.reduce((total, season) => total + season.episodes.length, 0)}
        />
        <InfoCard
          title="Estudio"
          data={animeInfo.studio}
        />
        <InfoCard
          title="Creador"
          data={animeInfo.creator}
        />
      </View>
    </View>
  )
}

import { ScrollView, Text, View } from "react-native";
import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import AnimeCardFeed from "./AnimeCardFeed";
import { AnimeFeed } from "@/helpers/infoTest";

interface Props {
  title: string,
  anime: AnimeFeed[],
}

export default function AnimeListFeed({ title, anime }: Props){
  const [fontsLoaded] = useFonts({
    Roboto_800ExtraBold,
  })
  if(!fontsLoaded){
    return null
  }
  return (
    <View className="mt-[20px] px-5">
      <Text 
        style={{fontFamily: "Roboto_800ExtraBold"}}
        className="text-[20px] text-[#F0F6FC] mb-5"
      >
        {title}
      </Text>
      <ScrollView 
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        <View className="flex-row gap-[5px]">
          {anime.map(data => {
            return(
              <AnimeCardFeed
                key={data.id}
                id={data.id}
                image={data.banner}
                name={data.name}
                rating={data.rating}
                age={data.ageMin}
              />
            )
          })}
        </View>
      </ScrollView>

    </View>
  )
}

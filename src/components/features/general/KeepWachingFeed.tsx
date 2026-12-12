import { ScrollView, Text, useWindowDimensions, View } from "react-native";
import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import AnimeKeepWachingCard from "./AnimeKeepWachingCard";
import { auth } from "@/helpers/infoTest";


export default function KeepWachingFeed(){
  const { width } = useWindowDimensions();
  const cardWidth = width - 40;
  const [fontsLoaded] = useFonts({
    Roboto_800ExtraBold,
  })
  if(!fontsLoaded){
    return null
  }
  return (
    <View className="mt-[20px] px-[20px]">
      <Text 
        style={{fontFamily: "Roboto_800ExtraBold"}}
        className="text-[20px] text-[#F0F6FC] mb-[10px]">
        Seguir viendo
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardWidth + 20}
        decelerationRate="fast"
        snapToAlignment="start"
        contentContainerStyle={{gap: 20}}
      > 
        {auth.profiles[0].keepWatching.map(watching => {
          return (
            <AnimeKeepWachingCard
              key={watching.id}
              id={watching.id}
              miniature={watching.miniature}
              name={watching.name}
              duration={watching.duration}
              timeWatched={watching.timeWached}
              episode={watching.episode}
          />
          )
        })}
      </ScrollView>
    </View>
  )
}

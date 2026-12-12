import { Roboto_500Medium, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { View, ScrollView, Text, TouchableWithoutFeedback, Keyboard, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  MainInput,
  SearchHistoryCard,
  TopAnimeCard,
} from "@/components/features/general/index";
import {
  ChevronRight,
} from "@/components/ui/icons/index";
import { auth, top } from "@/helpers/infoTest"; 

export default function Explorer(){
  const [fontLoaded] = useFonts({
    Roboto_500Medium,
    Roboto_800ExtraBold
  })
  if(!fontLoaded){
    return null
  }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 pt-[10px] px-[20px] bg-[#1f1f1f]">
        <SafeAreaView
          className="flex-1" 
          edges={["top"]}
        >
        <Text
          className="text-[16px] text-[#F0F6FC] mb-[10px]"
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          Buscar
        </Text>
        <MainInput />
        <View className="flex-row justify-between items-center mt-[20px]">
          <Text 
            className="text-[20px] text-[#f0f6fc]"
            style={{fontFamily: "Roboto_500Medium"}}
          >
            Busquedas recientes
          </Text>
          <Pressable className="flex-row items-center justify-center">
            <Text 
              className="text-[16px] text-[#838383]"
              style={{fontFamily: "Roboto_500Medium"}}
            >
              Ver todo
            </Text>
            <ChevronRight 
              width={20} 
              height={20}
            />
          </Pressable>
        </View>
        <View className="mt-[10px]">
          {auth.profiles[0].searchHistory.map(search => {
            return (
              <SearchHistoryCard 
                key={search.id}
                id={search.id}
                value={search.value}
              />
            )
          })}
        </View>
        <View className="mt-[20px]">
          <Text
            className="text-[16px] text-[#F0F6FC]"
            style={{fontFamily: "Roboto_500Medium"}}
          >
            Populares ahora
          </Text>
          <View className="mt-[10px]">
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {top.map((anime, index) => {
                return (
                  <TopAnimeCard 
                    key={anime.id}
                    id={anime.id}
                    name={anime.name}
                    image={anime.banner}
                    position={index + 1}
                  />
                )
              })}
            </ScrollView>
          </View>
        </View>
        </SafeAreaView>
      </View>
    </TouchableWithoutFeedback>
  )
}

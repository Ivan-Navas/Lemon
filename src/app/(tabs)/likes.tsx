import { auth } from "@/helpers/infoTest";
import { Roboto_400Regular, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  AnimeLikeCard,
} from "@/components/features/general/index";

export default function Likes(){
  const [fontLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_800ExtraBold,
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="flex-1 bg-[#1f1f1f] px-[20px]">
      <SafeAreaView edges={["top"]}>
        <Text 
          className="text-[16px] text-[#F0F6FC] mt-[10px]"
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          Favoritos
        </Text>
        <Text 
          className="text-[14px] text-[#838383] mt-[10px]"
          style={{fontFamily: "Roboto_400Regular"}}
        >
          Tu lista de animes que no puedes parar de ver
        </Text>
        <View className="mt-[20px] flex-row items-center justify-between">
          <Text 
            className="text-[#f0f6fc] text-[12px]"
            style={{fontFamily: "Roboto_800ExtraBold"}}
          >
            12 Animes
          </Text>
          <Pressable className="w-[80px] h-[30px] bg-[#3F3F3F] rounded-[5px] flex-row items-center justify-center">
            <Text 
              className="text-[12px] text-[#f0f6fc]"
              style={{fontFamily: "Roboto_800ExtraBold"}}
            >
              Ordenar
            </Text>
          </Pressable>
        </View>
        <View className="mt-[20px]">
          <ScrollView 
            showsVerticalScrollIndicator={false}
          >
            <View className=" flex-row flex-wrap justify-between">
              {auth.profiles[0].liked.map(like => {
                return (
                  <View 
                    className=""
                    style={{width: "30%"}}
                    key={like.id}
                  >
                  <AnimeLikeCard
                    id={like.id}
                    banner={like.banner}
                    name={like.animeName}
                    episodes={like.episodes}
                    seasons={like.seasons}
                    tags={like.tags}
                  />
                  </View>
                )
              })

              }
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  )
}


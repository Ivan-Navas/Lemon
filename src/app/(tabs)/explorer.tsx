import { Roboto_500Medium, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { View, ScrollView, Text, TouchableWithoutFeedback, Keyboard } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  MainInput,
  CategoriesOptionCard,
  AnimeExplorerCard,
} from "@/components/features/general/index";
import { animeList, explorerCategories } from "@/helpers/infoTest";

export default function Explorer(){
  const [fontLoaded] = useFonts({
    Roboto_500Medium,
    Roboto_800ExtraBold
  })
  if(!fontLoaded){
    return null
  }

  const middle: number = Math.ceil(explorerCategories.length / 2);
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
            Explorar
          </Text>
          <MainInput />
          <View className="mt-[20px]">
            <ScrollView 
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              <View style={{gap: 10}}>
                <View 
                  style={{flexDirection: "row", flexWrap: "wrap", alignItems: "flex-start", gap: 15}}
                >
                  {explorerCategories.slice(0, middle).map(categorie => {
                    return (
                      <CategoriesOptionCard
                        key={categorie.id}
                        id={categorie.id}
                        icon={categorie.icon}
                        name={categorie.name}
                        colorActive={categorie.colorActive}
                        colorDefault={categorie.colorDefault}
                      />
                    )
                  })}
                </View>
                <View 
                  style={{flexDirection: "row", flexWrap: "wrap", alignItems: "flex-start", gap: 15}}
                >
                  {explorerCategories.slice(middle).map(categorie => {
                    return (
                      <CategoriesOptionCard
                        key={categorie.id}
                        id={categorie.id}
                        icon={categorie.icon}
                        name={categorie.name}
                        colorActive={categorie.colorActive}
                        colorDefault={categorie.colorDefault}
                      />
                    )
                  })}
                </View>
              </View>
            </ScrollView>
          </View>
          <View className="flex-1 mt-[20px]">
            <ScrollView
              showsVerticalScrollIndicator={false}
            >
              <View style={{flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between"}}>
                {animeList.categories[0].anime.map(anime => {
                  return (
                    <View 
                      style={{width: "48%"}}
                      key={anime.id}
                    >
                      <AnimeExplorerCard
                        id={anime.id}
                        name={anime.name}
                        ageMin={anime.ageMin}
                        rating={anime.rating}
                        banner={anime.banner}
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
    </TouchableWithoutFeedback>
  )
}

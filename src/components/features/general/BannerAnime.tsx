import { Text, View, Image, Pressable, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import TopBanner from "./TopBanner";
import { Roboto_400Regular, Roboto_600SemiBold, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import {
  Liked,
  LikedEmpty,
} from "@/components/ui/icons/index";

const ratingWhite = require("@/assets/icons/rating_star_white.png")
const playButton = require("@/assets/icons/play-home-button.png")

interface Props {
  active: number;
  banner: string;
  title: string;
  rating: number;
  ageMin: number;
  description: string;
  lastWatched: number;
  liked: boolean;
  tags: string[];
}

export default function BannerAnime({
  active, 
  banner, 
  title, 
  rating, 
  ageMin, 
  description, 
  lastWatched, 
  liked, 
  tags 
}: Props){
  const [fontLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_600SemiBold,
    Roboto_800ExtraBold
  });

  if(!fontLoaded){
    return null
  }

  return(
    <Pressable>
      <View className="w-full h-[417px] relative">
        <Image 
          source={{uri: banner }} 
          className="w-full h-full absolute top-0 left-0" resizeMode="cover" 
        />
        <View className="absolute w-full h-[203] bottom-0 left-0">
          <LinearGradient 
            colors={["transparent",  "#1f1f1f"]} 
            style={{width: "100%", height: "100%",}}
          >
            <View className="w-full h-full px-5">
              <View className="w-[210px] h-[79px]">
                <Image
                  source={{uri: title}}
                  className="w-full h-full absolute bottom-0 left-0"
                  resizeMode="contain"
                />
              </View>
              <View 
                className="flex-row"
                style={{alignItems: "center"}}
              >
                <View 
                  className="h-[15px] px-[5px] bg-[#2f2f2f] rounded-[20px]"
                  style={{alignItems: "center", justifyContent: "center"}}
                >
                  <Text 
                    className="text-[#F0F6FC] text-[12px]"
                    style={{fontFamily: "Roboto_600SemiBold"}}
                    allowFontScaling={false}
                  >
                    +{ageMin}
                  </Text>
                </View>
                <View 
                  className="h-[15px] px-[5px] bg-[#2f2f2f] flex-row rounded-[20px] ml-[5px]"
                  style={{alignItems: "center", justifyContent: "center"}}
                >
                  <Text 
                    className="text-[#F0F6FC] text-[12px]"
                    style={{fontFamily: "Roboto_600SemiBold"}}
                    allowFontScaling={false}
                  >
                    {rating}
                  </Text>
                  <Image
                    source={ratingWhite}
                    className="w-3 h-3"
                  />
                </View>
                <View className="flex-row">
                  {tags.map((tag, index) => {
                    return (
                      <Text 
                        className="text-[#F0F6FC] text-[12px] ml-[5px]"
                        style={{fontFamily: "Roboto_400Regular"}}
                        allowFontScaling={false}
                        key={tag}
                      >
                        {index <tags.length - 1 ? <>{tag},</>: <>{tag}</>}
                      </Text>
                    )
                  })}
                </View>
              </View>
              <ScrollView 
                className="flex-1"
                showsVerticalScrollIndicator={false}
              >
                <Text 
                  className="flex-1 w-full text-[14px] text-[#f0f6fc] mt-[5px] mb-[10px]"
                  style={{fontFamily: "Roboto_400Regular"}}
                >
                  {description}
                </Text>
              </ScrollView>
              <View className="flex-1 flex-row items-end">
                <Pressable className="flex-1 flex-row items-center justify-center h-[40px] rounded-[20px] mr-[20px] bg-[#ADFF2F]">
                  <Image
                    source={playButton}
                    className="w-[30px] h-[30px] mr-[10px]"
                  />
                  <Text 
                    className="text-[#1f1f1f] text-[12px]"
                    style={{fontFamily: "Roboto_800ExtraBold"}}
                  > 
                    {lastWatched <= 0 ? 
                      <>Empezar a ver C{lastWatched + 1}</>:
                      <>Seguir viendo C{lastWatched + 1}</>
                    }
                  </Text>
                </Pressable>
                {liked ?
                  <Pressable className="w-[40px] h-[40px] rounded-full bg-[#ADFF2F] flex-row items-center justify-center">
                    <Liked 
                      width={20}
                      height={20}
                    />
                  </Pressable>:
                  <Pressable className="w-[40px] h-[40px] rounded-full bg-[#F0F6FC] flex-row items-center justify-center">
                    <LikedEmpty 
                      width={20}
                      height={20}
                    />
                  </Pressable>
                }
              </View>
            </View>
          </LinearGradient>
        </View>
      </View>
      <View className="mt-[5px] flex-row items-center justify-center gap-[2px]">
        <View style={{borderRadius: 999}} className={`w-[5px] h-[5px] ${active === 0 ? "bg-[#adff2f]": "bg-[#F0F6FC50]"}`}></View>
        <View style={{borderRadius: 999}} className={`w-[5px] h-[5px] ${active === 1 ? "bg-[#adff2f]": "bg-[#F0F6FC50]"}`}></View>
        <View style={{borderRadius: 999}} className={`w-[5px] h-[5px] ${active === 2 ? "bg-[#adff2f]": "bg-[#F0F6FC50]"}`}></View>
        <View style={{borderRadius: 999}} className={`w-[5px] h-[5px] ${active === 3 ? "bg-[#adff2f]": "bg-[#F0F6FC50]"}`}></View>
        <View style={{borderRadius: 999}} className={`w-[5px] h-[5px] ${active === 4 ? "bg-[#adff2f]": "bg-[#F0F6FC50]"}`}></View>
      </View>
    </Pressable>
  )
}

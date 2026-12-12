import VerticalDots from "@/components/ui/icons/VerticalDots";
import { Roboto_400Regular, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { Image, Pressable, Text, View } from "react-native";

const ratingGreen = require("@/assets/icons/rating_star.png")
const ratingEmpty = require("@/assets/icons/rating_star_empty.png")

interface Props {
  id: number;
  userId: number;
  userImage: string;
  userName: string;
  data: string;
  stars: number;
}

export default function AnimeReviewCard({ id, userId, userImage, userName, data, stars }: Props){
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold,
    Roboto_400Regular,
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="w-full px-[20px] mb-[20px]">
      <View className="flex-row justify-between">
        <View className="flex-row w-full justify-between"> 
          <View className="flex-row">
            <Image
              source={{uri: userImage}}
              className="w-[40px] h-[40px] rounded-full"
              fadeDuration={0}
            />
            <View className="ml-[5px]">
              <Text 
                className="text-[16px] text-[#F0F6FC]"
                style={{fontFamily: "Roboto_800ExtraBold"}}
              >
                {userName}
              </Text>
              <View className="flex-row">
                {Array.from({length: 5}).map((_, index) => {
                  return (
                    <View key={index}>
                      {index < stars ?
                        <Image 
                          source={ratingGreen}
                          className="w-[15px] h-[15px]"
                          fadeDuration={0}
                        />:
                        <Image 
                          source={ratingEmpty}
                          className="w-[15px] h-[15px]"
                          fadeDuration={0}
                        />
                      }
                    </View>
                  )
                })}
              </View>
            </View>
          </View>
          <Pressable className="w-5 h-5">
            <VerticalDots
              width={20}
              height={20}
            />
          </Pressable>
        </View>
      </View>
      <Text 
        className="text-[14px] text-[#F0F6FC] mt-[10px]"
        style={{fontFamily: "Roboto_400Regular"}}
      >
        {data}
      </Text>
    </View>
  )
}

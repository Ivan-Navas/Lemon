import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { View, Pressable, Text, Image } from "react-native";

const ratingLogo = require("@/assets/icons/rating_star_white.png")

export default function SelectStars(){
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold,
  })
  if(!fontLoaded){
    return null
  }

  return (
    <View className="w-full flex-row px-[20px] items-center gap-[10px]">
      <Pressable className="w-[50] h-[30px] flex-row items-center justify-center rounded-[2px] bg-[#ADFF2F]">
        <Text
          className="text-[#1f1f1f] text-[14px]"
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          Todas
        </Text>
      </Pressable>
      <Pressable className="w-[50px] h-[30px] flex-row items-center justify-center rounded-[2px] bg-[#2f2f2f]">
        <Text
          className="text-[#F0F6FC] text-[14px]"
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          5
        </Text>
        <Image
          source={ratingLogo}
          className="w-[15px] h-[15px]"
        />
      </Pressable>
      <Pressable className="w-[50px] h-[30px] flex-row items-center justify-center rounded-[2px] bg-[#2f2f2f]">
        <Text
          className="text-[#F0F6FC] text-[14px]"
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          4
        </Text>
        <Image
          source={ratingLogo}
          className="w-[15px] h-[15px]"
        />
      </Pressable>
      <Pressable className="w-[50px] h-[30px] flex-row items-center justify-center rounded-[2px] bg-[#2f2f2f]">
        <Text
          className="text-[#F0F6FC] text-[14px]"
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          3
        </Text>
        <Image
          source={ratingLogo}
          className="w-[15px] h-[15px]"
        />
      </Pressable>
      <Pressable className="w-[50px] h-[30px] flex-row items-center justify-center rounded-[2px] bg-[#2f2f2f]">
        <Text
          className="text-[#F0F6FC] text-[14px]"
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          2
        </Text>
        <Image
          source={ratingLogo}
          className="w-[15px] h-[15px]"
        />
      </Pressable>
      <Pressable className="w-[50px] h-[30px] flex-row items-center justify-center rounded-[2px] bg-[#2f2f2f]">
        <Text
          className="text-[#F0F6FC] text-[14px]"
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          1
        </Text>
        <Image
          source={ratingLogo}
          className="w-[15px] h-[15px]"
        />
      </Pressable>
    </View>
  )
}

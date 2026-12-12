import { View, Pressable, Image, Text  } from "react-native";
import {
  
} from "@/components/ui/icons/index";
import { useFonts } from "expo-font";
import { Roboto_600SemiBold, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";

const ratingIcon = require("@/assets/icons/rating_star_empty.png");

interface Props {
  id: number;
  name: string;
  banner: string;
  ageMin: number;
  rating: number;
}

export default function AnimeExplorerCard({id, name, banner, ageMin, rating}: Props){
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold,
    Roboto_600SemiBold,
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="w-full mb-[20px]">
      <Pressable className="w-full h-[240px]">
        <Image
          source={{uri: banner}}
          className="w-full h-full rounded-[5px]"
        />
      </Pressable>
      <Text 
        className="w-full text-[16px] text-[#F0F6FC]"
        style={{fontFamily: "Roboto_800ExtraBold"}}
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {name}
      </Text>
      <View className="flex-row items-center">
        <Text 
          className="text-[12px] text-[#838383]"
          style={{fontFamily: "Roboto_600SemiBold"}}
        >
          +{ageMin} | {rating}
        </Text>
        <Image
          source={ratingIcon}
          className="w-[12px] h-[12px]"
        />
      </View>
    </View>
  )
}

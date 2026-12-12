import { View, Image, Text, Pressable } from "react-native";
import { Roboto_600SemiBold, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { router } from "expo-router";

const ratingIcon = require("@/assets/icons/rating_star_empty.png");

interface Props {
  id: number,
  image: string,
  name: string,
  age: number,
  rating: number,
}

export default function AnimeCardFeed({ id, image, name, age, rating }: Props){
  const [fontsLoaded] = useFonts({
    Roboto_800ExtraBold,
    Roboto_600SemiBold
  })
  if(!fontsLoaded){
    return null
  }
  return (
    <Pressable 
      onPress={() => router.navigate({
        pathname: "/anime/[id]/animeInfo",
        params: {
          id: 1,
        }
      })}
    >
      <Image 
        source={{uri: image}}
        className="w-[126px] h-[200px] rounded-[5px]"
      />
      <Text 
        style={{fontFamily: "Roboto_800ExtraBold"}}
        className="w-[126px] text-[14px] text-[#F0F6FC]"
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {name}
      </Text>
      <View className="flex-row items-center">
        <Text
          style={{fontFamily: "Roboto_600SemiBold"}}
          className="text-[12px] text-[#838383]"
        >
          +{age} | {rating}
        </Text>
        <Image 
          source={ratingIcon} 
          className="w-3 h-3"
        />
      </View>
    </Pressable>
  )
}

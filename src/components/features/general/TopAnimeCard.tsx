import { Roboto_600SemiBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { View, Image, Pressable, Text } from "react-native";
import {
  FireIcon
} from "@/components/ui/icons/index";

interface Props {
  id: number;
  name: string;
  image: string;
  position: number;
}

export default function TopAnimeCard({ id, name, image, position }: Props){
  const [fontLoaded] = useFonts({
    Roboto_600SemiBold,
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="mr-[23px]">
      <Pressable>
        <Image 
          source={{uri: image}}
          className="w-[100px] h-[120px] rounded-[5px]"
        />
      </Pressable>
      <View className="flex-row items-center">
        <Text 
          className="text-[12px] text-[#ADFF2F]"
          style={{fontFamily: "Roboto_600SemiBold"}}
        >
          {position}
        </Text>
        <FireIcon
          width={10}
          height={10}
        />
      </View>
      <Text
        className="w-[100px] text-[12px] text-[#F0F6FC]"
        style={{fontFamily: "Roboto_600SemiBold"}}
        allowFontScaling={false}
      >
        {name}
      </Text>
    </View>
  )
}

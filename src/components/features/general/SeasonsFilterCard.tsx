import { animeInfo } from "@/helpers/infoTest";
import { Roboto_600SemiBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { Pressable, Text } from "react-native";

interface Props {
  value: string,
}

export default function SeasonsFilterCard({ value }: Props){
  const [fontLoaded] = useFonts({
    Roboto_600SemiBold,
  })
  if(!fontLoaded){
    return null
  }
  return (
    <Pressable className={`w-full h-[40px] flex-row items-center px-[20px] ${value === animeInfo.episodes.season[0].name && "bg-[#2f2f2f]"}`}>
      <Text 
        className="text-[16px] text-[#F0F6FC]"
        style={{fontFamily: "Roboto_600SemiBold"}}
      >
        {value}
      </Text>
    </Pressable>
  )
}

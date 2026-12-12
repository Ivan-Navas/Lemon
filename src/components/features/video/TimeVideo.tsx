import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { View, Text } from "react-native";

interface Props {
  currentTime: string;
  duration: string;
}

export default function TimeVideo({ currentTime, duration }: Props){
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold,
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="w-full flex-row items-center justify-between mb-[2px] px-[15px]">
      <Text 
        className="text-[12px] text-[#f0f6fc]"
        style={{fontFamily: "Roboto_800ExtraBold"}}
      >
        {currentTime}
      </Text>
      <Text
        className="text-[12px] text-[#f0f6fc]"
        style={{fontFamily: "Roboto_800ExtraBold"}}
      >
        {duration}
      </Text>
    </View>
  )
}

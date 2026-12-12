import { Roboto_400Regular, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { View, Text } from "react-native";

interface Props {
  title: string;
  data: string | number;
}

export default function InfoCard({ title, data }: Props){
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold,
    Roboto_400Regular
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="mb-[20px] px-[20px]">
      <Text 
        className="text-[16px] text-[#F0F6FC]"
        style={{fontFamily: "Roboto_800ExtraBold"}}
      >
        {title}
      </Text>
      <Text 
        className="mt-[5px] text-[14px] text-[#F0F6FC]"
        style={{fontFamily: "Roboto_400Regular"}}
      >
        {data}
      </Text>
    </View>
  )
}

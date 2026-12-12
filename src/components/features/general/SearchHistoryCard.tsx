import { Roboto_500Medium } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { Pressable, Text, View } from "react-native";
import {
  HistoryIcon,
  DeleteXIcon,
} from "@/components/ui/icons/index";

interface Props {
  id: number;
  value: string;
}

export default function SeacrchHistoryCard({ id, value }: Props){
  const [fontLoaded] = useFonts({
    Roboto_500Medium,
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="w-full flex-row items-center justify-between mb-[10px]">
      <View className="flex-row items-center">
        <HistoryIcon 
          width={20}
          height={20}
        />
        <Text 
          className="text-[#838383] text-[14px] ml-[10px]"
          style={{fontFamily: "Roboto_500Medium"}}
        >
          {value}
        </Text>
      </View>
      <Pressable>
        <DeleteXIcon
          width={20}
          height={20}
        />
      </Pressable>
    </View>
  )
}

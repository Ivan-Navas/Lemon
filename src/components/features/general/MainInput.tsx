import { View, TextInput } from "react-native";
import {
  SearchInactive
} from "@/components/ui/icons/index";
import { useFonts } from "expo-font";
import { Roboto_500Medium } from "@expo-google-fonts/roboto";

export default function MainInput(){
  const [fontLoaded] = useFonts({
    Roboto_500Medium
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="w-full flex-row items-center px-[10px] bg-[#2f2f2f] rounded-[10px]">
      <SearchInactive 
        width={30}
        height={30}
      />
      <TextInput
        className="flex-1 ml-[5px] text-[16px] text-[#F0F6FC]"
        style={{fontFamily: "Roboto_500Medium"}}
        placeholder="Buscar anime"
        placeholderTextColor="#838383"
      />
    </View>
  )
}

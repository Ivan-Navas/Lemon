import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { Pressable, Text, View } from "react-native";
import {
  Plus,
} from "@/components/ui/icons/index";

export default function AddProfileButton(){
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold,
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View>
      <Pressable className="w-[100px] h-[100px] rounded-[20px] bg-[#3F3F3F] flex-row items-center justify-center">
        <Plus
          width={50}
          height={50}
        />
      </Pressable>
      <Text 
        className="text-[16px] text-[#F0F6FC] text-center"
        style={{fontFamily: "Roboto_800ExtraBold"}}
      >
        Agregar
      </Text>
    </View>
  )
}

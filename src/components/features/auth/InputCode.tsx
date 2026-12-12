import { Roboto_700Bold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { TextInput, View } from "react-native";

export default function InputCode(){
  const [fontLoaded] = useFonts({
    Roboto_700Bold,
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View>
      <TextInput 
        className="w-[80px] h-[100px] rounded-[10px] bg-[#3f3f3f] text-center text-[#F0F6FC] text-[50px]"
        style={{fontFamily: "Roboto_800ExtraBold"}}
        maxLength={1}
        keyboardType="numeric"
      />
    </View>
  )
}

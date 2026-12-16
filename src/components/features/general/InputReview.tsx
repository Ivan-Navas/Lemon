import { View, TextInput, Image, Pressable, TouchableWithoutFeedback, Keyboard } from "react-native";
import {
  InputSend
} from "@/components/ui/icons/index";
import { auth } from "@/helpers/infoTest";
import { useFonts } from "expo-font";
import {
  Roboto_600SemiBold
} from "@expo-google-fonts/roboto"

export default function InputReview(){
  const [fontLoaded] = useFonts({
  Roboto_600SemiBold
  })
  if(!fontLoaded){
    return null
  }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="w-full h-[40px] mt-[10px] rounded-[20px] bg-[#2f2f2f] flex-row items-center justify-between px-[2px]">
        <Image
          source={{uri: auth.profiles[0].image}}
          className="w-[36px] h-[36px] rounded-full"
        />
        <TextInput
          placeholder="Deja un comentario"
          className="flex-1 text-[#F0F6FC] text-[14px]"
          style={{fontFamily: "Roboto_600SemiBold"}}
          placeholderTextColor="#838383"
        />
        <Pressable className="w-[40px] h-[40px] flex-row items-center justify-center">
          < InputSend 
            width={20}
            height={20}
          />
        </Pressable>
      </View>
    </TouchableWithoutFeedback>
  )
}

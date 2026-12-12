import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { View, Pressable, Image, Text } from "react-native";
import { router } from "expo-router";

interface Props {
  image: string;
  userName: string;
  isActive: boolean;
}

export default function ProfilePhotoCard({ image, userName, isActive }: Props){
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View>
      <Pressable 
        className="w-[102px] h-[102px] rounded-[20px] flex-row items-center justify-center"
        style={{borderWidth: isActive ? 1: 0, borderColor: "#ADFF2F"}}
        onPress={() => router.navigate({
          pathname: "/home"
        })}
      >
        <Image
          source={{uri: image}}
          className="w-[100px] h-[100px] rounded-[20px]"
        />
      </Pressable>
      <Text 
        className="text-[16px] text-[#F0F6FC] text-center"
        style={{fontFamily: "Roboto_800ExtraBold"}}
      >
        {userName}
      </Text>
    </View>
  )
}

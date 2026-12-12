import { View, Image, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const logo = require("@/assets/icons/logo.png")

interface Props {
  opacity: number;
}

export default function TopBanner({ opacity }: Props){
  return (
    <View className="flex-row items-center absolute top-0 left-0">
      <LinearGradient
        colors={["#1f1f1f", `${opacity < 2 ? "transparent": "#1f1f1f"}`]}
        locations={[0,1]}
        style={{width: "100%", height: 95}}
      >
        <View className="pt-[30px] px-[20px] flex-row justify-between">
          <Image source={logo} className="w-[50px] h-[50px]"/>
          <Pressable>
            <Image 
              source={{uri: "https://res.cloudinary.com/ivannavas/image/upload/v1793637692/Lemon/anime/one_piece/profile_image/374827_rhutds.jpg"}}
              className="w-[50px] h-[50px] rounded-full"
              style={{borderWidth: 1, borderColor: "#1f1f1f"}}
            >
            </Image>
          </Pressable>
        </View>
      </LinearGradient>
    </View>
  )
}

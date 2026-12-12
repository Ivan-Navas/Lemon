import { View, Image, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient"
import { useFonts } from "expo-font";
import {
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_700Bold,
  Roboto_800ExtraBold,
} from "@expo-google-fonts/roboto";

interface Props {
  login: boolean,
  slogan: boolean,
  title?: string,
  description?: string,
}

const logo = require("@/assets/icons/logo.png");
const authBack = require("@/assets/backgrounds/auth_back.png");

export default function BannerAuth({ login, slogan, title, description }: Props){
  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
    Roboto_800ExtraBold,
  });
  if (!fontsLoaded) {
    return null;
  }
  return(
    <View className="w-full h-[381px]">
      <LinearGradient colors={["#1f1f1f10", "#1f1f1f"]} className="w-full h-[391px] z-10">
        <Image source={authBack} className="w-full h-[391px] -z-10" />
        {login&&
          <View className="flex-row items-center absolute top-[30px] left-[20px]">
            <Image source={logo} className="w-[50px] h-[50px]"/>
            <Text
              style={{ fontFamily: "Roboto_800ExtraBold" }}
              className="text-[#f0f6fc] text-[16px]"
            >
              Lemon
            </Text>
          </View>
        }
        {slogan ?
          <View className="absolute top-[182px] left-[20px] z-20" >
            <Text 
              allowFontScaling={false} 
              className="text-[30px] text-[#f0f6fc]" 
              style={{ fontFamily: "Roboto_700Bold" }}
            >
              Tu mundo de anime,
            </Text>
            <Text 
              allowFontScaling={false} 
              className="text-[#adff2f] text-[30px]" 
              style={{fontFamily: "Roboto_700Bold"}}
            >
              En un solo lugar
            </Text>
            <Text className="w-[267px] text-[12px] text-[#f0f6fc]">
              Series, peliculas y mucho mas. Cuando quieras, donde quieras.
            </Text>
          </View>:
          <View className="w-full flex-col absolute bottom-[79px] items-center justify-end">
            <Text 
              className="text-[30px] text-[#F0F6FC] mb-[10px]"
              style={{fontFamily: "Roboto_700Bold"}}
              allowFontScaling={false}
            >
              {title}
            </Text>
            <Text 
              className="w-[208px] text-[12px] text-center text-[#F0F6FC]"
              style={{fontFamily: "Roboto_400Regular"}}
            >
              {description}
            </Text>
          </View>
        }
      </LinearGradient>
    </View>
  )
}

import { Roboto_500Medium, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import { Image, Text, View } from "react-native";

interface Props {
  returnButton: boolean;
  selectProfile: boolean;
  title: string;
  description?: string;
}

const logo = require("@/assets/icons/logo.png");
const profilesBack = require("@/assets/backgrounds/profiles_back.jpg");

export default function ProfilesBanner({ returnButton, selectProfile, title, description }: Props){
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold,
    Roboto_500Medium,
  })
  if(!fontLoaded){
    return null
  }

  return (
    <View className="w-full h-[381px] relative">
      <LinearGradient colors={["#1f1f1f10", "#1f1f1f"]} className="w-full h-[273px] z-10">
        <Image source={profilesBack} className="w-full h-[273px] -z-10" />
        {returnButton ?
          <View className="flex-row items-center absolute top-[30px] left-[20px]">
            <Image source={logo} className="w-[50px] h-[50px]"/>
            <Text
              style={{ fontFamily: "Roboto_800ExtraBold" }}
              className="text-[#f0f6fc] text-[16px]"
            >
              Lemon
            </Text>
          </View>:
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
        {selectProfile ?
          <View className="w-full flex-col absolute bottom-0 items-center justify-end">
            <Text 
              className="text-[30px] text-[#F0F6FC] mb-[10px]"
              style={{fontFamily: "Roboto_800ExtraBold"}}
              allowFontScaling={false}
            >
              {title}
            </Text>
            <Text 
              className="w-[208px] text-[16px] text-center text-[#838383]"
              style={{fontFamily: "Roboto_500Medium"}}
            >
              {description}
            </Text>
          </View>:
          <View className="w-full flex-col absolute bottom-[95px] items-center justify-end">
            <Text 
              className="text-[30px] text-[#F0F6FC] mb-[10px]"
              style={{fontFamily: "Roboto_800ExtraBold"}}
              allowFontScaling={false}
            >
              {title}
            </Text>
          </View>
        }
      </LinearGradient>
    </View>
  )
}

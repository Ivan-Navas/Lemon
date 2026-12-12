import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { Image, Pressable, Text, View } from "react-native";

interface Props {
  id: number;
  name: string;
  icon: string;
  colorDefault: string;
  colorActive: string;
}

export default function CategoriesOptionCard({id, name, icon, colorDefault, colorActive}: Props){
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold,
  })
  if(!fontLoaded){
    return null
  }
  const active: number = 1;
  return (
    <Pressable className={`w-[120px] h-[40px] flex-row items-center rounded-[20px] ${active === id ? "bg-[#ADFF2F]": "bg-[#3f3f3f]"} px-[5px]`}>
      <View
        className={`w-[30px] h-[30px] rounded-full ${active === id ? `bg-[${colorActive}]`: `bg-[${colorDefault}]`} flex-row items-center justify-center`}
        style={{backgroundColor: colorActive}}
      >
        <Image
          source={{uri: icon}}
          className="w-[20px] h-[20px]"
        />
      </View>
      <Text 
        className={`text-[${active === id ? "#3f3f3f": "#F0F6FC"}] text-[14px] ml-[1px]`}
        style={{fontFamily: "Roboto_800ExtraBold"}}
      >
        {name}
      </Text>
    </Pressable>
  )
}

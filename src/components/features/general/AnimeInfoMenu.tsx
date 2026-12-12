import { useAppContext } from "@/context/context";
import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { Pressable, Text, View } from "react-native";

interface Props {
  episodes: boolean;
  review: boolean;
  info: boolean;
}

export default function AnimeInfoMenu({ episodes, review, info }: Props){
  const { setAnimeInfoMenuOption } = useAppContext();
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold
  })
  if(!fontLoaded){
    return null
  }
  return(
    <View className="flex-row gap-[5px] px-5">
      <Pressable 
        className="h-[40px] flex-1 flex-row items-end justify-center"
        style={{borderBottomWidth: 1, borderColor: episodes ? "#ADFF2F": "#838383"}}
        onPress={() => setAnimeInfoMenuOption("episodes")}
      >
        <Text 
          className={`${episodes ? "text-[#F0F6FC]": "text-[#838383]"} text-[14px]`}
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          Capitulos
        </Text>

      </Pressable>
      <Pressable 
        className="h-[40px] flex-1 flex-row items-end justify-center"
        style={{borderBottomWidth: 1, borderColor: review ? "#ADFF2F": "#838383"}}
        onPress={() => setAnimeInfoMenuOption("review")}
      >
        <Text 
          className={`${review ? "text-[#F0F6FC]": "text-[#838383]"} text-[14px]`}
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          Reseñas
        </Text>
      </Pressable>
      <Pressable 
        className="h-[40px] flex-1 flex-row items-end justify-center"
        style={{borderBottomWidth: 1, borderColor: info ? "#ADFF2F": "#838383"}}
        onPress={() => setAnimeInfoMenuOption("info")}
      >
        <Text 
          className={`${info ? "text-[#F0F6FC]": "text-[#838383]"} text-[14px]`}
          style={{fontFamily: "Roboto_800ExtraBold",}}
        >
          Información
        </Text>
      </Pressable>
    </View>
  )
}

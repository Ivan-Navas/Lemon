import { Pressable, Image, View, Text, useWindowDimensions } from "react-native";
import { Roboto_600SemiBold, Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import Play from "@/components/ui/icons/Play";
import { useAppContext } from "@/context/context";


interface Props {
  id: number,
  miniature: string,
  name: string,
  duration: number,
  timeWatched: number,
  episode: number,
}

export default function AnimeKeepWachingCard({ id, miniature, name, duration, timeWatched, episode }: Props){
  const { getPorcent } = useAppContext();
  const { width } = useWindowDimensions();
  const cardWidth = width - 40;
  const [fontsLoaded] = useFonts({
    Roboto_800ExtraBold,
    Roboto_600SemiBold
  })
  if(!fontsLoaded){
    return null
  }
  return(
    <View style={{width: cardWidth}}
    >
      <Pressable className="w-full h-[170px] relative">
        <Image
          source={{uri: miniature }}
          className="w-full h-full rounded-[5px] absolute inset-0"
          resizeMode="cover"
        />
        <View className="w-[30px] h-[30px] rounded-full bg-[#ADFF2F] absolute bottom-[10px] left-[5px] flex-row items-center justify-center">
          <Play
            width={20}
            height={20}
          />
        </View>
        <View className="w-full absolute bottom-[1px] right-0 px-[5px]">
          <View className="w-full h-[1px] bg-[#ADFF2F30] rounded-[2px]">
            <View 
              className="h-[1px] bg-[#ADFF2F] rounded-[2px]"
              style={{width: `${getPorcent(duration, timeWatched)}%`}}
            ></View>
          </View>
        </View>
      </Pressable>
      <Text 
        style={{fontFamily: "Roboto_800ExtraBold"}}
        className="text-[14px] text-[#F0F6FC] mt-[5px]"
      >
        {name}
      </Text>
      <Text
        style={{fontFamily: "Roboto_600SemiBold"}}
        className="text-[12px] text-[#838383]"
      >
        Capitulo {episode}
      </Text>
    </View>
  )
}

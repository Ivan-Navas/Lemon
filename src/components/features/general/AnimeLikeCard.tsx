import { Tags } from "@/helpers/infoTest";
import { View, Text, Image, Pressable, ScrollView } from "react-native";
import {
  WhiteHeartIcon,
} from "@/components/ui/icons/index";
import { useFonts } from "expo-font";
import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";

interface Props {
  id: number;
  banner: string;
  name: string;
  episodes: number;
  seasons: number;
  tags: Tags[];
}

export default function AnimeLikeCard({id, banner, name, episodes, seasons, tags}: Props){
  const [fonLoaded] = useFonts({
    Roboto_800ExtraBold,
  })
  if(!fonLoaded){
    return null
  }
  return (
    <View className="">
      <Pressable className="w-full h-[150px] relative">
        <Image 
          source={{uri: banner}}
          className="w-full h-full rounded-[5px]"
        />
        <Pressable 
          className="w-[30px] h-[30px] absolute top-[5px] right-[5px] rounded-full bg-[#ADFF2F70] flex-row items-center justify-center"
          style={{borderWidth: 1, borderColor: "#ADFF2F"}}
        >
          <WhiteHeartIcon
            width={20}
            height={20}
          />
        </Pressable>
      </Pressable>
      <Text 
        className="text-[14px] text-[#F0F6FC]"
        style={{fontFamily: "Roboto_800ExtraBold"}}
      >
        {name}
      </Text>
      <Text
        className="text-[8px] text-[#838383]"
        style={{fontFamily: "Roboto_800ExtraBold"}}
      >
        {seasons} {seasons <= 1 ? <>Temporada</>: <>Temporadas</>} • {episodes} Cap
      </Text>
      <View className="w-full mt-[2px]">
        <ScrollView 
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <View className="flex-row gap-[10px]"> 
            {tags.map(tag => {
              return (
                <View 
                  className={`px-[5px] py-[2px] rounded-[5px]`}
                  style={{backgroundColor: tag.backColor}}
                  key={tag.id}
                >
                  <Text 
                    className={`text-[10px]`}
                    style={{fontFamily: "Roboto_800ExtraBold", color: tag.textColor}}
                  >
                    {tag.name}
                  </Text>
                </View>
              )
            })}
          </View>
        </ScrollView>
      </View>
      
    </View>
  )
}

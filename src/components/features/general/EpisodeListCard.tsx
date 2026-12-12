import Download from "@/components/ui/icons/Download";
import { Roboto_500Medium } from "@expo-google-fonts/roboto";
import { useFonts } from "expo-font";
import { Image, Pressable, Text, View } from "react-native";
import { router } from "expo-router";


interface Props {
  id: number;
  title: string;
  image: string;
  watched: boolean;
  episodeNumber: number;
  downloaded: boolean;
}

export default function EpisodeListCard({ id, title, image, watched, episodeNumber, downloaded }: Props){
  const [fontLoaded] = useFonts({
    Roboto_500Medium
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="flex-row mt-[10px]">
      <Pressable 
        className="w-[150px] h-[100px] rounded-5 relative"
        onPress={()=> {
          router.navigate({
            pathname: "/anime/play/animePlay"
          })
        }}
      >
        <Image 
          source={{uri: image}}
          className="w-[150px] h-[100px] rounded-[5px]"
          fadeDuration={0}
        />
        <View className={`w-[150px] h-[100px] rounded-5 absolute top-0 right-0 z-20 ${watched && "bg-[#1f1f1f50]"} flex-row items-center justify-center`}>
          {watched &&
            <Text
              className="text-[#F0F6FC] text-[12px]"
              style={{fontFamily: "Roboto_500Medium"}}
            >
              Visto
            </Text>
          }
        </View>
      </Pressable>
      <View className="flex-1 relative">
        <Text
          className="text-[#F0F6FC] text-[14px] ml-[5px]"
          style={{fontFamily: "Roboto_500Medium"}}
        >
          {episodeNumber}. {title}
        </Text>
        {!downloaded &&
          <Pressable
            className="w-[20px] h-[20px] absolute left-[5px] bottom-0"
          >
            <Download
              width={20}
              height={20}
            />
          </Pressable>
        }
      </View>
    </View>
  )
}

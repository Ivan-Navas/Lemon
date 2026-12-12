import DownArrow from "@/components/ui/icons/DownArrow";
import Filter from "@/components/ui/icons/Filter";
import UpArrow from "@/components/ui/icons/UpArrow";
import { useAppContext } from "@/context/context";
import { View, Text, Pressable} from "react-native";

interface Props {
  title: string
}

export default function FilterAnimeEpisodes({ title }: Props){
  const { episodeOptionShow, setEpisodeOptionShow } = useAppContext();
  return (
    <View className="mt-[20px] flex-row justify-between px-5">
      <Pressable 
        className="flex-row items-center justify-center"
        onPress={() => {
          if(episodeOptionShow === "episodes"){
            setEpisodeOptionShow("seasons")
          }
          if(episodeOptionShow === "seasons"){
            setEpisodeOptionShow("episodes")
          }
        }}
      >
        {(episodeOptionShow === "episodes" || episodeOptionShow === "filter") &&
          <DownArrow
            width={20}
            height={20}
          />
        }
        {episodeOptionShow === "seasons" &&
          <UpArrow
            width={20}
            height={20}
          />
        }
        <Text 
          className="text-[#F0F6FC] text-[14px]"
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          {title}
        </Text>
      </Pressable>
      <Pressable
        className="flex-row items-center justify-center"
        onPress={() => setEpisodeOptionShow("episodes")}
      >
        <Filter
          width={20}
          height={20}
        />
        <Text 
          className="text-[#F0F6FC] text-[14px]"
          style={{fontFamily: "Roboto_800ExtraBold"}}
        >
          Filtrar
        </Text>
      </Pressable>
    </View>
  )
}

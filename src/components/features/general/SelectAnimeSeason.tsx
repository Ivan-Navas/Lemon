import { useAppContext } from "@/context/context";
import { Pressable, Text } from "react-native";
import {
  UpArrow,
  DownArrow,
} from "@/components/ui/icons/index"

export default function SelectAnimeSeason(){
  const {showEpisodes, setShowEpisodes} = useAppContext()
  return (
    <Pressable 
      className="w-auto h-[40] flex-row items-center mt-[10px]"
      onPress={() => {
        if(showEpisodes){
          setShowEpisodes(!showEpisodes)
        }
        else{
          setShowEpisodes(!showEpisodes)
        }
      }}
    >
      {(showEpisodes) ?
        <DownArrow
          width={20}
          height={20}
        />:
        <UpArrow
          width={20}
          height={20}
        />
      }
      <Text 
        className="text-[#F0F6FC] text-[14px]"
        style={{fontFamily: "Roboto_800ExtraBold"}}
      >
        One Piece
      </Text>
    </Pressable>
  )
}

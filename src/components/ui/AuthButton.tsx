import { Pressable, Text } from "react-native";
import { useFonts } from "expo-font";
import { Roboto_800ExtraBold } from "@expo-google-fonts/roboto";
import RightArrow from "./icons/RightArrow";
import React from "react";
import { SvgProps } from "react-native-svg";

interface Props {
  title?: string,
  google: boolean,
  ImageButton?: React.ComponentType<SvgProps>,
  accion: () => void,
}

export default function AuthButton({ title, google, ImageButton, accion }: Props){
  const [fontsLoaded] = useFonts({
    Roboto_800ExtraBold
  })

  if(!fontsLoaded){
    return null
  }
  return (
    <Pressable className="h-[50px] bg-[#ADFF2F] rounded-[10px] items-center justify-center flex-row"
      onPress={()=> accion()}
    >
      {google ?
        <>
          {ImageButton &&
            <ImageButton width={30} height={30}/>
          }
        </>:
        <>
          <Text 
            className="text-[#1f1f1f] text-[16px]"
            style={{fontFamily: "Roboto_800ExtraBold"}}
            >
            {title}
          </Text>
          <RightArrow 
            width={20} 
            height={20} 
            style={{marginLeft: 10}} 
          />
        </>
      }
    </Pressable>
  )
}

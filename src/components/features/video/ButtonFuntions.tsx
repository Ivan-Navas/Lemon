import React from "react";
import { Pressable } from "react-native";
import { SvgProps } from "react-native-svg";

interface Props {
  Icon: React.ComponentType<SvgProps>;
  functionButton: () => void;
}

export default function ButtonFuntions({ Icon, functionButton }: Props){
  return (
    <Pressable 
      className="w-[30px] h-[30px] flex-row items-center justify-center"
      onPress={functionButton}
    >
      <Icon
        width={30}
        height={30}
      />
    </Pressable>
  )
}

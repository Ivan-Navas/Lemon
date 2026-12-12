import React from "react";
import { Pressable } from "react-native";
import { SvgProps } from "react-native-svg";

interface Props {
  buttonSize: number;
  Icon: React.ComponentType<SvgProps>;
  iconSize: number;
  functionButton: () => void;
}

export default function PlayBackButton({ buttonSize, Icon, iconSize, functionButton }: Props){
  return (
    <Pressable 
      className={`w-[${buttonSize}px] h-[${buttonSize}px] bg-[#F0F6FC30] rounded-full flex-row items-center justify-center`}
      onPress={functionButton}
    >
      <Icon
        width={iconSize}
        height={iconSize}
      />
    </Pressable>
  )
}

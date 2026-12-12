import React from "react";
import { View, TextInput, Pressable } from "react-native";
import { SvgProps } from "react-native-svg";

interface Props {
  placeholder: string,
  secure: boolean,
  MainIcon?: React.ComponentType<SvgProps>,
  SecondIcon?: React.ComponentType<SvgProps>,
}

export default function Input({ placeholder, secure, MainIcon, SecondIcon}: Props) {
  return (
    <View 
      className="h-[50px] bg-[#3f3f3f] rounded-[10px] text-[16px] text-[#f0f6fc] flex-row items-center"
    > 
      <View className="flex-1 flex-row items-center" style={{width: "90%"}}>
        {MainIcon &&
          <MainIcon 
            width={20} 
            height={20} 
            fill={"#838383"}
            style={{marginLeft: 20}}
          />
        }
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={"#838383"}
          secureTextEntry={secure}
          textAlignVertical="center"
          style={{ fontFamily: "Roboto_500Medium", width: "85%"}}
          className="w-[50%] h-[50px] text-[16px] text-[#f0f6fc]"
        />
      </View>
      <View className="w-10 h-10">
        {SecondIcon &&
          <Pressable
            className="w-10 h-10 flex-row items-center"
          >
            <SecondIcon 
              width={20} 
              height={20} 
              fill={"#838383"} 
              style={{marginRight: 20}}
            />
          </Pressable>
        }
      </View>
    </View>
  )
}

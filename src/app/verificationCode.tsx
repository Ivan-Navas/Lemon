import { View, Pressable, Text } from "react-native";
import {
  BannerAuth,
  InputCode,
} from "@/components/features/auth/index";
import {
  ReturnIcon,
} from "@/components/ui/icons/index"
import { router } from "expo-router";
import {
  AuthButton,
} from "@/components/ui/index";
import { useFonts } from "expo-font";
import { Roboto_400Regular } from "@expo-google-fonts/roboto";

export default function VerificationCode(){
  const [fontLoaded] = useFonts({
    Roboto_400Regular
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="flex-1 bg-[#1f1f1f] relative">
      <Pressable 
        className="w-[40px] h-[40px] absolute top-[30px] left-[20px] flex-row items-center justify-center z-20"
        onPress={() => router.navigate({
          pathname: "/register"
        })}
      >
        <ReturnIcon
          width={30}
          height={30}
        >
        </ReturnIcon>
      </Pressable>
      <View className="overflow-hidden">
        <BannerAuth
          login={false}
          slogan={false}
          title="Vericación"
          description="Ingresa el codigo para verificar el correo electronico."
        />
      </View>
      <View>
        <View className="w-full h-[100px] px-[20px] flex-row justify-between">
          <InputCode />
          <InputCode />
          <InputCode />
          <InputCode />
        </View>
        <View className="px-[20px]" style={{marginTop: 50}}>
          <AuthButton
            title="Verificar"
            google={false}
            accion={() => router.navigate({
              pathname: "/profiles"
            })}
          />
        </View>
        <View className="flex-row justify-center">
          <Pressable 
            className="w-[206px] h-[40px] flex-row items-end justify-center px-[20px]"
            style={{borderBottomWidth: 1, borderBottomColor: "#838383"}}
          >
            <Text
              className="text-[12px] text-[#838383]"
              style={{fontFamily: "Roboto_400Regular"}}
            >
              Reenviar codigo de verificacion
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  )
} 

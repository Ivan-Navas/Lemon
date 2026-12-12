import { StatusBar } from "expo-status-bar";
import { View,Text, Pressable } from "react-native";
import LoginForm from "@/components/features/auth/LoginForm";
import BannerAuth from "@/components/features/auth/BannerAuth";
import { useFonts } from "expo-font";
import {
  Roboto_800ExtraBold
} from "@expo-google-fonts/roboto";
import AuthButton from "@/components/ui/AuthButton";
import GoogleButton from "@/components/ui/icons/GoogleIcon";
import { router } from "expo-router";

export default function App() {
  const [fontLoaded] = useFonts({
    Roboto_800ExtraBold,
  })
  if(!fontLoaded){
    return null
  }
  return (
    <View className="h-full bg-[#1f1f1f] relative">
      <StatusBar style="light" />
      <View className="relative overflow-hidden">
        <BannerAuth 
          login={true}
          slogan={true}
        />
        <LoginForm />
        <View className="px-5 flex-row my-[20px] items-center justify-center">
          <View className="w-[45%] h-[1px] bg-[#f0f6fc]"></View>
          <Text className="w-[10%] text-center text-[#f0f6fc] text-[12px]" style={{fontFamily: "Roboto_800ExtraBold"}}>O</Text>
          <View className="w-[45%] h-[1px] bg-[#f0f6fc]"></View>
        </View>
        <View className="px-5">
          <AuthButton
            google={true}
            ImageButton={GoogleButton}
            accion={() => router.navigate({
              pathname: "/home"
            })}
          />
        </View>
      </View>
      <View className="h-[40px] flex-row justify-center absolute bottom-[60px] left-1/2 transform -translate-x-1/2">
        <Text 
          className="text-[#F0F6FC] text-[12px]"
          style={{fontFamily: "Roboto_400Regular"}}
          >
          ¿No tienes una cuenta?
        </Text>
        <Pressable
          className="h-[40px]"
          onPress={() => router.navigate({
            pathname: "/register",
          })}
        >
          <Text
            className="text-[#ADFF2F] text-[12px] ml-[5px]"
            style={{fontFamily: "Roboto_800ExtraBold"}}
          >
            Registrate.
          </Text>
        </Pressable>
      </View>
    </View>
  );
}


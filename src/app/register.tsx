import { View, Pressable } from "react-native";
import {
  BannerAuth,
  RegisterForm,
} from "@/components/features/auth/index";
import { router } from "expo-router"
import { ReturnIcon } from "@/components/ui/icons/index"

export default function Register(){
  return (
    <View className="flex-1 bg-[#1f1f1f] relative">
      <Pressable 
        className="w-[40px] h-[40px] absolute top-[30px] left-[20px] flex-row items-center justify-center z-20"
        onPress={() => router.navigate({
          pathname: "/",
        })}
      >
        <ReturnIcon
          width={30}
          height={30}
        />
      </Pressable>
      <View className="relative overflow-hidden">
        <BannerAuth 
          login={false}
          slogan={true}
        />
      </View>
      <RegisterForm />
    </View>
  )
}

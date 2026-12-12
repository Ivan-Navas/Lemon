import Input from "@/components/ui/Input";
import { View, Text, Pressable } from "react-native";
import { Roboto_400Regular, Roboto_800ExtraBold } from "@expo-google-fonts/roboto"
import { useFonts } from "expo-font";
import AuthButton from "@/components/ui/AuthButton";
import {
  Envelope,
  Password,
  EyeOpen,
} from "@/components/ui/icons/index";
import { router } from "expo-router"

export default function LoginForm() {
  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_800ExtraBold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View className="px-[20px]">
      <Input
        placeholder="Correo electronico"
        secure={false}
        MainIcon={Envelope}
      />
      <View className="mt-[20px] mb-[10px]">
        <Input
          placeholder="Contraseña"
          secure={true}
          MainIcon={Password}
          SecondIcon={EyeOpen}
        />
      </View>
      <View className="flex-row mb-[20px] ">
        <Text 
          className="text-[#F0F6FC] text-[12px]"
          style={{fontFamily: "Roboto_400Regular"}}
          allowFontScaling={false}
          >
          ¿Olvidaste tu contraseña?
        </Text>
        <Pressable>
          <Text
            className="text-[#ADFF2F] text-[12px] ml-[5px]"
            style={{fontFamily: "Roboto_800ExtraBold"}}
            allowFontScaling={false}
          >
            Restablece tu contraseña.
          </Text>
        </Pressable>
      </View>
      <AuthButton 
        title="Iniciar sesión"
        google={false}
        accion={() => router.navigate({
          pathname: "/home",
        })}
      />
    </View>
  )
}

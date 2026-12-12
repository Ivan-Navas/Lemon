import { View } from "react-native";
import {
  Input,
  AuthButton,
} from "@/components/ui/index";
import {
  Envelope,
  UserIcon,
  Password,
  EyeOpen,
} from "@/components/ui/icons/index";
import { router } from "expo-router";

export default function RegisterForm(){
  return (
    <View className="flex-col gap-y-[20px] px-[20px]">
      <Input
        placeholder="Usuario"
        secure={false}
        MainIcon={UserIcon}
      />
      <Input
        placeholder="Correo electronico"
        secure={false}
        MainIcon={Envelope}
      />
      <Input
        placeholder="Contraseña"
        secure={false}
        MainIcon={Password}
        SecondIcon={EyeOpen}
      />
      <Input
        placeholder="Confirmar contraseña"
        secure={true}
        MainIcon={Password}
        SecondIcon={EyeOpen}
      />
      <AuthButton
        google={false}
        title="Registrarse"
        accion={() => router.navigate({
          pathname: "/verificationCode"
        })}
      />
    </View>
  )
}

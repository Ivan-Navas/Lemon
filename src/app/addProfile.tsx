import { View } from "react-native";
import {
  ProfilesBanner,
} from "@/components/features/auth/index"

export default function addProfile(){
  return (
    <View className="flex-1">
      <ProfilesBanner
        returnButton={true}
        title="Agrear perfil"
        selectProfile={false}
      />
    </View>
  )
}

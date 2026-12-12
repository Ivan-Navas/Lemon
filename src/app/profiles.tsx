import { Pressable, Text, View } from "react-native";
import {
  ProfilesBanner,
  ProfilePhotoCard,
  AddProfileButton,
} from "@/components/features/auth/index";
import {
  User83,
  ArrowRight83,
} from "@/components/ui/icons/index"
import { auth } from "@/helpers/infoTest";
import { useFonts } from "expo-font";
import { Roboto_500Medium } from "@expo-google-fonts/roboto";

export default function Profiles(){
  const [fonLoaded] = useFonts({
    Roboto_500Medium,
  })
  if(!fonLoaded){
    return null
  }
  return (
    <View className="w-full h-full bg-[#1f1f1f]">
      <View className="overflow-hidden">
        <ProfilesBanner
          returnButton={false}
          selectProfile={true}
          title="¿Quien está viendo?"
          description="Elige un perfil para continuar."
        />
      </View>
      <View 
        className={`flex-row justify-center gap-[20px] px-[20px]`}
        style={{ flexWrap: "wrap" }}
      >
        {Array.from({length: auth.profiles.length + 1}, (_, index) => {
          return (
            <View 
              className="w-1/3 items-center"
              key={index}
            >
              {index < auth.profiles.length ?
                <ProfilePhotoCard 
                  image={auth.profiles[index].image}
                  userName={auth.profiles[index].name}
                  isActive={auth.profiles[index].isActive}
                />:
                <AddProfileButton />
              }

            </View>
          )
        })}
      </View>
      <View className="w-full flex-row items-center justify-center">
        <Pressable 
          className="h-[40px] mt-[40px] flex-row items-center justify-center"
          style={{width: 197, borderTopWidth: 1, borderColor: "#838383", marginTop: 40}}
        > 
          <User83
            width={20}
            height={20}
          />
          <Text
            className="text-[12px] text-[#838383]"
            style={{fontFamily: "Roboto_500Medium"}}
          >
            Administrar perfiles
          </Text>
          <ArrowRight83
            width={20}
            height={20}
          />
        </Pressable>
      </View>
    </View>
  )
}

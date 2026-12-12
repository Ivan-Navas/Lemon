import { Tabs } from "expo-router";
import {
  HomeIconActive,
  SearchInactive,
  ExplorerInactive,
  LikesInactive,
} from "@/components/ui/icons/index";
import { useFonts } from "expo-font";
import { Roboto_600SemiBold } from "@expo-google-fonts/roboto";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabsLayout(){
  const insets = useSafeAreaInsets();
  const [fontLoaded] = useFonts({
    Roboto_600SemiBold
  })
  if(!fontLoaded){
    return null
  }
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#2f2f2f",
          borderTopColor: "#2f2f2f",
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom,
        },
        tabBarLabelStyle: {
          fontFamily: "Roboto_600SemiBold",
          fontSize: 8,
        },
        tabBarActiveTintColor: "#ADFF2F",
        tabBarInactiveTintColor: "#838383",
      }}
    >
      <Tabs.Screen
        name= "home"
        options = {{
          title: "Inicio",
          tabBarIcon: ({color}) => (
            <HomeIconActive fill={color} width={30} height={30} />
          ),
        }}
      />
      <Tabs.Screen
        name= "search"
        options = {{
          title: "Buscar",
          tabBarIcon: ({color}) => (
            <SearchInactive fill={color} width={30} height={30} />
          ),
        }}
      />
      <Tabs.Screen
        name= "explorer"
        options = {{
          title: "Explorar",
          tabBarIcon: ({color}) => (
            <ExplorerInactive fill={color} width={30} height={30} />
          ),
        }}
      />
      <Tabs.Screen
        name= "likes"
        options = {{
          title: "Favoritos",
          tabBarIcon: ({color}) => (
            <LikesInactive fill={color} width={30} height={30} />
          ),
        }}
      />
    </Tabs>
  )
}

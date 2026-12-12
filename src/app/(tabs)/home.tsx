import { View, ScrollView } from "react-native";
import { animeList, auth } from "@/helpers/infoTest";
import { useEffect, useState } from "react";
import { bannerMainPage } from "@/helpers/infoTest";
import {
  TopBanner,
  BannerAnime,
  KeepWachingFeed,
  AnimeListFeed,
} from "@/components/features/general/index"

export default function Home(){
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [scrollPercentage, setScrollPercentage] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        (prev + 1) % bannerMainPage.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);
  
  return (
    <View className="flex-1">
      <View className="w-full fixed z-20">
        <TopBanner 
          opacity={scrollPercentage}
        />
      </View>
      <ScrollView 
        className="h-full bg-[#1f1f1f]"
        onScroll={(event) => {
          const {
            contentOffset,
            contentSize,
            layoutMeasurement
          } = event.nativeEvent;
          const maxScroll = contentSize.height - layoutMeasurement.height;
          const percentage = maxScroll > 0
            ? (contentOffset.y / maxScroll) * 100
            : 0;
          setScrollPercentage(Math.min(100, Math.max(0, percentage)));
        }}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        <View className="overflow-hidden">
          {bannerMainPage.map((item, index) =>
            index === currentIndex ? (
              <BannerAnime 
                key={item.id} 
                banner={item.banner}
                title={item.title}
                tags={item.tags}
                liked={item.liked}
                description={item.description}
                ageMin={item.ageMin}
                active={index}
                rating={item.rating}
                lastWatched={item.lastWatched}
              />
            ) : null
          )}
          <AnimeListFeed 
            title={animeList.sugestions.name}
            anime={animeList.sugestions.anime}
          />
          {auth.profiles[0].keepWatching.length >= 1 &&
            <KeepWachingFeed/>
          }
          {animeList.feed.map((categories) => {
            return(
              <AnimeListFeed
                key={categories.id}
                title={categories.name}
                anime={categories.anime}
              />
            )
          })}
        </View>
      </ScrollView>
    </View>
  )
}

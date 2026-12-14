import { View, ScrollView } from "react-native";
import AnimeInfoMenu from "./AnimeInfoMenu";
import { animeInfo } from "@/helpers/infoTest";
import React from "react";
import AnimeReviewCard from "./AnimeReviewCard";
import {
  InputReview,
  SelectStars,
} from "@/components/features/general/index";

export default function ReviewAnime(){
  return (
    <View className="pb-[20px]">
      <AnimeInfoMenu
        episodes={false}
        review={true}
        info={false}
      />
      <View className="mt-[20px]">
        <View className="px-[20px]">
          <InputReview />
        </View>
        <ScrollView 
          className="my-[20px]"
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <SelectStars />
        </ScrollView>
      {animeInfo.reviews.map(review => {
        return (
          <React.Fragment key={review.id}>
            <AnimeReviewCard
              id={review.id}
              userName={review.userName}
              userId={review.userId}
              userImage={review.userImage}
              data={review.data}
              stars={review.stars}
            />
          </React.Fragment>
        )
      })}
      </View>
    </View>
  )
}


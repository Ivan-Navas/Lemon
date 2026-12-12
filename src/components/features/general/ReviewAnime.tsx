import { View } from "react-native";
import AnimeInfoMenu from "./AnimeInfoMenu";
import { animeInfo } from "@/helpers/infoTest";
import React from "react";
import AnimeReviewCard from "./AnimeReviewCard";

export default function ReviewAnime(){
  return (
    <View className="pb-5">
      <AnimeInfoMenu
        episodes={false}
        review={true}
        info={false}
      />
      <View className="mt-5">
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
      })

      }
      </View>
    </View>
  )
}


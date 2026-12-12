import React, { createContext, useContext, useState } from "react";
import { ContextTypes } from "@/types/contextTypes"
import { useVideoPlayer, VideoPlayer } from "expo-video";
import { animeInfo } from "@/helpers/infoTest";
import * as ScreenOrientation from 'expo-screen-orientation';

const AppContext = createContext<ContextTypes>({
  animeInfoMenuOption: "episodes",
  setAnimeInfoMenuOption: () => {},
  episodeOptionShow: "episodes",
  setEpisodeOptionShow: () => {},
  showEpisodes: true,
  setShowEpisodes: () => {},
  videoPlayer: null,
  videoPlayerPause: false,
  setVideoPlayerPause: () => {},
  isFullscreen: false,
  setIsFullscreen: () => {},
  handleFullscreenEnter: () => {},
  handleFullscreenExit: () => {},
  showVideoControls: true,
  setShowVideoControls: () => {},
  getPorcent: () => "0",
})

export const AppWrapper = ({ children }: { children: React.ReactNode}) => {
  const [animeInfoMenuOption, setAnimeInfoMenuOption] = useState<string>("episodes");
  const [episodeOptionShow, setEpisodeOptionShow ] = useState<string>("episodes");
  const [showEpisodes, setShowEpisodes ] = useState<boolean>(true);
  let videoPlayer: VideoPlayer | null = null;
  const [ videoPlayerPause, setVideoPlayerPause] = useState<boolean>(false);
  const [ isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [ showVideoControls, setShowVideoControls] = useState<boolean>(true);
  
  videoPlayer = useVideoPlayer(animeInfo.episodes.season[0].episodes[0].video, (player) => {
    player.loop = false;
  });

  const handleFullscreenEnter = async () => {
    await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    setIsFullscreen(true);
  };

  const handleFullscreenExit = async () => {
    await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    setIsFullscreen(false);
  };

  const getPorcent = (duration: number, timeWatching: number) => {
    const porcent: number = (timeWatching/duration) * 100;
    const deleteNum: number = Math.trunc(porcent);
    const porcentStr: string = deleteNum.toString();
    return porcentStr;
  }
  
  return (
    <AppContext.Provider
      value={{
        animeInfoMenuOption,
        setAnimeInfoMenuOption,
        episodeOptionShow,
        setEpisodeOptionShow,
        showEpisodes,
        setShowEpisodes,
        videoPlayer,
        videoPlayerPause,
        setVideoPlayerPause,
        isFullscreen,
        setIsFullscreen,
        handleFullscreenEnter,
        handleFullscreenExit,
        showVideoControls, 
        setShowVideoControls,
        getPorcent,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = ()=>{
  return useContext(AppContext);
}

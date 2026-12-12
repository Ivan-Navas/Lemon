import { VideoPlayer } from "expo-video";


export type ContextTypes = {
  animeInfoMenuOption: string;
  setAnimeInfoMenuOption: (animeInfoMenuOption: string) => void;
  episodeOptionShow: string;
  setEpisodeOptionShow: (episodeOptionShow: string) => void;
  showEpisodes: boolean;
  setShowEpisodes: (showEpisodes: boolean) => void;
  videoPlayer: VideoPlayer | null;
  videoPlayerPause: boolean;
  setVideoPlayerPause: (videoPlayerPause: boolean) => void;
  isFullscreen: boolean;
  setIsFullscreen: (isFullscreen: boolean) => void;
  handleFullscreenEnter: () => void;
  handleFullscreenExit: () => void;
  showVideoControls: boolean;
  setShowVideoControls: (showVideoControls: boolean) => void;
  getPorcent: (duration: number, timeWatching: number) => string;
}

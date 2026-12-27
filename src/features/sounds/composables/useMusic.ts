import { onMounted, onUnmounted, watchEffect } from "vue";
import { path } from "../../../composables/useRouteObserver";
import gsap from "gsap";
import { BASE_VOLUMES, musicTracks } from "../definitions/music";
import { sceneWeights } from "../../../animations/scenes";
import { sizes } from "../../../utils/sizes";
import { howlerUnlocked, soundsEnabled } from "./useHowler";
import { clamp } from "../../../utils/math";
import { isFeatureEnabled } from "../../../utils/features";
import { useAgent } from "../../../composables/useAgent";
import { Howl } from "howler";

import type { MusicTrack } from "../types";

const backgroundMusic = new Howl({
  src: ["/buffalo-soldier.mp3"],
  html5: true, // Crucial para archivos largos
  preload: false,
  loop: true,
  volume: 0,
});

export const useMusic = () => {
  const { isTouch } = useAgent();

  const tickVolumes = () => {
    // If not on home route, always use base volume
    if (path.value !== "/") {
      backgroundMusic.volume(BASE_VOLUMES.luci);
      musicTracks.about.volume(0);
      return;
    }

    backgroundMusic.volume(clamp(1 - sceneWeights.about, 0, 1) * BASE_VOLUMES.luci);
    musicTracks.about.volume(clamp(sceneWeights.about * 1.25 - 0.25, 0, 1) * BASE_VOLUMES.about);
  };

  const tick = () => {
    if (!sizes.visible) return;
    if (!soundsEnabled.value || !howlerUnlocked.value || isTouch.value) return;
    tickVolumes();
  };

  const play = (trackId: MusicTrack) => {
    if (!isFeatureEnabled("sounds") || isTouch.value) return;
    const track = musicTracks[trackId];
    if (!track || track.playing()) return;
    track.load();
    track.play();
  };

  watchEffect(() => {
    if (!isFeatureEnabled("sounds")) return;
    if (!howlerUnlocked.value || !soundsEnabled.value || isTouch.value) {
      backgroundMusic.pause();
      musicTracks.about.stop();
      return;
    }

    if (!backgroundMusic.playing()) {
      backgroundMusic.load();
      backgroundMusic.play();
    }
    play("about");
  });

  onMounted(() => {
    if (!isFeatureEnabled("sounds")) return;
    gsap.ticker.add(tick);
  });

  onUnmounted(() => {
    if (!isFeatureEnabled("sounds")) return;
    gsap.ticker.remove(tick);
    backgroundMusic.stop();
    musicTracks.about.stop();
  });
};

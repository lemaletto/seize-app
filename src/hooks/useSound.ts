import {useEffect, useState} from 'react';
import TrackPlayer, {useProgress} from 'react-native-track-player';
import useMe from './useMe';

type Props = {
  title?: string;
};
export const useSound = ({title}: Props) => {
  const {me} = useMe();
  const [isPlaying, setIsPlaying] = useState(false);
  const progress = useProgress();

  useEffect(() => {
    // end of the sound
    (async () => {
      if (progress.duration.toFixed() === progress.position.toFixed()) {
        await TrackPlayer.seekTo(0);
        await TrackPlayer.pause();
        setIsPlaying(false);
      }
    })();
  }, [progress.position]);

  const initializeSound = async (soundLink: string) => {
    try {
      const queue = await TrackPlayer.getQueue();
      if (queue.length) {
        await TrackPlayer.pause();
        await TrackPlayer.reset();
      }

      await TrackPlayer.add([
        {url: soundLink, artist: me.artistName, artwork: me.picture, title},
      ]);
      await TrackPlayer.play();

      setIsPlaying(true);
    } catch (err) {
      setIsPlaying(false);
      throw err;
    }
  };

  const playPause = async () => {
    if (isPlaying) {
      await TrackPlayer.pause();
      setIsPlaying(false);
      return;
    }

    await TrackPlayer.play();
    setIsPlaying(true);
  };

  const resetTrack = async () => {
    await TrackPlayer.seekTo(0);
    setIsPlaying(true);
  };

  const removeTrack = async () => {
    await TrackPlayer.reset();
  };

  return {
    position: progress.position,
    duration: progress.duration,
    isPlaying,
    initializeSound,
    playPause,
    resetTrack,
    removeTrack,
  };
};

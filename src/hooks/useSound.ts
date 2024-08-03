import {Dispatch, SetStateAction, useEffect, useState} from 'react';
import TrackPlayer, {useProgress, Event} from 'react-native-track-player';
import useMe from './useMe';
import {useIsFocused} from '@react-navigation/native';
import {useTypeWriterContext} from '../features/write/contexts';
import {WriteStepsEnum} from '../features/write/steps';

type Props = {
  title?: string;
  setSoundLink?: Dispatch<SetStateAction<string>>;
};
export const useSound = ({title, setSoundLink}: Props) => {
  const {me} = useMe();
  const [isPlaying, setIsPlaying] = useState(false);
  const progress = useProgress(200);
  // const isScreenFocused = useIsFocused();
  const {currentStep, previousStep} = useTypeWriterContext();

  useEffect(() => {
    const pauseListener = TrackPlayer.addEventListener(
      Event.RemotePause,
      () => {
        setIsPlaying(false);
      },
    );

    const playListener = TrackPlayer.addEventListener(Event.RemotePlay, () => {
      setIsPlaying(true);
    });

    return () => {
      playListener.remove();
      pauseListener.remove();
    };
  }, []);

  // useEffect(() => {
  //   (async () => {
  //     // todo - review this
  //     if (!isScreenFocused) {
  //       setIsPlaying(false);
  //       await removeTrack();
  //       if (currentStep === WriteStepsEnum.SelectInfos) {
  //         previousStep();
  //       }
  //     }
  //   })();
  // }, [isScreenFocused]);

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
    setSoundLink && setSoundLink('');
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

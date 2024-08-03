import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import TrackPlayer, {useProgress, Event} from 'react-native-track-player';

type SoundMetaData = {
  artistName?: string;
  picture?: string;
  title?: string;
};

type ContextProps = {
  isPlaying: boolean;
  duration: number;
  position: number;
  initializeSound: (url: string, metaData: SoundMetaData) => Promise<void>;
  playPause: () => Promise<void>;
  resetTrack: () => Promise<void>;
  removeTrack: () => Promise<void>;
  pause: () => Promise<void>;
  play: () => Promise<void>;
};

const SoundContext = createContext<ContextProps>({
  duration: 0,
  isPlaying: false,
  position: 0,
  initializeSound: async () => {},
  playPause: async () => {},
  removeTrack: async () => {},
  resetTrack: async () => {},
  pause: async () => {},
  play: async () => {},
});

const SoundProvider = ({children}: {children: ReactNode}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const {duration, position} = useProgress(200);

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

  useEffect(() => {
    // end of the sound
    (async () => {
      if (duration.toFixed() === position.toFixed()) {
        await TrackPlayer.seekTo(0);
        await TrackPlayer.pause();
        setIsPlaying(false);
      }
    })();
  }, [position]);

  const initializeSound = async (
    soundLink: string,
    metaData: SoundMetaData,
  ) => {
    try {
      console.log('initializing sound : ', soundLink);
      const queue = await TrackPlayer.getQueue();
      if (queue.length) {
        console.log(`queue not empty : ${queue.length} ${queue[0].title}`);
        await TrackPlayer.pause();
        await TrackPlayer.reset();
        setIsPlaying(false);
      }

      console.log('adding track');

      await TrackPlayer.add([
        {
          url: soundLink,
          artist: metaData.artistName,
          artwork: metaData.picture,
          title: metaData.title,
        },
      ]);
      await TrackPlayer.play();

      console.log('playing');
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

  const pause = async () => {
    if (isPlaying) {
      await TrackPlayer.pause();
      setIsPlaying(false);
    }
  };

  const play = async () => {
    if (!isPlaying) {
      await TrackPlayer.play();
      setIsPlaying(true);
    }
  };

  const resetTrack = async () => {
    await TrackPlayer.seekTo(0);
    setIsPlaying(true);
  };

  const removeTrack = async () => {
    // 1. stop current track
    // 2. clear the queue
    await TrackPlayer.reset();
  };

  const value = useMemo<ContextProps>(
    () => ({
      isPlaying,
      duration,
      position,
      initializeSound,
      playPause,
      resetTrack,
      removeTrack,
      play,
      pause,
    }),
    [isPlaying, duration, position],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
};

export {SoundProvider};

export const useSound = () => useContext(SoundContext);

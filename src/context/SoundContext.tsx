import React, {
  Dispatch,
  ReactNode,
  SetStateAction,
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
  soundtrack: string | null;
  playPause: () => Promise<void>;
  resetTrack: () => Promise<void>;
  removeTrack: () => Promise<void>;
  pause: () => Promise<void>;
  play: () => Promise<void>;
  setSoundtrack: Dispatch<SetStateAction<string | null>>;
};

const SoundContext = createContext<ContextProps>({
  soundtrack: null,
  duration: 0,
  isPlaying: false,
  position: 0,
  playPause: async () => {},
  removeTrack: async () => {},
  resetTrack: async () => {},
  pause: async () => {},
  play: async () => {},
  setSoundtrack: () => {},
});

const SoundProvider = ({children}: {children: ReactNode}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [soundtrack, setSoundtrack] = useState<string | null>(null);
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

  useEffect(() => {
    (async () => {
      if (soundtrack) {
        await initializeSound(soundtrack);
      }
    })();
  }, [soundtrack]);

  const initializeSound = async (
    soundLink: string,
    // metaData: SoundMetaData,
  ) => {
    try {
      const queue = await TrackPlayer.getQueue();
      if (queue.length) {
        await TrackPlayer.reset();
      }

      await TrackPlayer.add([
        {
          url: soundLink,
          // artist: metaData.artistName,
          // artwork: metaData.picture,
          // title: metaData.title,
        },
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
    setSoundtrack(null);
  };

  const value = useMemo<ContextProps>(
    () => ({
      soundtrack,
      isPlaying,
      duration,
      position,
      playPause,
      resetTrack,
      removeTrack,
      play,
      pause,
      setSoundtrack,
    }),
    [soundtrack, isPlaying, duration, position],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
};

export {SoundProvider};

export const useSound = () => useContext(SoundContext);

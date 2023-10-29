import {View, Dimensions, ScrollView, BackHandler} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {MotiImage} from 'moti';
import LinearGradient from 'react-native-linear-gradient';
import {useCallback, useEffect, useMemo, useState} from 'react';
import tw from 'twrnc';
import {Button, Skeleton, Text} from '../theme/components';
import {
  LyricsHeader,
  LyricsText,
  MeaningActionSheet,
} from '../features/lyrics/components';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {RootNavigationProp, RootParamProp} from '../types';
import {useLazyQuery, useMutation} from '@apollo/client';
import {GET_LYRICS_BY_ID, INCREASE_VIEW_COUNT} from '../features/lyrics';
import {
  GetLyricsQuery,
  GetLyricsQueryVariables,
  IncreaseViewCountMutation,
  IncreaseViewCountMutationVariables,
  Lyrics,
  User,
} from '../generated';
import {useActionSheet, useToast} from '../context';
import Sound from 'react-native-sound';

const LyricsScreen = () => {
  const {top: topInset} = useSafeAreaInsets();
  const route = useRoute<RootParamProp>();
  const [sound, setSound] = useState<Sound>();
  const [isPlaying, setIsPlaying] = useState(false);

  const lyricsId = useMemo<string | undefined>(() => {
    return route.params?.data.lyricsId;
  }, [route.params?.data.lyricsId]);

  const navigation = useNavigation<RootNavigationProp>();

  const {display} = useToast();
  const {showActionSheet} = useActionSheet();

  const [increaseViewCount] = useMutation<
    IncreaseViewCountMutation,
    IncreaseViewCountMutationVariables
  >(INCREASE_VIEW_COUNT);

  const [
    getLyricsById,
    {data: getLyricsByIdData, loading: getLyricsByIdLoading},
  ] = useLazyQuery<GetLyricsQuery, GetLyricsQueryVariables>(GET_LYRICS_BY_ID);

  const lyrics = useMemo<Lyrics | null>(() => {
    return getLyricsByIdData?.getLyrics.lyrics as Lyrics | null;
  }, [getLyricsByIdData?.getLyrics.lyrics]);

  const user = useMemo<User | null>(() => {
    return getLyricsByIdData?.getLyrics.user as User | null;
  }, [getLyricsByIdData?.getLyrics.user]);

  const goBack = () => {
    sound?.release();
    const canGoBack = navigation.canGoBack();
    if (!canGoBack) {
      navigation.navigate('HomeScreen');
      return true;
    }
    navigation.goBack();
    return true;
  };

  const handleMeaning = (lineIndex: number) => {
    const currentLine = lyrics?.text[lineIndex];
    if (!currentLine) {
      return;
    }

    if (currentLine.meaning?.accepted) {
      return;
    }

    return showActionSheet(
      <MeaningActionSheet lyricsId={lyricsId || ''} line={currentLine} />,
      undefined,
      {height: 'xl'},
    );
  };

  useFocusEffect(
    useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        goBack,
      );

      return () => backHandler.remove();
    }, []),
  );

  useEffect(() => {
    (async () => {
      try {
        if (lyricsId) {
          increaseViewCount({variables: {lyricsId}});
          await getLyricsById({variables: {lyricsId}});
        }
      } catch (error) {
        display('error', 'Error getting the lyrics', 'Please try later');
      }
    })();
  }, []);

  const renderText = () => {
    if (getLyricsByIdLoading) {
      return (
        <View style={tw`w-full gap-3`}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(item => {
            const random = Math.floor((Math.random() + 1) * 50);
            return <Skeleton width={`${random}%`} height={40} key={item} />;
          })}
        </View>
      );
    }

    if (lyrics) {
      // todo - handle meaning here
      return <LyricsText onSelectLine={() => {}} lyrics={lyrics} />;
    }
    return <></>;
  };

  const playOrPause = () => {
    if (!sound) {
      return;
    }

    setIsPlaying(sound.isPlaying());
    if (sound.isPlaying()) {
      sound.pause();
      return;
    }

    sound.play();
  };

  const resetSound = () => {
    if (!sound) {
      return;
    }

    sound.stop(() => {
      setIsPlaying(true);
      // Note: If you want to play a sound after stopping and rewinding it,
      // it is important to call play() in a callback.
      sound.play();
      sound.pause();
    });
  };

  useEffect(() => {
    if (lyrics?.soundtrack) {
      setIsPlaying(true);
      const sound = new Sound(lyrics?.soundtrack, '', error => {
        if (error) {
          console.log('Sound initialization error:', error);
          return;
        }
        setSound(sound);
      });
    }
  }, [lyrics?.soundtrack]);

  const handleLike = () => {};

  return (
    <View>
      <LinearGradient
        colors={['#1f1e1e', '#0e0c0f']}
        style={tw`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0 bg-black`}
      />
      <MotiImage
        source={{uri: lyrics?.picture}}
        resizeMode="cover"
        blurRadius={20}
        style={tw`absolute w-full h-[${
          Dimensions.get('window').height
        }px] top-0 left-0`}
        from={{opacity: 0}}
        animate={{opacity: 0.9}}
        transition={{
          opacity: {
            type: 'timing',
            duration: 300,
          },
        }}
      />
      <ScrollView horizontal={false} style={tw`h-full`}>
        <View style={tw`w-11/12 mx-auto  mt-[${topInset}px]`}>
          <LyricsHeader
            onBackPress={goBack}
            onLikePress={handleLike}
            likeCount={lyrics?.likes.length || 0}
          />

          <View style={tw`w-8/12 mx-auto mb-5`}>
            <View style={tw`flex-row gap-4 items-center justify-center`}>
              {lyrics?.soundtrack && (
                <Button
                  variant="ghost"
                  onPress={resetSound}
                  style="flex-1"
                  icon="skipBack"
                />
              )}
              <Text type="semiBold" style="text-2xl text-center">
                {user?.artistName}
              </Text>
              {lyrics?.soundtrack && (
                <Button
                  variant="ghost"
                  onPress={playOrPause}
                  style="flex-1"
                  icon={isPlaying ? 'playOutline' : 'pause'}
                />
              )}
            </View>
            <View style={tw`w-3/12 mx-auto my-4 h-[1px] bg-[#6e6e6e]`} />
            <Text type="light" style="text-xl text-center">
              {lyrics?.title}
            </Text>
          </View>

          {renderText()}
        </View>
      </ScrollView>
    </View>
  );
};

export default LyricsScreen;

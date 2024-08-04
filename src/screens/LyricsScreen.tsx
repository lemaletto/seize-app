import {View, Dimensions, ScrollView, BackHandler} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {MotiImage} from 'moti';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {useCallback, useEffect, useMemo, useState} from 'react';
import tw from 'twrnc';
import {Button, Skeleton, Text} from '../theme/components';
import {LyricsHeader, LyricsText} from '../features/lyrics/components';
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
  GetSoundtrackQuery,
  GetSoundtrackQueryVariables,
  IncreaseViewCountMutation,
  IncreaseViewCountMutationVariables,
  Lyrics,
  User,
} from '../generated';
import {useToast} from '../context';
import {useMe, useSound} from '../hooks';
import {CustomBlurView} from '../shared/components';
import {client} from '../services';
import {GET_SOUNDTRACK} from '../features/soundtrack/queries';

const LyricsScreen = () => {
  const {top: topInset} = useSafeAreaInsets();
  const route = useRoute<RootParamProp>();

  const lyricsId = useMemo<string | undefined>(() => {
    return route.params?.data.lyricsId;
  }, [route.params?.data.lyricsId]);

  const [restrictedUiDisplayed, setRestrictedUiDisplayed] = useState(false);

  const {me} = useMe();
  const navigation = useNavigation<RootNavigationProp>();

  const {display} = useToast();

  const [increaseViewCount] = useMutation<
    IncreaseViewCountMutation,
    IncreaseViewCountMutationVariables
  >(INCREASE_VIEW_COUNT);

  const [
    getLyricsById,
    {data: getLyricsByIdData, loading: getLyricsByIdLoading},
  ] = useLazyQuery<GetLyricsQuery, GetLyricsQueryVariables>(GET_LYRICS_BY_ID);

  const {
    isPlaying,
    duration,
    position,
    initializeSound,
    playPause,
    removeTrack,
    resetTrack,
  } = useSound({title: getLyricsByIdData?.getLyrics.lyrics?.title});
  const lyrics = useMemo<Lyrics | null>(() => {
    return getLyricsByIdData?.getLyrics.lyrics as Lyrics | null;
  }, [getLyricsByIdData?.getLyrics.lyrics]);

  const user = useMemo<User | null>(() => {
    return getLyricsByIdData?.getLyrics.user as User | null;
  }, [getLyricsByIdData?.getLyrics.user]);

  const goBack = () => {
    resetTrack();
    const canGoBack = navigation.canGoBack();
    if (!canGoBack) {
      navigation.navigate('HomeScreen');
      return true;
    }
    navigation.goBack();
    return true;
  };

  const format = (seconds: number) => {
    let mins = (seconds / 60).toString().padStart(2, '0');

    const minFormat = mins.split('.') ? mins.split('.')[0] : '1';
    let secs = (Math.trunc(seconds) % 60).toString().padStart(2, '0');
    return `${minFormat}:${secs}`;
  };

  const handleMeaning = (lineIndex: number) => {
    const currentLine = lyrics?.text[lineIndex];
    if (!currentLine) {
      return;
    }

    if (currentLine.meaning?.accepted) {
      return;
    }

    // todo - show action sheet
    // return showActionSheet(
    // <MeaningActionSheet lyricsId={lyricsId || ''} line={currentLine} />,
    // );
  };

  const goToWrite = async () => {
    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'HomeScreen',
          state: {
            routes: [
              {
                name: 'WriteScreen',
                params: {
                  soundtrackId: lyrics?.soundtrackId,
                },
              },
            ],
          },
        },
      ],
    });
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

    return () => {
      removeTrack();
    };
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

  useEffect(() => {
    const soundtrackId = lyrics?.soundtrackId;
    if (soundtrackId) {
      if (lyrics.restricted && !restrictedUiDisplayed) {
        return;
      }
      (async () => {
        const {data} = await client.query<
          GetSoundtrackQuery,
          GetSoundtrackQueryVariables
        >({
          query: GET_SOUNDTRACK,
          variables: {
            id: soundtrackId,
          },
        });

        const soundlinkUrl = data.getSoundtrack?.url;
        if (!soundlinkUrl) {
          return display('error', 'This soundtrack cannot be used');
        }
        await initializeSound(soundlinkUrl);
      })();
    }
  }, [lyrics?.soundtrackId, lyrics?.restricted, restrictedUiDisplayed]);

  return (
    <View>
      <LinearGradient
        colors={['#1f1e1e', '#0e0c0f']}
        style={tw`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0 bg-black`}
      />
      {lyrics?.picture ? (
        <MotiImage
          source={{uri: lyrics.picture}}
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
      ) : (
        <></>
      )}

      <ScrollView style={tw`h-full`}>
        <View style={{paddingTop: topInset}} className={`w-11/12 mx-auto`}>
          <LyricsHeader
            soundtrack={lyrics?.soundtrackId}
            restricted={lyrics?.restricted}
            hasLiked={lyrics?.likes.includes(me.id || '') || false}
            onBackPress={goBack}
            onGoToWrite={goToWrite}
            likeCount={lyrics?.likes.length || 0}
          />

          <View style={tw`w-8/12 mx-auto mb-5`}>
            <View style={tw`gap-4 items-center justify-center`}>
              <Text type="semiBold" style="text-2xl text-center">
                {user?.artistName || ''}
              </Text>

              {lyrics?.soundtrackId && duration ? (
                <Animated.View entering={FadeIn} exiting={FadeOut}>
                  <Text style="text-center">
                    {format(position)} / {format(duration)}
                  </Text>
                </Animated.View>
              ) : (
                <></>
              )}

              {lyrics?.soundtrackId != null && (
                <Animated.View
                  entering={FadeIn}
                  exiting={FadeOut}
                  style={{gap: 12}}
                  className="flex-row">
                  <Button
                    variant="ghost"
                    onPress={resetTrack}
                    icon="skipBack"
                  />

                  <Button
                    variant="ghost"
                    onPress={playPause}
                    icon={isPlaying ? 'pause' : 'playOutline'}
                  />
                </Animated.View>
              )}
            </View>
            <View style={tw`w-3/12 mx-auto my-4 h-[1px] bg-[#bcbcbc]`} />
            <Text type="light" style="text-xl text-center">
              {lyrics?.title}
            </Text>
          </View>

          {renderText()}
        </View>
      </ScrollView>

      {lyrics?.restricted && !restrictedUiDisplayed ? (
        <CustomBlurView
          blurAmount={10}
          style={{
            gap: 16,
            position: 'absolute',
            width: '100%',
            height: '100%',
            top: 0,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 30,
          }}>
          <Text style="w-full">
            Lyrics is +18, do you want to read it anyway ?
          </Text>
          <View style={tw`flex-row items-center gap-3 px-10`}>
            <Button
              style="w-full"
              variant="outlined"
              text="Ok"
              onPress={() => {
                setRestrictedUiDisplayed(true);
              }}
            />
            <Button
              style="w-full"
              variant="quiet"
              text="No"
              onPress={() => {
                navigation.goBack();
              }}
            />
          </View>
        </CustomBlurView>
      ) : (
        <></>
      )}
    </View>
  );
};

export default LyricsScreen;

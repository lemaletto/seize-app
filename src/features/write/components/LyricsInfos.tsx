import React, {useEffect, useRef, useState} from 'react';
import {View, ScrollView} from 'react-native';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {Button, Gutter, Text} from '../../../theme/components';
import tw from 'twrnc';
import {LyricsOptionsActionSheet, LyricsText} from '../../lyrics/components';
import {useNavigation} from '@react-navigation/native';
import {Image} from 'react-native-compressor';
import {RootNavigationProp} from '../../../types';
import {
  CreateLyricsMutation,
  CreateLyricsMutationVariables,
  Lyrics,
} from '../../../generated';
import {useTypeWriterContext} from '../contexts';
import {useMe} from '../../../hooks';
import {useActionSheet, useToast} from '../../../context';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useMutation} from '@apollo/client';
import {CREATE_LYRICS} from '../../lyrics';
import {uploadImageFromURI, uploadMusicFromURI} from '../../../lib';
import TrackPlayer from 'react-native-track-player';
import {BottomSheetModal} from '@gorhom/bottom-sheet';

type Props = {
  soundLink: string;
  duration: number;
  isPlaying: boolean;
  playPause: () => Promise<void>;
  resetTrack: () => Promise<void>;
  removeTrack: () => Promise<void>;
};

const LyricsInfos = ({
  duration,
  soundLink,
  isPlaying,
  playPause,
  removeTrack,
  resetTrack,
}: Props) => {
  const {lyricsInput, previousStep, setCurrentLyricsInput} =
    useTypeWriterContext();
  const [hashtags, setHashtags] = useState([...(lyricsInput.hashtags || '')]);
  const navigation = useNavigation<RootNavigationProp>();
  const {top: topInset} = useSafeAreaInsets();
  const {display} = useToast();
  const {me} = useMe();
  const [loading, setLoading] = useState(false);
  const [createLyrics, {data, error}] = useMutation<
    CreateLyricsMutation,
    CreateLyricsMutationVariables
  >(CREATE_LYRICS);

  const {showActionSheet} = useActionSheet();
  const aboutLyricsActionSheet = useRef<BottomSheetModal>(null);

  const onSetHashtags = (moodName: string) => {
    if (hashtags.includes(moodName)) {
      setHashtags(prev => prev.filter(it => it !== moodName));
      return;
    }
    setHashtags(prev => [...prev, moodName]);
  };

  const openAboutLyricsActionSheet = () => {
    showActionSheet(
      aboutLyricsActionSheet.current,
      <LyricsOptionsActionSheet
        hashtags={lyricsInput.hashtags}
        onSelectHashTags={onSetHashtags}
      />,
      undefined,
      {height: ['70%']},
    );
  };

  useEffect(() => {
    setCurrentLyricsInput('hashtags', [...hashtags]);
  }, [hashtags]);

  const shareLyrics = async () => {
    try {
      setLoading(true);
      TrackPlayer.reset();

      const compressedImage = await Image.compress(lyricsInput.picture);
      const picture = await uploadImageFromURI(compressedImage, me.id || '');

      let music: string | null = null;
      if (soundLink) {
        music = await uploadMusicFromURI(soundLink, me.id || '');
      }

      await removeTrack();

      await createLyrics({
        variables: {
          lyrics: {
            hashtags: lyricsInput.hashtags,
            picture,
            title: lyricsInput.title,
            ...(music && {soundtrack: music}),
            text: lyricsInput.text.map(text => ({
              index: text.index,
              line: text.line,
            })),
            soundtrackId: lyricsInput.soundtrackId,
            soundtrackName: lyricsInput.soundtrackName,
          },
        },
      });
    } catch (error) {
      console.error(error);
      display('error', 'Cannot add this lyrics', 'Please try later');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (data) {
      navigation.navigate('LoadingScreen', {imageUrl: lyricsInput.picture});
    }
  }, [data]);

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={tw`h-full`}>
      <Gutter>
        <View style={tw`mb-20 mt-[${topInset}px] `}>
          {/* Header */}
          <Button
            icon="chevronBack"
            style="w-10 rounded-full"
            variant="ghost"
            onPress={previousStep}
          />
          <View className="items-center mb-10">
            <Text type="semiBold" style="text-2xl mb-3 text-center">
              {me.artistName}
            </Text>
            <Text type="light" style="text-xl mb-3">
              {lyricsInput.title}
            </Text>
            {soundLink && duration ? (
              <Animated.View entering={FadeIn} exiting={FadeOut}>
                <Text style="text-center mb-3">
                  {Math.floor(duration / 60)}:{Math.floor(duration % 60)}
                </Text>
              </Animated.View>
            ) : (
              <></>
            )}

            {soundLink ? (
              <Animated.View
                entering={FadeIn}
                exiting={FadeOut}
                className="flex-row">
                <Button
                  variant="ghost"
                  onPress={resetTrack}
                  style="flex-1"
                  icon="skipBack"
                />

                <Button
                  variant="ghost"
                  onPress={playPause}
                  style="flex-1"
                  icon={isPlaying ? 'pause' : 'playOutline'}
                />
                <Button
                  icon="square"
                  variant="ghost"
                  onPress={removeTrack}
                  style="flex-1"
                />
              </Animated.View>
            ) : (
              <></>
            )}
          </View>

          {/* Body */}
          <View style={tw`mb-5`}>
            <LyricsText lyrics={lyricsInput as Lyrics} shrink />
          </View>
          {/* Footer */}
          <View style={tw`gap-3 mb-10`}>
            <Button
              disabled={loading}
              variant="quiet"
              text="About the lyrics"
              onPress={openAboutLyricsActionSheet}
            />
            <Button
              loading={loading}
              variant="primary"
              onPress={shareLyrics}
              text="SHARE"
              style="rounded-lg"
            />
          </View>
        </View>
      </Gutter>
    </ScrollView>
  );
};

export default LyricsInfos;

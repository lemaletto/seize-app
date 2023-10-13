import React, {useEffect, useState} from 'react';
import {View, ScrollView, Dimensions} from 'react-native';
import {Button, Gutter, Text} from '../../../theme/components';
import tw from 'twrnc';
import {LyricsOptions, LyricsText} from '../../lyrics/components';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../../../types';
import {
  CreateLyricsInput,
  CreateLyricsMutation,
  CreateLyricsMutationVariables,
  Lyrics,
} from '../../../generated';
import {useTypeWriterContext} from '../contexts';
import {MotiImage} from 'moti';
import {useMe} from '../../../hooks';
import {useActionSheet, useToast} from '../../../context';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useMutation} from '@apollo/client';
import {CREATE_LYRICS, GET_ALL_LYRICS_BY_USERID} from '../../lyrics';
import {uploadImageFromURI, uploadMusicFromURI} from '../../../lib';

const LyricsInfos = () => {
  const {lyricsInput, previousStep, setCurrentLyricsInput} =
    useTypeWriterContext();
  const [hashtags, setHashtags] = useState([...(lyricsInput.hashtags || '')]);
  const navigation = useNavigation<RootNavigationProp>();
  const {showActionSheet} = useActionSheet();
  const {top: topInset} = useSafeAreaInsets();
  const {display} = useToast();
  const {me} = useMe();
  const [createLyrics, {data, loading}] = useMutation<
    CreateLyricsMutation,
    CreateLyricsMutationVariables
  >(CREATE_LYRICS);

  const onSetHashtags = (moodName: string) => {
    if (hashtags.includes(moodName)) {
      setHashtags(prev => prev.filter(it => it !== moodName));
      return;
    }
    setHashtags(prev => [...prev, moodName]);
  };

  const openAboutLyricsActionSheet = () => {
    showActionSheet(<LyricsOptions onSelectHashTags={onSetHashtags} />);
  };

  useEffect(() => {
    setCurrentLyricsInput('hashtags', [...hashtags]);
  }, [hashtags]);

  const shareLyrics = async () => {
    try {
      const picture = await uploadImageFromURI(
        lyricsInput.picture,
        me.id || '',
      );

      let music = undefined;
      if (lyricsInput.soundtrack) {
        music = await uploadMusicFromURI(lyricsInput.soundtrack, me.id || '');
      }

      await createLyrics({
        variables: {
          lyrics: {
            hashtags: lyricsInput.hashtags,
            picture,
            title: lyricsInput.title,
            soundtrack: music,
            text: lyricsInput.text.map(text => ({
              index: text.index,
              line: text.line,
            })),
          },
        },
        refetchQueries: [
          {query: GET_ALL_LYRICS_BY_USERID, variables: {userId: me.id}},
        ],
      });
    } catch (error) {
      display('error', 'Cannot add this lyrics', 'Please try later');
    }
  };

  useEffect(() => {
    if (data) {
      navigation.navigate('LoadingScreen');
    }
  }, [data]);

  return (
    <>
      <View
        style={tw`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0 bg-black`}
      />
      <MotiImage
        source={{uri: lyricsInput.picture}}
        resizeMode="cover"
        blurRadius={20}
        style={tw`absolute w-full h-[${
          Dimensions.get('window').height
        }px] top-0 left-0`}
        from={{opacity: 0}}
        animate={{opacity: 0.9}}
        transition={{
          type: 'timing',
          duration: 200,
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false} style={tw`h-full`}>
        <Gutter>
          <View style={tw`mb-20 mt-[${topInset - 10}px] `}>
            {/* Header */}
            <Button
              icon="chevronBack"
              style="w-10 rounded-full"
              variant="ghost"
              onPress={previousStep}
            />
            <View style={tw`items-center mb-10`}>
              <Text type="semiBold" style="text-2xl mb-3 text-center">
                {me.artistName}
              </Text>
              <Text type="light" style="text-xl">
                {lyricsInput.title}
              </Text>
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
    </>
  );
};

export default LyricsInfos;

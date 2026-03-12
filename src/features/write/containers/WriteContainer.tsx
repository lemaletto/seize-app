import React, {useCallback, useEffect, useLayoutEffect, useState} from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  SafeAreaView,
  View,
} from 'react-native';
import DocumentPicker from '@react-native-documents/picker';
import {
  RouteProp,
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {RootNavigationProp, RootStackParamList} from '@navigation';
import Modal from 'react-native-modal';

import {client} from '@services';
import {useToast, useSound} from '@context';
import {Button, Gutter, Text} from '@theme/components';
import {GET_SOUNDTRACK} from '@features/soundtrack/queries';
import {GetSoundtrackQuery, GetSoundtrackQueryVariables} from '@generated';

import {WriteStepsEnum} from '../steps';
import {useTypeWriterContext} from '../contexts';
import {LyricsInfos, TypeWriter} from '../components';
import {navigationOptions} from '@navigation/options';
import {SoundtrackActionSheet} from '../components';

export const WriteContainer = () => {
  const {currentStep, lyricsInput, previousStep, setCurrentLyricsInput} =
    useTypeWriterContext();
  const {display} = useToast();
  const {bottom} = useSafeAreaInsets();
  const navigation = useNavigation<RootNavigationProp>();

  const [canOpenContextualMenu, setCanOpenContextualMenu] =
    useState<boolean>(false);

  const route = useRoute<RouteProp<RootStackParamList, 'TypeWriter'>>();

  const {setSoundtrack, removeTrack} = useSound();
  const isScreenFocused = useIsFocused();

  useLayoutEffect(() => {
    navigation.setOptions(
      navigationOptions({
        options: {
          displayBackButton: true,
          rightButton: {
            icon: 'three_dots',
            onPress: () => setCanOpenContextualMenu(true),
          },
        },
      }),
    );
  }, []);

  useEffect(() => {
    (async () => {
      if (route.params?.soundtrackId) {
        setCurrentLyricsInput('soundtrackId', route.params.soundtrackId);
        const {data} = await client.query<
          GetSoundtrackQuery,
          GetSoundtrackQueryVariables
        >({
          query: GET_SOUNDTRACK,
          variables: {
            id: route.params.soundtrackId,
          },
        });

        const soundlinkUrl = data.getSoundtrack?.url;
        if (!soundlinkUrl) {
          return display('error', 'This soundtrack cannot be used');
        }

        setTimeout(() => setSoundtrack(soundlinkUrl), 1000);
      }
    })();
  }, [route.params?.soundtrackId]);

  useEffect(() => {
    if (lyricsInput.soundtrack) {
      setSoundtrack(lyricsInput.soundtrack);
    }
  }, [lyricsInput.soundtrack]);

  useEffect(() => {
    (async () => {
      if (!isScreenFocused) {
        await removeTrack();
        if (currentStep === WriteStepsEnum.SelectInfos) {
          previousStep();
        }
      }
    })();
  }, [isScreenFocused]);

  const renderWriteBySteps = () => {
    switch (currentStep) {
      case WriteStepsEnum.WriteASeize:
        return <TypeWriter />;
      case WriteStepsEnum.SelectInfos:
        return <LyricsInfos />;
      default:
        return <></>;
    }
  };

  const handleImageError = () => {
    display(
      'error',
      'Impossible de récupérer cette image',
      'Veuillez en sélectionner une autre',
    );
  };

  const getImage = () => {
    const image = lyricsInput.picture;
    if (image && JSON.stringify(image).match(/http/)) {
      return {uri: image};
    }
    return image;
  };

  const handleDocumentSelection = useCallback(async () => {
    try {
      const response = await DocumentPicker.pick({
        presentationStyle: 'fullScreen',
        type: [DocumentPicker.types.audio],
      });
      if (response[0] && response[0].uri) {
        setCurrentLyricsInput(
          'soundtrackName',
          response[0].name?.toString() || '',
        );
        setSoundtrack(response[0].uri);
      }
    } catch (err: any) {
      if (err?.message && err.message.includes('canceled the document')) {
        return;
      }
      display('warning', 'An Error Occured', 'Cannot add this instrumental');
    }
  }, []);

  return (
    <>
      <View className="absolute h-full w-full top-0 left-0">
        <Image
          className="w-full h-full"
          onError={handleImageError}
          source={getImage() as any}
          resizeMode="cover"
          blurRadius={30}
        />
      </View>
      <SafeAreaView className="flex-1">
        <KeyboardAvoidingView className="flex-1">
          <Gutter>
            <View className="flex-1">{renderWriteBySteps()}</View>
          </Gutter>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {true && (
        <Animated.View
          entering={FadeIn}
          exiting={FadeOut}
          style={{gap: 42, bottom}}
          className="absolute px-4 z-20 left-0 w-full">
          <View className="bg-gray-50 opacity-80 px-2 border border-t-1 border-x-1 py-4 rounded-lg w-full flex-row items-center justify-between">
            <View className="sm:w-6/12 md:w-8/12 lg:w-full">
              <Text numberOfLines={1} className="font-primary font-normal">
                Type Beat - La feve x Jueve dzjndza dazhkjdzha dzauhdz
              </Text>
            </View>
            <View className="flex-row" style={{gap: 3}}>
              <Button
                className="w-7 h-3 rounded-full"
                variant="ghost"
                onPress={() => {}}
              />
              <Button
                className="w-7 h-3 rounded-full"
                variant="ghost"
                onPress={() => {}}
              />
            </View>
          </View>
        </Animated.View>
      )}
      {/* <Modal
        isVisible={canOpenContextualMenu}
        deviceWidth={Dimensions.get('screen').width}
        deviceHeight={300}
        style={{margin: 0}}>
        <SoundtrackActionSheet onOpenMusicDocument={handleDocumentSelection} />
      </Modal> */}
    </>
  );
};

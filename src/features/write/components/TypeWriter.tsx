import React, {useCallback, useEffect, useState} from 'react';
import {FlatList, SafeAreaView} from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import Sound from 'react-native-sound';
import {View} from 'react-native';
import tw from 'twrnc';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {
  Text,
  Button,
  Input,
  Gutter,
  HideKeyboard,
} from '../../../theme/components';
import {client} from '../../../services';
import {useActionSheet, useToast} from '../../../context';
import WriteMachineActionSheet, {
  ActionSelectionType,
} from './WriteMachineActionSheet';
import DraftActionSheet from './DraftActionSheet';
import {useTypeWriter} from '../hooks';
import {useTypeWriterContext} from '../contexts';
import {generateRandomImage, getImageFromGallery} from '../utils';
import {useMe} from '../../../hooks';
import {
  AddDraftMutation,
  AddDraftMutationVariables,
  CreateLyricsInput,
  Draft,
  GetMeQuery,
} from '../../../generated';
import {useMutation} from '@apollo/client';
import {ADD_DRAFT, GET_ME} from '../../user';
import {uploadImageFromURI, uploadMusicFromURI} from '../../../lib';

const TypeWriter = () => {
  const {lyricsInput, setCurrentLyricsInput, nextStep, reset} =
    useTypeWriterContext();
  const [addDraft, {loading: addDraftLoading, error: addDraftError}] =
    useMutation<AddDraftMutation, AddDraftMutationVariables>(ADD_DRAFT);
  const {showActionSheet, hideActionSheet} = useActionSheet();
  const {
    editLine,
    handleKeyPressed,
    nextLine,
    selectLine,
    setTextLines,
    textLines,
    refs,
  } = useTypeWriter({lyricsInputText: lyricsInput.text});
  const {display} = useToast();
  const [soundLink, setSoundLink] = useState('');
  const [sound, setSound] = useState<Sound>();
  const [isPlaying, setIsPlaying] = useState(false);
  const {me} = useMe();

  const {bottom: bottomInset, top: topInset} = useSafeAreaInsets();

  const handleDocumentSelection = useCallback(async () => {
    try {
      const response = await DocumentPicker.pick({
        presentationStyle: 'fullScreen',
        type: [DocumentPicker.types.audio],
      });
      if (response[0] && response[0].uri) {
        setSoundLink(response[0].uri);
        setCurrentLyricsInput('soundtrack', response[0].uri);
      }
    } catch (err: any) {
      if (err?.message && err.message.includes('canceled the document')) {
        return;
      }
      display('warning', 'An Error Occured', 'Cannot add this instrumental');
    }
  }, []);

  const complete = async (): Promise<void> => {
    try {
      sound?.release();
      setCurrentLyricsInput('text', textLines);
      nextStep();
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  useEffect(() => {
    if (lyricsInput.soundtrack) {
      if (soundLink) {
        sound?.release();
      }
      setSoundLink(lyricsInput.soundtrack);
    }
  }, [lyricsInput.soundtrack]);

  const saveDraft = async () => {
    try {
      const picture = await uploadImageFromURI(
        lyricsInput.picture,
        me.id || '',
      );

      let music = undefined;
      if (lyricsInput.soundtrack) {
        music = await uploadMusicFromURI(lyricsInput.soundtrack, me.id || '');
      }

      const {data} = await addDraft({
        variables: {
          lyrics: {
            title: lyricsInput.title,
            soundtrack: music,
            createdAt: new Date().toString(),
            text: textLines.map(tL => ({line: tL.line, index: tL.index})),
            picture,
          },
        },
      });

      const drafts = data?.addDraft?.drafts || [];

      client.writeQuery<GetMeQuery>({
        query: GET_ME,
        data: {
          getMe: {
            ...me,
            drafts,
          },
        },
      });
      display(
        'success',
        'Draft has been saved',
        'You can select your drafts inside the menu on the top',
      );
    } catch (error) {
      display('error', 'Error saving drafts', 'Please try later');
    }
  };

  const changeTitle = (text: string) => {
    setCurrentLyricsInput('title', text);
  };

  const handleActions = async (type: ActionSelectionType) => {
    switch (type) {
      case 'draft':
        hideActionSheet();
        await new Promise(res => setTimeout(res, 750));
        openDraftActionSheet();
        return;
      case 'image':
        const imageFromLib = await getImageFromGallery();
        if (imageFromLib) {
          setCurrentLyricsInput('picture', imageFromLib);
        }
        break;
      case 'randomImage':
        const imageGenerated = await generateRandomImage();
        if (imageGenerated) {
          setCurrentLyricsInput('picture', imageGenerated || '');
        }
        break;
      case 'music':
        await handleDocumentSelection();
        break;
      default:
        break;
    }

    hideActionSheet();
  };

  const openCTA = () => {
    showActionSheet(
      <WriteMachineActionSheet actions={handleActions} />,
      undefined,
      {height: 'xl'},
    );
  };

  const selectDraft = (draft: Draft) => {
    setTextLines(draft.text);
    reset(draft as unknown as CreateLyricsInput);
    hideActionSheet();
  };

  const openDraftActionSheet = () => {
    showActionSheet(
      <DraftActionSheet onSelectDraft={selectDraft} />,
      undefined,
      {height: 'xl'},
    );
  };

  const getSavedDisabledState = () => {
    return textLines.length <= 5 || !!!lyricsInput.title;
  };

  const getDraftDisabledState = () => {
    return (
      !!!lyricsInput.title ||
      addDraftLoading ||
      textLines.length === 0 ||
      textLines[0].line === ''
    );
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
    if (addDraftError) {
      console.log(addDraftError);
      display('error', 'Cannot add this draft', 'Please try later');
    }
  }, [addDraftError]);

  const renderHeader = () => {
    return (
      <View style={tw`gap-3`}>
        <View style={tw`flex-row justify-end items-center gap-4`}>
          <Button
            disabled={getSavedDisabledState()}
            iconSize={15}
            style="w-9 h-9 rounded-full"
            variant="primary"
            onPress={complete}
            icon="check"
          />
          <Button
            disabled={getDraftDisabledState()}
            iconSize={15}
            style="w-9 h-9 rounded-full"
            variant="quiet"
            onPress={saveDraft}
            loading={addDraftLoading}
            icon="pencil"
          />
          <Button
            iconSize={15}
            style="w-9 h-9 rounded-full"
            variant="quiet"
            onPress={openCTA}
            icon="threeDots"
          />
        </View>

        <View style={tw`flex-row`}>
          {soundLink && (
            <Button
              variant="ghost"
              onPress={resetSound}
              style="flex-1"
              icon="skipBack"
            />
          )}

          <Text type="semiBold" style="text-2xl flex-1 text-center">
            {me.artistName}
          </Text>

          {soundLink && (
            <Button
              variant="ghost"
              onPress={playOrPause}
              style="flex-1"
              icon={isPlaying ? 'playOutline' : 'pause'}
            />
          )}
        </View>
        <View style={tw`mt-2 mb-10`}>
          <Input
            variant="tertiary"
            value={lyricsInput.title}
            onChangeText={changeTitle}
            key="line"
            placeholder="Votre titre..."
          />
        </View>
      </View>
    );
  };

  useEffect(() => {
    if (soundLink) {
      const sound = new Sound(soundLink, '', error => {
        if (error) {
          console.log('Sound initialization error:', error);
          return;
        }
        sound.play(success => {
          if (success) {
            console.log('Sound played successfully');
            // todo - add this soundlink to s3
            if (me.id) {
              uploadMusicFromURI(soundLink, me.id);
            }
            setCurrentLyricsInput('soundtrack', soundLink);
            return;
          }
          console.log('Sound playback failed');
        });
        setSound(sound);
      });
    }
  }, [soundLink]);

  return (
    <Gutter>
      <HideKeyboard>
        <View style={tw`flex-1 gap-3 mt-[${topInset}]px`}>
          <View style={tw`flex-1`}>
            <FlatList
              showsVerticalScrollIndicator={false}
              scrollEnabled
              ListHeaderComponent={renderHeader()}
              data={textLines}
              keyExtractor={lineItem =>
                `${
                  lineItem?.index !== undefined
                    ? lineItem?.index
                    : Math.floor(Math.random() * 1000)
                }`
              }
              renderItem={({item: lineItem, index}) => (
                <Animated.View entering={FadeIn} exiting={FadeOut}>
                  <Input
                    ref={refs[lineItem.index]}
                    variant="secondary"
                    onFocus={() => selectLine(lineItem.index)}
                    placeholder="Enter your line here"
                    onChangeText={line => editLine(line, lineItem.index)}
                    onSubmitEditing={nextLine}
                    blurOnSubmit={false}
                    value={lineItem.line}
                    placeholderTextColor="#a5b5bd"
                    onKeyPress={handleKeyPressed}
                    autoCorrect={false}
                  />
                  {index === textLines.length - 1 && (
                    <View style={tw`h-[${bottomInset}]px`} />
                  )}
                </Animated.View>
              )}
            />
          </View>
        </View>
      </HideKeyboard>
    </Gutter>
  );
};

export default TypeWriter;

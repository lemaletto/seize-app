import React, {RefObject, useState, useEffect} from 'react';
import {
  NativeSyntheticEvent,
  ScrollView,
  TextInput,
  TextInputKeyPressEventData,
  Image,
  Dimensions,
} from 'react-native';
import {View} from 'react-native';
import tw from 'twrnc';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../../../types';
import {sampleLyrics} from '../../../mock/data';
import {
  Text,
  Button,
  Input,
  Gutter,
  HideKeyboard,
  Skeleton,
} from '../../../theme/components';
import {imgs} from '../../../theme/image';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Text as TextModel} from '../../../generated';
import {storeData} from '../../../services';
import {useActionSheet} from '../../../context';
import WriteMachineActions, {ActionSelectionType} from './WriteMachineActions';

type Props = {
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
};

const TypeWriter = ({setCurrentStep}: Props) => {
  // TODO move this to a different component
  // TODO useReducer for clean code
  const {top: topInset, bottom: bottomInset} = useSafeAreaInsets();

  const navigation = useNavigation<RootNavigationProp>();
  const {showActionSheet, hideActionSheet} = useActionSheet();

  // TODO handle this
  const [title, setTitle] = useState<string>('');

  // * this keeps track of the different errors that occur
  const [error, setError] = useState<boolean>(false);

  // * this keep track the TextInputs references
  const [refs, setRefs] = useState<RefObject<TextInput>[]>([React.createRef()]);

  // * this handle whenever the focus should change
  const [canMove, setCanMove] = useState<boolean>(false);

  // * this track the current line focused
  const [line, setLine] = useState<TextModel>({
    index: 0,
    line: '',
  });

  const [draftTextLoading, setDraftTextLoading] = useState(true);

  // * this corresponds to the whole line written
  const [currentText, setCurrentText] = useState([{...line}] as TextModel[]);
  //#endregion

  //#region Handlers
  /**
   * @name submit
   * @description
   * steps:
   *  - get the next index to check if the next input value is empty
   *  - then whether add a new line or do nothing
   *  - then focus on the next line
   * @returns {void}
   */
  const submit = (): void => {
    const nextKey = getNextKey();
    const isNextLineExisting = existNextLine(nextKey);
    if (!isNextLineExisting) {
      addNextLine(nextKey);
      return;
    }
    focusLineByKey(nextKey);
  };

  const getNextKey = (): number => line.index + 1;

  const existNextLine = (index: number): boolean =>
    currentText.some(item => item.index === index);

  const focusLineByKey = (nextKey: number): void => {
    const refEl = refs[nextKey];
    if (!refEl) return;
    const inputElement = refs[nextKey].current;
    if (!inputElement) return;
    inputElement.focus();
  };

  const renderCurrentText = (newLine: TextModel): void => {
    setCurrentText(prev => {
      const newTexts = prev.map(item => {
        if (item.index === newLine.index) {
          return {
            ...item,
            line: newLine.line,
          };
        }
        return {
          ...item,
        };
      });
      return [...newTexts];
    });
  };

  const addNextLine = (nextKey: number): void => {
    setCurrentText(prev => [
      ...prev,
      {
        index: nextKey,
        line: '',
      },
    ]);
  };

  const selectCurrentLine = (index: number, line: string): void => {
    setLine(() => ({
      line,
      index,
    }));
  };

  const changeText = (line: string, index: number): void => {
    setError(false);
    const newLine = {line, index} as TextModel;

    setLine(() => ({
      index,
      line: line.length === 0 ? '' : line,
    }));
    renderCurrentText(newLine);
  };

  const formatText = () => {
    setCurrentText(prev => {
      return prev.map(item => ({
        ...item,
        line: item.line.trim(),
      }));
    });
  };

  const saveTextAs = async (action: 'draft' | 'complete'): Promise<void> => {
    switch (action) {
      case 'draft':
        console.log(title);
        formatText();
        await saveAsDraft();
        break;
      case 'complete':
        await complete();
    }
  };

  const complete = async (): Promise<void> => {
    try {
      setCurrentStep(prev => prev++);
    } catch (error) {
      setError(true);
      throw error;
    }
  };

  const removeLine = () => {
    if (line.line !== '' || currentText.length === 1) return;
    setCurrentText(prev => {
      const newText = prev.filter(item => item.index !== line.index);

      const formatted = newText.map((item, index) => {
        return {
          ...item,
          index: index,
        };
      });

      return [...formatted];
    });
    setCanMove(true);
  };

  const handleKeyPressed = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
  ) => {
    const keyPressed = e.nativeEvent.key;
    switch (keyPressed) {
      case 'Backspace':
        removeLine();
    }
  };

  const saveAsDraft = async () => {
    try {
      const jsonText = JSON.stringify(currentText);
      const randoUUID = Date.now();
      await storeData(`draft-${randoUUID}-v`, jsonText);
    } catch (error) {
      setError(true);
      throw error;
    }
  };

  const changeTitle = (text: string) => {
    setTitle(text);
  };
  //#endregion

  //#region  useEffects

  /**
   * * init the current line
   * * get the last one from the storage
   * * if null, start a new one
   */
  useEffect(() => {
    const getLastDraftTextFromStorage = async () => {
      setDraftTextLoading(true);
      const draftTitle = `draft-${title}-v`;
      await new Promise(res => setTimeout(res, 4000));
      const draftText = await AsyncStorage.getItem(draftTitle);
      if (!draftText) {
        setCurrentText([...sampleLyrics]);
        setDraftTextLoading(false);
        return;
      }
      const parsedDraftText = JSON.parse(draftText);
      setCurrentText([...parsedDraftText]);
      setDraftTextLoading(false);
    };
    getLastDraftTextFromStorage().catch(console.error);
  }, []);

  useEffect(() => {
    if (!canMove) return;
    const index = getNextKey();

    focusLineByKey(index);
    setCanMove(false);
  }, [canMove, line.index]);

  useEffect(() => {
    setRefs(() => {
      let newRefs = [] as RefObject<TextInput>[];
      for (let i = 0; i < currentText.length; i++) {
        newRefs = [...newRefs, React.createRef()];
      }
      return newRefs;
    });
    setCanMove(true);
  }, [currentText.length]);
  //#endregion

  const renderText = () => {
    if (draftTextLoading) {
      return (
        <View style={tw`w-full gap-3`}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(item => {
            const random = Math.floor((Math.random() + 1) * 50);
            return <Skeleton width={`${random}%`} height={40} key={item} />;
          })}
        </View>
      );
    }

    return currentText.map((item, index) => (
      <Input
        variant="secondary"
        key={index}
        onFocus={() => selectCurrentLine(index, item.line)}
        placeholder="enter line here"
        onChangeText={line => changeText(line, index)}
        onSubmitEditing={submit}
        blurOnSubmit={false}
        value={item.line}
        placeholderTextColor="#a5b5bd"
        onKeyPress={handleKeyPressed}
        autoCorrect={false}
      />
    ));
  };

  const handleActions = (type: ActionSelectionType) => {
    switch (type) {
      case 'draft':
        console.log('draft');
        break;
      case 'image':
        console.log('image');
        break;
      case 'music':
        console.log('music');
        break;
      default:
        return;
    }

    hideActionSheet();
  };

  const openCTA = () => {
    showActionSheet(<WriteMachineActions actions={handleActions} />);
  };

  //#region Template
  return (
    <>
      <Image
        source={imgs.seize_background}
        resizeMode="cover"
        blurRadius={20}
        style={tw`absolute  h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0 opacity-70`}
      />
      <Gutter>
        <HideKeyboard>
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={tw`mt-[${topInset}px]`}>
              <View style={tw`mb-5 flex-row justify-end items-center`}>
                <Button
                  iconSize={15}
                  style="w-9 h-9 rounded-full"
                  variant="quiet"
                  onPress={openCTA}
                  icon="threeDots"
                />
              </View>

              <Text type="semiBold" style="text-2xl text-center">
                pop_smoke
              </Text>
              <View style={tw`my-2`}>
                <Input
                  variant="tertiary"
                  value={title}
                  onChangeText={changeTitle}
                  key="line"
                  placeholder="Votre titre..."
                />
              </View>
            </View>
            {/* Body */}
            <View style={tw`my-5`}>{renderText()}</View>
            {/* Footer - Buttons */}
            <View
              style={tw`flex-row gap-3 items-center justify-center mb-[${
                bottomInset + 70
              }]`}>
              <Button
                variant="gradientSecondary"
                onPress={() => saveTextAs('draft')}
                text="Enregistrer"
                style="rounded-xl flex-1"
              />

              <Button
                variant="gradientPrimary"
                onPress={() => setCurrentStep(prev => prev + 1)}
                text="GO"
                style="rounded-xl flex-1"
              />
            </View>
          </ScrollView>
        </HideKeyboard>
      </Gutter>
    </>
  );
  //#endregion
};

export default TypeWriter;

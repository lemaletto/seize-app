import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';
import {imgs} from '../../../theme/image';
import {sampleLyrics} from '../../../mock/data';
import {CreateLyricsInput, TextInput as GQLTextInput} from '../../../generated';

type ContextProps = {
  currentStep: number;
  nextStep: () => void;
  previousStep: () => void;
  lyricsInput: CreateLyricsInput;
  setCurrentLyricsInput: (
    key: keyof CreateLyricsInput,
    value: string | number | GQLTextInput[],
  ) => void;
};

const TypeWriterContext = createContext<ContextProps>({
  currentStep: 0,
  lyricsInput: {
    picture: '',
    text: [],
    title: '',
  },
  nextStep: () => {},
  previousStep: () => {},
  setCurrentLyricsInput: () => {},
});

const TypeWriterContextProvider = ({children}: {children: ReactNode}) => {
  const DEFAULT_DATA: CreateLyricsInput = {
    picture: imgs.seize_background,
    text: sampleLyrics,
    title: 'Sound of the silence',
  };

  const [currentStep, setCurrentStep] = useState<number>(0);
  const [lyricsInput, setLyricsInput] =
    useState<CreateLyricsInput>(DEFAULT_DATA);

  const nextStep = () => {
    setCurrentStep(prev => ++prev);
  };

  const previousStep = () => {
    setCurrentStep(prev => --prev);
  };

  const setCurrentLyricsInput = (
    key: keyof CreateLyricsInput,
    value: string | number | GQLTextInput[],
  ) => {
    setLyricsInput(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  console.log(currentStep);

  const value = useMemo(
    () => ({
      currentStep,
      previousStep,
      nextStep,
      lyricsInput,
      setCurrentLyricsInput,
    }),
    [lyricsInput, currentStep],
  );

  return (
    <TypeWriterContext.Provider value={value}>
      {children}
    </TypeWriterContext.Provider>
  );
};

export default TypeWriterContextProvider;

export const useTypeWriterContext = () => useContext(TypeWriterContext);

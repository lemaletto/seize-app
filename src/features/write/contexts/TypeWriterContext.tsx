import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';
import {sampleLyrics} from '../../../mock/data';
import {
  CreateLyricsInput,
  Draft,
  TextInput as GQLTextInput,
} from '../../../generated';

type ContextProps = {
  currentStep: number;
  nextStep: () => void;
  previousStep: () => void;
  reset: (overrideData?: CreateLyricsInput | Draft) => void;
  lyricsInput: CreateLyricsInput;
  setCurrentLyricsInput: (
    key: keyof CreateLyricsInput,
    value: string | number | GQLTextInput[] | string[],
  ) => void;
};

const TypeWriterContext = createContext<ContextProps>({
  currentStep: 0,
  lyricsInput: {
    picture: '',
    text: [],
    title: '',
    hashtags: [],
  },
  nextStep: () => {},
  previousStep: () => {},
  setCurrentLyricsInput: () => {},
  reset: () => {},
});

const TypeWriterContextProvider = ({children}: {children: ReactNode}) => {
  const DEFAULT_DATA: CreateLyricsInput | Draft = {
    picture:
      'https://images.unsplash.com/photo-1586347639523-4cc67074e916?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80',
    text: sampleLyrics,
    title: '',
    hashtags: [],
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

  const reset = (overrideDate?: CreateLyricsInput | Draft) => {
    setLyricsInput(
      (overrideDate as CreateLyricsInput) ||
        (DEFAULT_DATA as CreateLyricsInput),
    );
  };

  const setCurrentLyricsInput = (
    key: keyof CreateLyricsInput,
    value: string | number | GQLTextInput[] | string[],
  ) => {
    setLyricsInput(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const value = useMemo(
    () => ({
      currentStep,
      previousStep,
      nextStep,
      lyricsInput,
      setCurrentLyricsInput,
      reset,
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

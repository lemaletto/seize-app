import React from 'react';
import {Keyboard, TouchableWithoutFeedback, View} from 'react-native';
type Props = {
  children: React.ReactElement;
};

export const HideKeyboard = ({children}: Props) => {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={{flex: 1}}>{children}</View>
    </TouchableWithoutFeedback>
  );
};

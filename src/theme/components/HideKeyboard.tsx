import React from 'react';
import {Keyboard, TouchableWithoutFeedback, View} from 'react-native';
import tw from 'twrnc';
type Props = {
  children: React.ReactElement;
};

const HideKeyboard = ({children}: Props) => {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={{flex: 1}}>{children}</View>
    </TouchableWithoutFeedback>
  );
};

export default HideKeyboard;

import React from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  TouchableOpacity,
  View,
} from 'react-native';
import tw from 'twrnc';
import Gutter from './Gutter';
import Button from './Button';
import {BlurView} from '@react-native-community/blur';

type Props = {
  visible: boolean;
  hideActionSheet: () => void;
  children: JSX.Element;
  height?: 'sm' | 'md' | 'xl';
};

const ActionSheetComponent = ({
  visible,
  hideActionSheet,
  children,
  height = 'md',
}: Props) => {
  const getHeight = () => {
    switch (height) {
      case 'sm':
        return 'h-1/3';
      case 'xl':
        return 'h-3/4';
      case 'md':
      default:
        return 'h-1/2';
    }
  };
  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={hideActionSheet}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{flex: 1}}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={hideActionSheet}
          style={tw`h-full w-full z-10`}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={e => e.stopPropagation()}
            style={tw`rounded-t-lg z-20 ${getHeight()} pt-5  absolute bottom-0 left-0 w-full`}>
            <BlurView blurAmount={0} style={tw`rounded-lg`}>
              <Gutter>
                <View style={tw`h-10 items-end mb-5`}>
                  <Button
                    onPress={hideActionSheet}
                    icon="cross"
                    variant="ghost"
                    style="absolute top-2 w-1/5"
                  />
                </View>
                <View style={tw`flex-1 mb-10`}>{children}</View>
              </Gutter>
            </BlurView>
          </TouchableOpacity>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default ActionSheetComponent;

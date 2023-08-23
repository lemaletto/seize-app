import React from 'react';
import {Modal, TouchableOpacity, View} from 'react-native';
import tw from 'twrnc';
import Gutter from './Gutter';
import Button from './Button';

type Props = {
  visible: boolean;
  hideActionSheet: () => void;
  children: JSX.Element;
};

const ActionSheetComponent = ({visible, hideActionSheet, children}: Props) => {
  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={hideActionSheet}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPress={hideActionSheet}
        style={tw`h-full w-full z-10`}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
          style={tw`bg-black rounded-t-lg z-20 h-1/2 pt-5 pb-10 absolute bottom-0 left-0 w-full`}
        >
          <View>
            <Gutter>
              <View style={tw`h-10 items-end mb-5`}>
                <Button
                  onPress={hideActionSheet}
                  icon="cross"
                  variant="ghost"
                  style="absolute top-0 w-1/5"
                />
              </View>
              <View style={tw`flex-1 bg-purple-400`}>{children}</View>
            </Gutter>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default ActionSheetComponent;

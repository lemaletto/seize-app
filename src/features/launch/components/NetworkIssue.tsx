import {Button, Text} from '@theme/components';
import React from 'react';
import {View} from 'react-native';

type Props = {
  loading: boolean;
  onPress: () => Promise<void>;
};

export const NetworkIssue = ({loading, onPress}: Props) => {
  return (
    <View
      style={{gap: 12}}
      className="absolute bg-black w-full h-full items-center justify-center">
      <Text type="dark">Petit probleme de notre côté..</Text>
      <Button
        loading={loading}
        variant="outlined"
        text="Retry"
        onPress={onPress}
      />
    </View>
  );
};

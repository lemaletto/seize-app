import React from 'react';
import {Button, Gutter, Text} from '@theme/components';

type Props = {
  loading: boolean;
  onPress: () => Promise<void>;
};

export const NetworkIssue = ({loading, onPress}: Props) => {
  return (
    <Gutter
      style={{gap: 12}}
      className="absolute bg-gray-200 w-full h-full items-center justify-center">
      <Text>Petit probleme de notre côté..</Text>
      <Button onPress={onPress} loading={loading} text="Ressayer" />
    </Gutter>
  );
};

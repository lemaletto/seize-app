import React from 'react';
import tw from 'twrnc';
import {View} from 'react-native';
import {Text, Button} from '../../../theme/components';
import {useMe} from '../../../hooks';

type Props = {
  onDeleteLyrics: () => void;
  onReportLyrics: () => void;
  lyricsUserId: string;
  loading: boolean;
};
const LyricsPreviewActionSheet = ({
  onDeleteLyrics,
  onReportLyrics,
  lyricsUserId,
  loading,
}: Props) => {
  const {me} = useMe();
  return (
    <View style={tw`gap-4`}>
      <Text type="semiBold" style="text-xl">
        Tedious section
      </Text>
      {lyricsUserId === me.id ? (
        <View style={tw`gap-2`}>
          <Button
            disabled={loading}
            loading={loading}
            onPress={onDeleteLyrics}
            text="Delete this"
            variant="danger"
            icon="trash"
          />
          <Text>This action cannot be revert</Text>
        </View>
      ) : (
        <View style={tw`gap-2`}>
          <Button
            onPress={onReportLyrics}
            text="Report this"
            variant="quiet"
            icon="bell"
          />
          <Text>Any dangerous content ?</Text>
        </View>
      )}
    </View>
  );
};

export default LyricsPreviewActionSheet;

import React, {useState} from 'react';
import {FlatList, View} from 'react-native';
import {dayjs} from '../../../services';
import tw from 'twrnc';
import {Card, Text} from '../../../theme/components';
import {Draft} from '../../../generated';
import {useMe} from '../../../hooks';

type Props = {
  onSelectDraft: (item: Draft) => void;
};

// todo - handle delete drafts
const DraftActionSheet = ({onSelectDraft}: Props) => {
  const {me} = useMe();
  const [drafts, setDrafts] = useState<Draft[]>(me.drafts || []);

  return (
    <View style={tw`flex-1`}>
      <FlatList
        style={tw`flex-1`}
        scrollEnabled
        showsVerticalScrollIndicator={false}
        data={drafts}
        keyExtractor={(_, index) => `${index}`}
        ListHeaderComponent={() => (
          <Text type="semiBold" style="text-[20px] mb-9">
            Vos brouillons
          </Text>
        )}
        ItemSeparatorComponent={() => <View style={tw`h-3`} />}
        renderItem={({item}) => (
          <View style={tw`gap-2`}>
            <Card
              onPress={() => {
                onSelectDraft(item);
              }}
              text={item.title}
              size="sm"
              image={item.picture || ''}
              bottomText={`le ${dayjs(item.createdAt).format('DD MM YYYY')}`}
            />
          </View>
        )}
      />
    </View>
  );
};

export default DraftActionSheet;

import React, {useEffect, useState} from 'react';
import {FlatList, View} from 'react-native';
import {dayjs} from '../../../services';
import tw from 'twrnc';
import {Card, Text} from '../../../theme/components';
import {CreateLyricsInput} from '../../../generated';
import {getAllKeys, getData} from '../../../services';

type Props = {
  onSelectDraft: (item: CreateLyricsInput) => void;
};

const DraftActionSheet = ({onSelectDraft}: Props) => {
  const [drafts, setDrafts] = useState<(CreateLyricsInput & {date: string})[]>(
    [],
  );

  useEffect(() => {
    (async () => {
      const res: (CreateLyricsInput & {date: string})[] = [];
      const keys = await getAllKeys();
      const draftKeys = keys.filter(
        key => key.match(/draft/)?.length || 0 >= 1,
      );

      for (const draftKey of draftKeys) {
        const data = await getData(draftKey);
        data &&
          res.push({
            ...JSON.parse(data),
            date: draftKey.split('-')[1] || `${Date.now()}`,
          });
      }

      setDrafts(res);
    })();
  }, []);

  return (
    <View style={tw`flex-1`}>
      <FlatList
        style={tw`flex-1`}
        scrollEnabled
        showsVerticalScrollIndicator={false}
        data={drafts}
        keyExtractor={lineItem => lineItem.title}
        ListHeaderComponent={() => (
          <Text type="semiBold" style="text-[20px] mb-9">
            Vos brouillons
          </Text>
        )}
        ItemSeparatorComponent={() => <View style={tw`h-9`} />}
        renderItem={({item}) => (
          <View style={tw`gap-2`}>
            <Card
              onPress={() => {
                const {date, ...rest} = item;
                onSelectDraft(rest);
              }}
              text={item.title}
              size="sm"
              image={item.picture || ''}
            />
            <Text>enregistré le {dayjs(item.date).format('DD MM YYYY')}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default DraftActionSheet;

import React, {useState} from 'react';
import {View} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {client, dayjs} from '../../../services';
import tw from 'twrnc';
import {Card, Skeleton, Text} from '../../../theme/components';
import {
  DeleteDraftMutation,
  DeleteDraftMutationVariables,
  Draft,
} from '../../../generated';
import {useMe} from '../../../hooks';
import {useMutation} from '@apollo/client';
import {DELETE_DRAFT, GET_ME} from '../../user';
import {useToast} from '../../../context';

type Props = {
  onSelectDraft: (item: Draft) => void;
};

const DraftActionSheet = ({onSelectDraft}: Props) => {
  const {me} = useMe();
  const {display} = useToast();
  const [drafts, setDrafts] = useState<Draft[]>(me.drafts || []);
  const [deleteDraft, {loading}] = useMutation<
    DeleteDraftMutation,
    DeleteDraftMutationVariables
  >(DELETE_DRAFT);

  const handleDeleteDraft = async (draftId: string) => {
    try {
      const {data} = await deleteDraft({variables: {draftId}});
      const newDrafts = data?.deleteDraft?.drafts || [];

      client.writeQuery({
        query: GET_ME,
        data: {
          getMe: {
            ...me,
            drafts: newDrafts,
          },
        },
      });

      setDrafts(newDrafts);
    } catch (error) {
      display('error', 'Cannot delete this draft');
    }
  };

  if (loading) {
    return (
      <View style={tw`h-full gap-4`}>
        <Text type="semiBold" style="text-[20px] mb-9">
          Vos brouillons
        </Text>
        {[1, 2, 3].map(item => (
          <Skeleton height={100} width="100%" key={item} />
        ))}
      </View>
    );
  }

  if (!drafts.length) {
    return (
      <View style={tw`h-full gap-4`}>
        <Text type="semiBold" style="text-[20px] mb-9">
          Vos brouillons
        </Text>
        <Text type="extraLight">Pas encore de brouillons</Text>
      </View>
    );
  }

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
              swipeableCb={() => handleDeleteDraft(item.id || '')}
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

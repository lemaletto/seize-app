import React from 'react';
import {FlatList, View} from 'react-native';
import tw from 'twrnc';
import {Input, Text} from '../../../theme/components';
import {Comment} from '../../../generated';

type Props = {
  comments: Comment[];
};
const CommentActionSheet = ({comments}: Props) => {
  return (
    <View style={tw`gap-3 flex-1`}>
      <View style={tw`flex-1 gap-3`}>
        <FlatList
          ListHeaderComponent={
            <Text type="semiBold" style="text-[20px] mb-6">
              Commentaires
            </Text>
          }
          ItemSeparatorComponent={() => <View style={tw`h-3`} />}
          showsVerticalScrollIndicator={false}
          data={comments}
          keyExtractor={() => (Math.random() * 1000).toString()}
          renderItem={({item}) => <Text>{item.comment}</Text>}
        />
      </View>
      <Input placeholder="Votre commentaire" />
    </View>
  );
};

export default CommentActionSheet;

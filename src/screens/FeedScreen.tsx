import {useCallback, useState} from 'react';
import {View, ScrollView, RefreshControl} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {Recommended, LyricsPreview} from '../features/feed/components';
import {profilesRecommended} from '../mock/data';
import {Gutter, Layout, Card, Text} from '../theme/components';
import {COLORFUL_IMG} from '../theme/constant';
import {RootNavigationProp} from '../types';

const FeedScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // todo - refresh feeds here
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  useFocusEffect(
    useCallback(() => {
      // todo - refresh feeds here
      return () => {};
    }, [])
  );

  return (
    <Layout variant="secondary">
      <Gutter>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              tintColor="#fff"
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }
        >
          <View style={tw`mt-10`}>
            <View>
              <Recommended recommended={profilesRecommended} />
              <View style={tw`mt-10`}>
                <View>
                  <Card
                    onPress={() => navigation.navigate('WriteScreen')}
                    text="ÉCRIRE"
                    image={COLORFUL_IMG}
                  />
                </View>
              </View>
            </View>
          </View>
          <View style={tw`mt-10`}>
            <Text type="MontserratBold" style="text-2xl mb-10">
              Top Lyrics
            </Text>
            <View>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => (
                <View key={index} style={tw`mb-10`}>
                  {/* <LyricsPreview /> */}
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </Gutter>
    </Layout>
  );
};

export default FeedScreen;

import React, {useEffect, useRef} from 'react';
import {ScrollView, View} from 'react-native';
import {useLazyQuery} from '@apollo/client';
import {
  Layout,
  Text,
  Input,
  Gutter,
  HideKeyboard,
  Skeleton,
} from '../theme/components';
import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {RootNavigationProp} from '../types';
import {SEARCH, SearchLyrics, SearchUser} from '../features/search';
import {Lyrics, SearchQuery, SearchQueryVariables, User} from '../generated';
import {useToast} from '../context';
import {useMe} from '../hooks';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {client} from '../services';
import {GET_ME} from '../features/user';

const SearchScreen = () => {
  const [searchText, setSearchText] = useState('');
  const [canSearch, setCanSearch] = useState(false);
  const [loading, setLoading] = useState(false);

  // results
  const [users, setUsers] = useState<User[]>([]);
  const [lyricsResult, setLyricsResult] = useState<
    SearchQuery['search']['lyricsResult']
  >([]);

  const navigation = useNavigation<RootNavigationProp>();
  const [search, {error}] = useLazyQuery<SearchQuery, SearchQueryVariables>(
    SEARCH,
  );
  const {bottom} = useSafeAreaInsets();
  const {display} = useToast();
  const timeoutRef = useRef<NodeJS.Timeout>();
  const {me} = useMe();

  const resetSearch = () => {
    setUsers([]);
    setLyricsResult([]);
  };

  const changeText = (text: string) => {
    if (text.length === 0) {
      setSearchText('');
      clearTimeout(timeoutRef.current);
      resetSearch();
      return;
    }
    setSearchText(text);
    setLoading(true);
    resetSearch();
    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(async () => {
      setCanSearch(true);
    }, 1500);
  };
  const renderUsers = () => {
    return users.map((user, index) => {
      const userMapped = user as User;
      return (
        <SearchUser
          onPress={() => {
            me.id === userMapped.id
              ? navigation.navigate('UserScreen')
              : navigation.navigate('ProfileScreen', {
                  data: {
                    userId: userMapped.id,
                  },
                });
          }}
          user={userMapped}
          key={index}
        />
      );
    });
  };

  const renderLyricsResult = () => {
    return lyricsResult.map((lyricsItem, index) => {
      return (
        <SearchLyrics
          onPress={() => {
            navigation.navigate('LyricsScreen', {
              data: {
                lyricsId: lyricsItem.lyrics?.id,
              },
            });
          }}
          lyrics={lyricsItem.lyrics as Lyrics}
          user={lyricsItem.user as User}
          key={index}
        />
      );
    });
  };

  useEffect(() => {
    if (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  }, [error]);

  useEffect(() => {
    (async () => {
      if (canSearch) {
        setCanSearch(false);
        if (searchText.length === 0) {
          resetSearch();
          setLoading(false);
          return;
        }
        const {data} = await search({
          variables: {
            term: searchText.trim(),
          },
        });

        const lyricsResultData = data?.search.lyricsResult;
        const users = data?.search.users;

        if (lyricsResultData?.length) {
          setLyricsResult(lyricsResultData);
        }

        if (users?.length) {
          setUsers(users as User[]);
        }

        client.writeQuery({
          query: GET_ME,
          data: {
            getMe: {...me, searchHistory: [searchText, ...me.searchHistory]},
          },
        });

        setLoading(false);
      }
    })();
  }, [canSearch]);

  const renderHeader = () => {
    if (loading) {
      return (
        <View style={tw`mb-3`}>
          <Skeleton width="80%" height={30} />
        </View>
      );
    }

    if (searchText) {
      return (
        <Text style="mb-5 text-xl">Top des résultats pour {searchText}</Text>
      );
    }

    return <></>;
  };

  const renderResult = () => {
    return (
      <>
        {loading &&
          [1, 2, 3, 4, 5].map(item => (
            <Skeleton width="100%" height={70} key={item} />
          ))}
        {renderLyricsResult()}
        {renderUsers()}
        {!users.length && !lyricsResult.length && !loading && searchText && (
          <>
            <Text type="semiBold" style="text-center text-xl">
              No result
            </Text>
          </>
        )}
        {me.searchHistory.length > 0 &&
          !searchText &&
          !loading &&
          me.searchHistory.map((searchH, index) =>
            index < 4 ? (
              <Text
                onPress={() => {
                  setLoading(true);
                  setSearchText(searchH);
                  setCanSearch(true);
                }}
                key={index}>
                {searchH}
              </Text>
            ) : null,
          )}
      </>
    );
  };

  return (
    <Layout variant="secondary">
      <HideKeyboard>
        <View style={tw` mb-[${bottom}]px`}>
          <Gutter>
            <View style={tw.style('mb-3')}>
              <Text style="mb-5 text-2xl text-center" type="bold">
                Search
              </Text>
              <Input
                title="What are you looking for ?"
                type="text"
                placeholder="search for lyrics, artist,.."
                onChangeText={changeText}
                value={searchText}
              />
            </View>
            <ScrollView
              showsVerticalScrollIndicator={false}
              scrollEventThrottle={100}>
              {renderHeader()}
              <View style={tw`gap-5`}>{renderResult()}</View>
            </ScrollView>
          </Gutter>
        </View>
      </HideKeyboard>
    </Layout>
  );
};

export default SearchScreen;

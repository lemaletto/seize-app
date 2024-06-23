import React, {useCallback, useEffect, useState} from 'react';
import {FlatListProps, View} from 'react-native';
import {FlatList, RefreshControl} from 'react-native-gesture-handler';
import tw from 'twrnc';
import {Loader, Text} from '../../theme/components';

type Props<T> = {
  loading: boolean;
  canRefresh?: boolean;
  query: (limit: number) => any;
  arrayEmptyText: string;
  data?: any[];
} & Omit<FlatListProps<T>, 'data'>;

const DEFAULT_LIMIT = 5;

export const PaginationList = <T,>({
  canRefresh,
  arrayEmptyText,
  loading,
  query,
  ...props
}: Props<T>) => {
  const [refreshing, setRefreshing] = useState(false);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [preventFetch, setPreventFetch] = useState(false);
  const [data, setData] = useState<any[]>([]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setPreventFetch(false);
    setTimeout(async () => {
      const res = await query(limit);
      const feedData = res?.data?.getFeed || [];
      setData(feedData);
      setLimit(DEFAULT_LIMIT);
      setRefreshing(false);
    }, 1000);
  }, []);

  const refreshControl = () => {
    return (
      <RefreshControl
        tintColor="#fff"
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    );
  };

  const onEndReached = ({distanceFromEnd}: {distanceFromEnd: number}) => {
    if (data.length === 0 || distanceFromEnd < 0 || loading || preventFetch)
      return;
    setLimit(prev => (prev += DEFAULT_LIMIT));
  };

  useEffect(() => {
    (async () => {
      const res = await query(limit);
      const resData = Object.assign(
        [],
        ...Object.values(res?.data || {}).filter(m => typeof m !== 'string'),
      );

      if (resData) {
        if (resData.length < DEFAULT_LIMIT) {
          setPreventFetch(true);
        }
        setData(resData);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      if (limit > DEFAULT_LIMIT) {
        const res = await query(limit);
        const resData: T[] = Object.assign(
          [],
          ...Object.values(res?.data || {}).filter(m => typeof m !== 'string'),
        );

        const newData = resData.filter((_, index) => index > data.length - 1);

        if (newData.length === 0) {
          setPreventFetch(true);
          return;
        }

        setPreventFetch(false);
        setData(prev => [...prev, ...newData]);
      }
    })();
  }, [limit]);

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      refreshControl={canRefresh ? refreshControl() : <></>}
      refreshing={refreshing}
      onEndReachedThreshold={0.3}
      onEndReached={onEndReached}
      ListFooterComponent={() =>
        loading ? (
          <View style={tw`h-[200px] items-center justify-center`}>
            <Loader />
          </View>
        ) : data.length === 0 ? (
          <View style={tw`h-[200px] items-center justify-center`}>
            <Text>{arrayEmptyText}</Text>
          </View>
        ) : (
          <View style={tw`h-[100px]`} />
        )
      }
      data={props.data ? props.data : data}
      {...props}
    />
  );
};

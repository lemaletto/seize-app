import {useLazyQuery} from '@apollo/client';
import React, {useEffect, useState} from 'react';
import {
  GetRecommendedProfileQuery,
  GetRecommendedProfileQueryVariables,
} from '../../../generated';
import {GET_RECOMMENDED_PROFILE} from '../queries';
import {View} from 'react-native';
import tw from 'twrnc';
import {Recommended} from '../components';

// todo - handle limit
export const RecommendedProfileContainer = () => {
  const [recommendedLimit, setRecommendedLimit] = useState<number>(20);

  const [getRecommendedProfile, {data, loading, fetchMore}] = useLazyQuery<
    GetRecommendedProfileQuery,
    GetRecommendedProfileQueryVariables
  >(GET_RECOMMENDED_PROFILE);

  useEffect(() => {
    (async () => {
      await fetchRecommendedProfile();
    })();
  }, []);

  const fetchRecommendedProfile = async () => {
    await getRecommendedProfile({
      variables: {
        limit: recommendedLimit,
      },
    });
  };

  const render = () => {
    return (
      <Recommended
        loading={loading}
        recommended={data?.getRecommendedProfile || []}
      />
    );
  };

  return <View>{render()}</View>;
};

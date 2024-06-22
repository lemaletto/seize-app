import {useLazyQuery} from '@apollo/client';
import React, {useEffect, useState} from 'react';
import {
  GetRecommendedProfileQuery,
  GetRecommendedProfileQueryVariables,
} from '../../../generated';
import {GET_RECOMMENDED_PROFILE} from '../queries';
import {View} from 'react-native';
import {Recommended} from '../components';

export const RecommendedProfileContainer = () => {
  const [getRecommendedProfile, {data, loading}] = useLazyQuery<
    GetRecommendedProfileQuery,
    GetRecommendedProfileQueryVariables
  >(GET_RECOMMENDED_PROFILE);

  const fetchRecommendedProfile = async (limit: number) => {
    return await getRecommendedProfile({
      variables: {
        limit,
      },
    });
  };

  const render = () => {
    return (
      <Recommended
        loading={loading}
        recommended={data?.getRecommendedProfile || []}
        query={fetchRecommendedProfile}
      />
    );
  };

  return <View>{render()}</View>;
};

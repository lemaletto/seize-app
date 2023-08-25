import React, {useEffect, useMemo} from 'react';
import {useQuery} from '@apollo/client';
import {GET_ME} from '../features/user';
import {GetMeQuery, User} from '../generated';
import {useToast} from '../context';

const useMe = () => {
  const {data, error, loading} = useQuery<GetMeQuery>(GET_ME);
  const {display} = useToast();

  const me = useMemo<User>(() => {
    return data?.getMe || ({} as User);
  }, [data?.getMe]);

  useEffect(() => {
    if (error) {
      display('error', 'An Error Occured', 'Please restart the app');
    }
  }, [error]);

  return {me, loading};
};

export default useMe;

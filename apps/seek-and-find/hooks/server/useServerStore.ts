import { makeStore } from '@/lib/store';
import { postsApi } from '@/lib/api/postApi';

export const useServerStore = async () => {
  const store = makeStore();
  
  // Start fetching data on server
  store.dispatch(postsApi.endpoints.getPosts.initiate());
  
  // Wait for all queries to resolve
  await Promise.all(store.dispatch(postsApi.util.getRunningQueriesThunk()));
  
  return store;
};
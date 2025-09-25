import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import { initializeDataSource } from './data-source';
import {
  createPost,
  createPostComment,
  deletePost,
  deletePostComment,
  getPosts,
} from './utils';

const queryClient = new QueryClient();

export const Exercise005 = () => {
  const [isDataSourceInitialized, setIsDataSourceInitialized] = useState(false);

  useEffect(() => {
    initializeDataSource().then(() => setIsDataSourceInitialized(true));
  }, []);

  if (!isDataSourceInitialized) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <PostsScreen />
    </QueryClientProvider>
  );
};

function PostsScreen() {
  const queryClientInstance = useQueryClient();

  const getPostsQuery = useQuery({
    queryKey: ['posts'],
    queryFn: getPosts,
  });

  const addPostMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () =>
      queryClientInstance.invalidateQueries({ queryKey: ['posts'] }),
  });

  const deletePostMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () =>
      queryClientInstance.invalidateQueries({ queryKey: ['posts'] }),
  });

  const addCommentMutation = useMutation({
    mutationFn: createPostComment,
    onSuccess: () =>
      queryClientInstance.invalidateQueries({ queryKey: ['posts'] }),
  });

  const deleteCommentMutation = useMutation({
    mutationFn: deletePostComment,
    onSuccess: () =>
      queryClientInstance.invalidateQueries({ queryKey: ['posts'] }),
  });

  if (getPostsQuery.isLoading) return <Text>Loading...</Text>;
  if (getPostsQuery.isError) return <Text>Error loading posts</Text>;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, padding: 16 }}>
          <Pressable
            style={styles.button}
            onPress={() => addPostMutation.mutate()}
          >
            <Text style={styles.buttonText}>Add Post</Text>
          </Pressable>

          <FlatList
            data={getPostsQuery.data}
            keyExtractor={item => String(item.id)}
            renderItem={({ item }) => (
              <View style={styles.post}>
                <View style={styles.row}>
                  <Text style={styles.postTitle}>{item.title}</Text>
                  <Pressable
                    style={styles.deleteButton}
                    onPress={() => deletePostMutation.mutate(item.id)}
                  >
                    <Text style={styles.buttonText}>Delete</Text>
                  </Pressable>
                </View>

                <Pressable
                  style={styles.commentButton}
                  onPress={() => addCommentMutation.mutate(item.id)}
                >
                  <Text style={styles.buttonText}>Add Comment</Text>
                </Pressable>

                {item.comments.map(comment => (
                  <View key={comment.id} style={styles.comment}>
                    <Text>{comment.content}</Text>
                    <Pressable
                      style={styles.deleteButtonSmall}
                      onPress={() => deleteCommentMutation.mutate(comment.id)}
                    >
                      <Text style={styles.buttonText}>X</Text>
                    </Pressable>
                  </View>
                ))}
              </View>
            )}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#333',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  commentButton: {
    backgroundColor: '#555',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginVertical: 8,
  },
  deleteButton: {
    backgroundColor: '#c33',
    padding: 6,
    borderRadius: 6,
    marginLeft: 8,
  },
  deleteButtonSmall: {
    backgroundColor: '#c33',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  buttonText: { color: 'white', fontWeight: 'bold' },
  post: {
    backgroundColor: '#eee',
    marginBottom: 12,
    padding: 12,
    borderRadius: 8,
  },
  postTitle: { fontSize: 16, fontWeight: 'bold' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  comment: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#ddd',
    padding: 6,
    borderRadius: 6,
    marginVertical: 4,
  },
});

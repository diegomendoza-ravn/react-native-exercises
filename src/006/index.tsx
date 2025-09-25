import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const queryClient = new QueryClient();

export const Exercise006 = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <NotesApp />
    </QueryClientProvider>
  );
};

const NotesApp = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
        <View style={{ flex: 1, padding: 16, gap: 16 }}>
          <NoteForm />
          <NoteList />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const NoteForm = () => {
  const [content, setContent] = useState('');

  // TODO: Mutation to create a new note

  const createNoteMutation = {
    isPending: false,
    isError: false,
  };

  const addNote = () => {
    // TODO: Add note logic
  };

  return (
    <View>
      <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Add a Note</Text>

      <TextInput
        placeholder="Content"
        value={content}
        onChangeText={setContent}
        style={{ borderWidth: 1, marginBottom: 8, padding: 4, height: 60 }}
        multiline
      />

      <Pressable
        onPress={addNote}
        disabled={createNoteMutation.isPending || content.trim().length === 0}
        style={({ pressed }) => ({
          backgroundColor: pressed ? '#555' : '#333',
          padding: 12,
          borderRadius: 8,
          alignItems: 'center',
        })}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>
          {createNoteMutation.isPending ? 'Adding...' : 'Add'}
        </Text>
      </Pressable>
    </View>
  );
};

const NoteList = () => {
  // TODO: Query to get notes
  const getNotesQuery = {
    isLoading: false,
    isError: false,
    data: [] as Array<{ id: number; content: string }>,
  };

  // TODO: Mutation to delete a note
  const deleteNoteMutation = {
    isPending: false,
    isError: false,
  };

  const removeNote = (id: number) => {
    console.info('Deleting note', id);
    // TODO: Delete note logic
  };

  if (getNotesQuery.isLoading) return <Text>Loading...</Text>;
  if (getNotesQuery.isError) return <Text>Error loading notes</Text>;

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontWeight: 'bold' }}>Notes</Text>

      <FlatList
        data={getNotesQuery.data}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 8,
              borderBottomWidth: 1,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text>{item.content}</Text>
            <Pressable
              onPress={() => removeNote(item.id)}
              disabled={deleteNoteMutation.isPending}
              style={({ pressed }) => ({
                backgroundColor: pressed ? '#c00' : '#e33',
                padding: 6,
                borderRadius: 6,
              })}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>Delete</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
};

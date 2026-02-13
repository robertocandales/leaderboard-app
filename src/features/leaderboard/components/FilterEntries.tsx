import { View, TextInput } from 'react-native';
import React from 'react';
import { useTheme } from '@/shared/theme';

export default function FilterEntries({
  name,
  setName,
}: {
  name: string;
  setName: (name: string) => void;
}) {
  const { spacing } = useTheme();
  console.log(name, 'name');
  return (
    <View
      style={[{ paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.sm }]}
    >
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Search"
        style={[
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.md,
            paddingBottom: spacing.sm,
            backgroundColor: 'white',
          },
        ]}
      />
    </View>
  );
}

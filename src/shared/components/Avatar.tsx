import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useTheme } from '@/shared/theme';

const SIZE = 44;

interface AvatarProps {
  uri?: string | null;
  size?: number;
}

export function Avatar({ uri, size = SIZE }: AvatarProps) {
  const { colors } = useTheme();
  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={[
          styles.image,
          { width: size, height: size, borderRadius: size / 2, backgroundColor: colors.divider },
        ]}
        accessibilityRole="image"
        accessibilityLabel="User avatar"
      />
    );
  }
  return (
    <View
      style={[
        styles.placeholder,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: colors.avatarPlaceholder,
        },
      ]}
      accessibilityLabel="Avatar placeholder"
    />
  );
}

const styles = StyleSheet.create({
  image: {},
  placeholder: {},
});

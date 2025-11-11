import React from 'react';
import {
  TextInput,
  StyleSheet,
  TextInputProps,
  View,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme/tokens';

interface InputProps extends Omit<TextInputProps, 'style'> {
  error?: boolean;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

export const Input: React.FC<InputProps> = ({
  error = false,
  containerStyle,
  inputStyle,
  editable = true,
  ...props
}) => {
  return (
    <View style={[styles.container, error && styles.errorContainer, containerStyle]}>
      <TextInput
        style={[
          styles.input,
          !editable && styles.disabled,
          error && styles.errorInput,
          inputStyle,
        ]}
        editable={editable}
        placeholderTextColor={colors.gray[500]}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: borderRadius.md,
    backgroundColor: '#ffffff',
  },
  errorContainer: {
    borderColor: colors.error,
  },
  input: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: typography.fontSize.base,
    color: colors.gray[900],
    minHeight: 44,
  },
  errorInput: {
    color: colors.error,
  },
  disabled: {
    opacity: 0.5,
    backgroundColor: colors.gray[50],
  },
});

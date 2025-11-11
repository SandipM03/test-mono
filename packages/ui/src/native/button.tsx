import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  TouchableOpacityProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme/tokens';

interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  size = 'md',
  children,
  style,
  textStyle,
  disabled,
  ...props
}) => {
  const buttonStyle = [
    styles.base,
    styles[`${variant}Base`],
    styles[`size${size.toUpperCase()}`],
    disabled && styles.disabled,
    style,
  ];

  const textStyleCombined = [
    styles.text,
    styles[`${variant}Text`],
    styles[`size${size.toUpperCase()}Text`],
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      disabled={disabled}
      activeOpacity={0.7}
      {...props}
    >
      <Text style={textStyleCombined}>{children}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
  },
  // Variants
  defaultBase: {
    backgroundColor: colors.primary[600],
  },
  defaultText: {
    color: '#ffffff',
  },
  outlineBase: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  outlineText: {
    color: colors.gray[900],
  },
  ghostBase: {
    backgroundColor: 'transparent',
  },
  ghostText: {
    color: colors.gray[900],
  },
  destructiveBase: {
    backgroundColor: colors.error,
  },
  destructiveText: {
    color: '#ffffff',
  },
  // Sizes
  sizeSM: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 36,
  },
  sizeSMText: {
    fontSize: typography.fontSize.sm,
  },
  sizeMD: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 44,
  },
  sizeMDText: {
    fontSize: typography.fontSize.base,
  },
  sizeLG: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    minHeight: 52,
  },
  sizeLGText: {
    fontSize: typography.fontSize.lg,
  },
  text: {
    fontWeight: typography.fontWeight.medium,
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.5,
  },
});

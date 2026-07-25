import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { theme } from '../theme';

export const StatusIndicator = ({ status, label }) => {
  const getStatusColor = () => {
    switch (status.toLowerCase()) {
      case 'on':
      case 'good':
      case 'healthy':
        return theme.colors.success;
      case 'off':
      case 'warning':
        return theme.colors.warning;
      case 'alert':
      case 'danger':
      case 'dry-run':
        return theme.colors.danger;
      default:
        return theme.colors.textSecondary;
    }
  };

  const color = getStatusColor();

  return (
    <View style={styles.container}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.label, { color }]}>{label || status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: theme.borderRadius.md,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: theme.spacing.sm,
  },
  label: {
    ...theme.typography.h3,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  }
});

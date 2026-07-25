import React, { useState } from 'react';
import { ScrollView, View, StyleSheet, Text } from 'react-native';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { StatusIndicator } from '../../components/StatusIndicator';
import { Button } from '../../components/Button';
import { theme } from '../../theme';

export default function DashboardScreen() {
  const [isMotorOn, setIsMotorOn] = useState(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header title="MotorGuard" subtitle="Real-time Monitoring" />
      
      <View style={styles.dashboardContainer}>
        {/* Main Status */}
        <Card style={styles.statusCard}>
          <Text style={styles.cardTitle}>Motor Status</Text>
          <View style={styles.statusRow}>
            <StatusIndicator 
              status={isMotorOn ? 'ON' : 'OFF'} 
              label={isMotorOn ? 'Motor Running' : 'Motor Stopped'} 
            />
            <Button 
              title={isMotorOn ? 'STOP MOTOR' : 'START MOTOR'} 
              variant={isMotorOn ? 'danger' : 'primary'}
              onPress={() => setIsMotorOn(!isMotorOn)}
            />
          </View>
        </Card>

        {/* Vital Stats Grid */}
        <View style={styles.statsGrid}>
          <Card style={styles.gridCard}>
            <Text style={styles.statLabel}>Voltage</Text>
            <Text style={styles.statValue}>230 V</Text>
          </Card>
          <Card style={styles.gridCard}>
            <Text style={styles.statLabel}>Current</Text>
            <Text style={styles.statValue}>{isMotorOn ? '7.2 A' : '0.0 A'}</Text>
          </Card>
          <Card style={styles.gridCard}>
            <Text style={styles.statLabel}>Power</Text>
            <Text style={styles.statValue}>{isMotorOn ? '1.5 kW' : '0 W'}</Text>
          </Card>
          <Card style={styles.gridCard}>
            <Text style={styles.statLabel}>Vibration</Text>
            <Text style={styles.statValue}>{isMotorOn ? 'Normal' : 'N/A'}</Text>
          </Card>
        </View>

        {/* Health & Yield */}
        <Card title="Winding Health Score">
          <View style={styles.healthBarContainer}>
            <View style={[styles.healthBar, { width: '85%', backgroundColor: theme.colors.success }]} />
          </View>
          <Text style={styles.healthText}>85% - Good Condition</Text>
        </Card>

        <Card title="Borewell Yield Status">
          <Text style={styles.yieldText}>Yield: GOOD</Text>
          <Text style={styles.yieldSubtext}>Optimal run time: 45 mins. Recharge rate healthy.</Text>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingBottom: theme.spacing.xxl,
  },
  dashboardContainer: {
    padding: theme.spacing.lg,
  },
  statusCard: {
    marginBottom: theme.spacing.lg,
  },
  cardTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.md,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridCard: {
    width: '48%',
    alignItems: 'center',
    padding: theme.spacing.md,
  },
  statLabel: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.xs,
  },
  statValue: {
    ...theme.typography.h2,
    color: theme.colors.secondary,
  },
  healthBarContainer: {
    height: 12,
    backgroundColor: theme.colors.border,
    borderRadius: theme.borderRadius.round,
    overflow: 'hidden',
    marginVertical: theme.spacing.md,
  },
  healthBar: {
    height: '100%',
    borderRadius: theme.borderRadius.round,
  },
  healthText: {
    ...theme.typography.body,
    textAlign: 'center',
    color: theme.colors.textSecondary,
  },
  yieldText: {
    ...theme.typography.h2,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  yieldSubtext: {
    ...theme.typography.caption,
  }
});

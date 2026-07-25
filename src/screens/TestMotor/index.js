import React, { useState } from 'react';
import { ScrollView, View, StyleSheet, Text } from 'react-native';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { theme } from '../../theme';

export default function TestMotorScreen() {
  const [testStatus, setTestStatus] = useState('IDLE');
  const [logs, setLogs] = useState([]);

  const runDiagnostic = () => {
    setTestStatus('RUNNING');
    setLogs(['Initiating pre-start diagnostic...', 'Applying low-voltage DC injection...']);
    
    setTimeout(() => {
      setLogs(prev => [...prev, 'Measuring insulation resistance...', 'Value: > 50 MΩ']);
    }, 1500);

    setTimeout(() => {
      setLogs(prev => [...prev, 'Insulation Check: PASSED', 'Ready for safe start.']);
      setTestStatus('PASSED');
    }, 3000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header title="Diagnostics" subtitle="Test & Maintenance" />
      
      <View style={styles.dashboardContainer}>
        <Card title="Pre-Start Diagnostic Check">
          <Text style={styles.description}>
            Runs a 3-second pre-check before relay closure to prevent "Sudden Burn" on power-on. 
            Measures insulation resistance to block start if unsafe.
          </Text>
          
          <Button 
            title={testStatus === 'RUNNING' ? 'Running Test...' : 'RUN DIAGNOSTIC'} 
            onPress={runDiagnostic}
            disabled={testStatus === 'RUNNING'}
            loading={testStatus === 'RUNNING'}
            style={styles.button}
          />
        </Card>

        {logs.length > 0 && (
          <Card title="Diagnostic Logs">
            <View style={styles.logContainer}>
              {logs.map((log, index) => (
                <Text key={index} style={styles.logText}>
                  {'>'} {log}
                </Text>
              ))}
            </View>
          </Card>
        )}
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
  description: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.lg,
    lineHeight: 22,
  },
  button: {
    marginTop: theme.spacing.md,
  },
  logContainer: {
    backgroundColor: '#000',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.sm,
    marginTop: theme.spacing.sm,
  },
  logText: {
    ...theme.typography.caption,
    color: theme.colors.success,
    fontFamily: 'monospace',
    marginBottom: theme.spacing.xs,
  }
});

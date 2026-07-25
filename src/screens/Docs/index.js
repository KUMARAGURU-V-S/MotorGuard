import React from 'react';
import { ScrollView, View, StyleSheet, Text, Image } from 'react-native';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { theme } from '../../theme';

const slides = [
  { id: 1, title: 'MotorGuard', text: 'Smart Borewell Motor Burnout Prevention System. Low-cost Edge-Based Smart Dry-Run Prevention System.' },
  { id: 2, title: 'The "Forget & Burn" Problem', text: 'Reactive Only: Guards trip after fault.\nNo Memory: Devices ignore thermal stress.\nNo Prognostics: Zero indication of decay.' },
  { id: 3, title: 'Project: MotorGuard', text: 'Detects dry-run in < 3s.\nWinding Health Score.\nBorewell Yield Score.\nSmart Pump Scheduler.\nPre-Start Insulation Check.' },
  { id: 4, title: 'Novelty 1: Winding Health Score', text: 'Measure insulation resistance during OFF period using low-voltage DC injection. Trends data over weeks to provide % Health Score.' },
  { id: 5, title: 'Novelty 2 & 3: Yield Analytics', text: 'Borewell Yield Scoring & Smart Recharge Scheduling.' },
  { id: 6, title: 'Novelty 4: First-Start Check', text: 'Preventing the "Sudden Burn" on power-on. Blocks start if insulation is unsafe.' },
  { id: 7, title: 'Embedded System Design', text: 'Platform: ESP32 (Dual Core). Sensors: ACS712, SW420. Novelty: DC Injection Circuit.' },
  { id: 8, title: 'Implementation Modules', text: '1. Power Supply\n2. Sensing Module\n3. Processing (ESP32)\n4. Protection (Relay)\n5. Alert (Buzzer/GSM)\n6. UI Module' }
];

export default function DocsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header title="Documentation" subtitle="System Principles & PPT" />
      
      <View style={styles.dashboardContainer}>
        {slides.map(slide => (
          <Card key={slide.id} title={slide.title} style={styles.slideCard}>
            <View style={styles.placeholderImage}>
              <Text style={styles.placeholderText}>[Slide {slide.id} Image Placeholder]</Text>
              <Text style={styles.placeholderSubtext}>Add to assets/</Text>
            </View>
            <Text style={styles.slideText}>{slide.text}</Text>
          </Card>
        ))}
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
  slideCard: {
    marginBottom: theme.spacing.xl,
  },
  placeholderImage: {
    height: 150,
    backgroundColor: theme.colors.border,
    borderRadius: theme.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  placeholderText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontWeight: 'bold',
  },
  placeholderSubtext: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  slideText: {
    ...theme.typography.body,
    color: theme.colors.text,
    lineHeight: 22,
  }
});

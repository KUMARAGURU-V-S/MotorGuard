import React from 'react';
import { ScrollView, View, StyleSheet, Text, Dimensions } from 'react-native';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { theme } from '../../theme';
import { LineChart, BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

export default function AnalyticsScreen() {
  const chartConfig = {
    backgroundGradientFrom: theme.colors.surface,
    backgroundGradientTo: theme.colors.surface,
    color: (opacity = 1) => `rgba(14, 165, 233, ${opacity})`, // Secondary color
    labelColor: (opacity = 1) => `rgba(148, 163, 184, ${opacity})`, // Text secondary
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: theme.colors.primary
    }
  };

  const runTimeData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [45, 50, 40, 60, 45, 55, 45],
        color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`, // Success color
      }
    ]
  };

  const yieldData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        data: [85, 82, 80, 78],
      }
    ]
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header title="Analytics" subtitle="Historical Performance" />
      
      <View style={styles.dashboardContainer}>
        <Card title="Motor Run Time (Mins)">
          <View style={styles.chartContainer}>
            <LineChart
              data={runTimeData}
              width={screenWidth - theme.spacing.lg * 4}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>
        </Card>

        <Card title="Borewell Yield Trend (%)">
          <View style={styles.chartContainer}>
            <BarChart
              data={yieldData}
              width={screenWidth - theme.spacing.lg * 4}
              height={220}
              chartConfig={chartConfig}
              style={styles.chart}
              showValuesOnTopOfBars
            />
          </View>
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
  chartContainer: {
    alignItems: 'center',
    marginTop: theme.spacing.md,
  },
  chart: {
    borderRadius: theme.borderRadius.md,
  }
});

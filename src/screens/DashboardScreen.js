import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MetricCard from '../components/MetricCard';
import { DeviceService } from '../services/DeviceService';

export default function DashboardScreen() {
  const [metrics, setMetrics] = useState({
    cpu: 0,
    ram: { used: 0, total: 0, percentage: 0 },
    storage: { used: 0, total: 0, percentage: 0 },
    battery: { level: 0, isCharging: false }
  });
  const [optimizing, setOptimizing] = useState(false);

  // Load device metrics on component mount
  useEffect(() => {
    loadMetrics();
    
    // Update metrics every 3 seconds
    const interval = setInterval(() => {
      loadMetrics();
    }, 3000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  const loadMetrics = async () => {
    const cpu = DeviceService.getCPU();
    const ram = DeviceService.getRAM();
    const storage = DeviceService.getStorage();
    const battery = await DeviceService.getBattery();

    setMetrics({ cpu, ram, storage, battery });
  };

  const handleOptimize = async () => {
    setOptimizing(true);
    
    try {
      const result = await DeviceService.optimize();
      setOptimizing(false);
      
      Alert.alert(
        '✅ Optimization Complete!',
        `• Freed ${result.freedRAM}\n• Closed ${result.closedApps} apps\n• Cleared ${result.clearedCache}`
      );
      
      // Refresh metrics after optimization
      loadMetrics();
    } catch (error) {
      setOptimizing(false);
      Alert.alert('Error', 'Optimization failed. Please try again.');
    }
  };

  const getStatusColor = (value, threshold) => {
    if (value < threshold) return '#10B981'; // Green
    if (value < threshold + 20) return '#F59E0B'; // Yellow
    return '#EF4444'; // Red
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FortiMorph</Text>
        <Text style={styles.headerSubtitle}>Device Health Dashboard</Text>
      </View>

      <View style={styles.content}>
        {/* Optimize Button */}
        <TouchableOpacity 
          style={[styles.optimizeButton, optimizing && styles.optimizeButtonDisabled]}
          onPress={handleOptimize}
          disabled={optimizing}
        >
          <Text style={styles.optimizeButtonText}>
            {optimizing ? '⚡ Optimizing...' : '🚀 One-Tap Optimize'}
          </Text>
          <Text style={styles.optimizeButtonSubtext}>
            Free memory & close background tasks
          </Text>
        </TouchableOpacity>

        {/* Metrics Grid */}
        <View style={styles.metricsGrid}>
          <MetricCard
            title="CPU Load"
            value={`${metrics.cpu}%`}
            subtitle="Processor usage"
            icon="🔥"
            color={getStatusColor(metrics.cpu, 60)}
          />
          <MetricCard
            title="RAM Usage"
            value={`${metrics.ram.used} GB`}
            subtitle={`of ${metrics.ram.total} GB`}
            icon="💾"
            color={getStatusColor(metrics.ram.percentage, 60)}
          />
          <MetricCard
            title="Storage"
            value={`${metrics.storage.used} GB`}
            subtitle={`of ${metrics.storage.total} GB`}
            icon="📦"
            color={getStatusColor(metrics.storage.percentage, 70)}
          />
          <MetricCard
            title="Battery"
            value={`${Math.floor(metrics.battery.level)}%`}
            subtitle={metrics.battery.isCharging ? '⚡ Charging' : 'Discharging'}
            icon="🔋"
            color={getStatusColor(100 - metrics.battery.level, 40)}
          />
        </View>

        {/* Status Message */}
        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>✅ System Healthy</Text>
          <Text style={styles.statusText}>
            All metrics are within normal range. Device is performing optimally.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#1E3A8A',
    paddingTop: 48,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#93C5FD',
  },
  content: {
    padding: 20,
  },
  optimizeButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  optimizeButtonDisabled: {
    opacity: 0.6,
  },
  optimizeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  optimizeButtonSubtext: {
    color: '#93C5FD',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statusCard: {
    backgroundColor: '#D1FAE5',
    borderWidth: 1,
    borderColor: '#6EE7B7',
    borderRadius: 12,
    padding: 16,
  },
  statusTitle: {
    color: '#065F46',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statusText: {
    color: '#047857',
    fontSize: 14,
  },
});
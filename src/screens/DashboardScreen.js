import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import MetricCard from '../components/MetricCard';
import { DeviceService } from '../services/DeviceService';
import PerformanceChart from '../components/ChartComponent.js';


export default function DashboardScreen() {
  const [metrics, setMetrics] = useState({
    cpu: 0,
    ram: { used: 0, total: 0, percentage: 0 },
    storage: { used: 0, total: 0, percentage: 0, free: 0 },
    battery: { level: 0, isCharging: false }
  });
  const [deviceInfo, setDeviceInfo] = useState(null);
  const [optimizing, setOptimizing] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load device metrics on component mount
  useEffect(() => {
    loadMetrics();
    loadDeviceInfo();
    
    // Update metrics every 3 seconds
    const interval = setInterval(() => {
      loadMetrics();
    }, 3000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  const loadDeviceInfo = async () => {
    const info = await DeviceService.getDeviceInfo();
    setDeviceInfo(info);
  };

  const loadMetrics = async () => {
  try {
    const cpu = await DeviceService.getCPU();
    const ram = await DeviceService.getRAM();
    const storage = await DeviceService.getStorage();
    const battery = await DeviceService.getBattery();

    setMetrics({ cpu, ram, storage, battery });
    setLoading(false);
  } catch (error) {
    console.error('Error loading metrics:', error);
    setLoading(false);
  }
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

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#1E3A8A" />
        <Text style={{ marginTop: 16, color: '#6B7280' }}>Loading device metrics...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FortiMorph</Text>
        <Text style={styles.headerSubtitle}>Device Health Dashboard</Text>
        {deviceInfo && (
          <Text style={styles.deviceInfo}>
            {deviceInfo.brand} {deviceInfo.model} • {deviceInfo.osName} {deviceInfo.osVersion}
          </Text>
        )}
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
            subtitle={`${metrics.storage.free} GB free`}
            icon="📦"
            color={getStatusColor(metrics.storage.percentage, 70)}
          />
          <MetricCard
            title="Battery"
            value={`${Math.floor(metrics.battery.level)}%`}
            subtitle={metrics.battery.isCharging ? '⚡ Charging' : '🔋 On Battery'}
            icon="🔋"
            color={getStatusColor(100 - metrics.battery.level, 40)}
          />
        </View>

        {/* Performance Chart - NEW! */}
        <PerformanceChart 
          data={[45, 52, 48, 65, 70, 58]} 
          title="CPU Performance (Last 24h)"
        />

        {/* Performance Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Device Performance</Text>
            <Text style={styles.summaryValue}>
              {metrics.cpu < 60 && metrics.battery.level > 20 ? 'Excellent ✨' : 
               metrics.cpu < 80 ? 'Good 👍' : 'Needs Attention ⚠️'}
            </Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Storage Health</Text>
            <Text style={styles.summaryValue}>
              {metrics.storage.percentage < 70 ? 'Healthy 💚' : 
               metrics.storage.percentage < 85 ? 'Warning 🟡' : 'Critical 🔴'}
            </Text>
          </View>
        </View>

        {/* Status Message */}
        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>✅ System Status</Text>
          <Text style={styles.statusText}>
            All metrics are being monitored. Your device is performing {metrics.cpu < 70 ? 'optimally' : 'under load'}.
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
    marginBottom: 4,
  },
  deviceInfo: {
    fontSize: 12,
    color: '#DBEAFE',
    marginTop: 4,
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
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: 'bold',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 4,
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
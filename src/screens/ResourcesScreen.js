import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  FlatList,
  Alert 
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

export default function ResourcesScreen() {
  const [memoryData, setMemoryData] = useState({
    labels: ['1h', '2h', '3h', '4h', '5h', '6h'],
    datasets: [{
      data: [65, 70, 68, 72, 75, 68],
      color: (opacity = 1) => `rgba(30, 58, 138, ${opacity})`,
      strokeWidth: 2
    }]
  });

  const [apps, setApps] = useState([
    { id: 1, name: 'Chrome', cpu: 15, memory: 245, status: 'running' },
    { id: 2, name: 'Instagram', cpu: 8, memory: 180, status: 'running' },
    { id: 3, name: 'WhatsApp', cpu: 5, memory: 120, status: 'running' },
    { id: 4, name: 'Spotify', cpu: 12, memory: 95, status: 'running' },
    { id: 5, name: 'Camera', cpu: 3, memory: 80, status: 'background' },
    { id: 6, name: 'Maps', cpu: 7, memory: 150, status: 'background' },
  ]);

  const [totalMemory, setTotalMemory] = useState({ used: 4.2, total: 8, percentage: 52 });

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      // Update memory graph data
      const newData = memoryData.datasets[0].data.slice(1);
      newData.push(Math.floor(Math.random() * 20) + 60);
      
      setMemoryData({
        ...memoryData,
        datasets: [{
          ...memoryData.datasets[0],
          data: newData
        }]
      });

      // Update app CPU usage randomly
      setApps(prevApps => prevApps.map(app => ({
        ...app,
        cpu: Math.max(0, app.cpu + (Math.random() - 0.5) * 10),
        memory: Math.max(50, app.memory + (Math.random() - 0.5) * 20)
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, [memoryData]);

  const handleForceStop = (appName) => {
    Alert.alert(
      'Force Stop App',
      `Are you sure you want to force stop ${appName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Force Stop', 
          style: 'destructive',
          onPress: () => {
            setApps(prevApps => prevApps.filter(app => app.name !== appName));
            Alert.alert('Success', `${appName} has been force stopped.`);
          }
        }
      ]
    );
  };

  const handleOptimizeAll = () => {
    Alert.alert(
      'Optimize Resources',
      'This will close background apps and free up memory.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Optimize', 
          onPress: () => {
            setApps(prevApps => prevApps.filter(app => app.status === 'running'));
            setTotalMemory({ used: 2.8, total: 8, percentage: 35 });
            Alert.alert('Success', 'Resources optimized! Freed 1.4 GB of memory.');
          }
        }
      ]
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return '#10B981';
      case 'background': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  const renderAppItem = ({ item }) => (
    <View style={styles.appItem}>
      <View style={styles.appInfo}>
        <Text style={styles.appName}>{item.name}</Text>
        <Text style={styles.appStats}>
          CPU: {item.cpu.toFixed(1)}% • RAM: {item.memory}MB
        </Text>
        <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
      </View>
      <TouchableOpacity 
        style={styles.forceStopButton}
        onPress={() => handleForceStop(item.name)}
      >
        <Text style={styles.forceStopText}>Stop</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Resource Manager</Text>
        <Text style={styles.headerSubtitle}>Monitor and optimize app performance</Text>
      </View>

      <View style={styles.content}>
        {/* Memory Overview */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Memory Usage</Text>
          <View style={styles.memoryStats}>
            <View style={styles.memoryBar}>
              <View 
                style={[
                  styles.memoryFill, 
                  { width: `${totalMemory.percentage}%` }
                ]} 
              />
            </View>
            <Text style={styles.memoryText}>
              {totalMemory.used} GB / {totalMemory.total} GB ({totalMemory.percentage}%)
            </Text>
          </View>
        </View>

        {/* Memory Graph */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Memory Usage Trend (6 hours)</Text>
          <LineChart
            data={memoryData}
            width={screenWidth - 60}
            height={200}
            chartConfig={{
              backgroundColor: '#ffffff',
              backgroundGradientFrom: '#ffffff',
              backgroundGradientTo: '#ffffff',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(30, 58, 138, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: {
                r: '4',
                strokeWidth: '2',
                stroke: '#1E3A8A'
              }
            }}
            style={styles.chart}
            withDots={true}
            withShadow={false}
            withInnerLines={false}
            withOuterLines={false}
          />
        </View>

        {/* Optimize Button */}
        <TouchableOpacity style={styles.optimizeButton} onPress={handleOptimizeAll}>
          <Text style={styles.optimizeButtonText}>🚀 Optimize All Resources</Text>
          <Text style={styles.optimizeButtonSubtext}>Close background apps and free memory</Text>
        </TouchableOpacity>

        {/* Running Apps */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Running Applications</Text>
          <FlatList
            data={apps}
            renderItem={renderAppItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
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
    fontSize: 28,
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  memoryStats: {
    alignItems: 'center',
  },
  memoryBar: {
    width: '100%',
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  memoryFill: {
    height: '100%',
    backgroundColor: '#1E3A8A',
    borderRadius: 6,
  },
  memoryText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  chart: {
    borderRadius: 16,
  },
  optimizeButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  optimizeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  optimizeButtonSubtext: {
    color: '#93C5FD',
    fontSize: 12,
  },
  appItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  appInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  appName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginRight: 12,
    flex: 1,
  },
  appStats: {
    fontSize: 12,
    color: '#6B7280',
    marginRight: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  forceStopButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  forceStopText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});
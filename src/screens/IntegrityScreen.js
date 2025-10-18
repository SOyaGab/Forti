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
import { PieChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

export default function IntegrityScreen() {
  const [scanResults, setScanResults] = useState({
    totalFiles: 15420,
    scannedFiles: 15420,
    duplicates: 247,
    corrupted: 12,
    suspicious: 8,
    clean: 15153,
    scanProgress: 100,
    lastScan: '2024-01-15 14:30'
  });

  const [isScanning, setIsScanning] = useState(false);
  const [scanHistory, setScanHistory] = useState([
    {
      id: 1,
      date: '2024-01-15 14:30',
      issues: 267,
      duplicates: 247,
      corrupted: 12,
      suspicious: 8,
      status: 'completed'
    },
    {
      id: 2,
      date: '2024-01-14 09:15',
      issues: 189,
      duplicates: 156,
      corrupted: 18,
      suspicious: 15,
      status: 'completed'
    },
    {
      id: 3,
      date: '2024-01-13 16:45',
      issues: 312,
      duplicates: 298,
      corrupted: 8,
      suspicious: 6,
      status: 'completed'
    }
  ]);

  const [duplicateFiles, setDuplicateFiles] = useState([
    {
      id: 1,
      name: 'IMG_001.jpg',
      size: '2.4 MB',
      path: '/DCIM/Camera/',
      copies: 3,
      date: '2024-01-10'
    },
    {
      id: 2,
      name: 'document.pdf',
      size: '1.2 MB',
      path: '/Documents/',
      copies: 2,
      date: '2024-01-08'
    },
    {
      id: 3,
      name: 'video.mp4',
      size: '45.6 MB',
      path: '/Movies/',
      copies: 2,
      date: '2024-01-05'
    }
  ]);

  const handleStartScan = () => {
    setIsScanning(true);
    setScanResults(prev => ({ ...prev, scanProgress: 0 }));
    
    // Simulate scanning process
    let progress = 0;
    const scanInterval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        setIsScanning(false);
        clearInterval(scanInterval);
        
        // Generate new scan results
        const newResults = {
          totalFiles: Math.floor(Math.random() * 20000) + 10000,
          scannedFiles: Math.floor(Math.random() * 20000) + 10000,
          duplicates: Math.floor(Math.random() * 500) + 100,
          corrupted: Math.floor(Math.random() * 50) + 5,
          suspicious: Math.floor(Math.random() * 30) + 3,
          clean: 0, // Will be calculated
          scanProgress: 100,
          lastScan: new Date().toLocaleString()
        };
        
        newResults.clean = newResults.scannedFiles - newResults.duplicates - newResults.corrupted - newResults.suspicious;
        
        setScanResults(newResults);
        
        // Add to scan history
        const newScan = {
          id: Date.now(),
          date: new Date().toLocaleString(),
          issues: newResults.duplicates + newResults.corrupted + newResults.suspicious,
          duplicates: newResults.duplicates,
          corrupted: newResults.corrupted,
          suspicious: newResults.suspicious,
          status: 'completed'
        };
        
        setScanHistory(prev => [newScan, ...prev]);
        
        Alert.alert(
          'Scan Complete!',
          `Found ${newResults.duplicates + newResults.corrupted + newResults.suspicious} issues:\n\n• ${newResults.duplicates} duplicates\n• ${newResults.corrupted} corrupted files\n• ${newResults.suspicious} suspicious files`
        );
      } else {
        setScanResults(prev => ({ ...prev, scanProgress: Math.min(progress, 99) }));
      }
    }, 200);
  };

  const handleCleanDuplicates = () => {
    Alert.alert(
      'Clean Duplicates',
      `This will remove ${scanResults.duplicates} duplicate files and free up storage space.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clean', 
          onPress: () => {
            setScanResults(prev => ({ ...prev, duplicates: 0 }));
            setDuplicateFiles([]);
            Alert.alert('Success', 'Duplicate files cleaned successfully!');
          }
        }
      ]
    );
  };

  const handleCleanCorrupted = () => {
    Alert.alert(
      'Clean Corrupted Files',
      `This will remove ${scanResults.corrupted} corrupted files.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clean', 
          onPress: () => {
            setScanResults(prev => ({ ...prev, corrupted: 0 }));
            Alert.alert('Success', 'Corrupted files cleaned successfully!');
          }
        }
      ]
    );
  };

  const renderDuplicateItem = ({ item }) => (
    <View style={styles.duplicateItem}>
      <View style={styles.duplicateInfo}>
        <Text style={styles.duplicateName}>{item.name}</Text>
        <Text style={styles.duplicateMeta}>
          {item.size} • {item.copies} copies • {item.date}
        </Text>
        <Text style={styles.duplicatePath}>{item.path}</Text>
      </View>
      <TouchableOpacity style={styles.removeButton}>
        <Text style={styles.removeButtonText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  const renderScanHistoryItem = ({ item }) => (
    <View style={styles.historyItem}>
      <View style={styles.historyInfo}>
        <Text style={styles.historyDate}>{item.date}</Text>
        <Text style={styles.historyIssues}>
          {item.issues} issues found
        </Text>
      </View>
      <View style={styles.historyDetails}>
        <Text style={styles.historyDetail}>📄 {item.duplicates} duplicates</Text>
        <Text style={styles.historyDetail}>⚠️ {item.corrupted} corrupted</Text>
        <Text style={styles.historyDetail}>🔍 {item.suspicious} suspicious</Text>
      </View>
    </View>
  );

  const integrityData = [
    {
      name: 'Clean',
      population: scanResults.clean,
      color: '#10B981',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Duplicates',
      population: scanResults.duplicates,
      color: '#F59E0B',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Corrupted',
      population: scanResults.corrupted,
      color: '#EF4444',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Suspicious',
      population: scanResults.suspicious,
      color: '#8B5CF6',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
  ].filter(item => item.population > 0);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Integrity Monitor</Text>
        <Text style={styles.headerSubtitle}>Scan and secure your files</Text>
      </View>

      <View style={styles.content}>
        {/* Scan Button */}
        <TouchableOpacity 
          style={[styles.scanButton, isScanning && styles.scanButtonDisabled]}
          onPress={handleStartScan}
          disabled={isScanning}
        >
          <Text style={styles.scanButtonText}>
            {isScanning ? `🔍 Scanning... ${Math.floor(scanResults.scanProgress)}%` : '🔍 Start Integrity Scan'}
          </Text>
          <Text style={styles.scanButtonSubtext}>
            {isScanning ? 'Analyzing files for issues' : 'Check for duplicates, corruption, and threats'}
          </Text>
        </TouchableOpacity>

        {/* Scan Progress */}
        {isScanning && (
          <View style={styles.progressCard}>
            <Text style={styles.progressTitle}>Scanning Progress</Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${scanResults.scanProgress}%` }
                ]} 
              />
            </View>
            <Text style={styles.progressText}>
              {scanResults.scannedFiles} files scanned
            </Text>
          </View>
        )}

        {/* Scan Results Overview */}
        <View style={styles.resultsCard}>
          <Text style={styles.resultsTitle}>Latest Scan Results</Text>
          <View style={styles.resultsStats}>
            <View style={styles.resultStat}>
              <Text style={styles.resultValue}>{scanResults.totalFiles.toLocaleString()}</Text>
              <Text style={styles.resultLabel}>Total Files</Text>
            </View>
            <View style={styles.resultStat}>
              <Text style={[styles.resultValue, { color: '#10B981' }]}>{scanResults.clean.toLocaleString()}</Text>
              <Text style={styles.resultLabel}>Clean</Text>
            </View>
            <View style={styles.resultStat}>
              <Text style={[styles.resultValue, { color: '#F59E0B' }]}>{scanResults.duplicates}</Text>
              <Text style={styles.resultLabel}>Duplicates</Text>
            </View>
            <View style={styles.resultStat}>
              <Text style={[styles.resultValue, { color: '#EF4444' }]}>{scanResults.corrupted + scanResults.suspicious}</Text>
              <Text style={styles.resultLabel}>Issues</Text>
            </View>
          </View>
        </View>

        {/* Integrity Chart */}
        {integrityData.length > 0 && (
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>File Integrity Distribution</Text>
            <PieChart
              data={integrityData}
              width={screenWidth - 60}
              height={220}
              chartConfig={{
                color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              }}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              center={[10, 10]}
              absolute
            />
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.cleanButton]}
            onPress={handleCleanDuplicates}
          >
            <Text style={styles.actionButtonText}>🧹 Clean Duplicates</Text>
            <Text style={styles.actionButtonSubtext}>{scanResults.duplicates} files</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.actionButton, styles.repairButton]}
            onPress={handleCleanCorrupted}
          >
            <Text style={styles.actionButtonText}>🔧 Repair Files</Text>
            <Text style={styles.actionButtonSubtext}>{scanResults.corrupted} files</Text>
          </TouchableOpacity>
        </View>

        {/* Duplicate Files */}
        {duplicateFiles.length > 0 && (
          <View style={styles.duplicatesCard}>
            <Text style={styles.duplicatesTitle}>Duplicate Files Found</Text>
            <FlatList
              data={duplicateFiles}
              renderItem={renderDuplicateItem}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
            />
          </View>
        )}

        {/* Scan History */}
        <View style={styles.historyCard}>
          <Text style={styles.historyTitle}>Scan History</Text>
          <FlatList
            data={scanHistory}
            renderItem={renderScanHistoryItem}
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
  scanButton: {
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
  scanButtonDisabled: {
    opacity: 0.7,
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  scanButtonSubtext: {
    color: '#93C5FD',
    fontSize: 12,
  },
  progressCard: {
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
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1E3A8A',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#6B7280',
  },
  resultsCard: {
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
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  resultsStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  resultStat: {
    alignItems: 'center',
  },
  resultValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 4,
  },
  resultLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  chartCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  cleanButton: {
    backgroundColor: '#F59E0B',
  },
  repairButton: {
    backgroundColor: '#EF4444',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  actionButtonSubtext: {
    color: '#fff',
    fontSize: 10,
    opacity: 0.8,
  },
  duplicatesCard: {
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
  duplicatesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  duplicateItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  duplicateInfo: {
    flex: 1,
  },
  duplicateName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  duplicateMeta: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  duplicatePath: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  removeButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  historyCard: {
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
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  historyItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  historyInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  historyDate: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  historyIssues: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '600',
  },
  historyDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  historyDetail: {
    fontSize: 10,
    color: '#6B7280',
  },
});
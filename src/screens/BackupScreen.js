import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  FlatList,
  Alert,
  Modal,
  TextInput
} from 'react-native';

export default function BackupScreen() {
  const [backups, setBackups] = useState([
    {
      id: 1,
      name: 'Full System Backup',
      date: '2024-01-15',
      size: '2.4 GB',
      type: 'full',
      encrypted: true,
      files: 1247
    },
    {
      id: 2,
      name: 'Photos Backup',
      date: '2024-01-14',
      size: '856 MB',
      type: 'photos',
      encrypted: false,
      files: 342
    },
    {
      id: 3,
      name: 'Documents Backup',
      date: '2024-01-13',
      size: '125 MB',
      type: 'documents',
      encrypted: true,
      files: 89
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [backupName, setBackupName] = useState('');
  const [backupType, setBackupType] = useState('full');
  const [encryptBackup, setEncryptBackup] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateBackup = async () => {
    if (!backupName.trim()) {
      Alert.alert('Error', 'Please enter a backup name');
      return;
    }

    setIsCreating(true);
    
    // Simulate backup creation process
    setTimeout(() => {
      const newBackup = {
        id: Date.now(),
        name: backupName,
        date: new Date().toISOString().split('T')[0],
        size: backupType === 'full' ? '2.1 GB' : '450 MB',
        type: backupType,
        encrypted: encryptBackup,
        files: backupType === 'full' ? Math.floor(Math.random() * 1000) + 800 : Math.floor(Math.random() * 200) + 100
      };

      setBackups(prev => [newBackup, ...prev]);
      setShowCreateModal(false);
      setBackupName('');
      setIsCreating(false);
      
      Alert.alert(
        'Success!', 
        `Backup "${backupName}" created successfully.\n\nSize: ${newBackup.size}\nFiles: ${newBackup.files}\nEncrypted: ${encryptBackup ? 'Yes' : 'No'}`
      );
    }, 3000);
  };

  const handleRestoreBackup = (backup) => {
    Alert.alert(
      'Restore Backup',
      `Are you sure you want to restore "${backup.name}"?\n\nThis will replace your current data.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Restore', 
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Restore Complete!', 
              `Backup "${backup.name}" has been restored successfully.\n\nRestored ${backup.files} files.`
            );
          }
        }
      ]
    );
  };

  const handleDeleteBackup = (backup) => {
    Alert.alert(
      'Delete Backup',
      `Are you sure you want to delete "${backup.name}"?\n\nThis action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            setBackups(prev => prev.filter(b => b.id !== backup.id));
            Alert.alert('Deleted', `Backup "${backup.name}" has been deleted.`);
          }
        }
      ]
    );
  };

  const getBackupTypeIcon = (type) => {
    switch (type) {
      case 'full': return '📱';
      case 'photos': return '📸';
      case 'documents': return '📄';
      default: return '💾';
    }
  };

  const renderBackupItem = ({ item }) => (
    <View style={styles.backupItem}>
      <View style={styles.backupInfo}>
        <View style={styles.backupHeader}>
          <Text style={styles.backupIcon}>{getBackupTypeIcon(item.type)}</Text>
          <View style={styles.backupDetails}>
            <Text style={styles.backupName}>{item.name}</Text>
            <Text style={styles.backupMeta}>
              {item.date} • {item.size} • {item.files} files
              {item.encrypted && ' • 🔒 Encrypted'}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.backupActions}>
        <TouchableOpacity 
          style={styles.restoreButton}
          onPress={() => handleRestoreBackup(item)}
        >
          <Text style={styles.restoreButtonText}>Restore</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={() => handleDeleteBackup(item)}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Backup Center</Text>
        <Text style={styles.headerSubtitle}>Create and manage device backups</Text>
      </View>

      <View style={styles.content}>
        {/* Create Backup Button */}
        <TouchableOpacity 
          style={styles.createButton}
          onPress={() => setShowCreateModal(true)}
        >
          <Text style={styles.createButtonText}>➕ Create New Backup</Text>
          <Text style={styles.createButtonSubtext}>Backup your files and settings</Text>
        </TouchableOpacity>

        {/* Storage Info */}
        <View style={styles.storageCard}>
          <Text style={styles.storageTitle}>Storage Overview</Text>
          <View style={styles.storageStats}>
            <View style={styles.storageStat}>
              <Text style={styles.storageLabel}>Total Backups</Text>
              <Text style={styles.storageValue}>{backups.length}</Text>
            </View>
            <View style={styles.storageStat}>
              <Text style={styles.storageLabel}>Total Size</Text>
              <Text style={styles.storageValue}>
                {backups.reduce((total, backup) => {
                  const size = parseFloat(backup.size);
                  return total + (backup.size.includes('GB') ? size : size / 1024);
                }, 0).toFixed(1)} GB
              </Text>
            </View>
            <View style={styles.storageStat}>
              <Text style={styles.storageLabel}>Encrypted</Text>
              <Text style={styles.storageValue}>
                {backups.filter(b => b.encrypted).length}
              </Text>
            </View>
          </View>
        </View>

        {/* Backups List */}
        <View style={styles.backupsCard}>
          <Text style={styles.backupsTitle}>Your Backups</Text>
          <FlatList
            data={backups}
            renderItem={renderBackupItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
        </View>
      </View>

      {/* Create Backup Modal */}
      <Modal
        visible={showCreateModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Create New Backup</Text>
            <TouchableOpacity onPress={() => setShowCreateModal(false)}>
              <Text style={styles.modalClose}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Backup Name</Text>
              <TextInput
                style={styles.textInput}
                value={backupName}
                onChangeText={setBackupName}
                placeholder="Enter backup name"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Backup Type</Text>
              <View style={styles.typeOptions}>
                <TouchableOpacity 
                  style={[styles.typeOption, backupType === 'full' && styles.typeOptionSelected]}
                  onPress={() => setBackupType('full')}
                >
                  <Text style={styles.typeOptionIcon}>📱</Text>
                  <Text style={[styles.typeOptionText, backupType === 'full' && styles.typeOptionTextSelected]}>
                    Full System
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.typeOption, backupType === 'photos' && styles.typeOptionSelected]}
                  onPress={() => setBackupType('photos')}
                >
                  <Text style={styles.typeOptionIcon}>📸</Text>
                  <Text style={[styles.typeOptionText, backupType === 'photos' && styles.typeOptionTextSelected]}>
                    Photos Only
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.typeOption, backupType === 'documents' && styles.typeOptionSelected]}
                  onPress={() => setBackupType('documents')}
                >
                  <Text style={styles.typeOptionIcon}>📄</Text>
                  <Text style={[styles.typeOptionText, backupType === 'documents' && styles.typeOptionTextSelected]}>
                    Documents
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity 
              style={[styles.checkboxOption, encryptBackup && styles.checkboxOptionSelected]}
              onPress={() => setEncryptBackup(!encryptBackup)}
            >
              <Text style={styles.checkboxIcon}>{encryptBackup ? '☑️' : '☐'}</Text>
              <View style={styles.checkboxText}>
                <Text style={styles.checkboxTitle}>Encrypt Backup</Text>
                <Text style={styles.checkboxSubtitle}>Add password protection</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.createModalButton, isCreating && styles.createModalButtonDisabled]}
              onPress={handleCreateBackup}
              disabled={isCreating}
            >
              <Text style={styles.createModalButtonText}>
                {isCreating ? 'Creating Backup...' : 'Create Backup'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  createButton: {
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
  createButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  createButtonSubtext: {
    color: '#93C5FD',
    fontSize: 12,
  },
  storageCard: {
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
  storageTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  storageStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  storageStat: {
    alignItems: 'center',
  },
  storageLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  storageValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },
  backupsCard: {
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
  backupsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  backupItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingVertical: 16,
  },
  backupInfo: {
    marginBottom: 12,
  },
  backupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backupIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  backupDetails: {
    flex: 1,
  },
  backupName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  backupMeta: {
    fontSize: 12,
    color: '#6B7280',
  },
  backupActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  restoreButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
  },
  restoreButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#1E3A8A',
    paddingTop: 48,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  modalClose: {
    fontSize: 24,
    color: '#fff',
  },
  modalContent: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  typeOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  typeOption: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  typeOptionSelected: {
    borderColor: '#1E3A8A',
    backgroundColor: '#EBF4FF',
  },
  typeOptionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  typeOptionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textAlign: 'center',
  },
  typeOptionTextSelected: {
    color: '#1E3A8A',
  },
  checkboxOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  checkboxOptionSelected: {
    borderColor: '#1E3A8A',
    backgroundColor: '#EBF4FF',
  },
  checkboxIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  checkboxText: {
    flex: 1,
  },
  checkboxTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  checkboxSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  createModalButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  createModalButtonDisabled: {
    opacity: 0.6,
  },
  createModalButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
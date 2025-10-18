import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  FlatList,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

export default function AssistantScreen() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your FortiMorph AI Assistant. How can I help you optimize your device today?",
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [quickActions] = useState([
    { id: 1, title: 'Optimize Device', command: 'optimize my device performance' },
    { id: 2, title: 'Check Storage', command: 'check my storage usage' },
    { id: 3, title: 'Scan Files', command: 'scan for duplicate files' },
    { id: 4, title: 'Backup Data', command: 'help me backup my data' },
    { id: 5, title: 'Battery Tips', command: 'give me battery saving tips' },
    { id: 6, title: 'Security Check', command: 'perform security scan' }
  ]);

  const scrollViewRef = useRef(null);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const assistantMessage = generateAIResponse(inputText);
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleQuickAction = (command) => {
    setInputText(command);
    handleSendMessage();
  };

  const generateAIResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('optimize') || input.includes('performance')) {
      return {
        id: Date.now(),
        text: "I'll help you optimize your device! Based on your current usage, I recommend:\n\n• Close 5 background apps (Chrome, Instagram, Spotify)\n• Clear 180MB of cache data\n• Free up 250MB of RAM\n\nWould you like me to run the optimization now?",
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { title: 'Run Optimization', action: 'optimize' },
          { title: 'View Details', action: 'details' }
        ]
      };
    }
    
    if (input.includes('storage') || input.includes('space')) {
      return {
        id: Date.now(),
        text: "Your storage analysis shows:\n\n📱 Total Storage: 128 GB\n📊 Used: 64 GB (50%)\n📁 Apps: 32 GB\n📸 Photos: 18 GB\n📄 Documents: 8 GB\n🗑️ Cache: 6 GB\n\nI found 2.4 GB of files that can be safely deleted. Would you like me to clean them up?",
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { title: 'Clean Storage', action: 'clean' },
          { title: 'View Files', action: 'files' }
        ]
      };
    }
    
    if (input.includes('scan') || input.includes('duplicate')) {
      return {
        id: Date.now(),
        text: "I've analyzed your files and found:\n\n🔍 Scan Results:\n• 247 duplicate files (2.1 GB)\n• 12 corrupted files (45 MB)\n• 8 suspicious files (23 MB)\n\nThese issues are affecting your device performance. Should I clean them up for you?",
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { title: 'Clean Issues', action: 'clean' },
          { title: 'View Details', action: 'details' }
        ]
      };
    }
    
    if (input.includes('backup') || input.includes('back up')) {
      return {
        id: Date.now(),
        text: "I can help you create a backup! You have 3 existing backups:\n\n💾 Full System Backup (2.4 GB)\n📸 Photos Backup (856 MB)\n📄 Documents Backup (125 MB)\n\nWould you like to create a new backup or restore from an existing one?",
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { title: 'Create Backup', action: 'backup' },
          { title: 'Restore', action: 'restore' }
        ]
      };
    }
    
    if (input.includes('battery') || input.includes('power')) {
      return {
        id: Date.now(),
        text: "Here are my top battery optimization tips:\n\n🔋 Current Status: 85% (Charging)\n⚡ Temperature: 28°C\n\n💡 Tips to extend battery life:\n• Reduce screen brightness\n• Close unused apps\n• Enable battery saver mode\n• Turn off location services for unused apps\n\nYour battery health is excellent!",
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { title: 'Enable Battery Saver', action: 'battery_saver' },
          { title: 'View Battery Usage', action: 'battery_usage' }
        ]
      };
    }
    
    if (input.includes('security') || input.includes('threat')) {
      return {
        id: Date.now(),
        text: "Security scan completed! ✅\n\n🛡️ Device Status: Secure\n🔒 No malware detected\n🔐 All apps are from trusted sources\n📱 System is up to date\n\nYour device is protected! I recommend running weekly security scans to maintain optimal security.",
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { title: 'Schedule Weekly Scans', action: 'schedule' },
          { title: 'View Security Report', action: 'report' }
        ]
      };
    }
    
    // Default response
    return {
      id: Date.now(),
      text: "I understand you're asking about: \"" + userInput + "\"\n\nI'm here to help with device optimization, storage management, file integrity, and security. Try asking me to:\n\n• Optimize your device performance\n• Check storage usage\n• Scan for duplicate files\n• Help with backups\n• Provide battery tips\n• Perform security checks",
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString()
    };
  };

  const handleActionPress = (action) => {
    switch (action) {
      case 'optimize':
        Alert.alert('Optimization Started', 'Your device is being optimized. This may take a few moments.');
        break;
      case 'clean':
        Alert.alert('Cleaning Started', 'Cleaning up files and freeing storage space...');
        break;
      case 'backup':
        Alert.alert('Backup Created', 'Your backup has been created successfully!');
        break;
      case 'battery_saver':
        Alert.alert('Battery Saver', 'Battery saver mode has been enabled.');
        break;
      default:
        Alert.alert('Action', `${action} action executed successfully!`);
    }
  };

  const renderMessage = ({ item }) => (
    <View style={[
      styles.messageContainer,
      item.sender === 'user' ? styles.userMessage : styles.assistantMessage
    ]}>
      <View style={[
        styles.messageBubble,
        item.sender === 'user' ? styles.userBubble : styles.assistantBubble
      ]}>
        <Text style={[
          styles.messageText,
          item.sender === 'user' ? styles.userMessageText : styles.assistantMessageText
        ]}>
          {item.text}
        </Text>
        {item.actions && (
          <View style={styles.actionButtons}>
            {item.actions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={styles.actionButton}
                onPress={() => handleActionPress(action.action)}
              >
                <Text style={styles.actionButtonText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        <Text style={[
          styles.timestamp,
          item.sender === 'user' ? styles.userTimestamp : styles.assistantTimestamp
        ]}>
          {item.timestamp}
        </Text>
      </View>
    </View>
  );

  const renderQuickAction = ({ item }) => (
    <TouchableOpacity 
      style={styles.quickActionButton}
      onPress={() => handleQuickAction(item.command)}
    >
      <Text style={styles.quickActionText}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Assistant</Text>
        <Text style={styles.headerSubtitle}>Your intelligent device helper</Text>
      </View>

      {/* Chat Messages */}
      <FlatList
        ref={scrollViewRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id.toString()}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Typing Indicator */}
      {isTyping && (
        <View style={styles.typingContainer}>
          <Text style={styles.typingText}>Assistant is typing...</Text>
        </View>
      )}

      {/* Quick Actions */}
      <View style={styles.quickActionsContainer}>
        <Text style={styles.quickActionsTitle}>Quick Actions</Text>
        <FlatList
          data={quickActions}
          renderItem={renderQuickAction}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickActionsContent}
        />
      </View>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Ask me anything about your device..."
          placeholderTextColor="#9CA3AF"
          multiline
          maxLength={500}
        />
        <TouchableOpacity 
          style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
          onPress={handleSendMessage}
          disabled={!inputText.trim()}
        >
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
  },
  messageContainer: {
    marginBottom: 16,
  },
  userMessage: {
    alignItems: 'flex-end',
  },
  assistantMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '85%',
    padding: 16,
    borderRadius: 20,
  },
  userBubble: {
    backgroundColor: '#1E3A8A',
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userMessageText: {
    color: '#fff',
  },
  assistantMessageText: {
    color: '#1F2937',
  },
  actionButtons: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actionButton: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  timestamp: {
    fontSize: 10,
    marginTop: 8,
    opacity: 0.7,
  },
  userTimestamp: {
    color: '#fff',
  },
  assistantTimestamp: {
    color: '#6B7280',
  },
  typingContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  typingText: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
  },
  quickActionsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  quickActionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  quickActionsContent: {
    paddingRight: 16,
  },
  quickActionButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  quickActionText: {
    fontSize: 12,
    color: '#1E3A8A',
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    maxHeight: 100,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sendButton: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  sendButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
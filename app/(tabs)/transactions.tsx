import React from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const transactions = [
  { id: '1', title: 'Salary', amount: 3500, type: 'income', date: '2024-01-15' },
  { id: '2', title: 'Freelance Project', amount: 1750, type: 'income', date: '2024-01-10' },
  { id: '3', title: 'Groceries', amount: -450, type: 'expense', date: '2024-01-14' },
  { id: '4', title: 'Rent', amount: -1200, type: 'expense', date: '2024-01-01' },
  { id: '5', title: 'Utilities', amount: -280, type: 'expense', date: '2024-01-05' },
  { id: '6', title: 'Coffee Shop', amount: -25, type: 'expense', date: '2024-01-12' },
  { id: '7', title: 'Investment Return', amount: 500, type: 'income', date: '2024-01-08' },
];

export default function TransactionsScreen() {
  const renderTransaction = ({ item }: { item: any }) => (
    <View style={styles.transactionItem}>
      <View style={styles.transactionLeft}>
        <Text style={styles.transactionTitle}>{item.title}</Text>
        <Text style={styles.transactionDate}>{item.date}</Text>
      </View>
      <Text style={[
        styles.transactionAmount,
        item.type === 'income' ? styles.income : styles.expense
      ]}>
        {item.type === 'income' ? '+' : ''}${Math.abs(item.amount).toFixed(2)}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transactions</Text>
      </View>
      
      <FlatList
        data={transactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1D3D47',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  list: {
    flex: 1,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1D3D47',
    backgroundColor: '#1A2A3A',
  },
  transactionLeft: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.6,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  income: {
    color: '#4CAF50',
  },
  expense: {
    color: '#F44336',
  },
});

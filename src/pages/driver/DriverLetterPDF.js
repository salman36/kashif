import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    padding: 40,
  },
  header: {
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#000000',
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  reference: {
    fontSize: 12,
    textAlign: 'right',
    marginBottom: 5,
  },
  date: {
    fontSize: 12,
    textAlign: 'right',
    marginBottom: 20,
  },
  content: {
    fontSize: 14,
    lineHeight: 1.5,
    marginBottom: 20,
  },
  footer: {
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: '#000000',
    paddingTop: 10,
    fontSize: 12,
  },
});

const DriverLetterPDF = ({ letter }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.reference}>Ref: {letter.referenceNumber}</Text>
        <Text style={styles.date}>Date: {new Date(letter.date).toLocaleDateString()}</Text>
        <Text style={styles.title}>{letter.title}</Text>
      </View>
      
      <View style={styles.content}>
        <Text>{letter.content}</Text>
      </View>
      
      <View style={styles.footer}>
        <Text>Authorized Signature</Text>
        <Text>_________________________</Text>
        <Text>Company Name</Text>
      </View>
    </Page>
  </Document>
);

export default DriverLetterPDF;
// components/PassengerPDF.js
import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    padding: 40,
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold'
  },
  section: {
    marginBottom: 10,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 5
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 20
  }
});

const PassengerPDF = ({ passenger }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.header}>Passenger Details</Text>
      
      {passenger.image_base64 && (
        <Image src={passenger.image_base64} style={styles.image} />
      )}
      
      <View style={styles.section}>
        <Text style={styles.label}>Personal Information</Text>
        <Text>First Name: {passenger.first_name}</Text>
        <Text>Full Name: {passenger.full_name}</Text>
        <Text>Nationality: {passenger.nationality}</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.label}>Identification</Text>
        <Text>ID Type: {passenger.id_type}</Text>
        <Text>ID Number: {passenger.id_number}</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.label}>Date: {passenger.date}</Text>
      </View>
    </Page>
  </Document>
);

export default PassengerPDF;
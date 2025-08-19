// src/utils/pdfGenerator.js
import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';

export const generatePDF = async (passengerData) => {
    // Create PDF
    const doc = new jsPDF();
    
    // Generate QR Code
    const qrData = JSON.stringify({
        id: passengerData.id,
        name: passengerData.first_name,
        passport: passengerData.passport_number,
        date: passengerData.date
    });
    
    const qrCodeUrl = await QRCode.toDataURL(qrData);
    
    // Add QR Code to PDF
    doc.addImage(qrCodeUrl, 'PNG', 85, 10, 40, 40);
    
    // Add passenger data
    doc.setFontSize(12);
    doc.text(`Passenger Information`, 10, 60);
    doc.text(`Date: ${passengerData.date}`, 10, 70);
    doc.text(`Name: ${passengerData.first_name} ${passengerData.last_name || ''}`, 10, 80);
    doc.text(`Passport: ${passengerData.passport_number || 'N/A'}`, 10, 90);
    doc.text(`Akama: ${passengerData.akama_number || 'N/A'}`, 10, 100);
    doc.text(`Visa: ${passengerData.visa_number || 'N/A'}`, 10, 110);
    doc.text(`Nationality: ${passengerData.nationality}`, 10, 120);
    
    if (passengerData.other_details) {
        doc.text(`Other Details: ${passengerData.other_details}`, 10, 130);
    }
    
    // Save the PDF
    doc.save(`passenger_${passengerData.id}.pdf`);
    
    // Return PDF data if needed
    return doc.output('blob');
};
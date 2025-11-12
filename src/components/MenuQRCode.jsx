import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const MenuQRCode = () => {
  const qrCodeRef = useRef(null);

  const downloadPDF = async () => {
    const qrCodeElement = qrCodeRef.current;
    if (!qrCodeElement) return;

    try {
      // Create canvas from only the QR code element
      const canvas = await html2canvas(qrCodeElement, {
        scale: 3,
        backgroundColor: '#ffffff', // white background
        logging: false,
      });

      // Convert canvas to image
      const imgData = canvas.toDataURL('image/png');

      // Create PDF (A4 size)
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      // Calculate dimensions to fit the QR code nicely (make it large but centered)
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const maxWidth = pdfWidth - 40; // 20mm margin on each side
      const maxHeight = pdfHeight - 40;
      const ratio = Math.min(maxWidth / imgWidth, maxHeight / imgHeight);
      const imgWidthFinal = imgWidth * ratio;
      const imgHeightFinal = imgHeight * ratio;
      
      // Center the QR code on the page
      const xOffset = (pdfWidth - imgWidthFinal) / 2;
      const yOffset = (pdfHeight - imgHeightFinal) / 2;

      pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidthFinal, imgHeightFinal);
      pdf.save('MADO-SOMALIA-Menu-QR-Code.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to MADO SOMALIA
          </h1>
          <p className="text-gray-600 text-lg">
            We're delighted to have you here!
          </p>
        </div>
        
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6 mt-6">
          📱 Scan to View Our Digital Menu
        </h2>
        
        <div className="flex justify-center mb-6" ref={qrCodeRef}>
          <QRCodeSVG
            value="https://mado-blush.vercel.app/"
            size={256}
            level="H"
            includeMargin={true}
          />
        </div>
        
        <p className="text-sm text-gray-600 text-center mb-6">
          This QR code never expires — always access our menu online.
        </p>

        <div className="flex justify-center mt-6">
          <button
            onClick={downloadPDF}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-colors duration-200 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download PDF for Printing
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuQRCode;


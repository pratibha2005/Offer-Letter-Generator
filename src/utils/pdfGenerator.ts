import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { OfferLetterData } from '../types/offerLetter';
import { formatDateForFilename } from './dateFormatter';

export const generatePDF = async (data: OfferLetterData): Promise<void> => {
  const element = document.getElementById('offer-letter-preview');
  if (!element) {
    throw new Error('Preview element not found');
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#ffffff',
    logging: false,
  });

  const imgWidth = 210;
  const pageHeight = 297;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  let heightLeft = imgHeight;

  const pdf = new jsPDF('p', 'mm', 'a4');
  let position = 0;

  const imgData = canvas.toDataURL('image/png');
  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  const candidateName = data.candidate_name.replace(/\s+/g, '_');
  const companyName = data.company_name.replace(/\s+/g, '_');
  const dateStr = formatDateForFilename(new Date());
  const filename = `OFFER_${candidateName}_${companyName}_${dateStr}.pdf`;

  pdf.save(filename);
};

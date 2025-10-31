import React, { useState, useEffect } from 'react';
import { FileText, AlertCircle } from 'lucide-react';
import { OfferLetterForm } from './components/OfferLetterForm';
import { OfferLetterPreview } from './components/OfferLetterPreview';
import { OfferLetterFormData } from './types/offerLetter';
import { generatePDF } from './utils/pdfGenerator';
import { saveDraft, loadDraft } from './utils/storage';
import { supabase } from './lib/supabase';

function App() {
  const [showPreview, setShowPreview] = useState(false);
  const [notification, setNotification] = useState<string>('');
  const [formData, setFormData] = useState<OfferLetterFormData>({
    candidate_name: '',
    designation: '',
    department: '',
    start_date: '',
    reporting_manager: '',
    location: '',
    salary: '',
    salary_breakup: '',
    offer_expiry: '',
    employee_id: '',
    notes: '',
    company_name: '',
    company_address: '',
    company_logo_url: '',
    signatory_name: '',
    signatory_designation: '',
    signatory_signature_url: '',
    footer_text: '',
    language: 'en',
    template_id: 'formal',
  });

  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      setFormData(draft);
      showNotification('Draft loaded successfully');
    }
  }, []);

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleFormChange = (data: OfferLetterFormData) => {
    setFormData(data);
  };

  const handlePreview = () => {
    setShowPreview(true);
  };

  const handleDownload = async () => {
    try {
      setShowPreview(true);
      setTimeout(async () => {
        await generatePDF(formData);
        showNotification('PDF downloaded successfully!');

        try {
          await supabase.from('offer_letters').insert({
            candidate_name: formData.candidate_name,
            designation: formData.designation,
            department: formData.department || null,
            start_date: formData.start_date,
            reporting_manager: formData.reporting_manager,
            location: formData.location,
            salary: formData.salary,
            salary_breakup: formData.salary_breakup || null,
            offer_expiry: formData.offer_expiry,
            employee_id: formData.employee_id || null,
            notes: formData.notes || null,
            company_name: formData.company_name,
            company_address: formData.company_address,
            company_logo_url: formData.company_logo_url || null,
            signatory_name: formData.signatory_name,
            signatory_designation: formData.signatory_designation,
            signatory_signature_url: formData.signatory_signature_url || null,
            footer_text: formData.footer_text || null,
            language: formData.language,
            template_id: formData.template_id,
          });
        } catch (error) {
          console.error('Error saving to database:', error);
        }
      }, 100);
    } catch (error) {
      console.error('Error generating PDF:', error);
      showNotification('Error generating PDF. Please try again.');
    }
  };

  const handleSaveDraft = () => {
    saveDraft(formData);
    showNotification('Draft saved successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Offer Letter Generator</h1>
              <p className="text-sm text-gray-600 mt-1">
                Create professional offer letters with ease
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {notification && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-400 p-4 rounded-md shadow-sm animate-fade-in">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-green-600 mr-3" />
              <p className="text-sm font-medium text-green-800">{notification}</p>
            </div>
          </div>
        )}

        <OfferLetterForm
          formData={formData}
          onFormChange={handleFormChange}
          onPreview={handlePreview}
          onDownload={handleDownload}
          onSaveDraft={handleSaveDraft}
        />

        {showPreview && (
          <OfferLetterPreview data={formData} onClose={() => setShowPreview(false)} />
        )}
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-600">
            Professional offer letter generator with multiple templates and languages
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

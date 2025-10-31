export interface OfferLetterData {
  candidate_name: string;
  designation: string;
  department?: string;
  start_date: string;
  reporting_manager: string;
  location: string;
  salary: string;
  salary_breakup?: string;
  offer_expiry: string;
  employee_id?: string;
  notes?: string;
  company_name: string;
  company_address: string;
  company_logo_url?: string;
  signatory_name: string;
  signatory_designation: string;
  signatory_signature_url?: string;
  footer_text?: string;
  language: 'en' | 'hi';
  template_id: 'formal' | 'friendly';
}

export interface OfferLetterFormData extends OfferLetterData {
  company_logo?: File;
  signatory_signature?: File;
}

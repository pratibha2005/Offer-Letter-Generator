import React, { useState, useEffect } from 'react';
import { Upload, Save, Eye, Download } from 'lucide-react';
import { OfferLetterFormData } from '../types/offerLetter';

interface OfferLetterFormProps {
  formData: OfferLetterFormData;
  onFormChange: (data: OfferLetterFormData) => void;
  onPreview: () => void;
  onDownload: () => void;
  onSaveDraft: () => void;
}

export const OfferLetterForm: React.FC<OfferLetterFormProps> = ({
  formData,
  onFormChange,
  onPreview,
  onDownload,
  onSaveDraft,
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    onFormChange({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setErrors({ ...errors, [fieldName]: 'File size must be less than 2MB' });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        onFormChange({
          ...formData,
          [fieldName]: file,
          [`${fieldName}_url`]: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.candidate_name) newErrors.candidate_name = 'Required';
    if (!formData.designation) newErrors.designation = 'Required';
    if (!formData.start_date) newErrors.start_date = 'Required';
    if (!formData.reporting_manager) newErrors.reporting_manager = 'Required';
    if (!formData.location) newErrors.location = 'Required';
    if (!formData.salary) newErrors.salary = 'Required';
    if (!formData.offer_expiry) newErrors.offer_expiry = 'Required';
    if (!formData.company_name) newErrors.company_name = 'Required';
    if (!formData.company_address) newErrors.company_address = 'Required';
    if (!formData.signatory_name) newErrors.signatory_name = 'Required';
    if (!formData.signatory_designation) newErrors.signatory_designation = 'Required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePreview = () => {
    if (validateForm()) {
      onPreview();
    }
  };

  const handleDownload = () => {
    if (validateForm()) {
      onDownload();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Offer Letter Details</h2>
        <div className="flex gap-2">
          <select
            name="language"
            value={formData.language}
            onChange={handleInputChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>
          <select
            name="template_id"
            value={formData.template_id}
            onChange={handleInputChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="formal">Formal Template</option>
            <option value="friendly">Friendly Template</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Candidate Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="candidate_name"
            value={formData.candidate_name}
            onChange={handleInputChange}
            placeholder="e.g., Sushma Sharma"
            className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.candidate_name ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.candidate_name && (
            <p className="text-red-500 text-xs mt-1">{errors.candidate_name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Designation / Job Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleInputChange}
            placeholder="e.g., Frontend Developer"
            className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.designation ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.designation && (
            <p className="text-red-500 text-xs mt-1">{errors.designation}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
          <input
            type="text"
            name="department"
            value={formData.department || ''}
            onChange={handleInputChange}
            placeholder="e.g., Product"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="start_date"
            value={formData.start_date}
            onChange={handleInputChange}
            className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.start_date ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.start_date && (
            <p className="text-red-500 text-xs mt-1">{errors.start_date}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Reporting Manager <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="reporting_manager"
            value={formData.reporting_manager}
            onChange={handleInputChange}
            placeholder="e.g., Amit Verma"
            className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.reporting_manager ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.reporting_manager && (
            <p className="text-red-500 text-xs mt-1">{errors.reporting_manager}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location of Joining <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            placeholder="e.g., Gurugram, India"
            className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.location ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.location && (
            <p className="text-red-500 text-xs mt-1">{errors.location}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Salary / CTC <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="salary"
            value={formData.salary}
            onChange={handleInputChange}
            placeholder="e.g., ₹6,00,000 per annum"
            className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.salary ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.salary && <p className="text-red-500 text-xs mt-1">{errors.salary}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Offer Valid Until <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="offer_expiry"
            value={formData.offer_expiry}
            onChange={handleInputChange}
            className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.offer_expiry ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.offer_expiry && (
            <p className="text-red-500 text-xs mt-1">{errors.offer_expiry}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Employee ID</label>
          <input
            type="text"
            name="employee_id"
            value={formData.employee_id || ''}
            onChange={handleInputChange}
            placeholder="e.g., GRH-2025-091"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Salary Breakup (Optional)
        </label>
        <textarea
          name="salary_breakup"
          value={formData.salary_breakup || ''}
          onChange={handleInputChange}
          placeholder="e.g., CTC: ₹6,00,000 | Basic: ₹28,000 | HRA: ₹10,000"
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Notes / Special Conditions
        </label>
        <textarea
          name="notes"
          value={formData.notes || ''}
          onChange={handleInputChange}
          placeholder="e.g., This offer is contingent on background verification."
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
        />
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Company Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Company Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="company_name"
              value={formData.company_name}
              onChange={handleInputChange}
              placeholder="e.g., Greathire Pvt Ltd"
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.company_name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.company_name && (
              <p className="text-red-500 text-xs mt-1">{errors.company_name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Company Address <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="company_address"
              value={formData.company_address}
              onChange={handleInputChange}
              placeholder="e.g., Sector 10, Gurugram"
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.company_address ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.company_address && (
              <p className="text-red-500 text-xs mt-1">{errors.company_address}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Company Logo (Max 2MB)
            </label>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md cursor-pointer transition">
                <Upload className="w-4 h-4" />
                <span className="text-sm">Upload Logo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'company_logo')}
                  className="hidden"
                />
              </label>
              {formData.company_logo_url && (
                <img
                  src={formData.company_logo_url}
                  alt="Company Logo"
                  className="h-10 w-10 object-contain"
                />
              )}
            </div>
            {errors.company_logo && (
              <p className="text-red-500 text-xs mt-1">{errors.company_logo}</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Authorized Signatory</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Signatory Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="signatory_name"
              value={formData.signatory_name}
              onChange={handleInputChange}
              placeholder="e.g., Rajat Malhotra"
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.signatory_name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.signatory_name && (
              <p className="text-red-500 text-xs mt-1">{errors.signatory_name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Signatory Designation <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="signatory_designation"
              value={formData.signatory_designation}
              onChange={handleInputChange}
              placeholder="e.g., HR Head"
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.signatory_designation ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.signatory_designation && (
              <p className="text-red-500 text-xs mt-1">{errors.signatory_designation}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Digital Signature (Max 2MB)
            </label>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md cursor-pointer transition">
                <Upload className="w-4 h-4" />
                <span className="text-sm">Upload Signature</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'signatory_signature')}
                  className="hidden"
                />
              </label>
              {formData.signatory_signature_url && (
                <img
                  src={formData.signatory_signature_url}
                  alt="Signature"
                  className="h-10 w-20 object-contain"
                />
              )}
            </div>
            {errors.signatory_signature && (
              <p className="text-red-500 text-xs mt-1">{errors.signatory_signature}</p>
            )}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Footer Text</label>
        <textarea
          name="footer_text"
          value={formData.footer_text || ''}
          onChange={handleInputChange}
          placeholder="e.g., This is a computer generated document and does not require a physical signature."
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex flex-wrap gap-3 pt-4">
        <button
          onClick={onSaveDraft}
          className="flex items-center gap-2 px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md transition"
        >
          <Save className="w-4 h-4" />
          Save Draft
        </button>
        <button
          onClick={handlePreview}
          className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
        >
          <Eye className="w-4 h-4" />
          Preview
        </button>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </div>
    </div>
  );
};

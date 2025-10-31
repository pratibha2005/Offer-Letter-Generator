import React from 'react';
import { OfferLetterData } from '../types/offerLetter';
import { FormalTemplate } from './templates/FormalTemplate';
import { FriendlyTemplate } from './templates/FriendlyTemplate';
import { X } from 'lucide-react';

interface OfferLetterPreviewProps {
  data: OfferLetterData;
  onClose: () => void;
}

export const OfferLetterPreview: React.FC<OfferLetterPreviewProps> = ({ data, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-800">Offer Letter Preview</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-full transition"
            aria-label="Close preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto max-h-[calc(90vh-64px)] bg-gray-100 p-8">
          <div id="offer-letter-preview" className="shadow-lg">
            {data.template_id === 'formal' ? (
              <FormalTemplate data={data} />
            ) : (
              <FriendlyTemplate data={data} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

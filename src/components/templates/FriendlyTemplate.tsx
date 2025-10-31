import React from 'react';
import { OfferLetterData } from '../../types/offerLetter';
import { formatDate } from '../../utils/dateFormatter';
import { translations } from '../../utils/translations';

interface FriendlyTemplateProps {
  data: OfferLetterData;
}

export const FriendlyTemplate: React.FC<FriendlyTemplateProps> = ({ data }) => {
  const t = translations[data.language];

  return (
    <div className="bg-white p-12 max-w-4xl mx-auto" style={{ minHeight: '297mm' }}>
      <div className="relative">
        <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-500 to-blue-700"></div>
        <div className="pl-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              {data.company_logo_url && (
                <img
                  src={data.company_logo_url}
                  alt="Company Logo"
                  className="h-16 object-contain mb-4"
                />
              )}
              <h1 className="text-3xl font-bold text-gray-900">{data.company_name}</h1>
              <p className="text-sm text-gray-600 mt-2">{data.company_address}</p>
            </div>
            {data.employee_id && (
              <div className="bg-blue-50 px-4 py-2 rounded-lg">
                <p className="text-xs text-blue-600 font-medium">{t.employeeId}</p>
                <p className="font-bold text-blue-900">{data.employee_id}</p>
              </div>
            )}
          </div>

          <div className="mb-8">
            <p className="text-sm text-gray-500 mb-6">{formatDate(new Date())}</p>
            <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-4 px-6 rounded-lg">
              <h2 className="text-2xl font-bold text-center">{t.offerLetterTitle}</h2>
            </div>
          </div>

          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p className="text-lg">
              {t.dear} <strong className="text-blue-700">{data.candidate_name}</strong>,
            </p>

            <p className="text-base">
              {t.pleasedToOffer1} <strong className="text-blue-700">{data.designation}</strong>
              {data.department && (
                <>
                  {' '}
                  {t.inDepartment} <strong className="text-blue-700">{data.department}</strong>{' '}
                  {t.team}
                </>
              )}{' '}
              {t.pleasedToOffer2}{' '}
              <strong className="text-blue-700">{data.company_name}</strong>!
            </p>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-sm my-6">
              <h3 className="font-bold text-lg mb-4 text-blue-900">{t.positionDetails}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium">{t.designation}</p>
                    <p className="text-sm font-semibold text-gray-900">{data.designation}</p>
                  </div>
                </div>
                {data.department && (
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium">{t.department}</p>
                      <p className="text-sm font-semibold text-gray-900">{data.department}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium">{t.startDate}</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {formatDate(new Date(data.start_date))}
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium">{t.reportingManager}</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {data.reporting_manager}
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium">{t.location}</p>
                    <p className="text-sm font-semibold text-gray-900">{data.location}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium">{t.compensation}</p>
                    <p className="text-sm font-semibold text-gray-900">{data.salary}</p>
                  </div>
                </div>
              </div>
              {data.salary_breakup && (
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <p className="text-xs text-gray-600 font-medium mb-1">{t.salaryBreakup}</p>
                  <p className="text-sm text-gray-800">{data.salary_breakup}</p>
                </div>
              )}
            </div>

            <p>
              {t.offerValidUntil1}{' '}
              <strong className="text-blue-700">
                {formatDate(new Date(data.offer_expiry))}
              </strong>
              . {t.offerValidUntil2}
            </p>

            {data.notes && (
              <div className="bg-amber-50 border-l-4 border-amber-400 p-5 my-6 rounded-r-lg">
                <p className="font-bold text-amber-900 mb-2 flex items-center">
                  <span className="text-xl mr-2">ℹ️</span>
                  {t.importantNote}
                </p>
                <p className="text-sm text-amber-800">{data.notes}</p>
              </div>
            )}

            <p className="text-base">{t.lookingForward}</p>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500 my-4">
              <p className="font-semibold text-blue-900">{t.congratulations}</p>
            </div>
          </div>

          <div className="mt-12 pt-8">
            <p className="mb-8 text-gray-700">{t.sincerely}</p>
            {data.signatory_signature_url && (
              <img
                src={data.signatory_signature_url}
                alt="Signature"
                className="h-12 mb-2 object-contain"
              />
            )}
            <div className="inline-block">
              <p className="font-bold text-gray-900 text-lg">{data.signatory_name}</p>
              <p className="text-sm text-gray-600">{data.signatory_designation}</p>
              <p className="text-sm text-blue-600 font-medium">{data.company_name}</p>
            </div>
          </div>

          {data.footer_text && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">{data.footer_text}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

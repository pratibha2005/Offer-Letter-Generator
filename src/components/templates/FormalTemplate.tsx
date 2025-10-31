// import React from 'react';
// import { OfferLetterData } from '../../types/offerLetter';
// import { formatDate } from '../../utils/dateFormatter';
// import { translations } from '../../utils/translations';

// interface FormalTemplateProps {
//   data: OfferLetterData;
// }

// export const FormalTemplate: React.FC<FormalTemplateProps> = ({ data }) => {
//   const t = translations[data.language];

//   return (
//     <div className="bg-white p-12 max-w-4xl mx-auto" style={{ minHeight: '297mm' }}>
//       <div className="border-2 border-gray-800 p-8">
//         <div className="flex justify-between items-start mb-8">
//           <div>
//             {data.company_logo_url && (
//               <img
//                 src={data.company_logo_url}
//                 alt="Company Logo"
//                 className="h-16 object-contain mb-4"
//               />
//             )}
//             <h1 className="text-2xl font-bold text-gray-900">{data.company_name}</h1>
//             <p className="text-sm text-gray-600 mt-1">{data.company_address}</p>
//           </div>
//           {data.employee_id && (
//             <div className="text-right">
//               <p className="text-sm text-gray-600">{t.employeeId}</p>
//               <p className="font-semibold">{data.employee_id}</p>
//             </div>
//           )}
//         </div>

//         <div className="border-t-2 border-gray-300 pt-6 mb-6">
//           <p className="text-sm text-gray-600 mb-4">{formatDate(new Date())}</p>
//           <h2 className="text-xl font-bold text-center mb-6 uppercase tracking-wide">
//             {t.offerLetterTitle}
//           </h2>
//         </div>

//         <div className="space-y-4 text-gray-700 leading-relaxed">
//           <p>
//             {t.dear} <strong>{data.candidate_name}</strong>,
//           </p>

//           <p>
//             {t.pleasedToOffer1} <strong>{data.designation}</strong>
//             {data.department && (
//               <>
//                 {' '}
//                 {t.inDepartment} <strong>{data.department}</strong> {t.team}
//               </>
//             )}{' '}
//             {t.pleasedToOffer2} <strong>{data.company_name}</strong>.
//           </p>

//           <div className="bg-gray-50 p-4 rounded-md border border-gray-200 my-4">
//             <h3 className="font-semibold mb-3 text-gray-900">{t.positionDetails}</h3>
//             <div className="space-y-2 text-sm">
//               <div className="flex">
//                 <span className="w-40 font-medium">{t.designation}:</span>
//                 <span>{data.designation}</span>
//               </div>
//               {data.department && (
//                 <div className="flex">
//                   <span className="w-40 font-medium">{t.department}:</span>
//                   <span>{data.department}</span>
//                 </div>
//               )}
//               <div className="flex">
//                 <span className="w-40 font-medium">{t.startDate}:</span>
//                 <span>{formatDate(new Date(data.start_date))}</span>
//               </div>
//               <div className="flex">
//                 <span className="w-40 font-medium">{t.reportingManager}:</span>
//                 <span>{data.reporting_manager}</span>
//               </div>
//               <div className="flex">
//                 <span className="w-40 font-medium">{t.location}:</span>
//                 <span>{data.location}</span>
//               </div>
//               <div className="flex">
//                 <span className="w-40 font-medium">{t.compensation}:</span>
//                 <span>{data.salary}</span>
//               </div>
//               {data.salary_breakup && (
//                 <div className="flex">
//                   <span className="w-40 font-medium">{t.salaryBreakup}:</span>
//                   <span>{data.salary_breakup}</span>
//                 </div>
//               )}
//             </div>
//           </div>

//           <p>
//             {t.offerValidUntil1} <strong>{formatDate(new Date(data.offer_expiry))}</strong>.{' '}
//             {t.offerValidUntil2}
//           </p>

//           {data.notes && (
//             <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
//               <p className="font-semibold text-gray-900 mb-2">{t.importantNote}</p>
//               <p className="text-sm">{data.notes}</p>
//             </div>
//           )}

//           <p>{t.lookingForward}</p>

//           <p>{t.congratulations}</p>
//         </div>

//         <div className="mt-12 pt-8">
//           <p className="mb-8">{t.sincerely}</p>
//           {data.signatory_signature_url && (
//             <img
//               src={data.signatory_signature_url}
//               alt="Signature"
//               className="h-12 mb-2 object-contain"
//             />
//           )}
//           <div className="border-t border-gray-400 pt-2 inline-block">
//             <p className="font-semibold text-gray-900">{data.signatory_name}</p>
//             <p className="text-sm text-gray-600">{data.signatory_designation}</p>
//             <p className="text-sm text-gray-600">{data.company_name}</p>
//           </div>
//         </div>

//         {data.footer_text && (
//           <div className="mt-8 pt-6 border-t border-gray-300">
//             <p className="text-xs text-gray-500 text-center italic">{data.footer_text}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };










import React from 'react';
import { OfferLetterData } from '../../types/offerLetter';
import { formatDate } from '../../utils/dateFormatter';
import { translations } from '../../utils/translations';

interface FormalTemplateProps {
  data: OfferLetterData;
}

export const FormalTemplate: React.FC<FormalTemplateProps> = ({ data }) => {
  const t = translations[data.language];

  return (
    <div className="bg-white relative overflow-hidden" style={{ width: '210mm', minHeight: '297mm' }}>
      <svg
        className="absolute top-0 left-0 w-full"
        viewBox="0 0 800 200"
        preserveAspectRatio="none"
        style={{ height: '180px' }}
      >
        <path
          d="M0,0 Q200,150 400,100 T800,80 L800,0 Z"
          fill="#183ad3ff"
          opacity="0.9"
        />
        <path
          d="M0,20 Q200,170 400,120 T800,100 L800,0 Z"
          fill="#4897f1ff"
          opacity="0.7"
        />
      </svg>

      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 800 200"
        preserveAspectRatio="none"
        style={{ height: '180px' }}
      >
        <path
          d="M0,200 Q200,50 400,100 T800,120 L800,200 Z"
          fill="#183ad3ff"
          opacity="0.9"
        />
        <path
          d="M0,180 Q200,30 400,80 T800,100 L800,200 Z"
          fill="#4897f1ff"
          opacity="0.7"
        />
      </svg>

      <div className="relative z-10 px-16 py-12">
        <div className="flex justify-between items-start mb-8">
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-6" style={{ marginTop: '40px' }}>
              {t.offerLetterTitle}
            </h1>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold mb-2">
              <span className="text-gray-900">Great</span>
              <span className="text-blue-600">Hire</span>
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed max-w-xs">
              {data.company_address}
            </p>
            {data.company_phone && (
              <p className="text-sm text-gray-700 mt-1">
                Call: {data.company_phone}
              </p>
            )}
          </div>
        </div>

        <div className="border-t-2 border-b-2 border-gray-900 py-3 mb-6">
          <div className="h-0"></div>
        </div>

        <div className="space-y-4 text-gray-800 leading-relaxed mb-6">
          <div className="flex justify-between items-center">
            <p className="text-base">
              <strong>{t.dear} {data.candidate_name},</strong>
            </p>
            <p className="text-base">
              <strong>Date: {formatDate(new Date())}</strong>
            </p>
          </div>

          <p className="text-base">
            {t.pleasedToOffer} {data.company_name} as a{' '}
            <strong>{data.designation}</strong> {t.intern}. {t.termsAndConditions}
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3 text-base">{t.internshipDetails}</h3>
          <ul className="list-disc ml-6 space-y-1 text-base text-gray-800">
            <li>{t.positionTitle}: {data.designation}</li>
            {data.department && <li>{t.department}: {data.department}</li>}
            {data.work_type && <li>{t.workType}: {data.work_type}</li>}
            <li>{t.internshipStartDate}: {formatDate(new Date(data.start_date))}</li>
            {data.end_date && <li>{t.internshipEndDate}: {formatDate(new Date(data.end_date))}</li>}
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3 text-base">{t.confidentialityTitle}</h3>
          <p className="text-base text-gray-800 mb-2">{t.confidentialityText}</p>
          <ul className="list-disc ml-6 space-y-1 text-base text-gray-800">
            <li>{t.confidentialityPoint1}</li>
            <li>{t.confidentialityPoint2}</li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3 text-base">{t.codeOfConductTitle}</h3>
          <p className="text-base text-gray-800 mb-2">{t.codeOfConductText}</p>
          <ul className="list-disc ml-6 space-y-1 text-base text-gray-800">
            <li>{t.conductPoint1}</li>
            <li>{t.conductPoint2}</li>
            <li>{t.conductPoint3}</li>
            <li>{t.conductPoint4}</li>
          </ul>
        </div>

        <div style={{ pageBreakBefore: 'always' }} className="pt-12"></div>

        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3 text-base">{t.terminationTitle}</h3>
          <p className="text-base text-gray-800 mb-2">{t.terminationText}</p>
          <ul className="list-disc ml-6 space-y-1 text-base text-gray-800">
            <li>{t.terminationPoint1}</li>
            <li>{t.terminationPoint2}</li>
            <li>{t.terminationPoint3}</li>
            <li>{t.terminationPoint4}</li>
            <li>{t.terminationPoint5}</li>
            <li>{t.terminationPoint6}</li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3 text-base">{t.legalComplianceTitle}</h3>
          <ul className="list-disc ml-6 space-y-1 text-base text-gray-800">
            <li>{t.legalCompliancePoint1}</li>
            <li>
              {t.legalCompliancePoint2} [{data.location || 'Hyderabad'}, <strong>Telangana</strong>].
            </li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3 text-base">{t.completionTitle}</h3>
          <ul className="list-disc ml-6 space-y-1 text-base text-gray-800">
            <li>{t.completionText}</li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3 text-base">{t.acceptanceTitle}</h3>
          <ul className="list-disc ml-6 space-y-1 text-base text-gray-800">
            <li>
              {t.acceptanceText} {formatDate(new Date(data.offer_expiry))}.
            </li>
          </ul>
        </div>

        <p className="text-base text-gray-800 mb-4">
          {t.closingText} [{data.contact_email || '9948388081'}].
        </p>

        <p className="text-base text-gray-800 mb-8">
          <strong>{t.internsAcceptance}</strong> I, {data.candidate_name}, {t.acknowledgeText}
        </p>

        <div className="flex justify-between items-end mt-12 mb-8">
          <div>
            <p className="font-bold text-lg mb-6">{t.bestRegards}</p>
            {data.signatory_signature_url && (
              <img
                src={data.signatory_signature_url}
                alt="Signature"
                className="h-16 mb-2 object-contain"
              />
            )}
            <div className="mt-2">
              <p className="font-bold text-gray-900">{data.signatory_name}</p>
              <p className="text-sm text-gray-700">{data.signatory_designation}</p>
              <p className="text-sm text-gray-700">{data.company_name}</p>
            </div>
          </div>

          <div className="flex flex-col items-center">
            {data.company_logo_url && (
              <img
                src={data.company_logo_url}
                alt="Company Stamp"
                className="w-32 h-32 object-contain mb-2"
              />
            )}
          </div>

          <div className="text-right">
            <p className="font-bold text-base mb-16">{t.internSignature}</p>
            <div className="border-t border-gray-400 pt-2 mt-8" style={{ minWidth: '200px' }}>
              <p className="text-sm text-gray-700 italic">{data.candidate_name}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

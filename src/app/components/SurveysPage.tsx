// SurveysPage.tsx - Surveys Admin Page Component
import { useState } from 'react';
import txHealthLogo from 'figma:asset/e4c2199b8a202c4b95616ccdd39904bdb306ed11.png';

export function SurveysPage() {
  const [q1Answer, setQ1Answer] = useState<string>('');
  const [q2Answer, setQ2Answer] = useState<string>('');
  const [q3Answer, setQ3Answer] = useState<string>('');
  const [q4Answer, setQ4Answer] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    // Check if all required questions are answered
    if (q1Answer && q2Answer && q3Answer) {
      setSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setQ1Answer('');
        setQ2Answer('');
        setQ3Answer('');
        setQ4Answer('');
        setSubmitted(false);
      }, 3000);
    }
  };

  const satisfactionOptions = [
    'Very Satisfied',
    'Somewhat Satisfied',
    'Neutral',
    'Somewhat Dissatisfied',
    'Very Dissatisfied'
  ];

  const easeOptions = [
    'Very Easy',
    'Somewhat Easy',
    'Neutral',
    'Somewhat Difficult',
    'Very Difficult'
  ];

  const OptionButton = ({ 
    option, 
    isSelected, 
    onClick 
  }: { 
    option: string;
    isSelected: boolean; 
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className={`w-full sm:flex-1 px-4 py-3 rounded-md text-[14px] sm:text-[12px] font-medium transition-all duration-150 text-center ${
        isSelected
          ? 'bg-[#0076CE] text-white shadow-sm'
          : 'bg-[#F8F9FA] text-[#495057] hover:bg-[#E9ECEF] border border-[#DEE2E6]'
      }`}
    >
      {option}
    </button>
  );

  return (
    <div className="flex-1 ml-0 lg:ml-[198px] min-h-screen bg-gradient-to-br from-[#F8F9FA] to-[#E9ECEF]">
      <div className="max-w-[1100px] mx-auto py-4 sm:py-10 px-3 sm:px-6">
        {/* Survey Card */}
        <div className="bg-white rounded-xl shadow-sm border border-[#E9ECEF]">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-[#0076CE] to-[#005A9C] px-4 sm:px-10 py-4 sm:py-6 rounded-t-xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-[20px] sm:text-[26px] font-bold text-white mb-1">
                  We Value Your Feedback
                </h1>
                <p className="text-[13px] sm:text-[15px] text-white/90">
                  Help us serve you better by sharing your experience
                </p>
              </div>
              <div className="bg-white rounded-lg p-2 sm:p-2.5 shadow-md">
                <img src={txHealthLogo} alt="TX Health Benefits Pool" className="h-[50px] sm:h-[60px]" />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="px-4 sm:px-10 py-6 sm:py-8">
            {submitted ? (
              <div className="py-12 sm:py-16 text-center">
                <div className="inline-flex items-center justify-center w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-[#D4EDDA] mb-4 sm:mb-5">
                  <svg className="w-10 sm:w-12 h-10 sm:h-12 text-[#155724]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-[20px] sm:text-[24px] font-bold text-[#333333] mb-2">
                  Thank You!
                </h2>
                <p className="text-[14px] sm:text-[16px] text-[#6C757D] max-w-md mx-auto px-4">
                  Your feedback has been successfully submitted. We appreciate you taking the time to help us improve.
                </p>
              </div>
            ) : (
              <>
                {/* Welcome Message */}
                <div className="mb-6 sm:mb-8 pb-4 sm:pb-6 border-b border-[#E9ECEF]">
                  <p className="text-[14px] sm:text-[16px] leading-relaxed text-[#495057]">
                    Thank you for contacting <span className="font-semibold text-[#0076CE]">TX Health Benefits Pool</span>. We are always trying to improve your experience and appreciate you taking the time to provide your feedback on how we did.
                  </p>
                </div>

                {/* Question 1 */}
                <div className="mb-6 sm:mb-7">
                  <div className="flex items-start mb-3 sm:mb-4">
                    <div className="flex items-center justify-center w-6 sm:w-7 h-6 sm:h-7 rounded-full bg-[#0076CE] text-white font-bold text-[12px] sm:text-[14px] mr-2 sm:mr-3 flex-shrink-0 mt-0.5">
                      1
                    </div>
                    <h3 className="text-[15px] sm:text-[17px] font-semibold text-[#212529] leading-tight">
                      How satisfied were you with the service our representative provided?
                    </h3>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 ml-0 sm:ml-10">
                    {satisfactionOptions.map((option) => (
                      <OptionButton
                        key={option}
                        option={option}
                        isSelected={q1Answer === option}
                        onClick={() => setQ1Answer(option)}
                      />
                    ))}
                  </div>
                </div>

                {/* Question 2 */}
                <div className="mb-6 sm:mb-7">
                  <div className="flex items-start mb-3 sm:mb-4">
                    <div className="flex items-center justify-center w-6 sm:w-7 h-6 sm:h-7 rounded-full bg-[#0076CE] text-white font-bold text-[12px] sm:text-[14px] mr-2 sm:mr-3 flex-shrink-0 mt-0.5">
                      2
                    </div>
                    <h3 className="text-[15px] sm:text-[17px] font-semibold text-[#212529] leading-tight">
                      How satisfied are you with the benefits provided by TX Health Benefits Pool?
                    </h3>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 ml-0 sm:ml-10">
                    {satisfactionOptions.map((option) => (
                      <OptionButton
                        key={option}
                        option={option}
                        isSelected={q2Answer === option}
                        onClick={() => setQ2Answer(option)}
                      />
                    ))}
                  </div>
                </div>

                {/* Question 3 */}
                <div className="mb-6 sm:mb-7">
                  <div className="flex items-start mb-3 sm:mb-4">
                    <div className="flex items-center justify-center w-6 sm:w-7 h-6 sm:h-7 rounded-full bg-[#0076CE] text-white font-bold text-[12px] sm:text-[14px] mr-2 sm:mr-3 flex-shrink-0 mt-0.5">
                      3
                    </div>
                    <h3 className="text-[15px] sm:text-[17px] font-semibold text-[#212529] leading-tight">
                      How easy was it for you to get your issues resolved?
                    </h3>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 ml-0 sm:ml-10">
                    {easeOptions.map((option) => (
                      <OptionButton
                        key={option}
                        option={option}
                        isSelected={q3Answer === option}
                        onClick={() => setQ3Answer(option)}
                      />
                    ))}
                  </div>
                </div>

                {/* Question 4 */}
                <div className="mb-6 sm:mb-7">
                  <div className="flex items-start mb-3 sm:mb-4">
                    <div className="flex items-center justify-center w-6 sm:w-7 h-6 sm:h-7 rounded-full bg-[#0076CE] text-white font-bold text-[12px] sm:text-[14px] mr-2 sm:mr-3 flex-shrink-0 mt-0.5">
                      4
                    </div>
                    <h3 className="text-[15px] sm:text-[17px] font-semibold text-[#212529] leading-tight">
                      Is there anything else that you would like to share with us about your most recent experience with TX Health Benefits Pool?
                    </h3>
                  </div>
                  <div className="ml-0 sm:ml-10">
                    <textarea
                      value={q4Answer}
                      onChange={(e) => setQ4Answer(e.target.value)}
                      placeholder="Share your thoughts, suggestions, or any additional feedback..."
                      className="w-full h-[100px] p-3 sm:p-3.5 border border-[#CED4DA] rounded-md text-[13px] sm:text-[14px] text-[#495057] placeholder-[#ADB5BD] resize-none focus:outline-none focus:border-[#0076CE] focus:ring-2 focus:ring-[#0076CE]/20 transition-all"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-center pt-4 sm:pt-5 mt-4 sm:mt-6 border-t border-[#E9ECEF]">
                  <button
                    onClick={handleSubmit}
                    disabled={!q1Answer || !q2Answer || !q3Answer}
                    className={`w-full sm:w-auto px-10 sm:px-14 py-3 sm:py-3.5 rounded-lg text-[15px] sm:text-[16px] font-semibold transition-all duration-200 ${
                      q1Answer && q2Answer && q3Answer
                        ? 'bg-[#0076CE] text-white hover:bg-[#005A9C] shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5'
                        : 'bg-[#E9ECEF] text-[#ADB5BD] cursor-not-allowed'
                    }`}
                  >
                    Send Feedback
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-4 sm:mt-6 text-[12px] sm:text-[13px] text-[#6C757D]">
          <p>🔒 Your feedback is confidential and helps us improve our services</p>
        </div>
      </div>
    </div>
  );
}
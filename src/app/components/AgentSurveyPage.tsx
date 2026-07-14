import { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';

export function AgentSurveyPage() {
  const [callId, setCallId] = useState('');
  const [q1Answer, setQ1Answer] = useState<'Promoter' | 'Detractor' | null>(null);
  const [q2Answer, setQ2Answer] = useState<'Yes' | 'No' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!callId.trim()) {
      setError('Please enter a Call ID.');
      return;
    }
    if (!q1Answer) {
      setError('Please answer Question 1.');
      return;
    }
    if (!q2Answer) {
      setError('Please answer Question 2.');
      return;
    }
    setError('');
    setSubmitted(true);
    setTimeout(() => handleReset(), 5000);
  };

  const handleReset = () => {
    setCallId('');
    setQ1Answer(null);
    setQ2Answer(null);
    setSubmitted(false);
    setCountdown(5);
    setError('');
  };

  useEffect(() => {
    if (!submitted) return;
    setCountdown(5);
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) { clearInterval(interval); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [submitted]);

  if (submitted) {
    return (
      <div className="flex-1 ml-0 lg:ml-[200px] min-h-screen bg-[#f5f5f5] flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-10 flex flex-col items-center text-center max-w-md w-full">
          <CheckCircle className="w-14 h-14 mb-4" style={{ color: '#008000' }} />
          <h2 className="text-[22px] font-semibold mb-1" style={{ color: '#333333' }}>Survey Submitted</h2>
          <p className="text-[13px] text-gray-500 mb-2">Call ID: <span className="font-semibold text-[#333333]">{callId}</span></p>
          <div className="text-[13px] text-gray-500 mb-1">Q1: <span className="font-semibold" style={{ color: q1Answer === 'Promoter' ? '#008000' : '#D8282B' }}>{q1Answer}</span></div>
          <div className="text-[13px] text-gray-500 mb-6">Q2: <span className="font-semibold" style={{ color: q2Answer === 'Yes' ? '#008000' : '#D8282B' }}>{q2Answer}</span></div>
          <button
            onClick={handleReset}
            className="px-6 py-2 rounded text-white text-[13px] font-semibold"
            style={{ backgroundColor: '#0076CE' }}
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 ml-0 lg:ml-[200px] min-h-screen bg-[#f5f5f5]">
      {/* Header */}
      <div className="bg-[#f5f5f5] py-4 sticky top-0 z-[120] border-b border-gray-200">
        <div className="max-w-[900px] px-8">
          <h1 className="text-[30px] font-normal mb-1" style={{ color: '#333333' }}>Agent Survey</h1>
          <p className="text-[13px]" style={{ color: '#0076CE' }}>Submit a post-call survey response</p>
        </div>
      </div>

      <div className="max-w-[900px] px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">

          {/* Call ID */}
          <div className="mb-8">
            <label className="block text-[13px] font-semibold mb-2" style={{ color: '#333333' }}>
              Call ID <span style={{ color: '#D8282B' }}>*</span>
            </label>
            <input
              type="text"
              value={callId}
              onChange={(e) => setCallId(e.target.value)}
              placeholder="Enter Call ID"
              className="w-full max-w-sm px-3 py-2 text-[13px] border border-gray-300 rounded focus:outline-none focus:ring-2"
              style={{ color: '#333333' }}
              onFocus={(e) => e.target.style.borderColor = '#0076CE'}
              onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
            />
          </div>

          <div className="border-t border-gray-100 mb-8" />

          {/* Question 1 */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: '#0076CE' }}>Question 1</span>
            </div>
            <p className="text-[15px] font-semibold mb-4" style={{ color: '#333333' }}>
              Will the customer say that they are a Promoter or Detractor?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setQ1Answer('Promoter')}
                className="px-8 py-3 rounded text-[14px] font-semibold border-2 transition-all"
                style={{
                  borderColor: q1Answer === 'Promoter' ? '#008000' : '#d1d5db',
                  backgroundColor: q1Answer === 'Promoter' ? '#008000' : 'white',
                  color: q1Answer === 'Promoter' ? 'white' : '#333333',
                }}
              >
                Promoter
              </button>
              <button
                onClick={() => setQ1Answer('Detractor')}
                className="px-8 py-3 rounded text-[14px] font-semibold border-2 transition-all"
                style={{
                  borderColor: q1Answer === 'Detractor' ? '#D8282B' : '#d1d5db',
                  backgroundColor: q1Answer === 'Detractor' ? '#D8282B' : 'white',
                  color: q1Answer === 'Detractor' ? 'white' : '#333333',
                }}
              >
                Detractor
              </button>
            </div>
          </div>

          <div className="border-t border-gray-100 mb-8" />

          {/* Question 2 */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: '#0076CE' }}>Question 2</span>
            </div>
            <p className="text-[15px] font-semibold mb-4" style={{ color: '#333333' }}>
              Will the customer say that their issue is resolved?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setQ2Answer('Yes')}
                className="px-8 py-3 rounded text-[14px] font-semibold border-2 transition-all"
                style={{
                  borderColor: q2Answer === 'Yes' ? '#008000' : '#d1d5db',
                  backgroundColor: q2Answer === 'Yes' ? '#008000' : 'white',
                  color: q2Answer === 'Yes' ? 'white' : '#333333',
                }}
              >
                Yes
              </button>
              <button
                onClick={() => setQ2Answer('No')}
                className="px-8 py-3 rounded text-[14px] font-semibold border-2 transition-all"
                style={{
                  borderColor: q2Answer === 'No' ? '#D8282B' : '#d1d5db',
                  backgroundColor: q2Answer === 'No' ? '#D8282B' : 'white',
                  color: q2Answer === 'No' ? 'white' : '#333333',
                }}
              >
                No
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-[13px] mb-4 font-semibold" style={{ color: '#D8282B' }}>{error}</p>
          )}

          {/* Submit */}
          <div className="border-t border-gray-100 pt-6">
            <button
              onClick={handleSubmit}
              className="px-10 py-3 rounded text-white text-[14px] font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#0076CE' }}
            >
              Submit Survey
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

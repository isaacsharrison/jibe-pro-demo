import { X } from 'lucide-react';

interface QAAuditModalProps {
  showQAAuditModal: boolean;
  setShowQAAuditModal: (show: boolean) => void;
  showViewAllAudits: boolean;
  showAllInteractions: boolean;
  showCoachingForm: boolean;
  isViewingCompletedAudit: boolean;
  setIsViewingCompletedAudit: (viewing: boolean) => void;
  selectedAuditForm: 'Phone' | 'Email' | 'Form' | 'SMS' | '';
  setSelectedAuditForm: (form: 'Phone' | 'Email' | 'Form' | 'SMS' | '') => void;
  currentAuditAgent: any;
  showExitConfirmation: boolean;
  setShowExitConfirmation: (show: boolean) => void;
  auditAnswers: Record<string, boolean | null>;
  criticalErrors: Record<string, boolean>;
  jibeSession: 'Yes' | 'No' | 'NA' | null;
  setJibeSession: (session: 'Yes' | 'No' | 'NA' | null) => void;
  selectedSubCategory: string | null;
  setSelectedSubCategory: (category: string | null) => void;
  hasCriticalError: () => boolean;
  calculatePointsEarned: () => number;
  calculateSectionPoints: (keys: string[]) => number;
  handleAuditAnswerClick: (key: string, value: boolean) => void;
  handleCriticalErrorClick: (key: string, value: boolean) => void;
  handleSubmitAudit: () => void;
  resetAuditForm: () => void;
}

export function QAAuditModal(props: QAAuditModalProps) {
  if (!props.showQAAuditModal) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/20 transition-opacity duration-300 ${(props.showViewAllAudits || props.showAllInteractions) ? 'z-[202]' : 'z-[199]'}`}
        onClick={() => {
          if (props.isViewingCompletedAudit) {
            props.setIsViewingCompletedAudit(false);
            props.setSelectedAuditForm('');
            props.setShowQAAuditModal(false);
          } else {
            props.setShowExitConfirmation(true);
          }
        }}
      />
      
      {/* Slide-out Panel */}
      <div 
        className={`fixed top-0 right-0 h-full bg-white shadow-2xl transform transition-transform duration-300 ease-out flex ${
          (props.showViewAllAudits || props.showAllInteractions) ? 'w-[68%] z-[203]' : 'w-[82%] z-[200]'
        }`}
        style={{
          animation: 'slideInRight 0.3s ease-out'
        }}
      >
        {/* Tab on left edge */}
        <div 
          className={`w-12 flex-shrink-0 flex items-center justify-center cursor-pointer transition-colors duration-200 ${
            props.showCoachingForm
              ? 'bg-[#3d3d3d] hover:bg-[#4d4d4d] z-[200]'
              : (props.showViewAllAudits || props.showAllInteractions)
                ? 'bg-gradient-to-b from-[#0076CE] to-[#005fa3] hover:from-[#005fa3] hover:to-[#0076CE] z-[203]' 
                : 'bg-[#0076CE] hover:bg-[#005fa3] z-[200]'
          }`}
          onClick={() => props.setShowExitConfirmation(true)}
        >
          <div className="transform -rotate-90 whitespace-nowrap text-white text-xs font-semibold tracking-wider">
            AUDIT
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col">
        {/* Sticky Header Section */}
        <div className="bg-white sticky top-0 z-10">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-[16px] font-semibold">QA Audit - {props.currentAuditAgent?.agent || 'Samantha Goodson'}</h2>
          <button 
            onClick={() => {
              if (props.isViewingCompletedAudit) {
                props.setIsViewingCompletedAudit(false);
                props.setSelectedAuditForm('');
                props.setShowQAAuditModal(false);
              } else {
                props.setShowExitConfirmation(true);
              }
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* QA Audit Content */}
        <div className="p-6 pb-0">
          {/* Interaction Details */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            {/* First Row */}
            <div className="grid grid-cols-5 gap-4">
              <div>
                <div className="text-[11px] text-gray-600 mb-1">Agent Name</div>
                <div className="text-[13px] font-medium">{props.currentAuditAgent?.agent || 'Samantha Goodson'}</div>
              </div>
              <div>
                <div className="text-[11px] text-gray-600 mb-1">Agent Supervisor</div>
                <div className="text-[13px] font-medium">Jake Raska</div>
              </div>
              <div>
                <div className="text-[11px] text-gray-600 mb-1">Interaction ID</div>
                <div className="text-[13px] font-medium">INT-2026-0105-8472</div>
              </div>
              <div>
                <div className="text-[11px] text-gray-600 mb-1">Date of Call</div>
                <div className="text-[13px] font-medium">Jan 5, 2026 • 2:34 PM</div>
              </div>
              <div>
                <div className="text-[11px] text-gray-600 mb-1">Channel</div>
                <div className="text-[13px] font-medium">Phone</div>
              </div>
            </div>
            
            {/* Second Row */}
            <div className="grid grid-cols-5 gap-4 mt-4">
              <div>
                <div className="text-[11px] text-gray-600 mb-1">Reason for Contact</div>
                <div className="text-[13px] font-medium">{props.currentAuditAgent?.reason || 'Auto Renewal'}</div>
              </div>
              <div>
                <div className="text-[11px] text-gray-600 mb-1">AHT</div>
                <div className="text-[13px] font-medium">{props.currentAuditAgent?.aht || '24:12'}</div>
              </div>
              <div>
                <div className="text-[11px] text-gray-600 mb-1">NPS</div>
                <div className="text-[13px] font-medium">Detractor</div>
              </div>
              {!props.isViewingCompletedAudit && (
              <div className="col-span-2">
                <div className="text-[11px] text-gray-600 mb-1">Select Audit Form</div>
                <select
                  value={props.selectedAuditForm}
                  onChange={(e) => props.setSelectedAuditForm(e.target.value as 'Phone' | 'Email' | 'Form' | 'SMS' | '')}
                  className="px-4 py-2 border border-gray-400 rounded text-[12px] bg-white pr-10 appearance-none min-w-[240px]"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 0.5rem center',
                    paddingRight: '2rem'
                  }}
                >
                  <option value="" disabled>Select Audit Form</option>
                  <option value="Phone">Phone</option>
                  <option value="Email">Email</option>
                  <option value="Form">Form</option>
                  <option value="SMS">SMS</option>
                </select>
              </div>
              )}
            </div>
          </div>

          {/* Phone Score Card */}
          {props.selectedAuditForm && (
            <div className="mb-6 flex items-center gap-8">
              <div className="text-[15px] font-semibold underline">Phone Score card</div>
              <div className="flex gap-6">
                <div>
                  <span className="text-[15px] font-bold">Max Points:</span>
                  <span className="text-[15px] font-bold ml-2">110</span>
                </div>
                <div>
                  <span className="text-[15px] font-bold">Points earned:</span>
                  {props.hasCriticalError() ? (
                    <span className="ml-2 text-[15px] font-bold text-red-600">Critical Fail</span>
                  ) : (
                    <span className="ml-2 text-[15px] font-bold">{props.calculatePointsEarned()}</span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
        </div>

        {/* Scrollable Form Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-24">
          {props.selectedAuditForm && !props.isViewingCompletedAudit && (
            <div className="space-y-8">
              {/* Main Targets Section */}
              <div>
                <h3 className="text-[15px] font-semibold mb-4 pb-2 border-b border-gray-300">
                  Main Targets ({props.calculateSectionPoints(['main_1', 'main_2', 'main_3'])}/30)
                </h3>
                <div className="space-y-0">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        10
                      </div>
                      <div className="text-[13px]">Provided complete and accurate information to the fan</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('main_1', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['main_1'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('main_1', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['main_1'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        10
                      </div>
                      <div className="text-[13px]">All necessary steps were followed in one call to resolve the issue and avoid repeated customer contact</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('main_2', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['main_2'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('main_2', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['main_2'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        10
                      </div>
                      <div className="text-[13px]">Properly documented Salesforce case, with steps taken and resolution information</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('main_3', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['main_3'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('main_3', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['main_3'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Willingness to Assist Section */}
              <div>
                <h3 className="text-[15px] font-semibold mb-4 pb-2 border-b border-gray-300">
                  Willingness to Assist ({props.calculateSectionPoints(['willing_1', 'willing_2', 'willing_3', 'willing_4', 'willing_5', 'willing_6'])}/26)
                </h3>
                <div className="space-y-0">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        3
                      </div>
                      <div className="text-[13px]">Proper empathy statements were used</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_1', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_1'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_1', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_1'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        6
                      </div>
                      <div className="text-[13px]">Utilized effective probing to identify the true need of the fan</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_2', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_2'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_2', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_2'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        4
                      </div>
                      <div className="text-[13px]">Professional and enthusiastic tone</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_3', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_3'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_3', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_3'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        6
                      </div>
                      <div className="text-[13px]">Utilized active listening and verbal cues to offer relevant value to fan</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_4', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_4'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_4', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_4'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        4
                      </div>
                      <div className="text-[13px]">Strong assurance statement used</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_5', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_5'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_5', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_5'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        3
                      </div>
                      <div className="text-[13px]">Professional and courteous language</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_6', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_6'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('willing_6', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['willing_6'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call Procedures Section */}
              <div>
                <h3 className="text-[15px] font-semibold mb-4 pb-2 border-b border-gray-300">
                  Call Procedures ({props.calculateSectionPoints(['call_1', 'call_2', 'call_3', 'call_4', 'call_5'])}/34)
                </h3>
                <div className="space-y-0">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        9
                      </div>
                      <div className="text-[13px]">Opened call within an appropriate timeframe, obtained all fan's information, and personalized the call by referring to them by name throughout</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('call_1', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['call_1'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('call_1', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['call_1'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        6
                      </div>
                      <div className="text-[13px]">Followed call flow</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('call_2', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['call_2'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('call_2', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['call_2'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        7
                      </div>
                      <div className="text-[13px]">Maintained control of the call and did not over talk the customer</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('call_3', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['call_3'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('call_3', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['call_3'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        6
                      </div>
                      <div className="text-[13px]">Eliminated dead air over 10 seconds</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('call_4', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['call_4'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('call_4', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['call_4'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        6
                      </div>
                      <div className="text-[13px]">Followed proper hold/transfer procedures</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('call_5', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['call_5'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('call_5', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['call_5'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* System and Tools Section */}
              <div>
                <h3 className="text-[15px] font-semibold mb-4 pb-2 border-b border-gray-300">
                  System and Tools ({props.calculateSectionPoints(['system_1'])}/10)
                </h3>
                <div className="space-y-0">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        10
                      </div>
                      <div className="text-[13px]">Utilized all tools available (Broadsoft/Salesforce/KM/ Knowledge Base) to assist the fan</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('system_1', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['system_1'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('system_1', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['system_1'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bonus Section */}
              <div>
                <h3 className="text-[15px] font-semibold mb-4 pb-2 border-b border-gray-300">
                  Bonus ({props.calculateSectionPoints(['bonus_1'])}/10)
                </h3>
                <div className="space-y-0">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-7 h-7 rounded-full bg-[#0076CE] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                        10
                      </div>
                      <div className="text-[13px]">Above and Beyond Behaviors - proactively extending fan of the survey, superior baseball, the promoting of extra product features, documenting when all information came from, recounting "kudos" from fan ("You've been a great help)</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleAuditAnswerClick('bonus_1', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['bonus_1'] === true
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleAuditAnswerClick('bonus_1', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.auditAnswers['bonus_1'] === false
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Critical Errors Section */}
              <div>
                <h3 className="text-[15px] font-semibold mb-4 pb-2 border-b border-gray-300">
                  Critical Errors
                </h3>
                <div className="space-y-0">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex-1">
                      <div className="text-[13px]">Failed to follow documented Account Verification Process</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleCriticalErrorClick('critical_1', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.criticalErrors['critical_1'] === false
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleCriticalErrorClick('critical_1', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.criticalErrors['critical_1'] === true
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex-1">
                      <div className="text-[13px]">Failed to create a case in Salesforce</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleCriticalErrorClick('critical_2', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.criticalErrors['critical_2'] === false
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleCriticalErrorClick('critical_2', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.criticalErrors['critical_2'] === true
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex-1">
                      <div className="text-[13px]">Did not interact with the caller truthfully and/or professionally</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleCriticalErrorClick('critical_3', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.criticalErrors['critical_3'] === false
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleCriticalErrorClick('critical_3', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.criticalErrors['critical_3'] === true
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex-1">
                      <div className="text-[13px]">Failed to follow the Escalation Matrix</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleCriticalErrorClick('critical_4', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.criticalErrors['critical_4'] === false
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleCriticalErrorClick('critical_4', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.criticalErrors['critical_4'] === true
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex-1">
                      <div className="text-[13px]">Failed to complete the action requested by the fan</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.handleCriticalErrorClick('critical_5', false)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.criticalErrors['critical_5'] === false
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.handleCriticalErrorClick('critical_5', true)}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.criticalErrors['critical_5'] === true
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Jibe Section */}
              <div>
                <h3 className="text-[15px] font-semibold mb-4 pb-2 border-b border-gray-300">
                  Jibe
                </h3>
                <div className="space-y-0">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <div className="flex-1">
                      <div className="text-[13px]">Was a Jobing Session Completed?</div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => props.setJibeSession('Yes')}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.jibeSession === 'Yes'
                            ? 'bg-[#008000] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => props.setJibeSession('No')}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.jibeSession === 'No'
                            ? 'bg-[#D8282B] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        No
                      </button>
                      <button
                        onClick={() => props.setJibeSession('NA')}
                        className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                          props.jibeSession === 'NA'
                            ? 'bg-gray-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        NA
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sub-Category Section */}
              <div>
                <h3 className="text-[15px] font-semibold mb-4 pb-2 border-b border-gray-300">
                  Sub-Category
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => props.setSelectedSubCategory('Renewal')}
                    className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                      props.selectedSubCategory === 'Renewal'
                        ? 'bg-[#0076CE] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Renewal
                  </button>
                  <button
                    onClick={() => props.setSelectedSubCategory('Billing')}
                    className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                      props.selectedSubCategory === 'Billing'
                        ? 'bg-[#0076CE] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Billing
                  </button>
                  <button
                    onClick={() => props.setSelectedSubCategory('Merch')}
                    className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                      props.selectedSubCategory === 'Merch'
                        ? 'bg-[#0076CE] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Merch
                  </button>
                  <button
                    onClick={() => props.setSelectedSubCategory('Tech Support')}
                    className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                      props.selectedSubCategory === 'Tech Support'
                        ? 'bg-[#0076CE] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Tech Support
                  </button>
                  <button
                    onClick={() => props.setSelectedSubCategory('General Inquiry')}
                    className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                      props.selectedSubCategory === 'General Inquiry'
                        ? 'bg-[#0076CE] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    General Inquiry
                  </button>
                </div>
              </div>
            </div>
          )}

          {props.isViewingCompletedAudit && (
            <div className="text-center text-gray-500 py-8">
              <p className="text-[14px]">Viewing completed audit</p>
              <p className="text-[12px] mt-2">This audit has already been submitted</p>
            </div>
          )}

          {!props.selectedAuditForm && !props.isViewingCompletedAudit && (
            <div className="text-center text-gray-400 py-12">
              <p className="text-[14px]">Please select an audit form type to begin</p>
            </div>
          )}
        </div>

        {/* Footer with Submit Button */}
        {props.selectedAuditForm && !props.isViewingCompletedAudit && (
          <div className="flex-shrink-0 border-t border-gray-200 px-6 py-4 bg-white sticky bottom-0">
            <div className="flex justify-end">
              <button 
                onClick={props.handleSubmitAudit}
                className="px-6 py-2 bg-[#0076CE] text-white rounded text-[13px] font-semibold hover:bg-[#005fa3] transition-colors"
              >
                Submit Audit
              </button>
            </div>
          </div>
        )}
        </div>
      </div>

      {/* Exit Confirmation Dialog */}
      {props.showExitConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[250]">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md mx-4">
            <h3 className="text-[16px] font-semibold mb-3">Exit Without Submitting?</h3>
            <p className="text-[13px] text-gray-600 mb-6">
              Are you sure you want to exit this screen? You have not submitted your evaluation and all progress will be lost.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => props.setShowExitConfirmation(false)}
                className="px-4 py-2 border border-gray-400 rounded text-[13px] bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  props.resetAuditForm();
                  props.setIsViewingCompletedAudit(false);
                  props.setShowExitConfirmation(false);
                  props.setShowQAAuditModal(false);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded text-[13px] hover:bg-red-700"
              >
                Yes, Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

import einsteinIcon from 'figma:asset/1d02783bbbc825518d9916a251635b519de25654.png';
import jibeLogoImage from 'figma:asset/3706663b64f34e52f922695bf0ede766e6abfab0.png';
import salesforceBackground from 'figma:asset/1524e7ff3cdfc528629659609a160cd02252e766.png';
import mariaSantosPhoto from 'figma:asset/ff2459bfea174cd05eb62aca0980d2bc6629ebb2.png';
import salesforceLogo from 'figma:asset/2ae7a565a60096fe9e648de7fe6c60bcbdfa73af.png';
import { ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SalesforceInterfaceProps {
  loggedInUser?: string;
}

export default function SalesforceInterface({ loggedInUser = 'Unknown User' }: SalesforceInterfaceProps) {
  const [issueResolved, setIssueResolved] = useState<'yes' | 'no' | null>(null);
  const [satisfaction, setSatisfaction] = useState<'satisfied' | 'dissatisfied' | null>(null);
  const [customerType, setCustomerType] = useState<'promoter' | 'detractor' | null>(null);
  const [currentDateTime, setCurrentDateTime] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const now = new Date();
    const formatted = now.toLocaleString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
    setCurrentDateTime(formatted);
  }, []);

  const getShortDate = () => {
    const now = new Date();
    return now.toLocaleString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const handleButtonClick = (type: 'issue' | 'satisfaction' | 'customer', value: string) => {
    if (type === 'issue') {
      setIssueResolved(prev => prev === value ? null : value as 'yes' | 'no');
    } else if (type === 'satisfaction') {
      setSatisfaction(prev => prev === value ? null : value as 'satisfied' | 'dissatisfied');
    } else if (type === 'customer') {
      setCustomerType(prev => prev === value ? null : value as 'promoter' | 'detractor');
    }
  };

  const handleSubmit = () => {
    console.log('Survey submitted:', {
      issueResolved,
      satisfaction,
      customerType
    });
    setIsSubmitted(true);
  };

  const handleNewCase = () => {
    setIssueResolved(null);
    setSatisfaction(null);
    setCustomerType(null);
    setIsSubmitted(false);
  };

  // Get user initials
  const getUserInitials = () => {
    const normalizedUser = loggedInUser.toLowerCase();
    if (normalizedUser === 'jake raska') return 'JR';
    if (normalizedUser === 'tim lavin') return 'TL';
    if (normalizedUser === 'archer' || normalizedUser === 'archer alvandi') return 'AA';
    return 'UU';
  };

  // Check if all questions are answered
  const isFormComplete = customerType !== null;

  return (
    <div className="w-full h-full bg-[#f3f2f2]">
      {/* Salesforce Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="flex items-center h-[50px] px-2">
          {/* App Launcher */}
          <button className="p-2 hover:bg-gray-100 rounded">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" className="text-gray-700">
              <rect x="1" y="1" width="5" height="5" rx="1"/>
              <rect x="7.5" y="1" width="5" height="5" rx="1"/>
              <rect x="14" y="1" width="5" height="5" rx="1"/>
              <rect x="1" y="7.5" width="5" height="5" rx="1"/>
              <rect x="7.5" y="7.5" width="5" height="5" rx="1"/>
              <rect x="14" y="7.5" width="5" height="5" rx="1"/>
              <rect x="1" y="14" width="5" height="5" rx="1"/>
              <rect x="7.5" y="14" width="5" height="5" rx="1"/>
              <rect x="14" y="14" width="5" height="5" rx="1"/>
            </svg>
          </button>
          
          {/* Salesforce Logo */}
          <div className="mx-3">
            <img src={salesforceLogo} alt="Salesforce Logo" className="h-8" />
          </div>
          
          {/* Navigation Tabs */}
          <div className="flex items-center flex-1 gap-0 overflow-x-auto">
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap">Sales</button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap">Home</button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Opportunities
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Leads
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Tasks
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Files
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Accounts
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Contacts
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Campaigns
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Dashboards
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Reports
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap">Chatter</button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Groups
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              Calendar
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap flex items-center gap-0.5">
              People
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs font-semibold text-gray-900 border-b-2 border-blue-500 whitespace-nowrap flex items-center gap-0.5">
              Cases
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="px-2 py-2.5 text-xs text-gray-700 hover:text-gray-900 whitespace-nowrap">Forecasts</button>
          </div>
          
          {/* Right side - Search and Icons */}
          <div className="flex items-center gap-1 ml-2">
            <button 
              onClick={handleNewCase}
              className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded hover:bg-blue-700 transition-colors mr-2"
            >
              New Case
            </button>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-gray-100 text-gray-900 placeholder-gray-500 px-2 py-1 rounded text-xs w-[140px] border border-gray-200 focus:outline-none focus:border-blue-500"
              />
            </div>
            <button className="p-1.5 hover:bg-gray-100 rounded">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" className="text-gray-600">
                <path d="M10 2c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 14c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6zm1-9h-2v3H6v2h3v3h2v-3h3v-2h-3V7z"/>
              </svg>
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" className="text-gray-600">
                <path d="M10 2c-1.1 0-2 .9-2 2v.5C5.6 5.3 3.5 7.8 3.5 11v3.5l-1.2 1.2c-.2.2-.3.5-.3.8 0 .6.4 1 1 1h14c.6 0 1-.4 1-1 0-.3-.1-.6-.3-.8l-1.2-1.2V11c0-3.2-2.1-5.7-4.5-6.5V4c0-1.1-.9-2-2-2zm0 16c1.1 0 2-.9 2-2H8c0 1.1.9 2 2 2z"/>
              </svg>
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" className="text-gray-600">
                <path d="M9.9 2C9.3 2 8.8 2.2 8.4 2.6 8 3 7.8 3.5 7.8 4.1c0 .6.2 1.1.6 1.5.4.4.9.6 1.5.6.6 0 1.1-.2 1.5-.6.4-.4.6-.9.6-1.5 0-.6-.2-1.1-.6-1.5-.4-.4-.9-.6-1.5-.6zm0 5.2c-.6 0-1.1.2-1.5.6-.4.4-.6.9-.6 1.5 0 .6.2 1.1.6 1.5.4.4.9.6 1.5.6.6 0 1.1-.2 1.5-.6.4-.4.6-.9.6-1.5 0-.6-.2-1.1-.6-1.5-.4-.4-.9-.6-1.5-.6zm0 5.2c-.6 0-1.1.2-1.5.6-.4.4-.6.9-.6 1.5 0 .6.2 1.1.6 1.5.4.4.9.6 1.5.6.6 0 1.1-.2 1.5-.6.4-.4.6-.9.6-1.5 0-.6-.2-1.1-.6-1.5-.4-.4-.9-.6-1.5-.6z"/>
              </svg>
            </button>
            <div className="w-7 h-7 bg-[#00a1e0] rounded-full flex items-center justify-center text-white text-xs font-semibold">
              {getUserInitials()}
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content Area */}
      <div className="flex h-[calc(100%-50px)]">
        {/* Blue Background with Content */}
        <div 
          className="flex-1 overflow-auto p-3"
          style={{
            backgroundImage: `url(${salesforceBackground})`,
            backgroundSize: 'cover',
            backgroundPosition: 'top center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="flex gap-3 max-w-[1600px] mx-auto">
            {/* Left Sidebar */}
            <div className="w-64 flex-shrink-0 space-y-2.5">
              {/* Case Details */}
              <div className="bg-white rounded shadow">
                <div className="px-3 py-2 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-pink-500 rounded flex items-center justify-center">
                      <svg width="10" height="10" viewBox="0 0 16 16" fill="white">
                        <path d="M8 2L4 7v7h8V7l-4-5z"/>
                      </svg>
                    </div>
                    <h3 className="text-xs font-semibold text-gray-900">Case Details</h3>
                  </div>
                  <button className="p-0.5 hover:bg-gray-100 rounded">
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-gray-600">
                      <path d="M2 2h10v2H2V2zm0 4h10v2H2V6zm0 4h10v2H2v-2z"/>
                    </svg>
                  </button>
                </div>
                <div className="px-3 py-2 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="text-gray-600 mb-0.5">Contact Name</div>
                      <div className="text-gray-900">Archer Alvandi</div>
                    </div>
                    <button className="p-0.5 hover:bg-gray-100 rounded">
                      <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-gray-600">
                        <path d="M11.3 1.7l3 3-8 8H3v-3.3l8-7.7zM14 5l-1.3 1.3-3-3L11 2l3 3z"/>
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between pt-1.5 border-t border-gray-200">
                    <div className="flex-1">
                      <div className="text-gray-600 mb-0.5">Status</div>
                      <div className="text-gray-900">Assigned</div>
                    </div>
                    <button className="p-0.5 hover:bg-gray-100 rounded">
                      <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-gray-600">
                        <path d="M11.3 1.7l3 3-8 8H3v-3.3l8-7.7zM14 5l-1.3 1.3-3-3L11 2l3 3z"/>
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between pt-1.5 border-t border-gray-200">
                    <div className="flex-1">
                      <div className="text-gray-600 mb-0.5">Subject</div>
                      <div className="text-gray-900">Password Reset</div>
                    </div>
                    <button className="p-0.5 hover:bg-gray-100 rounded">
                      <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-gray-600">
                        <path d="M11.3 1.7l3 3-8 8H3v-3.3l8-7.7zM14 5l-1.3 1.3-3-3L11 2l3 3z"/>
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between pt-1.5 border-t border-gray-200">
                    <div className="flex-1">
                      <div className="text-gray-600 mb-0.5">Description</div>
                    </div>
                    <button className="p-0.5 hover:bg-gray-100 rounded">
                      <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-gray-600">
                        <path d="M11.3 1.7l3 3-8 8H3v-3.3l8-7.7zM14 5l-1.3 1.3-3-3L11 2l3 3z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Warning Message */}
              <div className="bg-gray-100 border border-gray-300 rounded p-2 flex gap-1.5">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="text-gray-600 flex-shrink-0 mt-0.5">
                  <path d="M8 1c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7zm0 12c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5zm-.5-7.5v4h1v-4h-1zm0-2v1h1v-1h-1z"/>
                </svg>
                <div className="text-xs text-gray-700">
                  We can't display this information because the record has no parent or you don't have access. Ask your admin for help.
                </div>
              </div>

              {/* Agent Taxonomy */}
              <div className="bg-white rounded shadow">
                <div className="px-3 py-2 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-teal-500 rounded flex items-center justify-center">
                      <svg width="10" height="10" viewBox="0 0 16 16" fill="white">
                        <path d="M2 3h12v2H2V3zm0 4h12v2H2V7zm0 4h12v2H2v-2z"/>
                      </svg>
                    </div>
                    <h3 className="text-xs font-semibold text-gray-900">Agent Taxonomy</h3>
                  </div>
                </div>
                <div className="px-3 py-2 space-y-1.5 text-xs">
                  <div className="pb-1.5 border-b border-gray-200">
                    <div className="text-gray-600">Brand</div>
                  </div>
                  <div className="pb-1.5 border-b border-gray-200">
                    <div className="text-gray-600">Product</div>
                  </div>
                  <div className="pb-1.5 border-b border-gray-200">
                    <div className="text-gray-600">Taxonomy Type</div>
                  </div>
                  <div className="pb-1.5 border-b border-gray-200">
                    <div className="text-gray-600">Taxonomy Program</div>
                  </div>
                  <div className="pb-1">
                    <div className="text-gray-600">Taxonomy Topic</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Center Panel */}
            <div className="flex-1 min-w-0 space-y-2.5">
              {/* Feed Activity */}
              <div className="bg-white rounded shadow">
                {/* Feed Posts */}
                <div className="p-3 space-y-2.5">
                  {/* Post 1 - Case Owner Transfer */}
                  <div className="flex gap-2">
                    <button className="flex-shrink-0 mt-0.5">
                      <ChevronDown className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <div className="w-8 h-8 bg-[#00a1e0] rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img src={mariaSantosPhoto} alt="Maria Santos" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-0.5">
                        <div>
                          <span className="text-xs font-semibold text-gray-900">Maria Santos</span>
                          <div className="text-xs text-gray-600">Case Owner: Maria Santos to Transfer Queue</div>
                        </div>
                        <div className="text-xs text-gray-600 whitespace-nowrap ml-4">{currentDateTime}</div>
                      </div>
                      <button className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-900 mt-1">
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M8 1C4.7 1 2 3.2 2 6c0 1.8 1.2 3.4 3 4.3V14l3-2h2c3.3 0 6-2.2 6-5s-2.7-5-6-5z"/>
                        </svg>
                        Comment
                      </button>
                    </div>
                  </div>

                  {/* Post 2 - To: Internal */}
                  <div className="flex gap-2 pt-2 border-t border-gray-200">
                    <button className="flex-shrink-0 mt-0.5">
                      <ChevronDown className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <div className="w-8 h-8 bg-[#00a1e0] rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img src={mariaSantosPhoto} alt="Maria Santos" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-0.5">
                        <div>
                          <span className="text-xs font-semibold text-gray-900">Maria Santos</span>
                          <div className="text-xs text-gray-600">To: Internal</div>
                        </div>
                        <div className="text-xs text-gray-600 whitespace-nowrap ml-4">{currentDateTime}</div>
                      </div>
                      <div className="text-xs text-gray-900 mt-1 mb-1">Description: Password Reset</div>
                      <button className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-900">
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M8 1C4.7 1 2 3.2 2 6c0 1.8 1.2 3.4 3 4.3V14l3-2h2c3.3 0 6-2.2 6-5s-2.7-5-6-5z"/>
                        </svg>
                        Comment
                      </button>
                    </div>
                  </div>

                  {/* Post 3 - Case Created */}
                  <div className="flex gap-2 pt-2 border-t border-gray-200">
                    <button className="flex-shrink-0 mt-0.5">
                      <ChevronDown className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <div className="w-8 h-8 bg-[#00a1e0] rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img src={mariaSantosPhoto} alt="Maria Santos" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-0.5">
                        <div>
                          <span className="text-xs font-semibold text-gray-900">Maria Santos</span>
                          <div className="text-xs text-gray-600">Case created</div>
                        </div>
                        <div className="text-xs text-gray-600 whitespace-nowrap ml-4">{currentDateTime}</div>
                      </div>
                      <div className="bg-gray-50 border border-gray-200 rounded p-2 mt-1 mb-1 text-xs space-y-0.5">
                        <div>Subject: Password Reset</div>
                        <div>Case Number: 47285931</div>
                        <div>Priority: Low</div>
                        <div>Status: New</div>
                        <div>Date/Time Opened: {getShortDate()}</div>
                        <div>Case Origin:</div>
                        <div>Case Owner: Maria Santos</div>
                      </div>
                      <button className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-900">
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M8 1C4.7 1 2 3.2 2 6c0 1.8 1.2 3.4 3 4.3V14l3-2h2c3.3 0 6-2.2 6-5s-2.7-5-6-5z"/>
                        </svg>
                        Comment
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Zacoustic Survey */}
              <div className="bg-white rounded shadow">
                <div className="px-3 py-2 border-b border-gray-200 flex items-center gap-2">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <img src={jibeLogoImage} alt="Jibe" className="w-5 h-5 object-contain" />
                  </div>
                  <h3 className="text-xs font-semibold text-gray-900">Zacoustic Survey</h3>
                </div>
                <div className="px-3 py-2.5">
                  <div className="bg-gray-100 px-2 py-1.5 rounded mb-2">
                    <div className="text-xs font-semibold text-gray-700 uppercase">Questions:</div>
                  </div>
                  
                  {/* Question 3 */}
                  <div className="mb-1.5">
                    <div className="text-xs text-gray-900 mb-1.5">* How likely is the customer to recommend us to friends or colleagues?</div>
                    <div className="flex gap-2">
                      <button 
                        className={`px-5 py-1.5 rounded text-xs font-semibold transition-colors ${
                          customerType === 'promoter' 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                        onClick={() => handleButtonClick('customer', 'promoter')}
                      >
                        Promoter
                      </button>
                      <button 
                        className={`px-5 py-1.5 rounded text-xs font-semibold transition-colors ${
                          customerType === 'detractor' 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                        onClick={() => handleButtonClick('customer', 'detractor')}
                      >
                        Detractor
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="mt-3">
                    <button 
                      className={`px-5 py-1.5 rounded text-xs font-semibold transition-colors ${
                        isSubmitted
                          ? 'bg-purple-400 text-white cursor-default'
                          : isFormComplete 
                          ? 'bg-green-600 text-white hover:bg-green-700 cursor-pointer' 
                          : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                      }`}
                      onClick={handleSubmit}
                      disabled={!isFormComplete || isSubmitted}
                    >
                      {isSubmitted ? 'Survey Submitted!' : 'Submit Survey'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
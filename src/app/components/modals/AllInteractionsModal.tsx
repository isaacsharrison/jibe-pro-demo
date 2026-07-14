import { DateRangePicker } from '../DateRangePicker';
import { ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect, useMemo } from 'react';

interface AllInteractionsModalProps {
  showAllInteractions: boolean;
  setShowAllInteractions: (show: boolean) => void;
  showQAAuditModal: boolean;
  setShowQAAuditModal: (show: boolean) => void;
  allInteractionsSearch: string;
  setAllInteractionsSearch: (search: string) => void;
  allInteractionsPage: number;
  setAllInteractionsPage: (page: number | ((p: number) => number)) => void;
  allInteractionsDateRange: { from: Date; to: Date } | null;
  setAllInteractionsDateRange: (range: { from: Date; to: Date } | null) => void;
  allInteractionsSortColumn: string;
  setAllInteractionsSortColumn: (column: string) => void;
  allInteractionsSortDirection: 'asc' | 'desc';
  setAllInteractionsSortDirection: (direction: 'asc' | 'desc') => void;
  allInteractionsSelectedAgent: string;
  setAllInteractionsSelectedAgent: (agent: string) => void;
  allInteractionsSelectedReason: string;
  setAllInteractionsSelectedReason: (reason: string) => void;
  allInteractionsSelectedChannel: string;
  setAllInteractionsSelectedChannel: (channel: string) => void;
  allInteractionsSearched: boolean;
  setAllInteractionsSearched: (searched: boolean) => void;
  generateAllInteractions: () => any[];
  setCurrentAuditAgent: (agent: any) => void;
  setIsViewingCompletedAudit: (viewing: boolean) => void;
  setAuditAnswers: (answers: any) => void;
  setCriticalErrors: (errors: any) => void;
  setJibeSession: (session: any) => void;
  setSelectedAuditForm: (form: string) => void;
}

export function AllInteractionsModal(props: AllInteractionsModalProps) {
  const [agentDropdownOpen, setAgentDropdownOpen] = useState(false);
  const [reasonDropdownOpen, setReasonDropdownOpen] = useState(false);
  const [channelDropdownOpen, setChannelDropdownOpen] = useState(false);
  const agentDropdownRef = useRef<HTMLDivElement>(null);
  const reasonDropdownRef = useRef<HTMLDivElement>(null);
  const channelDropdownRef = useRef<HTMLDivElement>(null);
  
  // Store the filters that were active when Find was clicked
  const [searchedAgent, setSearchedAgent] = useState('');
  const [searchedReason, setSearchedReason] = useState('');
  const [searchedChannel, setSearchedChannel] = useState('');
  
  const agents = ['Juan Dela Cruz', 'Maria Santos', 'Jose Ramirez', 'Ana Lopez', 'Miguel Reyes', 'Carla Mendoza', 'Daniel Cruz', 'Patricia Flores', 'Roberto Garcia', 'Liza Bautista', 'Antonio Villanueva', 'Sofia Navarro', 'Ramon Castillo', 'Erika Valdez', 'Mark Aquino'];
  const reasons = ['Outage / Blackout', 'Refund', 'Payments', 'Billing', 'Auto Renewal', 'Technical Support', 'Account Changes', 'Service Inquiry', 'Product Information', 'Complaint'];
  const channels = ['Phone', 'Email', 'Chat', 'Social Media'];
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (agentDropdownRef.current && !agentDropdownRef.current.contains(event.target as Node)) {
        setAgentDropdownOpen(false);
      }
      if (reasonDropdownRef.current && !reasonDropdownRef.current.contains(event.target as Node)) {
        setReasonDropdownOpen(false);
      }
      if (channelDropdownRef.current && !channelDropdownRef.current.contains(event.target as Node)) {
        setChannelDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  // Generate base interactions data only when Find is clicked with specific filters
  const baseInteractionsData = useMemo(() => {
    if (!props.allInteractionsSearched) return [];
    
    const pickChoices = ['Suggested', 'Not Optimal'];
    const npsScores = [10, 15, 22, 28, 35, 42, 48, 55, 62, 68, 75, 82, 88];
    
    let data = [];
    for (let i = 0; i < 20; i++) {
      const randomPickChoice = pickChoices[Math.floor(Math.random() * pickChoices.length)];
      const randomNps = npsScores[Math.floor(Math.random() * npsScores.length)];
      
      // Generate random date in December
      const day = Math.floor(Math.random() * 30) + 1;
      const hour = Math.floor(Math.random() * 24);
      const minute = Math.floor(Math.random() * 60);
      const dateStr = `12/${day} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
      
      // Generate random AHT
      const ahtMinutes = Math.floor(Math.random() * 20) + 5;
      const ahtSeconds = Math.floor(Math.random() * 60);
      const ahtStr = `${ahtMinutes}:${String(ahtSeconds).padStart(2, '0')}`;
      
      // Generate random interaction ID
      const interactionId = `INT-${String(Math.floor(Math.random() * 900000) + 100000)}`;
      
      // Use the filters that were set when Find was clicked
      const agent = searchedAgent || agents[Math.floor(Math.random() * agents.length)];
      const reason = searchedReason || reasons[Math.floor(Math.random() * reasons.length)];
      const channel = searchedChannel || channels[Math.floor(Math.random() * channels.length)];
      
      data.push({
        interactionId,
        when: dateStr,
        reason: reason,
        agent: agent,
        channel: channel,
        pickChoice: randomPickChoice,
        aht: ahtStr,
        rfcKpi: randomNps
      });
    }
    
    // Apply filters - only filter if a specific value was set when Find was clicked
    if (searchedAgent) {
      data = data.filter(interaction => interaction.agent === searchedAgent);
    }
    
    if (searchedReason) {
      data = data.filter(interaction => interaction.reason === searchedReason);
    }
    
    if (searchedChannel) {
      data = data.filter(interaction => interaction.channel === searchedChannel);
    }
    
    return data;
  }, [props.allInteractionsSearched, searchedAgent, searchedReason, searchedChannel]);
  
  if (!props.showAllInteractions) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/20 z-[199] transition-opacity duration-300"
        onClick={() => {
          props.setShowAllInteractions(false);
          props.setShowQAAuditModal(false);
          props.setAllInteractionsDateRange(null);
          props.setAllInteractionsSelectedAgent('');
          props.setAllInteractionsSelectedReason('');
          props.setAllInteractionsSelectedChannel('');
          props.setAllInteractionsSearched(false);
          props.setAllInteractionsSearch('');
        }}
      />
      
      <div 
        className="fixed top-0 right-0 h-full w-[82%] bg-white shadow-2xl z-[200] transform transition-transform duration-300 ease-out flex"
        style={{ animation: 'slideInRight 0.3s ease-out' }}
      >
        <div 
          className={`w-12 flex-shrink-0 flex items-center justify-center z-[200] cursor-pointer transition-colors duration-700 ease-in-out ${
            !props.showQAAuditModal ? 'bg-[#0076CE] hover:bg-[#005a9e]' : 'bg-[#3d3d3d] hover:bg-[#4d4d4d]'
          }`}
          onClick={() => props.setShowQAAuditModal(false)}
        >
          <div className="transform -rotate-90 whitespace-nowrap text-white text-xs font-semibold tracking-wider">
            ALL INTERACTIONS
          </div>
        </div>
        
        <div className={`flex-1 overflow-y-auto transition-all duration-300 ${props.showQAAuditModal ? 'blur-[2px]' : ''}`}>
          <div className="border-b border-gray-200 p-6 flex justify-between items-start sticky top-0 bg-white z-10">
            <div className="flex-1">
              <h2 className="text-[18px] font-semibold text-gray-900 mb-4">All Interactions</h2>
              
              {/* Filters Row */}
              <div className="flex items-center gap-2 mb-3">
                <DateRangePicker onRangeSelect={(range) => {
                  props.setAllInteractionsDateRange(range);
                }} />
                
                {/* Agent Filter Dropdown */}
                <div className="relative" ref={agentDropdownRef}>
                  <button
                    onClick={() => setAgentDropdownOpen(!agentDropdownOpen)}
                    className="px-4 py-2 border border-gray-400 rounded-lg text-[13px] bg-white hover:bg-gray-50 flex items-center gap-2 min-w-[180px] justify-between shadow-md"
                  >
                    <span className={props.allInteractionsSelectedAgent ? 'text-gray-900' : 'text-gray-500'}>
                      {props.allInteractionsSelectedAgent || 'Select Agent'}
                    </span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {agentDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded shadow-lg z-50 max-h-60 overflow-y-auto">
                      {agents.map((agent) => (
                        <button
                          key={agent}
                          onClick={() => {
                            props.setAllInteractionsSelectedAgent(agent);
                            setAgentDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left text-[13px] hover:bg-gray-100"
                        >
                          {agent}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Reason Filter Dropdown */}
                <div className="relative" ref={reasonDropdownRef}>
                  <button
                    onClick={() => setReasonDropdownOpen(!reasonDropdownOpen)}
                    className="px-4 py-2 border border-gray-400 rounded-lg text-[13px] bg-white hover:bg-gray-50 flex items-center gap-2 min-w-[200px] justify-between shadow-md"
                  >
                    <span className={props.allInteractionsSelectedReason ? 'text-gray-900' : 'text-gray-500'}>
                      {props.allInteractionsSelectedReason || 'Select Reason for Contact'}
                    </span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {reasonDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded shadow-lg z-50 max-h-60 overflow-y-auto">
                      {reasons.map((reason) => (
                        <button
                          key={reason}
                          onClick={() => {
                            props.setAllInteractionsSelectedReason(reason);
                            setReasonDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left text-[13px] hover:bg-gray-100"
                        >
                          {reason}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Channel Filter Dropdown */}
                <div className="relative" ref={channelDropdownRef}>
                  <button
                    onClick={() => setChannelDropdownOpen(!channelDropdownOpen)}
                    className="px-4 py-2 border border-gray-400 rounded-lg text-[13px] bg-white hover:bg-gray-50 flex items-center gap-2 min-w-[150px] justify-between shadow-md"
                  >
                    <span className={props.allInteractionsSelectedChannel ? 'text-gray-900' : 'text-gray-500'}>
                      {props.allInteractionsSelectedChannel || 'Select Channel'}
                    </span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {channelDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded shadow-lg z-50 max-h-60 overflow-y-auto">
                      {channels.map((channel) => (
                        <button
                          key={channel}
                          onClick={() => {
                            props.setAllInteractionsSelectedChannel(channel);
                            setChannelDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left text-[13px] hover:bg-gray-100"
                        >
                          {channel}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Find Button */}
                <button
                  onClick={() => {
                    props.setAllInteractionsSearched(true);
                    props.setAllInteractionsPage(1);
                    setSearchedAgent(props.allInteractionsSelectedAgent);
                    setSearchedReason(props.allInteractionsSelectedReason);
                    setSearchedChannel(props.allInteractionsSelectedChannel);
                  }}
                  className="px-6 py-2 bg-[#0076CE] text-white rounded text-[13px] hover:bg-[#005a9e] font-semibold"
                >
                  Find
                </button>
              </div>
              
              {/* Search Bar */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Search by Interaction ID"
                  value={props.allInteractionsSearch}
                  onChange={(e) => {
                    props.setAllInteractionsSearch(e.target.value);
                  }}
                  className="w-96 px-4 py-2 border border-gray-300 rounded text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <button 
              onClick={() => {
                props.setShowAllInteractions(false);
                props.setAllInteractionsDateRange(null);
                props.setAllInteractionsSelectedAgent('');
                props.setAllInteractionsSelectedReason('');
                props.setAllInteractionsSelectedChannel('');
                props.setAllInteractionsSearched(false);
                props.setAllInteractionsSearch('');
              }}
              className="text-gray-400 hover:text-gray-600 transition-colors ml-4"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-6">
            <div className="bg-white rounded-lg">
              <table className="w-full">
                <thead>
                  <tr className="border-t-2 border-b-2 border-black">
                    {['interactionId', 'when', 'reason', 'agent', 'pickChoice'].map((col) => (
                      <th 
                        key={col}
                        className="text-left px-4 py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50"
                        onClick={() => {
                          if (props.allInteractionsSortColumn === col) {
                            props.setAllInteractionsSortDirection(props.allInteractionsSortDirection === 'asc' ? 'desc' : 'asc');
                          } else {
                            props.setAllInteractionsSortColumn(col);
                            props.setAllInteractionsSortDirection('asc');
                          }
                        }}
                      >
                        <div className="flex items-center gap-1">
                          {col === 'interactionId' ? 'Interaction ID' : col === 'when' ? 'When' : col === 'reason' ? 'Reason for Contact' : col === 'agent' ? 'Agent' : 'Pick Choice'}
                          {props.allInteractionsSortColumn === col && (
                            <span>{props.allInteractionsSortDirection === 'asc' ? '▲' : '▼'}</span>
                          )}
                        </div>
                      </th>
                    ))}
                    <th className="text-left px-4 py-4 text-[12px] font-semibold text-[#0076CE]">AHT</th>
                    <th className="text-left px-4 py-4 text-[12px] font-semibold text-[#0076CE]">RFC KPI</th>
                    <th className="text-right px-4 py-4 text-[12px] font-semibold text-[#0076CE]">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {(() => {
                    // Only show data if Find button has been pressed
                    if (!props.allInteractionsSearched) {
                      return (
                        <tr>
                          <td colSpan={8} className="px-4 py-8 text-center text-[13px] text-gray-500">
                            Select filters and click "Find" to search interactions
                          </td>
                        </tr>
                      );
                    }
                    
                    // Apply search by interaction ID if provided
                    let filteredData = baseInteractionsData;
                    if (props.allInteractionsSearch) {
                      const searchLower = props.allInteractionsSearch.toLowerCase();
                      filteredData = filteredData.filter(interaction => 
                        interaction.interactionId.toLowerCase().includes(searchLower)
                      );
                    }
                    
                    // Apply date range filter if provided
                    if (props.allInteractionsDateRange) {
                      filteredData = filteredData.filter(interaction => {
                        const [datePart] = interaction.when.split(' ');
                        const [month, day] = datePart.split('/');
                        const selectedYear = props.allInteractionsDateRange!.from.getFullYear();
                        const interactionDate = new Date(selectedYear, parseInt(month) - 1, parseInt(day));
                        const fromDate = new Date(props.allInteractionsDateRange!.from.getFullYear(), props.allInteractionsDateRange!.from.getMonth(), props.allInteractionsDateRange!.from.getDate());
                        const toDate = new Date(props.allInteractionsDateRange!.to.getFullYear(), props.allInteractionsDateRange!.to.getMonth(), props.allInteractionsDateRange!.to.getDate());
                        return interactionDate >= fromDate && interactionDate <= toDate;
                      });
                    }
                    
                    if (props.allInteractionsSortColumn) {
                      filteredData.sort((a: any, b: any) => {
                        let aVal = a[props.allInteractionsSortColumn];
                        let bVal = b[props.allInteractionsSortColumn];
                        if (props.allInteractionsSortColumn === 'when') {
                          const parseDateTime = (dateStr: string) => {
                            const [date, time] = dateStr.split(' ');
                            const [month, day] = date.split('/');
                            const [hour, minute] = time.split(':');
                            return new Date(2024, parseInt(month) - 1, parseInt(day), parseInt(hour), parseInt(minute)).getTime();
                          };
                          aVal = parseDateTime(aVal);
                          bVal = parseDateTime(bVal);
                        }
                        if (aVal < bVal) return props.allInteractionsSortDirection === 'asc' ? -1 : 1;
                        if (aVal > bVal) return props.allInteractionsSortDirection === 'asc' ? 1 : -1;
                        return 0;
                      });
                    }
                    
                    const startIndex = (props.allInteractionsPage - 1) * 10;
                    const paginatedData = filteredData.slice(startIndex, startIndex + 10);
                    const totalPages = Math.ceil(filteredData.length / 10);
                    
                    return (
                      <>
                        {paginatedData.map((interaction, index) => (
                          <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="px-4 py-4 text-[12px]">{interaction.interactionId}</td>
                            <td className="px-4 py-4 text-[12px]">{interaction.when}</td>
                            <td className="px-4 py-4 text-[12px]">{interaction.reason}</td>
                            <td className="px-4 py-4 text-[12px]">{interaction.agent}</td>
                            <td className="px-4 py-4 text-[12px]">
                              <span className={interaction.pickChoice === 'Suggested' ? 'text-green-600' : 'text-orange-600'}>
                                {interaction.pickChoice}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-[12px]">{interaction.aht}</td>
                            <td className="px-4 py-4 text-[12px]">{interaction.rfcKpi} NPS</td>
                            <td className="px-4 py-4 text-right">
                              <button 
                                onClick={() => {
                                  props.setCurrentAuditAgent(interaction);
                                  props.setIsViewingCompletedAudit(false);
                                  props.setAuditAnswers({});
                                  props.setCriticalErrors({});
                                  props.setJibeSession(null);
                                  props.setSelectedAuditForm('');
                                  props.setShowQAAuditModal(true);
                                }}
                                className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-gray-100 text-gray-700 hover:bg-gray-200"
                              >
                                Audit
                              </button>
                            </td>
                          </tr>
                        ))}
                        {paginatedData.length === 0 && (
                          <tr>
                            <td colSpan={8} className="px-4 py-8 text-center text-[13px] text-gray-500">
                              No interactions found
                            </td>
                          </tr>
                        )}
                        {totalPages > 1 && (
                          <tr>
                            <td colSpan={8}>
                              <div className="mt-4 flex items-center justify-between px-4 pb-4">
                                <div className="text-[13px] text-gray-600">
                                  Page {props.allInteractionsPage} of {totalPages}
                                </div>
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => props.setAllInteractionsPage(p => Math.max(1, p - 1))}
                                    disabled={props.allInteractionsPage === 1}
                                    className="px-3 py-1 border border-gray-300 rounded text-[12px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                  >
                                    Previous
                                  </button>
                                  <button
                                    onClick={() => props.setAllInteractionsPage(p => Math.min(totalPages, p + 1))}
                                    disabled={props.allInteractionsPage === totalPages}
                                    className="px-3 py-1 border border-gray-300 rounded text-[12px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                  >
                                    Next
                                  </button>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })()}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
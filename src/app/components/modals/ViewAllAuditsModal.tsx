import { DateRangePicker } from '../DateRangePicker';

interface ViewAllAuditsModalProps {
  showViewAllAudits: boolean;
  setShowViewAllAudits: (show: boolean) => void;
  showQAAuditModal: boolean;
  setShowQAAuditModal: (show: boolean) => void;
  viewAllAuditsSearch: string;
  setViewAllAuditsSearch: (search: string) => void;
  viewAllAuditsDateRange: { from: Date; to: Date } | null;
  setViewAllAuditsDateRange: (range: { from: Date; to: Date } | null) => void;
  viewAllAuditsSortColumn: string;
  setViewAllAuditsSortColumn: (column: string) => void;
  viewAllAuditsSortDirection: 'asc' | 'desc';
  setViewAllAuditsSortDirection: (direction: 'asc' | 'desc') => void;
  viewAllAuditsPage: number;
  setViewAllAuditsPage: (page: number | ((p: number) => number)) => void;
  generateAllAuditedInteractions: () => any[];
  setCurrentAuditAgent: (agent: any) => void;
  setIsViewingCompletedAudit: (viewing: boolean) => void;
  setAuditAnswers: (answers: any) => void;
  setCriticalErrors: (errors: any) => void;
  setJibeSession: (session: any) => void;
  setSelectedAuditForm: (form: string) => void;
}

export function ViewAllAuditsModal(props: ViewAllAuditsModalProps) {
  if (!props.showViewAllAudits) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/20 z-[199] transition-opacity duration-300"
        onClick={() => {
          props.setShowViewAllAudits(false);
          props.setShowQAAuditModal(false);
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
            ALL AUDITS
          </div>
        </div>
        
        <div className={`flex-1 overflow-y-auto transition-all duration-300 ${props.showQAAuditModal ? 'blur-[2px]' : ''}`}>
          <div className="border-b border-gray-200 p-6 flex justify-between items-start sticky top-0 bg-white z-10">
            <div>
              <h2 className="text-[18px] font-semibold text-gray-900 mb-4">All Recently Audited Interactions</h2>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Search by Interaction ID, Date, Reason, or Agent..."
                  value={props.viewAllAuditsSearch}
                  onChange={(e) => {
                    props.setViewAllAuditsSearch(e.target.value);
                    props.setViewAllAuditsPage(1);
                  }}
                  className="w-96 px-4 py-2 border border-gray-300 rounded text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <DateRangePicker onRangeSelect={(range) => {
                  props.setViewAllAuditsDateRange(range);
                  props.setViewAllAuditsPage(1);
                }} />
                {props.viewAllAuditsDateRange && (
                  <button
                    onClick={() => {
                      props.setViewAllAuditsDateRange(null);
                      props.setViewAllAuditsPage(1);
                    }}
                    className="px-3 py-2 text-[12px] text-gray-600 hover:text-gray-800 underline"
                  >
                    Clear dates
                  </button>
                )}
              </div>
            </div>
            <button 
              onClick={() => {
                props.setShowViewAllAudits(false);
                props.setViewAllAuditsDateRange(null);
              }}
              className="text-gray-400 hover:text-gray-600 transition-colors"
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
                    {['interactionId', 'when', 'reason', 'agent', 'qaScore', 'jibeSession'].map((col) => (
                      <th 
                        key={col}
                        className="text-left px-4 py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50"
                        onClick={() => {
                          if (props.viewAllAuditsSortColumn === col) {
                            props.setViewAllAuditsSortDirection(props.viewAllAuditsSortDirection === 'asc' ? 'desc' : 'asc');
                          } else {
                            props.setViewAllAuditsSortColumn(col);
                            props.setViewAllAuditsSortDirection('asc');
                          }
                        }}
                      >
                        <div className="flex items-center gap-1">
                          {col === 'interactionId' ? 'Interaction ID' : 
                           col === 'when' ? 'When' : 
                           col === 'reason' ? 'Reason for Contact' : 
                           col === 'agent' ? 'Agent' : 
                           col === 'qaScore' ? 'QA Score' : 'Jibe Session'}
                          {props.viewAllAuditsSortColumn === col && (
                            <span>{props.viewAllAuditsSortDirection === 'asc' ? '▲' : '▼'}</span>
                          )}
                        </div>
                      </th>
                    ))}
                    <th className="text-right px-4 py-4 text-[12px] font-semibold text-[#0076CE]">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {(() => {
                    let auditsData = props.generateAllAuditedInteractions();
                    
                    if (props.viewAllAuditsSearch) {
                      const searchLower = props.viewAllAuditsSearch.toLowerCase();
                      auditsData = auditsData.filter(audit => 
                        audit.interactionId.toLowerCase().includes(searchLower) ||
                        audit.when.toLowerCase().includes(searchLower) ||
                        audit.reason.toLowerCase().includes(searchLower) ||
                        audit.agent.toLowerCase().includes(searchLower)
                      );
                    }
                    
                    if (props.viewAllAuditsDateRange) {
                      auditsData = auditsData.filter(audit => {
                        const [datePart] = audit.when.split(' ');
                        const [month, day] = datePart.split('/');
                        const selectedYear = props.viewAllAuditsDateRange!.from.getFullYear();
                        const auditDate = new Date(selectedYear, parseInt(month) - 1, parseInt(day));
                        const fromDate = new Date(props.viewAllAuditsDateRange!.from.getFullYear(), props.viewAllAuditsDateRange!.from.getMonth(), props.viewAllAuditsDateRange!.from.getDate());
                        const toDate = new Date(props.viewAllAuditsDateRange!.to.getFullYear(), props.viewAllAuditsDateRange!.to.getMonth(), props.viewAllAuditsDateRange!.to.getDate());
                        return auditDate >= fromDate && auditDate <= toDate;
                      });
                    }
                    
                    // Sorting logic
                    if (props.viewAllAuditsSortColumn) {
                      auditsData.sort((a: any, b: any) => {
                        let aVal = a[props.viewAllAuditsSortColumn];
                        let bVal = b[props.viewAllAuditsSortColumn];
                        
                        // Special handling for date/time column
                        if (props.viewAllAuditsSortColumn === 'when') {
                          const parseDateTime = (dateStr: string) => {
                            const [date, time] = dateStr.split(' ');
                            const [month, day] = date.split('/');
                            const [hour, minute] = time.split(':');
                            return new Date(2024, parseInt(month) - 1, parseInt(day), parseInt(hour), parseInt(minute)).getTime();
                          };
                          aVal = parseDateTime(aVal);
                          bVal = parseDateTime(bVal);
                        }
                        
                        // Special handling for QA Score (handle "Critical Fail" and numeric scores)
                        if (props.viewAllAuditsSortColumn === 'qaScore') {
                          const getNumericScore = (score: string) => {
                            if (score === 'Critical Fail') return 0;
                            return parseInt(score);
                          };
                          aVal = getNumericScore(aVal);
                          bVal = getNumericScore(bVal);
                        }
                        
                        if (aVal < bVal) return props.viewAllAuditsSortDirection === 'asc' ? -1 : 1;
                        if (aVal > bVal) return props.viewAllAuditsSortDirection === 'asc' ? 1 : -1;
                        return 0;
                      });
                    }
                    
                    const startIndex = (props.viewAllAuditsPage - 1) * 10;
                    const paginatedData = auditsData.slice(startIndex, startIndex + 10);
                    const totalPages = Math.ceil(auditsData.length / 10);
                    
                    return (
                      <>
                        {paginatedData.map((audit, index) => (
                          <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="px-4 py-4 text-[12px]">{audit.interactionId}</td>
                            <td className="px-4 py-4 text-[12px]">{audit.when}</td>
                            <td className="px-4 py-4 text-[12px]">{audit.reason}</td>
                            <td className="px-4 py-4 text-[12px]">{audit.agent}</td>
                            <td className="px-4 py-4 text-[12px]">
                              <span className={`px-3 py-1 rounded-full text-[11px] font-medium text-white ${
                                audit.qaScore === 'Critical Fail' ? 'bg-red-600' :
                                parseInt(audit.qaScore) >= 85 ? 'bg-green-500' :
                                parseInt(audit.qaScore) >= 70 ? 'bg-yellow-500' :
                                'bg-red-500'
                              }`}>
                                {audit.qaScore}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-[12px]">{audit.jibeSession}</td>
                            <td className="px-4 py-4 text-right">
                              <button 
                                onClick={() => {
                                  props.setCurrentAuditAgent(audit);
                                  props.setIsViewingCompletedAudit(true);
                                  props.setAuditAnswers(audit.answers || {});
                                  props.setCriticalErrors(audit.criticalErrors || {});
                                  props.setJibeSession(audit.jibeSession);
                                  props.setSelectedAuditForm(audit.channel || 'Phone');
                                  props.setShowQAAuditModal(true);
                                }}
                                className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-gray-100 text-gray-700 hover:bg-gray-200"
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                        {paginatedData.length === 0 && (
                          <tr>
                            <td colSpan={7} className="px-4 py-8 text-center text-[13px] text-gray-500">
                              No audits found
                            </td>
                          </tr>
                        )}
                        {totalPages > 1 && (
                          <tr>
                            <td colSpan={7}>
                              <div className="mt-4 flex items-center justify-between px-4 pb-4">
                                <div className="text-[13px] text-gray-600">
                                  Page {props.viewAllAuditsPage} of {totalPages}
                                </div>
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => props.setViewAllAuditsPage(p => Math.max(1, p - 1))}
                                    disabled={props.viewAllAuditsPage === 1}
                                    className="px-3 py-1 border border-gray-300 rounded text-[12px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                  >
                                    Previous
                                  </button>
                                  <button
                                    onClick={() => props.setViewAllAuditsPage(p => Math.min(totalPages, p + 1))}
                                    disabled={props.viewAllAuditsPage === totalPages}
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
interface ViewAllCoachingModalProps {
  showViewAllCoaching: boolean;
  setShowViewAllCoaching: (show: boolean) => void;
  viewAllCoachingSearch: string;
  setViewAllCoachingSearch: (search: string) => void;
  generateAllCompletedCoaching: () => any[];
}

export function ViewAllCoachingModal({
  showViewAllCoaching,
  setShowViewAllCoaching,
  viewAllCoachingSearch,
  setViewAllCoachingSearch,
  generateAllCompletedCoaching
}: ViewAllCoachingModalProps) {
  if (!showViewAllCoaching) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 z-[199] transition-opacity duration-300"
        onClick={() => setShowViewAllCoaching(false)}
      />
      
      {/* Slide-out Panel */}
      <div 
        className="fixed top-0 right-0 h-full w-[82%] bg-white shadow-2xl z-[200] transform transition-transform duration-300 ease-out flex"
        style={{ animation: 'slideInRight 0.3s ease-out' }}
      >
        {/* Tab on left edge */}
        <div 
          className="w-12 flex-shrink-0 flex items-center justify-center z-[200] cursor-pointer transition-colors duration-700 ease-in-out bg-green-900 hover:bg-green-800"
          onClick={() => setShowViewAllCoaching(false)}
        >
          <div className="transform -rotate-90 whitespace-nowrap text-white text-xs font-semibold tracking-wider">
            ALL COACHING
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Header */}
          <div className="border-b border-gray-200 p-6 flex justify-between items-start sticky top-0 bg-white z-10">
            <div>
              <h2 className="text-[18px] font-semibold text-gray-900 mb-4">All Completed Coaching</h2>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Search by Agent or Date..."
                  value={viewAllCoachingSearch}
                  onChange={(e) => setViewAllCoachingSearch(e.target.value)}
                  className="w-96 px-4 py-2 border border-gray-300 rounded text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <button 
              onClick={() => {
                setShowViewAllCoaching(false);
                setViewAllCoachingSearch('');
              }}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Table Content */}
          <div className="p-6">
            <div className="bg-white border border-gray-200 rounded-lg">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-300 bg-gray-50">
                    <th className="text-left px-4 py-3 text-[12px] font-semibold">Agent</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold">Coached</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold">Pre-Coach Jibe Metrics</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold">Post-Coach Jibe Metrics</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold">Coaching Success</th>
                    <th className="text-right px-4 py-3 text-[12px] font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {(() => {
                    let coachingData = generateAllCompletedCoaching();
                    
                    if (viewAllCoachingSearch) {
                      const searchLower = viewAllCoachingSearch.toLowerCase();
                      coachingData = coachingData.filter(coaching => 
                        coaching.agent.toLowerCase().includes(searchLower) ||
                        coaching.coached.toLowerCase().includes(searchLower)
                      );
                    }
                    
                    return coachingData.length > 0 ? (
                      coachingData.map((coaching, index) => (
                        <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                          <td className="px-4 py-3 text-[12px]">{coaching.agent}</td>
                          <td className="px-4 py-3 text-[12px]">{coaching.coached}</td>
                          <td className="px-4 py-3 text-[12px]">{coaching.preCoachMetrics}</td>
                          <td className="px-4 py-3 text-[12px]">{coaching.postCoachMetrics}</td>
                          <td className="px-4 py-3 text-[12px]">
                            <span className={`px-3 py-1 rounded-full text-[11px] font-medium text-white ${
                              coaching.success === 'Successful' ? 'bg-green-500' : 
                              coaching.success === 'Unsuccessful' ? 'bg-red-500' : 
                              'bg-gray-400'
                            }`}>
                              {coaching.success}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-white text-gray-700 hover:bg-gray-50">
                              View
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-[13px] text-gray-500">
                          No coaching sessions found
                        </td>
                      </tr>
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

import React from 'react';

interface SettingsPageProps {
  npsGoal: number;
  setNpsGoal: (value: number) => void;
  resolutionGoal: number;
  setResolutionGoal: (value: number) => void;
  ahtGoal: number;
  setAhtGoal: (value: number) => void;
  qaScoreGoal: number;
  setQaScoreGoal: (value: number) => void;
  weeklyJibeSessionsGoal: number;
  setWeeklyJibeSessionsGoal: (value: number) => void;
  weeklyAuditsSupGoal: number;
  setWeeklyAuditsSupGoal: (value: number) => void;
  weeklyAuditsQAGoal: number;
  setWeeklyAuditsQAGoal: (value: number) => void;
  npsYellowThreshold: number;
  setNpsYellowThreshold: (value: number) => void;
  npsRedThreshold: number;
  setNpsRedThreshold: (value: number) => void;
  resolutionYellowThreshold: number;
  setResolutionYellowThreshold: (value: number) => void;
  resolutionRedThreshold: number;
  setResolutionRedThreshold: (value: number) => void;
  ahtYellowThreshold: number;
  setAhtYellowThreshold: (value: number) => void;
  ahtRedThreshold: number;
  setAhtRedThreshold: (value: number) => void;
  qaScoreYellowThreshold: number;
  setQaScoreYellowThreshold: (value: number) => void;
  qaScoreRedThreshold: number;
  setQaScoreRedThreshold: (value: number) => void;
}

export function SettingsPage({
  npsGoal,
  setNpsGoal,
  resolutionGoal,
  setResolutionGoal,
  ahtGoal,
  setAhtGoal,
  qaScoreGoal,
  setQaScoreGoal,
  weeklyJibeSessionsGoal,
  setWeeklyJibeSessionsGoal,
  weeklyAuditsSupGoal,
  setWeeklyAuditsSupGoal,
  weeklyAuditsQAGoal,
  setWeeklyAuditsQAGoal,
  npsYellowThreshold,
  setNpsYellowThreshold,
  npsRedThreshold,
  setNpsRedThreshold,
  resolutionYellowThreshold,
  setResolutionYellowThreshold,
  resolutionRedThreshold,
  setResolutionRedThreshold,
  ahtYellowThreshold,
  setAhtYellowThreshold,
  ahtRedThreshold,
  setAhtRedThreshold,
  qaScoreYellowThreshold,
  setQaScoreYellowThreshold,
  qaScoreRedThreshold,
  setQaScoreRedThreshold,
}: SettingsPageProps) {
  return (
    <div className="flex-1 ml-0 lg:ml-[198px] min-h-screen bg-[#f5f5f5]">
      <div className="max-w-[900px] px-8 py-8">
        <h1 className="text-[30px] font-normal mb-6" style={{ color: '#0076CE' }}>Settings</h1>
        
        {/* Goals Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="border-l-4 border-[#0076CE] px-8 py-6">
            <h2 className="text-[20px] font-semibold mb-6" style={{ color: '#0076CE' }}>Goals</h2>
            
            <div className="space-y-6">
              {/* NPS Goal */}
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <label className="block text-[14px] font-semibold mb-1" style={{ color: '#333333' }}>
                    NPS Goal
                  </label>
                  <p className="text-[12px] text-gray-500">Target Net Promoter Score percentage</p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={npsGoal}
                    onChange={(e) => setNpsGoal(Number(e.target.value))}
                    className="w-[120px] px-4 py-2 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                    min="0"
                    max="100"
                  />
                </div>
              </div>
              
              {/* Resolution Goal */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <div className="flex-1">
                  <label className="block text-[14px] font-semibold mb-1" style={{ color: '#333333' }}>
                    Resolution Goal
                  </label>
                  <p className="text-[12px] text-gray-500">Target resolution rate percentage</p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={resolutionGoal}
                    onChange={(e) => setResolutionGoal(Number(e.target.value))}
                    className="w-[120px] px-4 py-2 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                    min="0"
                    max="100"
                  />
                </div>
              </div>
              
              {/* AHT Goal */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <div className="flex-1">
                  <label className="block text-[14px] font-semibold mb-1" style={{ color: '#333333' }}>
                    AHT Goal
                  </label>
                  <p className="text-[12px] text-gray-500">Target average handle time in seconds</p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={ahtGoal}
                    onChange={(e) => setAhtGoal(Number(e.target.value))}
                    className="w-[120px] px-4 py-2 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                    min="0"
                  />
                </div>
              </div>
              
              {/* QA Score Goal */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <div className="flex-1">
                  <label className="block text-[14px] font-semibold mb-1" style={{ color: '#333333' }}>
                    QA Score Goal
                  </label>
                  <p className="text-[12px] text-gray-500">Target quality assurance score percentage</p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={qaScoreGoal}
                    onChange={(e) => setQaScoreGoal(Number(e.target.value))}
                    className="w-[120px] px-4 py-2 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                    min="0"
                    max="100"
                  />
                </div>
              </div>
              
              {/* Weekly Jibe Sessions Goal */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <div className="flex-1">
                  <label className="block text-[14px] font-semibold mb-1" style={{ color: '#333333' }}>
                    Weekly Jibe Sessions
                  </label>
                  <p className="text-[12px] text-gray-500">Target number of Jibe Sessions per agent per week</p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={weeklyJibeSessionsGoal}
                    onChange={(e) => setWeeklyJibeSessionsGoal(Number(e.target.value))}
                    className="w-[120px] px-4 py-2 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                    min="0"
                  />
                </div>
              </div>
              
              {/* Weekly Audits (Sup) Goal */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <div className="flex-1">
                  <label className="block text-[14px] font-semibold mb-1" style={{ color: '#333333' }}>
                    Weekly Audits (Sup)
                  </label>
                  <p className="text-[12px] text-gray-500">Target number of supervisor audits per agent per week</p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={weeklyAuditsSupGoal}
                    onChange={(e) => setWeeklyAuditsSupGoal(Number(e.target.value))}
                    className="w-[120px] px-4 py-2 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                    min="0"
                  />
                </div>
              </div>
              
              {/* Weekly Audits (QA) Goal */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <div className="flex-1">
                  <label className="block text-[14px] font-semibold mb-1" style={{ color: '#333333' }}>
                    Weekly Audits (QA)
                  </label>
                  <p className="text-[12px] text-gray-500">Target number of QA audits per agent per week</p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={weeklyAuditsQAGoal}
                    onChange={(e) => setWeeklyAuditsQAGoal(Number(e.target.value))}
                    className="w-[120px] px-4 py-2 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                    min="0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Ranges Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="border-l-4 border-[#0076CE] px-8 py-6">
            <h2 className="text-[20px] font-semibold mb-6" style={{ color: '#0076CE' }}>Ranges</h2>
            <p className="text-[12px] text-gray-500 mb-6">Set color thresholds for KPI displays across all dashboards</p>
            
            <div className="space-y-8">
              {/* NPS Ranges */}
              <div>
                <h3 className="text-[16px] font-semibold mb-4" style={{ color: '#333333' }}>NPS Score</h3>
                <div className="space-y-4 pl-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#008000' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Green (Goal or above)</span>
                    </div>
                    <div className="text-[14px] text-gray-500">≥ {npsGoal}</div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#FFA500' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Yellow (Warning)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={npsYellowThreshold}
                        onChange={(e) => setNpsYellowThreshold(Number(e.target.value))}
                        className="w-[100px] px-3 py-1 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                        min="0"
                        max={npsGoal - 1}
                      />
                      <span className="text-[14px] text-gray-500">to {npsGoal - 1}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#D8282B' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Red (Critical)</span>
                    </div>
                    <div className="text-[14px] text-gray-500">&lt; {npsYellowThreshold}</div>
                  </div>
                </div>
              </div>
              
              {/* Resolution Ranges */}
              <div className="pt-6 border-t border-gray-200">
                <h3 className="text-[16px] font-semibold mb-4" style={{ color: '#333333' }}>Resolution Rate</h3>
                <div className="space-y-4 pl-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#008000' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Green (Goal or above)</span>
                    </div>
                    <div className="text-[14px] text-gray-500">≥ {resolutionGoal}</div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#FFA500' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Yellow (Warning)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={resolutionYellowThreshold}
                        onChange={(e) => setResolutionYellowThreshold(Number(e.target.value))}
                        className="w-[100px] px-3 py-1 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                        min="0"
                        max={resolutionGoal - 1}
                      />
                      <span className="text-[14px] text-gray-500">to {resolutionGoal - 1}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#D8282B' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Red (Critical)</span>
                    </div>
                    <div className="text-[14px] text-gray-500">&lt; {resolutionYellowThreshold}</div>
                  </div>
                </div>
              </div>
              
              {/* AHT Ranges */}
              <div className="pt-6 border-t border-gray-200">
                <h3 className="text-[16px] font-semibold mb-4" style={{ color: '#333333' }}>Average Handle Time (AHT)</h3>
                <div className="space-y-4 pl-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#008000' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Green (Goal or below)</span>
                    </div>
                    <div className="text-[14px] text-gray-500">≤ {ahtGoal}</div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#FFA500' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Yellow (Warning)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] text-gray-500">{ahtGoal + 1} to</span>
                      <input
                        type="number"
                        value={ahtYellowThreshold}
                        onChange={(e) => setAhtYellowThreshold(Number(e.target.value))}
                        className="w-[100px] px-3 py-1 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                        min={ahtGoal + 1}
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#D8282B' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Red (Critical)</span>
                    </div>
                    <div className="text-[14px] text-gray-500">&gt; {ahtYellowThreshold}</div>
                  </div>
                </div>
              </div>
              
              {/* QA Score Ranges */}
              <div className="pt-6 border-t border-gray-200">
                <h3 className="text-[16px] font-semibold mb-4" style={{ color: '#333333' }}>QA Score</h3>
                <div className="space-y-4 pl-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#008000' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Green (Goal or above)</span>
                    </div>
                    <div className="text-[14px] text-gray-500">≥ {qaScoreGoal}</div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#FFA500' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Yellow (Warning)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={qaScoreYellowThreshold}
                        onChange={(e) => setQaScoreYellowThreshold(Number(e.target.value))}
                        className="w-[100px] px-3 py-1 border border-gray-300 rounded-md text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-[#0076CE] focus:border-transparent"
                        min="0"
                        max={qaScoreGoal - 1}
                      />
                      <span className="text-[14px] text-gray-500">to {qaScoreGoal - 1}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: '#D8282B' }}></div>
                      <span className="text-[14px]" style={{ color: '#333333' }}>Red (Critical)</span>
                    </div>
                    <div className="text-[14px] text-gray-500">&lt; {qaScoreYellowThreshold}</div>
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

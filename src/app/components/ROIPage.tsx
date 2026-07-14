import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ComposedChart, Tooltip } from 'recharts';

const roiChartData = [
  { month: 'Jan', savings: 87000, net: -255000 },
  { month: 'Feb', savings: 178000, net: -164000 },
  { month: 'Mar', savings: 271000, net: -71000 },
  { month: 'Apr', savings: 368000, net: 26000 },
  { month: 'May', savings: 467000, net: 125000 },
  { month: 'Jun', savings: 572000, net: 230000 },
  { month: 'Jul', savings: 680000, net: 338000 },
  { month: 'Aug', savings: 791000, net: 449000 },
  { month: 'Sep', savings: 905000, net: 563000 },
  { month: 'Oct', savings: 1022000, net: 680000 },
  { month: 'Nov', savings: 1141000, net: 799000 },
  { month: 'Dec', savings: 1240000, net: 898000 },
];

const summaryCards = [
  { label: 'Annual Cost Savings', value: '$1,240,000', change: '+18%', color: '#008000' },
  { label: 'Productivity Gain', value: '34%', change: '+5.2 pts', color: '#008000' },
  { label: 'Handle Time Reduction', value: '22%', change: '-48 sec', color: '#008000' },
  { label: 'Payback Period', value: '4.2 mo', change: 'vs 12 mo avg', color: '#0076CE' },
];

const costInputs = [
  { label: 'Number of Agents', value: '320' },
  { label: 'Avg Agent Salary (Annual)', value: '$42,000' },
  { label: 'Avg Handle Time (Before)', value: '6:12 min' },
  { label: 'Avg Handle Time (After)', value: '4:50 min' },
  { label: 'Monthly Platform Cost', value: '$28,500' },
  { label: 'Training & Onboarding', value: '$14,200' },
];

const roiBreakdown = [
  { label: 'Labor Cost Savings (AHT)', value: '$892,400', positive: true },
  { label: 'QA Efficiency Savings', value: '$187,200', positive: true },
  { label: 'Attrition Reduction', value: '$215,000', positive: true },
  { label: 'Survey Cost Avoidance', value: '$96,400', positive: true },
  { label: 'Total Platform Cost', value: '-$342,000', positive: false },
  { label: 'Net Annual Benefit', value: '$1,049,000', positive: true },
];

const outcomeSections = [
  { title: 'Agent Performance', items: [
    { label: 'CSAT Improvement', value: '+12 pts' },
    { label: 'First Call Resolution', value: '+9%' },
    { label: 'Escalation Rate', value: '-31%' },
  ]},
  { title: 'Operational Efficiency', items: [
    { label: 'Coaching Time Saved', value: '6 hrs/wk' },
    { label: 'QA Coverage', value: '100%' },
    { label: 'Ramp Time Reduction', value: '-28%' },
  ]},
  { title: 'Customer Impact', items: [
    { label: 'NPS Lift', value: '+18 pts' },
    { label: 'Repeat Contacts', value: '-22%' },
    { label: 'Survey Response Rate', value: '+41%' },
  ]},
];

export function ROIPage() {
  return (
    <div className="flex-1 ml-0 lg:ml-[198px] min-h-screen bg-[#f5f5f5]">
      <div className="bg-[#f5f5f5] py-4 sticky top-0 z-[120]">
        <div className="max-w-[1400px] px-8">
          <h1 className="text-[30px] font-normal mb-1">ROI Calculator</h1>
          <p className="text-[13px] text-[#0076CE]">Return on Investment Analysis</p>
        </div>
      </div>
      <div className="max-w-[1400px] px-8 py-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          {summaryCards.map((card) => (
            <div key={card.label} className="bg-white rounded-lg px-4 py-4 shadow-sm">
              <div className="text-[12px] text-gray-500 uppercase tracking-wide mb-1">{card.label}</div>
              <div className="text-[32px] font-bold leading-none mb-1" style={{ color: card.color }}>{card.value}</div>
              <div className="text-[11px] font-semibold" style={{ color: card.color }}>{card.change} vs prior period</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-lg px-6 py-5 shadow-sm">
            <h2 className="text-[15px] font-semibold text-[#0076CE] mb-4">Cost Inputs</h2>
            <div className="space-y-3">
              {costInputs.map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <span className="text-[13px] text-gray-600">{row.label}</span>
                  <span className="text-[13px] font-semibold text-[#333333]">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg px-6 py-5 shadow-sm">
            <h2 className="text-[15px] font-semibold text-[#0076CE] mb-4">ROI Breakdown</h2>
            <div className="space-y-3">
              {roiBreakdown.map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <span className="text-[13px] text-gray-600">{row.label}</span>
                  <span className="text-[13px] font-semibold" style={{ color: row.positive ? '#008000' : '#D8282B' }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg px-6 py-5 shadow-sm mb-6">
          <h2 className="text-[15px] font-semibold text-[#0076CE] mb-4">Cumulative ROI Over Time</h2>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={roiChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                <Bar dataKey="savings" name="Cumulative Savings" fill="#008000" opacity={0.3} />
                <Line type="monotone" dataKey="net" name="Net ROI" stroke="#0076CE" strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {outcomeSections.map((section) => (
            <div key={section.title} className="bg-white rounded-lg px-5 py-4 shadow-sm">
              <h3 className="text-[13px] font-semibold text-[#0076CE] mb-3">{section.title}</h3>
              <div className="space-y-2">
                {section.items.map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-[12px] text-gray-600">{item.label}</span>
                    <span className="text-[12px] font-semibold text-[#008000]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

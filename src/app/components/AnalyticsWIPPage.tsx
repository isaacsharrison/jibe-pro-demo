import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Download, Calendar, ChevronDown, FileText, Users, Target, Award, Activity, TrendingUp, TrendingDown, Building2, ClipboardList, Phone, Mail, MessageSquare, Globe, Smile, CheckCircle, BarChart3, Zap, AlertTriangle, AlertCircle, ThumbsUp, HelpCircle, Eye, X } from 'lucide-react';
import { DateRangePicker } from './DateRangePicker';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { differenceInDays, addDays, format as formatDate, startOfMonth, addMonths, differenceInMonths } from 'date-fns';

type ReportType = 'summary' | 'predictions' | 'agentkpi';
type ViewType = 'snapshot' | 'weekoverweek' | 'daybyday' | 'monthovermonth';
type IndividualType = 'all' | 'eb' | 'customercare';
type TicketFormatType = 'opendate' | 'closeddate' | 'predictiondate' | 'cxresponsedate';
type DataFormatType = 'customer' | 'hybrid';

type AnalyticsWIPPageProps = {
  currentView: 'executive' | 'manager' | 'supervisor' | 'agent' | 'survey' | 'admin';
  dateRange?: { from: Date; to: Date };
  setDateRange?: (range: { from: Date; to: Date }) => void;
};

export default function AnalyticsWIPPage({ currentView, dateRange: propDateRange, setDateRange: propSetDateRange }: AnalyticsWIPPageProps) {
  const [selectedReport, setSelectedReport] = useState<ReportType>('summary');
  const [selectedView, setSelectedView] = useState<ViewType>('snapshot');
  const [reportDropdownOpen, setReportDropdownOpen] = useState(false);
  const [viewDropdownOpen, setViewDropdownOpen] = useState(false);
  const [selectedIndividual, setSelectedIndividual] = useState<IndividualType>('all');
  const [individualDropdownOpen, setIndividualDropdownOpen] = useState(false);
  const [selectedTicketFormat, setSelectedTicketFormat] = useState<TicketFormatType>('opendate');
  const [ticketFormatDropdownOpen, setTicketFormatDropdownOpen] = useState(false);
  const [selectedDataFormat, setSelectedDataFormat] = useState<DataFormatType>('customer');
  const [dataFormatDropdownOpen, setDataFormatDropdownOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const reportDropdownRef = useRef<HTMLDivElement>(null);
  const viewDropdownRef = useRef<HTMLDivElement>(null);
  const individualDropdownRef = useRef<HTMLDivElement>(null);
  const ticketFormatDropdownRef = useRef<HTMLDivElement>(null);
  const dataFormatDropdownRef = useRef<HTMLDivElement>(null);

  const getDefaultDateRange = () => {
    const to = new Date();
    const from = new Date();
    if (selectedView === 'monthovermonth') {
      from.setDate(to.getDate() - 90); // Last 3 months
    } else {
      from.setDate(to.getDate() - 30);
    }
    return { from, to };
  };

  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>(propDateRange || getDefaultDateRange());

  // Sync with prop when it changes from parent
  useEffect(() => {
    if (propDateRange) {
      const propFrom = propDateRange.from.getTime();
      const propTo = propDateRange.to.getTime();
      const currentFrom = dateRange.from.getTime();
      const currentTo = dateRange.to.getTime();
      
      if (propFrom !== currentFrom || propTo !== currentTo) {
        setDateRange(propDateRange);
      }
    }
  }, [propDateRange?.from.getTime(), propDateRange?.to.getTime()]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (reportDropdownRef.current && !reportDropdownRef.current.contains(event.target as Node)) {
        setReportDropdownOpen(false);
      }
      if (viewDropdownRef.current && !viewDropdownRef.current.contains(event.target as Node)) {
        setViewDropdownOpen(false);
      }
      if (individualDropdownRef.current && !individualDropdownRef.current.contains(event.target as Node)) {
        setIndividualDropdownOpen(false);
      }
      if (ticketFormatDropdownRef.current && !ticketFormatDropdownRef.current.contains(event.target as Node)) {
        setTicketFormatDropdownOpen(false);
      }
      if (dataFormatDropdownRef.current && !dataFormatDropdownRef.current.contains(event.target as Node)) {
        setDataFormatDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Reset date range to last 30 days when switching views
  useEffect(() => {
    setDateRange(getDefaultDateRange());
  }, [selectedView]);

  const isDefaultDateRange = () => {
    const defaultRange = getDefaultDateRange();
    const isSameDate = (date1: Date, date2: Date) => {
      return date1.toDateString() === date2.toDateString();
    };
    return isSameDate(dateRange.from, defaultRange.from) && isSameDate(dateRange.to, defaultRange.to);
  };

  const getDateRangeDisplay = () => {
    if (isDefaultDateRange()) {
      return '- Last 30 days';
    }
    return `- ${formatDate(dateRange.from, 'MMM d, yyyy')} to ${formatDate(dateRange.to, 'MMM d, yyyy')}`;
  };

  const handleDownloadReport = () => {
    if (selectedReport === 'summary') {
      setShowPdfPreview(true);
    } else {
      console.log(`Downloading ${selectedReport} report - ${selectedView} view`);
    }
  };

  const handleActualDownload = () => {
    console.log(`Downloading PDF: ${selectedReport} report - ${selectedView} view`);
    // Actual PDF download logic would go here
    setShowPdfPreview(false);
  };

  const reportTypeLabels = {
    summary: 'Summary Report',
    predictions: 'Predictions and Outcomes',
    agentkpi: 'Agent KPI'
  };

  const viewTypeLabels = {
    snapshot: 'Snapshot',
    monthovermonth: 'Month -over- Month',
    weekoverweek: 'Week -over- Week',
    daybyday: 'Day -over- Day'
  };

  const individualTypeLabels = {
    all: 'All',
    eb: 'E&B',
    customercare: 'Customer Care'
  };

  const ticketFormatTypeLabels = {
    opendate: 'Open Date',
    closeddate: 'Closed Date',
    predictiondate: 'Prediction Date',
    cxresponsedate: 'CX Response Date'
  };

  const dataFormatTypeLabels = {
    customer: 'Customer',
    hybrid: 'Hybrid'
  };

  const viewTypeTooltips = {
    snapshot: 'Overall aggregate scores for the selected date ranges.',
    monthovermonth: 'Month over Month view of the date range selected. **When selecting month over month please limit to 12 month periods.',
    weekoverweek: 'Week over Week view of the date range selected. **When selecting week over week please limit to 90 day periods.',
    daybyday: 'Day over Day view of the date range selected. **When selecting day over day please limit to 30 day periods.'
  };

  // Section with Grid Layout - Always 3 columns
  const MetricGrid = ({ 
    title, 
    metrics,
    icon: Icon
  }: { 
    title: string; 
    metrics: Array<{ label: string; value: string | number; valueColor?: string }>;
    icon?: React.ComponentType<{ className?: string }>;
  }) => (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200 shadow-md p-6 border-l-4 border-l-[#0076CE]">
      <div className="flex items-center gap-2 mb-5 pb-3 border-b-2 border-gray-200">
        {Icon && <Icon className="w-5 h-5 text-[#0076CE]" />}
        <h3 className="text-[15px] font-bold text-[#0076CE]">{title}</h3>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-white rounded-lg border border-gray-100 shadow-sm p-4 hover:shadow-md transition-all text-center">
            <div className="text-[10px] font-semibold text-[#666666] uppercase tracking-wide mb-2">{metric.label}</div>
            <div className="text-[24px] font-bold" style={{ color: metric.valueColor || '#333333' }}>{metric.value}</div>
          </div>
        ))}
      </div>
    </div>
  );

  // Generate Week over Week data (last 4 weeks)
  const weekOverWeekData = useMemo(() => {
    const weeks = [];
    const daysDiff = differenceInDays(dateRange.to, dateRange.from);
    const numWeeks = Math.ceil((daysDiff + 1) / 7); // +1 to include both start and end dates
    
    for (let i = 0; i < numWeeks; i++) {
      const weekStart = addDays(dateRange.from, i * 7);
      const weekEnd = addDays(weekStart, 6);
      const weekEndCapped = weekEnd > dateRange.to ? dateRange.to : weekEnd;
      const weekLabel = `${formatDate(weekStart, 'MMM d')} - ${formatDate(weekEndCapped, 'MMM d')}`;
      
      const handledOverall = 3000 + Math.floor(Math.random() * 500);
      const predictions = Math.floor(handledOverall * (0.70 + Math.random() * 0.15)); // 70-85% of handled
      
      weeks.push({
        week: weekLabel,
        // RSAT data
        rsatOverall: 66 + Math.floor(Math.random() * 8 - 4),
        rsatJibed: 72 + Math.floor(Math.random() * 8 - 4),
        rsatUnJibed: 58 + Math.floor(Math.random() * 8 - 4),
        // BSAT data
        bsatOverall: 83 + Math.floor(Math.random() * 6 - 3),
        bsatJibed: 89 + Math.floor(Math.random() * 6 - 3),
        bsatUnJibed: 75 + Math.floor(Math.random() * 6 - 3),
        // EOR data
        eorOverall: 77 + Math.floor(Math.random() * 6 - 3),
        eorJibed: 85 + Math.floor(Math.random() * 6 - 3),
        eorUnJibed: 68 + Math.floor(Math.random() * 6 - 3),
        // Survey Participation
        handledOverall: handledOverall,
        predictions: predictions,
        // RSAT RFCs
        billingDispute: 42 + Math.floor(Math.random() * 6 - 3),
        serviceComplaint: 48 + Math.floor(Math.random() * 6 - 3),
        technicalIssue: 51 + Math.floor(Math.random() * 6 - 3),
        // BSAT RFCs
        accountAccess: 65 + Math.floor(Math.random() * 5 - 2),
        cancellationRequest: 68 + Math.floor(Math.random() * 5 - 2),
        productDefect: 72 + Math.floor(Math.random() * 5 - 2),
        // RSAT Teams
        mayaSamir: 41 + Math.floor(Math.random() * 6 - 3),
        omarHassan: 43 + Math.floor(Math.random() * 6 - 3),
        aminaMansour: 53 + Math.floor(Math.random() * 6 - 3),
        // BSAT Teams
        mayaSamirRes: 61 + Math.floor(Math.random() * 5 - 2),
        omarHassanRes: 63 + Math.floor(Math.random() * 5 - 2),
        aminaMansourRes: 73 + Math.floor(Math.random() * 5 - 2),
      });
    }
    
    return weeks;
  }, [dateRange, selectedIndividual, selectedTicketFormat, selectedDataFormat]);

  // Generate Day by Day data (last 31 days)
  const dayByDayData = useMemo(() => {
    const days = [];
    const daysDiff = differenceInDays(dateRange.to, dateRange.from);
    
    for (let i = 0; i <= daysDiff; i++) {
      const currentDay = addDays(dateRange.from, i);
      const dayLabel = formatDate(currentDay, 'MMM d');
      
      const handledOverall = 100 + Math.floor(Math.random() * 50);
      const predictions = Math.floor(handledOverall * (0.70 + Math.random() * 0.15)); // 70-85% of handled
      
      days.push({
        day: dayLabel,
        // RSAT data
        rsatOverall: 66 + Math.floor(Math.random() * 8 - 4),
        rsatJibed: 72 + Math.floor(Math.random() * 8 - 4),
        rsatUnJibed: 58 + Math.floor(Math.random() * 8 - 4),
        // BSAT data
        bsatOverall: 83 + Math.floor(Math.random() * 6 - 3),
        bsatJibed: 89 + Math.floor(Math.random() * 6 - 3),
        bsatUnJibed: 75 + Math.floor(Math.random() * 6 - 3),
        // EOR data
        eorOverall: 77 + Math.floor(Math.random() * 6 - 3),
        eorJibed: 85 + Math.floor(Math.random() * 6 - 3),
        eorUnJibed: 68 + Math.floor(Math.random() * 6 - 3),
        // Survey Participation
        handledOverall: handledOverall,
        predictions: predictions,
        // RSAT RFCs
        billingDispute: 42 + Math.floor(Math.random() * 6 - 3),
        serviceComplaint: 48 + Math.floor(Math.random() * 6 - 3),
        technicalIssue: 51 + Math.floor(Math.random() * 6 - 3),
        // BSAT RFCs
        accountAccess: 65 + Math.floor(Math.random() * 5 - 2),
        cancellationRequest: 68 + Math.floor(Math.random() * 5 - 2),
        productDefect: 72 + Math.floor(Math.random() * 5 - 2),
        // RSAT Teams
        mayaSamir: 41 + Math.floor(Math.random() * 6 - 3),
        omarHassan: 43 + Math.floor(Math.random() * 6 - 3),
        aminaMansour: 53 + Math.floor(Math.random() * 6 - 3),
        // BSAT Teams
        mayaSamirRes: 61 + Math.floor(Math.random() * 5 - 2),
        omarHassanRes: 63 + Math.floor(Math.random() * 5 - 2),
        aminaMansourRes: 73 + Math.floor(Math.random() * 5 - 2),
      });
    }
    
    return days;
  }, [dateRange, selectedIndividual, selectedTicketFormat, selectedDataFormat]);

  // Generate Month over Month data
  const monthOverMonthData = useMemo(() => {
    const months = [];
    const startMonth = startOfMonth(dateRange.from);
    const endMonth = startOfMonth(dateRange.to);
    const monthsDiff = differenceInMonths(endMonth, startMonth);
    
    for (let i = 0; i <= monthsDiff; i++) {
      const currentMonth = addMonths(startMonth, i);
      const monthLabel = formatDate(currentMonth, 'MMM yyyy');
      
      const handledOverall = 10000 + Math.floor(Math.random() * 2000);
      const predictions = Math.floor(handledOverall * (0.70 + Math.random() * 0.15)); // 70-85% of handled
      
      months.push({
        month: monthLabel,
        // RSAT data
        rsatOverall: 66 + Math.floor(Math.random() * 8 - 4),
        rsatJibed: 72 + Math.floor(Math.random() * 8 - 4),
        rsatUnJibed: 58 + Math.floor(Math.random() * 8 - 4),
        // BSAT data
        bsatOverall: 83 + Math.floor(Math.random() * 6 - 3),
        bsatJibed: 89 + Math.floor(Math.random() * 6 - 3),
        bsatUnJibed: 75 + Math.floor(Math.random() * 6 - 3),
        // EOR data
        eorOverall: 77 + Math.floor(Math.random() * 6 - 3),
        eorJibed: 85 + Math.floor(Math.random() * 6 - 3),
        eorUnJibed: 68 + Math.floor(Math.random() * 6 - 3),
        // Survey Participation
        handledOverall: handledOverall,
        predictions: predictions,
        // RSAT RFCs
        billingDispute: 42 + Math.floor(Math.random() * 6 - 3),
        serviceComplaint: 48 + Math.floor(Math.random() * 6 - 3),
        technicalIssue: 51 + Math.floor(Math.random() * 6 - 3),
        // BSAT RFCs
        accountAccess: 65 + Math.floor(Math.random() * 5 - 2),
        cancellationRequest: 68 + Math.floor(Math.random() * 5 - 2),
        productDefect: 72 + Math.floor(Math.random() * 5 - 2),
        // RSAT Teams
        mayaSamir: 41 + Math.floor(Math.random() * 6 - 3),
        omarHassan: 43 + Math.floor(Math.random() * 6 - 3),
        aminaMansour: 53 + Math.floor(Math.random() * 6 - 3),
        // BSAT Teams
        mayaSamirRes: 61 + Math.floor(Math.random() * 5 - 2),
        omarHassanRes: 63 + Math.floor(Math.random() * 5 - 2),
        aminaMansourRes: 73 + Math.floor(Math.random() * 5 - 2),
      });
    }
    
    return months;
  }, [dateRange, selectedIndividual, selectedTicketFormat, selectedDataFormat]);

  // Generate Snapshot data that changes with filters
  const snapshotData = useMemo(() => {
    // Use filter values as seed for randomization
    const seed = (selectedIndividual.charCodeAt(0) + selectedTicketFormat.charCodeAt(0) + selectedDataFormat.charCodeAt(0) + dateRange.from.getTime()) % 10;
    
    // Calculate days in date range
    const daysDiff = Math.max(1, Math.round((dateRange.to.getTime() - dateRange.from.getTime()) / (1000 * 60 * 60 * 24)));
    
    // Calculate volumes based on 30-40 surveys per day
    const surveysPerDay = 30 + (seed % 11); // 30-40 per day
    const overallPredictions = Math.round(daysDiff * surveysPerDay + Math.floor(Math.random() * 20));
    const responseRate = 4.5 + (Math.random() * 0.4); // 4.5-4.9%
    const handledOverall = Math.round(overallPredictions * (responseRate / 100));
    const surveyParticipation = ((handledOverall / overallPredictions) * 100).toFixed(1); // Calculated from actual ratio
    
    return {
      // Customer Response RSAT
      rsatOverall: 64 + seed + Math.floor(Math.random() * 4),
      rsatJibed: 70 + seed + Math.floor(Math.random() * 4),
      rsatUnJibed: 56 + seed + Math.floor(Math.random() * 4),
      // Customer Response BSAT
      bsatOverall: 81 + seed + Math.floor(Math.random() * 4),
      bsatJibed: 87 + seed + Math.floor(Math.random() * 4),
      bsatUnJibed: 73 + seed + Math.floor(Math.random() * 4),
      // Customer Response EOR
      eorOverall: 75 + seed + Math.floor(Math.random() * 4),
      eorJibed: 85 + seed + Math.floor(Math.random() * 4),
      eorUnJibed: 68 + seed + Math.floor(Math.random() * 4),
      // Survey Participation
      handledOverall: handledOverall,
      overallPredictions: overallPredictions,
      surveyParticipation: surveyParticipation,
      // NPS Lowest RFC
      billingDispute: 40 + seed + Math.floor(Math.random() * 4),
      serviceComplaint: 46 + seed + Math.floor(Math.random() * 4),
      technicalIssue: 49 + seed + Math.floor(Math.random() * 4),
      // Resolution Lowest RFC
      accountAccess: 63 + seed + Math.floor(Math.random() * 4),
      cancellationRequest: 66 + seed + Math.floor(Math.random() * 4),
      productDefect: 70 + seed + Math.floor(Math.random() * 4),
      // EOR Lowest Case Type
      warrantyIssue: 55 + seed + Math.floor(Math.random() * 4),
      shippingDelay: 58 + seed + Math.floor(Math.random() * 4),
      productReturn: 62 + seed + Math.floor(Math.random() * 4),
      // NPS Teams
      mayaSamirNPS: 39 + seed + Math.floor(Math.random() * 4),
      omarHassanNPS: 41 + seed + Math.floor(Math.random() * 4),
      aminaMansourNPS: 51 + seed + Math.floor(Math.random() * 4),
      // Resolution Teams
      mayaSamirRes: 59 + seed + Math.floor(Math.random() * 4),
      omarHassanRes: 61 + seed + Math.floor(Math.random() * 4),
      aminaMansourRes: 71 + seed + Math.floor(Math.random() * 4),
      // EOR Teams
      mayaSamirEor: 52 + seed + Math.floor(Math.random() * 4),
      omarHassanEor: 54 + seed + Math.floor(Math.random() * 4),
      aminaMansourEor: 64 + seed + Math.floor(Math.random() * 4),
    };
  }, [selectedIndividual, selectedTicketFormat, selectedDataFormat, dateRange]);

  // Chart component wrapper
  const ChartBox = ({ 
    title, 
    children,
    icon: Icon
  }: { 
    title: string; 
    children: React.ReactNode;
    icon?: React.ComponentType<{ className?: string }>;
  }) => (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200 shadow-md p-6 border-l-4 border-l-[#0076CE]">
      <div className="flex items-center gap-2 mb-5 pb-3 border-b-2 border-gray-200">
        {Icon && <Icon className="w-5 h-5 text-[#0076CE]" />}
        <h3 className="text-[15px] font-bold text-[#0076CE]">{title}</h3>
      </div>
      {children}
    </div>
  );

  return (
    <div className="flex-1 ml-0 lg:ml-[198px] min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef]">
      <div className="px-5 py-4 max-w-[1400px]">
        {/* Header */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 mb-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-[#0076CE] to-[#005a9c] p-3 rounded-xl">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-[20px] font-bold text-[#0076CE]">Analytics Dashboard</h1>
                <p className="text-[11px] text-[#999999]">Comprehensive performance insights and reporting</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative" ref={reportDropdownRef}>
              <label className="block text-[10px] font-semibold text-[#666666] mb-1.5 uppercase tracking-wide">Report Type</label>
              <button
                onClick={() => setReportDropdownOpen(!reportDropdownOpen)}
                className="w-[200px] px-3 py-2 text-[12px] text-left bg-white border-2 border-gray-200 rounded-lg flex items-center justify-between hover:border-[#0076CE] transition-colors"
              >
                <span className="text-[#333333] font-medium">{reportTypeLabels[selectedReport]}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
              {reportDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-xl overflow-hidden">
                  {(Object.keys(reportTypeLabels) as ReportType[]).map((type) => (
                    <div
                      key={type}
                      onClick={() => {
                        setSelectedReport(type);
                        setReportDropdownOpen(false);
                      }}
                      className={`px-3 py-2 text-[12px] cursor-pointer transition-colors ${
                        selectedReport === type ? 'bg-[#0076CE] text-white font-semibold' : 'text-[#333333] hover:bg-gray-50'
                      }`}
                    >
                      {reportTypeLabels[type]}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative" ref={viewDropdownRef}>
              <label className="block text-[10px] font-semibold text-[#666666] mb-1.5 uppercase tracking-wide">View Type</label>
              <button
                onClick={() => setViewDropdownOpen(!viewDropdownOpen)}
                className="w-[180px] px-3 py-2 text-[12px] text-left bg-white border-2 border-gray-200 rounded-lg flex items-center justify-between hover:border-[#0076CE] transition-colors"
              >
                <span className="text-[#333333] font-medium">{viewTypeLabels[selectedView]}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
              {viewDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-xl overflow-hidden">
                  {(Object.keys(viewTypeLabels) as ViewType[]).map((type) => (
                    <div
                      key={type}
                      onClick={() => {
                        setSelectedView(type);
                        setViewDropdownOpen(false);
                      }}
                      className={`px-3 py-2 text-[12px] cursor-pointer transition-colors ${
                        selectedView === type ? 'bg-[#0076CE] text-white font-semibold' : 'text-[#333333] hover:bg-gray-50'
                      }`}
                    >
                      {viewTypeLabels[type]}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative" ref={individualDropdownRef}>
              <label className="block text-[10px] font-semibold text-[#666666] mb-1.5 uppercase tracking-wide">Individual</label>
              <button
                onClick={() => setIndividualDropdownOpen(!individualDropdownOpen)}
                className="w-[150px] px-3 py-2 text-[12px] text-left bg-white border-2 border-gray-200 rounded-lg flex items-center justify-between hover:border-[#0076CE] transition-colors"
              >
                <span className="text-[#333333] font-medium">{individualTypeLabels[selectedIndividual]}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
              {individualDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-xl overflow-hidden">
                  {(Object.keys(individualTypeLabels) as IndividualType[]).map((type) => (
                    <div
                      key={type}
                      onClick={() => {
                        setSelectedIndividual(type);
                        setIndividualDropdownOpen(false);
                      }}
                      className={`px-3 py-2 text-[12px] cursor-pointer transition-colors ${
                        selectedIndividual === type ? 'bg-[#0076CE] text-white font-semibold' : 'text-[#333333] hover:bg-gray-50'
                      }`}
                    >
                      {individualTypeLabels[type]}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative" ref={ticketFormatDropdownRef}>
              <label className="block text-[10px] font-semibold text-[#666666] mb-1.5 uppercase tracking-wide">Ticket Format</label>
              <button
                onClick={() => setTicketFormatDropdownOpen(!ticketFormatDropdownOpen)}
                className="w-[170px] px-3 py-2 text-[12px] text-left bg-white border-2 border-gray-200 rounded-lg flex items-center justify-between hover:border-[#0076CE] transition-colors"
              >
                <span className="text-[#333333] font-medium">{ticketFormatTypeLabels[selectedTicketFormat]}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
              {ticketFormatDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-xl overflow-hidden">
                  {(Object.keys(ticketFormatTypeLabels) as TicketFormatType[]).map((type) => (
                    <div
                      key={type}
                      onClick={() => {
                        setSelectedTicketFormat(type);
                        setTicketFormatDropdownOpen(false);
                      }}
                      className={`px-3 py-2 text-[12px] cursor-pointer transition-colors ${
                        selectedTicketFormat === type ? 'bg-[#0076CE] text-white font-semibold' : 'text-[#333333] hover:bg-gray-50'
                      }`}
                    >
                      {ticketFormatTypeLabels[type]}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative" ref={dataFormatDropdownRef}>
              <label className="block text-[10px] font-semibold text-[#666666] mb-1.5 uppercase tracking-wide">Data Format</label>
              <button
                onClick={() => setDataFormatDropdownOpen(!dataFormatDropdownOpen)}
                className="w-[130px] px-3 py-2 text-[12px] text-left bg-white border-2 border-gray-200 rounded-lg flex items-center justify-between hover:border-[#0076CE] transition-colors"
              >
                <span className="text-[#333333] font-medium">{dataFormatTypeLabels[selectedDataFormat]}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
              {dataFormatDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-xl overflow-hidden">
                  {(Object.keys(dataFormatTypeLabels) as DataFormatType[]).map((type) => (
                    <div
                      key={type}
                      onClick={() => {
                        setSelectedDataFormat(type);
                        setDataFormatDropdownOpen(false);
                      }}
                      className={`px-3 py-2 text-[12px] cursor-pointer transition-colors ${
                        selectedDataFormat === type ? 'bg-[#0076CE] text-white font-semibold' : 'text-[#333333] hover:bg-gray-50'
                      }`}
                    >
                      {dataFormatTypeLabels[type]}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-[#666666] mb-1.5 uppercase tracking-wide">Date Range</label>
              <DateRangePicker 
                key={selectedView}
                onRangeSelect={(range) => {
                  setDateRange(range);
                  if (propSetDateRange) {
                    propSetDateRange(range);
                  }
                }}
                defaultRange={dateRange}
                maxDays={selectedView === 'weekoverweek' ? 90 : selectedView === 'daybyday' ? 30 : selectedView === 'monthovermonth' ? 365 : undefined}
              />
            </div>

            <div className="self-end ml-4">
              <button
                onClick={handleDownloadReport}
                className="px-4 py-2 bg-gradient-to-r from-[#0076CE] to-[#005a9c] text-white text-[12px] font-semibold rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        {selectedReport === 'summary' && (
          <div className="space-y-5">
            {/* Overall Organization Header */}
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-[18px] font-bold text-[#0076CE]">
                Overall Organization - {viewTypeLabels[selectedView]}
              </h2>
              <div className="group relative">
                <HelpCircle className="w-4 h-4 text-[#0076CE] cursor-help" />
                <div className="absolute left-0 top-6 w-[400px] bg-white border-2 border-[#0076CE] rounded-lg shadow-xl p-3 text-[11px] text-[#333333] invisible group-hover:visible z-50">
                  {viewTypeTooltips[selectedView]}
                </div>
              </div>
              <span className="text-[#999999] font-normal text-[14px]">{getDateRangeDisplay()}</span>
            </div>

            {selectedView === 'snapshot' && (
              <>
                {/* Customer Response Satisfaction & Resolution */}
                <div className="grid grid-cols-2 gap-5">
                  <MetricGrid 
                    title="Customer Response RSAT"
                    icon={Smile}
                    metrics={[
                      { label: 'RSAT Overall Score', value: snapshotData.rsatOverall.toString(), valueColor: '#008000' },
                      { label: 'Jibed Agents Score', value: snapshotData.rsatJibed.toString(), valueColor: '#008000' },
                      { label: 'Un-Jibed Agents Score', value: snapshotData.rsatUnJibed.toString(), valueColor: '#D8282B' }
                    ]}
                  />
                  <MetricGrid 
                    title="Customer Response BSAT"
                    icon={Smile}
                    metrics={[
                      { label: 'BSAT Overall Score', value: `${snapshotData.bsatOverall}%`, valueColor: '#008000' },
                      { label: 'Jibed Agents Score', value: `${snapshotData.bsatJibed}%`, valueColor: '#008000' },
                      { label: 'Un-Jibed Agents Score', value: `${snapshotData.bsatUnJibed}%`, valueColor: '#D8282B' }
                    ]}
                  />
                </div>

                {/* Total Survey Participation & Jibed Accuracy */}
                <div className="grid grid-cols-2 gap-5">
                  <MetricGrid 
                    title="Customer Response EOR"
                    icon={Smile}
                    metrics={[
                      { label: 'EOR Overall Score', value: `${snapshotData.eorOverall}%`, valueColor: '#008000' },
                      { label: 'Jibed Agents Score', value: `${snapshotData.eorJibed}%`, valueColor: '#008000' },
                      { label: 'Un-Jibed Agent Score', value: `${snapshotData.eorUnJibed}%`, valueColor: '#D8282B' }
                    ]}
                  />
                  <MetricGrid 
                    title="Total Survey Participation"
                    icon={BarChart3}
                    metrics={[
                      { label: 'Overall Predictions', value: snapshotData.overallPredictions.toLocaleString() },
                      { label: 'Customer Responses', value: snapshotData.handledOverall.toLocaleString() },
                      { label: 'Response Rate', value: `${snapshotData.surveyParticipation}%`, valueColor: '#008000' }
                    ]}
                  />
                </div>

                {/* Lowest Case Type Performance */}
                <div className="grid grid-cols-3 gap-5">
                  <MetricGrid 
                    title="Customer Response RSAT Lowest Case Type"
                    icon={AlertTriangle}
                    metrics={[
                      { label: 'Billing Dispute', value: snapshotData.billingDispute.toString(), valueColor: '#D8282B' },
                      { label: 'Service Complaint', value: snapshotData.serviceComplaint.toString(), valueColor: '#D8282B' },
                      { label: 'Technical Issue', value: snapshotData.technicalIssue.toString(), valueColor: '#D8282B' }
                    ]}
                  />
                  <MetricGrid 
                    title="Customer Response BSAT Lowest Case Type"
                    icon={AlertTriangle}
                    metrics={[
                      { label: 'Account Access', value: `${snapshotData.accountAccess}%`, valueColor: '#D8282B' },
                      { label: 'Cancellation Request', value: `${snapshotData.cancellationRequest}%`, valueColor: '#D8282B' },
                      { label: 'Product Defect', value: `${snapshotData.productDefect}%`, valueColor: '#D8282B' }
                    ]}
                  />
                  <MetricGrid 
                    title="Customer Response EOR Lowest Case Type"
                    icon={AlertTriangle}
                    metrics={[
                      { label: 'Warranty Issue', value: snapshotData.warrantyIssue.toString(), valueColor: '#D8282B' },
                      { label: 'Shipping Delay', value: snapshotData.shippingDelay.toString(), valueColor: '#D8282B' },
                      { label: 'Product Return', value: snapshotData.productReturn.toString(), valueColor: '#D8282B' }
                    ]}
                  />
                </div>

                {/* Lowest Performing Teams */}
                <div className="grid grid-cols-3 gap-5">
                  <MetricGrid 
                    title="Overall Lowest RSAT Performing Teams"
                    icon={Users}
                    metrics={[
                      { label: 'Team Maya Samir', value: snapshotData.mayaSamirNPS.toString(), valueColor: '#D8282B' },
                      { label: 'Team Omar Hassan', value: snapshotData.omarHassanNPS.toString(), valueColor: '#D8282B' },
                      { label: 'Team Amina Mansour', value: snapshotData.aminaMansourNPS.toString(), valueColor: '#D8282B' }
                    ]}
                  />
                  <MetricGrid 
                    title="Overall Lowest BSAT Performing Teams"
                    icon={Users}
                    metrics={[
                      { label: 'Team Maya Samir', value: `${snapshotData.mayaSamirRes}%`, valueColor: '#D8282B' },
                      { label: 'Team Omar Hassan', value: `${snapshotData.omarHassanRes}%`, valueColor: '#D8282B' },
                      { label: 'Team Amina Mansour', value: `${snapshotData.aminaMansourRes}%`, valueColor: '#D8282B' }
                    ]}
                  />
                  <MetricGrid 
                    title="Overall Lowest EOR Performing Teams"
                    icon={Users}
                    metrics={[
                      { label: 'Team Maya Samir', value: snapshotData.mayaSamirEor.toString(), valueColor: '#D8282B' },
                      { label: 'Team Omar Hassan', value: snapshotData.omarHassanEor.toString(), valueColor: '#D8282B' },
                      { label: 'Team Amina Mansour', value: snapshotData.aminaMansourEor.toString(), valueColor: '#D8282B' }
                    ]}
                  />
                </div>
              </>
            )}

            {selectedView === 'weekoverweek' && (
              <>
                {/* Customer Response RSAT & BSAT Charts */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Customer Response RSAT - Week over Week" icon={Smile}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weekOverWeekData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="week" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="rsatOverall" 
                          stroke="#0076CE" 
                          strokeWidth={3}
                          name="Overall"
                          dot={{ fill: '#0076CE', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="rsatJibed" 
                          stroke="#008000" 
                          strokeWidth={3}
                          name="Jibed Agents"
                          dot={{ fill: '#008000', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="rsatUnJibed" 
                          stroke="#D8282B" 
                          strokeWidth={3}
                          name="Un-Jibed Agents"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Customer Response BSAT - Week over Week" icon={ThumbsUp}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weekOverWeekData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="week" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bsatOverall" 
                          stroke="#0076CE" 
                          strokeWidth={3}
                          name="Overall"
                          dot={{ fill: '#0076CE', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bsatJibed" 
                          stroke="#008000" 
                          strokeWidth={3}
                          name="Jibed Agents"
                          dot={{ fill: '#008000', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bsatUnJibed" 
                          stroke="#D8282B" 
                          strokeWidth={3}
                          name="Un-Jibed Agents"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>

                {/* Customer Response EOR Chart */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Customer Response EOR - Week over Week" icon={Target}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weekOverWeekData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="week" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="eorOverall" 
                          stroke="#0076CE" 
                          strokeWidth={3}
                          name="Overall"
                          dot={{ fill: '#0076CE', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="eorJibed" 
                          stroke="#008000" 
                          strokeWidth={3}
                          name="Jibed Agents"
                          dot={{ fill: '#008000', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="eorUnJibed" 
                          stroke="#D8282B" 
                          strokeWidth={3}
                          name="Un-Jibed Agents"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>

                {/* Lowest Case Type Performance Charts */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Customer Response RSAT Lowest Case Type - Week over Week" icon={AlertTriangle}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weekOverWeekData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="week" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="billingDispute" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Billing Dispute"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="serviceComplaint" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Service Complaint"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="technicalIssue" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Technical Issue"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Customer Response BSAT Lowest Case Type - Week over Week" icon={AlertTriangle}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weekOverWeekData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="week" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="accountAccess" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Account Access"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="cancellationRequest" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Cancellation Request"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="productDefect" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Product Defect"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Customer Response EOR Lowest Case Type - Week over Week" icon={AlertTriangle}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weekOverWeekData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="week" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="refundRequest" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Refund Request"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="orderModification" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Order Modification"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="deliveryIssue" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Delivery Issue"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>

                {/* Lowest Performing Teams Charts */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Overall Lowest Customer Response RSAT Performing Teams - Week over Week" icon={Users}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weekOverWeekData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="week" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="mayaSamir" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Team Maya Samir"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="omarHassan" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Team Omar Hassan"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="aminaMansour" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Team Amina Mansour"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Overall Lowest BSAT Performing Teams - Week over Week" icon={Users}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weekOverWeekData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="week" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="mayaSamirRes" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Team Maya Samir"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="omarHassanRes" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Team Omar Hassan"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="aminaMansourRes" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Team Amina Mansour"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Overall Lowest EOR Performing Teams - Week over Week" icon={Users}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weekOverWeekData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="week" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="mayaSamirEor" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Team Maya Samir"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="omarHassanEor" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Team Omar Hassan"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="aminaMansourEor" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Team Amina Mansour"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>
              </>
            )}

            {selectedView === 'daybyday' && (
              <>
                {/* Customer Response RSAT & BSAT Charts */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Customer Response RSAT - Day by Day" icon={Smile}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={dayByDayData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="day" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="rsatOverall" 
                          stroke="#0076CE" 
                          strokeWidth={3}
                          name="Overall"
                          dot={{ fill: '#0076CE', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="rsatJibed" 
                          stroke="#008000" 
                          strokeWidth={3}
                          name="Jibed Agents"
                          dot={{ fill: '#008000', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="rsatUnJibed" 
                          stroke="#D8282B" 
                          strokeWidth={3}
                          name="Un-Jibed Agents"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Customer Response BSAT - Day by Day" icon={ThumbsUp}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={dayByDayData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="day" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bsatOverall" 
                          stroke="#0076CE" 
                          strokeWidth={3}
                          name="Overall"
                          dot={{ fill: '#0076CE', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bsatJibed" 
                          stroke="#008000" 
                          strokeWidth={3}
                          name="Jibed Agents"
                          dot={{ fill: '#008000', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bsatUnJibed" 
                          stroke="#D8282B" 
                          strokeWidth={3}
                          name="Un-Jibed Agents"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>

                {/* Customer Response EOR Chart */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Customer Response EOR - Day by Day" icon={Target}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={dayByDayData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="day" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="eorOverall" 
                          stroke="#0076CE" 
                          strokeWidth={3}
                          name="Overall"
                          dot={{ fill: '#0076CE', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="eorJibed" 
                          stroke="#008000" 
                          strokeWidth={3}
                          name="Jibed Agents"
                          dot={{ fill: '#008000', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="eorUnJibed" 
                          stroke="#D8282B" 
                          strokeWidth={3}
                          name="Un-Jibed Agents"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>

                {/* Lowest Case Type Performance Charts */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Customer Response RSAT Lowest Case Type - Day by Day" icon={AlertTriangle}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={dayByDayData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="day" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="billingDispute" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Billing Dispute"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="serviceComplaint" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Service Complaint"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="technicalIssue" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Technical Issue"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Customer Response BSAT Lowest Case Type - Day by Day" icon={AlertTriangle}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={dayByDayData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="day" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="accountAccess" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Account Access"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="cancellationRequest" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Cancellation Request"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="productDefect" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Product Defect"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Customer Response EOR Lowest Case Type - Day by Day" icon={AlertTriangle}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={dayByDayData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="day" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="refundRequest" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Refund Request"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="orderModification" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Order Modification"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="deliveryIssue" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Delivery Issue"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>

                {/* Lowest Performing Teams Charts */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Overall Lowest Customer Response RSAT Performing Teams - Day by Day" icon={Users}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={dayByDayData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="day" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="mayaSamir" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Team Maya Samir"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="omarHassan" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Team Omar Hassan"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="aminaMansour" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Team Amina Mansour"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Overall Lowest BSAT Performing Teams - Day by Day" icon={Users}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={dayByDayData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="day" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="mayaSamirRes" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Team Maya Samir"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="omarHassanRes" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Team Omar Hassan"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="aminaMansourRes" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Team Amina Mansour"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Overall Lowest EOR Performing Teams - Day by Day" icon={Users}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={dayByDayData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="day" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="mayaSamirEor" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Team Maya Samir"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="omarHassanEor" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Team Omar Hassan"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="aminaMansourEor" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Team Amina Mansour"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>
              </>
            )}

            {selectedView === 'monthovermonth' && (
              <>
                {/* Customer Response RSAT & BSAT Charts */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Customer Response RSAT - Month over Month" icon={Smile}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthOverMonthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="month" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="rsatOverall" 
                          stroke="#0076CE" 
                          strokeWidth={3}
                          name="Overall"
                          dot={{ fill: '#0076CE', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="rsatJibed" 
                          stroke="#008000" 
                          strokeWidth={3}
                          name="Jibed Agents"
                          dot={{ fill: '#008000', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="rsatUnJibed" 
                          stroke="#D8282B" 
                          strokeWidth={3}
                          name="Un-Jibed Agents"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Customer Response BSAT - Month over Month" icon={ThumbsUp}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthOverMonthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="month" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bsatOverall" 
                          stroke="#0076CE" 
                          strokeWidth={3}
                          name="Overall"
                          dot={{ fill: '#0076CE', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bsatJibed" 
                          stroke="#008000" 
                          strokeWidth={3}
                          name="Jibed Agents"
                          dot={{ fill: '#008000', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bsatUnJibed" 
                          stroke="#D8282B" 
                          strokeWidth={3}
                          name="Un-Jibed Agents"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>

                {/* Customer Response EOR Chart */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Customer Response EOR - Month over Month" icon={Target}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthOverMonthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="month" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="eorOverall" 
                          stroke="#0076CE" 
                          strokeWidth={3}
                          name="Overall"
                          dot={{ fill: '#0076CE', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="eorJibed" 
                          stroke="#008000" 
                          strokeWidth={3}
                          name="Jibed Agents"
                          dot={{ fill: '#008000', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="eorUnJibed" 
                          stroke="#D8282B" 
                          strokeWidth={3}
                          name="Un-Jibed Agents"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>

                {/* Lowest Case Type Performance Charts */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Customer Response RSAT Lowest Case Type - Month over Month" icon={AlertTriangle}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthOverMonthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="month" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="billingDispute" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Billing Dispute"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="serviceComplaint" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Service Complaint"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="technicalIssue" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Technical Issue"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Customer Response BSAT Lowest Case Type - Month over Month" icon={AlertTriangle}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthOverMonthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="month" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="accountAccess" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Account Access"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="cancellationRequest" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Cancellation Request"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="productDefect" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Product Defect"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Customer Response EOR Lowest Case Type - Month over Month" icon={AlertTriangle}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthOverMonthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="month" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="refundRequest" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Refund Request"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="orderModification" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Order Modification"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="deliveryIssue" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Delivery Issue"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>

                {/* Lowest Performing Teams Charts */}
                <div className="grid grid-cols-2 gap-5">
                  <ChartBox title="Overall Lowest Customer Response RSAT Performing Teams - Month over Month" icon={Users}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthOverMonthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="month" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="mayaSamir" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Team Maya Samir"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="omarHassan" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Team Omar Hassan"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="aminaMansour" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Team Amina Mansour"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Overall Lowest BSAT Performing Teams - Month over Month" icon={Users}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthOverMonthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="month" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="mayaSamirRes" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Team Maya Samir"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="omarHassanRes" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Team Omar Hassan"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="aminaMansourRes" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Team Amina Mansour"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>

                  <ChartBox title="Overall Lowest EOR Performing Teams - Month over Month" icon={Users}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthOverMonthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis 
                          dataKey="month" 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: '#666666' }}
                          stroke="#999999"
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                          formatter={(value: any) => `${value}%`}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="mayaSamirEor" 
                          stroke="#D8282B" 
                          strokeWidth={2.5}
                          name="Team Maya Samir"
                          dot={{ fill: '#D8282B', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="omarHassanEor" 
                          stroke="#FF6B35" 
                          strokeWidth={2.5}
                          name="Team Omar Hassan"
                          dot={{ fill: '#FF6B35', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="aminaMansourEor" 
                          stroke="#FFA500" 
                          strokeWidth={2.5}
                          name="Team Amina Mansour"
                          dot={{ fill: '#FFA500', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartBox>
                </div>
              </>
            )}
          </div>
        )}

        {/* Predictions and Outcomes Report */}
        {selectedReport === 'predictions' && (
          <div className="space-y-5">
            <div className="mb-4">
              <h2 className="text-[18px] font-bold text-[#0076CE] mb-3">Predictions and Outcomes Report</h2>
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="px-4 py-2 bg-gradient-to-r from-[#0076CE] to-[#005a9c] text-white text-[12px] font-semibold rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                {showPreview ? 'Hide Preview' : 'Preview'}
              </button>
            </div>

            {showPreview && (
              <div className="bg-white rounded-lg border-2 border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px]" style={{ fontFamily: 'Arial, sans-serif' }}>
                    <thead>
                      <tr className="bg-[#217346] text-white">
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Case Number</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Agent Id</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Agent Name</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Case Type</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Created</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Closed Date</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Case Tags</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Inbound Call</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Inbound Email</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Inbound Chat</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Group Contact - Very Satisfied</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Group Contact - Somewhat Satisfied</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Group Contact - Somewhat Unsatisfied</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Group Contact - Very Unsatisfied</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Group Contact - Very Easy</th>
                        <th className="px-2 py-2 text-left font-semibold border border-gray-300 whitespace-nowrap">Group Contact - Very Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from({ length: 25 }, (_, i) => {
                        const caseNum = `W${(231400 + i).toString()}`;
                        const agentId = `000000000${Math.floor(100000 + Math.random() * 100000)}AAQ`;
                        return (
                          <tr key={i} className="hover:bg-gray-50">
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{caseNum}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{agentId}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">Champion Chants</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">EB</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{`1/${20 + (i % 10)}/25 ${10 + (i % 12)}:${15 + (i % 45)}`}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{`1/${20 + (i % 10)}/25 ${11 + (i % 12)}:${20 + (i % 40)}`}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap"></td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{i % 3 === 0 ? 'Inbound Call' : ''}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{i % 3 === 1 ? 'Inbound Email' : ''}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{i % 3 === 2 ? 'Inbound Chat' : ''}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{i % 4 === 0 ? 'Group Contact - Very Satisfied' : ''}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{i % 4 === 1 ? 'Group Contact - Somewhat Satisfied' : ''}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{i % 4 === 2 ? 'Group Contact - Somewhat Unsatisfied' : ''}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{i % 4 === 3 ? 'Normalized Unsatisfied' : ''}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{i % 5 === 0 ? 'Normalized Easy' : i % 5 === 1 ? 'Very Easy' : ''}</td>
                            <td className="px-2 py-1.5 border border-gray-200 whitespace-nowrap">{i % 5 === 2 ? 'Very Hard' : ''}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* PDF Preview Modal */}
      {showPdfPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] flex flex-col shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div>
                <h3 className="text-[16px] font-bold text-[#333333]">PDF Preview</h3>
                <p className="text-[11px] text-gray-600 mt-1">
                  {reportTypeLabels[selectedReport]} - {viewTypeLabels[selectedView]}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleActualDownload}
                  className="px-4 py-2 bg-gradient-to-r from-[#0076CE] to-[#005a9c] text-white text-[12px] font-semibold rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
                <button
                  onClick={() => setShowPdfPreview(false)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-all"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* PDF Content Preview */}
            <div className="flex-1 overflow-y-auto p-6 bg-gray-100">
              <div className="bg-white shadow-lg mx-auto p-8" style={{ width: '8.5in', minHeight: '11in' }}>
                {/* PDF Header */}
                <div className="mb-6 pb-4 border-b-2 border-[#0076CE]">
                  <h1 className="text-[24px] font-bold text-[#0076CE] mb-2">Analytics Summary Report</h1>
                  <p className="text-[12px] text-gray-600">
                    {viewTypeLabels[selectedView]} | {getDateRangeDisplay()}
                  </p>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Generated on {formatDate(new Date(), 'MMM d, yyyy h:mm a')}
                  </p>
                </div>

                {/* Summary Content - Customer Response Satisfaction */}
                <div className="mb-6">
                  <h2 className="text-[16px] font-bold text-[#0076CE] mb-3 pb-2 border-b border-gray-300">
                    Customer Response Satisfaction
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-gray-300 p-3">
                      <h3 className="text-[12px] font-bold text-[#333333] mb-2">Customer Response RSAT</h3>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex justify-between">
                          <span>RSAT Overall Score:</span>
                          <span className="font-semibold text-[#008000]">{snapshotData.rsatOverall}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Jibed Agents Score:</span>
                          <span className="font-semibold text-[#008000]">{snapshotData.rsatJibed}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Un-Jibed Agents Score:</span>
                          <span className="font-semibold text-[#D8282B]">{snapshotData.rsatUnJibed}</span>
                        </div>
                      </div>
                    </div>
                    <div className="border border-gray-300 p-3">
                      <h3 className="text-[12px] font-bold text-[#333333] mb-2">Customer Response BSAT</h3>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex justify-between">
                          <span>BSAT Overall Score:</span>
                          <span className="font-semibold text-[#008000]">{snapshotData.bsatOverall}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Jibed Agents Score:</span>
                          <span className="font-semibold text-[#008000]">{snapshotData.bsatJibed}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Un-Jibed Agents Score:</span>
                          <span className="font-semibold text-[#D8282B]">{snapshotData.bsatUnJibed}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Survey Participation */}
                <div className="mb-6">
                  <h2 className="text-[16px] font-bold text-[#0076CE] mb-3 pb-2 border-b border-gray-300">
                    Survey Participation & Resolution
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-gray-300 p-3">
                      <h3 className="text-[12px] font-bold text-[#333333] mb-2">Customer Response EOR</h3>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex justify-between">
                          <span>EOR Overall Score:</span>
                          <span className="font-semibold text-[#008000]">{snapshotData.eorOverall}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Jibed Agents Score:</span>
                          <span className="font-semibold text-[#008000]">{snapshotData.eorJibed}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Un-Jibed Agent Score:</span>
                          <span className="font-semibold text-[#D8282B]">{snapshotData.eorUnJibed}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="border border-gray-300 p-3">
                      <h3 className="text-[12px] font-bold text-[#333333] mb-2">Total Survey Participation</h3>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex justify-between">
                          <span>Handled Overall:</span>
                          <span className="font-semibold">{snapshotData.handledOverall.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Overall Predictions:</span>
                          <span className="font-semibold">{snapshotData.overallPredictions.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Response Rate:</span>
                          <span className="font-semibold text-[#008000]">{snapshotData.surveyParticipation}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lowest Performing Areas */}
                <div className="mb-6">
                  <h2 className="text-[16px] font-bold text-[#0076CE] mb-3 pb-2 border-b border-gray-300">
                    Areas Requiring Attention
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-gray-300 p-3">
                      <h3 className="text-[12px] font-bold text-[#333333] mb-2">Lowest Case Type Performance (NPS)</h3>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex justify-between">
                          <span>Billing Dispute:</span>
                          <span className="font-semibold text-[#D8282B]">{snapshotData.billingDispute}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Service Complaint:</span>
                          <span className="font-semibold text-[#D8282B]">{snapshotData.serviceComplaint}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Technical Issue:</span>
                          <span className="font-semibold text-[#D8282B]">{snapshotData.technicalIssue}</span>
                        </div>
                      </div>
                    </div>
                    <div className="border border-gray-300 p-3">
                      <h3 className="text-[12px] font-bold text-[#333333] mb-2">Lowest Performing Teams</h3>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex justify-between">
                          <span>Team Maya Samir:</span>
                          <span className="font-semibold text-[#D8282B]">{snapshotData.mayaSamirNPS}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Team Omar Hassan:</span>
                          <span className="font-semibold text-[#D8282B]">{snapshotData.omarHassanNPS}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Team Amina Mansour:</span>
                          <span className="font-semibold text-[#D8282B]">{snapshotData.aminaMansourNPS}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-8 pt-4 border-t border-gray-300 text-center">
                  <p className="text-[10px] text-gray-500">
                    This report is confidential and intended for internal use only.
                  </p>
                  <p className="text-[10px] text-gray-500 mt-1">
                    Page 1 of 1
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

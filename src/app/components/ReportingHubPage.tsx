import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Download, Plus, Minus, X, GripVertical } from 'lucide-react';
import { DateRangePicker } from './DateRangePicker';
import { ReportingHubFiltersPanel } from './ReportingHubFiltersPanel';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { differenceInDays, addDays, format as formatDate, startOfMonth, addMonths, differenceInMonths, startOfWeek, endOfWeek, eachWeekOfInterval } from 'date-fns';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

type ViewType = 'snapshot' | 'dayoverday' | 'weekoverweek' | 'monthovermonth';
type TeamType = 'all' | 'eb' | 'customercare';
type TicketFormatType = 'opendate' | 'closeddate' | 'predictiondate' | 'cxresponsedate';

type ReportingHubPageProps = {
  currentView: 'executive' | 'manager' | 'supervisor' | 'agent' | 'survey' | 'admin';
  dateRange?: { from: Date; to: Date };
  setDateRange?: (range: { from: Date; to: Date }) => void;
};

type MetricType = {
  id: string;
  label: string;
  value: string | number;
  format?: 'percent' | 'number' | 'decimal';
  secondaryValue?: string | number;
  secondaryLabel?: string;
  category?: string;
};

type DashboardMetric = MetricType & {
  order: number;
};

const ITEM_TYPE = 'METRIC_CARD';

interface DraggableMetricCardProps {
  metric: DashboardMetric;
  index: number;
  moveCard: (dragIndex: number, hoverIndex: number) => void;
  onDelete: (id: string) => void;
}

const DraggableMetricCard: React.FC<DraggableMetricCardProps> = ({ metric, index, moveCard, onDelete }) => {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: ITEM_TYPE,
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: ITEM_TYPE,
    hover: (item: { index: number }) => {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;
      moveCard(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  drag(drop(ref));

  const formatValue = (value: string | number, format?: string) => {
    if (format === 'percent') return `${value}%`;
    if (format === 'number') return typeof value === 'number' ? value.toLocaleString() : value;
    if (format === 'decimal') return `${value}%`;
    return value;
  };

  return (
    <div
      ref={ref}
      className="bg-white border border-gray-200 rounded-lg shadow-sm relative group cursor-move"
      style={{
        borderLeft: '4px solid #0076CE',
        opacity: isDragging ? 0.5 : 1,
        height: '100px',
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}
    >
      <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <GripVertical className="w-3 h-3 text-gray-400" />
      </div>
      <button
        onClick={() => onDelete(metric.id)}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-gray-100"
      >
        <X className="w-3 h-3 text-gray-500" />
      </button>
      <div className="flex flex-col gap-2 pl-3">
        <h3 className="text-[14px] font-semibold leading-tight" style={{ color: '#0076CE' }}>
          {metric.label}
        </h3>
        <div className="text-[24px] font-bold leading-none" style={{ color: '#333333' }}>
          {formatValue(metric.value, metric.format)}
        </div>
        {metric.secondaryValue && metric.secondaryLabel && (
          <div className="text-[12px] font-normal leading-tight" style={{ color: '#666666' }}>
            {metric.secondaryLabel}: {formatValue(metric.secondaryValue, metric.format)}
          </div>
        )}
      </div>
    </div>
  );
};

export default function ReportingHubPage({ currentView, dateRange: propDateRange, setDateRange: propSetDateRange }: ReportingHubPageProps) {
  const [selectedView, setSelectedView] = useState<ViewType>('dayoverday');
  const [selectedTeam, setSelectedTeam] = useState<TeamType>('all');
  const [selectedTicketFormat, setSelectedTicketFormat] = useState<TicketFormatType>('opendate');
  

  const getDefaultDateRange = () => {
    const to = new Date();
    const from = new Date();
    from.setDate(to.getDate() - 14);
    return { from, to };
  };

  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>(getDefaultDateRange());
  
  const [dashboardMetrics, setDashboardMetrics] = useState<DashboardMetric[]>([]);
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const [showNewDashboardModal, setShowNewDashboardModal] = useState(false);
  const [showSaveConfirmation, setShowSaveConfirmation] = useState(false);

  // Filters state
  const [filtersPanelOpen, setFiltersPanelOpen] = useState(false);
  const filtersPanelRef = useRef<HTMLDivElement>(null);
  const [selectedBPO, setSelectedBPO] = useState('All');
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [loadingColorIndex, setLoadingColorIndex] = useState(0);
  const loadingColors = ['#0076CE', '#008000', '#FF6600'];
  const bpoOptions = ['All', 'Teleperformance', 'Concentrix', 'TTEC', 'Alorica'];


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filtersPanelRef.current && !filtersPanelRef.current.contains(event.target as Node)) {
        setFiltersPanelOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!isLoadingData) return;
    const interval = setInterval(() => {
      setLoadingColorIndex(prev => (prev + 1) % 3);
    }, 1500);
    return () => clearInterval(interval);
  }, [isLoadingData]);

  const triggerLoading = () => {
    setIsLoadingData(true);
    setTimeout(() => setIsLoadingData(false), 2500);
  };

  const viewTypeLabels = {
    snapshot: 'Snapshot',
    dayoverday: 'Day over Day',
    weekoverweek: 'Week over Week',
    monthovermonth: 'Month over Month'
  };

  const teamTypeLabels = {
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

  // Generate snapshot data
  const snapshotData = useMemo(() => {
    const seed = (selectedTeam.charCodeAt(0) + selectedTicketFormat.charCodeAt(0) + dateRange.from.getTime()) % 10;
    const daysDiff = Math.max(1, Math.round((dateRange.to.getTime() - dateRange.from.getTime()) / (1000 * 60 * 60 * 24)));
    
    const predictionsPerDay = 35 + (seed % 10);
    const totalPredictions = Math.round(daysDiff * predictionsPerDay);
    const responseRate = 4 + (seed % 3); // 4-6%
    const totalResponses = Math.round(totalPredictions * (responseRate / 100));
    
    return {
      kpi1: 87 + seed,
      kpi2: 92 + seed,
      kpi3: 78 + seed,
      totalPredictions: totalPredictions,
      totalResponses: totalResponses,
      responseRate: responseRate
    };
  }, [selectedTeam, selectedTicketFormat, dateRange]);

  // Available metrics for selection
  const availableMetrics: MetricType[] = useMemo(() => {
    const seed = (selectedTeam.charCodeAt(0) + selectedTicketFormat.charCodeAt(0)) % 10;
    return [
      { id: 'customer-nps-overall', label: 'Customer NPS Overall', value: 45 + seed, format: 'number' },
      { id: 'hybrid-nps-overall', label: 'Hybrid NPS Overall', value: 48 + seed, format: 'number' },
      {
        id: 'customer-nps-jibed',
        label: 'Customer NPS Jibed Agent',
        value: 52 + seed,
        format: 'number',
        secondaryValue: 38 + seed,
        secondaryLabel: 'Un-Jibed'
      },
      { id: 'customer-resolution-overall', label: 'Customer Resolution Overall', value: 78 + seed, format: 'percent' },
      { id: 'hybrid-resolution-overall', label: 'Hybrid Resolution Overall', value: 81 + seed, format: 'percent' },
      {
        id: 'customer-resolution-jibed',
        label: 'Customer Resolution Jibed Agent',
        value: 84 + seed,
        format: 'percent',
        secondaryValue: 72 + seed,
        secondaryLabel: 'Un-Jibed'
      },
      { id: 'nps-jibe-accuracy', label: 'NPS Jibe Accuracy', value: 76 + seed, format: 'percent' },
      { id: 'resolution-jibe-accuracy', label: 'Resolution Jibe Accuracy', value: 79 + seed, format: 'percent' },
      { id: 'survey-compliance', label: 'Survey Compliance', value: 92 + seed, format: 'percent' },
      { id: 'total-interactions', label: 'Total Interactions', value: snapshotData.totalPredictions * 2, format: 'number' },
      { id: 'total-predictions', label: 'Total Agent Predictions', value: snapshotData.totalPredictions, format: 'number' },
      { id: 'total-responses', label: 'Total Customer Responses', value: snapshotData.totalResponses, format: 'number' },
      { id: 'response-rate', label: 'Total Response Rate', value: snapshotData.responseRate, format: 'decimal' },
    ];
  }, [selectedTeam, selectedTicketFormat, snapshotData]);

  // Categorized metrics
  const categorizedMetrics = useMemo(() => {
    const kpiIds = ['customer-nps-overall', 'hybrid-nps-overall', 'customer-nps-jibed', 'customer-resolution-overall', 'hybrid-resolution-overall', 'customer-resolution-jibed'];
    const accuracyIds = ['nps-jibe-accuracy', 'resolution-jibe-accuracy', 'survey-compliance'];
    const volumeIds = ['total-interactions', 'total-predictions', 'total-responses', 'response-rate'];

    const metricsWithCategory = availableMetrics.map(m => {
      if (kpiIds.includes(m.id)) return { ...m, category: 'KPIs' };
      if (accuracyIds.includes(m.id)) return { ...m, category: 'Accuracy' };
      if (volumeIds.includes(m.id)) return { ...m, category: 'Volume' };
      return m;
    });

    return {
      'KPIs': metricsWithCategory.filter(m => m.category === 'KPIs'),
      'Accuracy': metricsWithCategory.filter(m => m.category === 'Accuracy'),
      'Volume': metricsWithCategory.filter(m => m.category === 'Volume'),
    };
  }, [availableMetrics]);

  // Load saved dashboard on first render
  useEffect(() => {
    if (isFirstLoad && dashboardMetrics.length === 0) {
      const savedDashboard = localStorage.getItem('reportingHubDashboard');
      
      if (savedDashboard) {
        try {
          const parsed = JSON.parse(savedDashboard);
          setDashboardMetrics(parsed.dashboardMetrics || []);
          setSelectedView(parsed.selectedView || 'dayoverday');
          setSelectedTeam(parsed.selectedTeam || 'all');
          setSelectedTicketFormat(parsed.selectedTicketFormat || 'opendate');
        } catch (e) {
          console.error('Failed to load saved dashboard:', e);
          // Load defaults if parsing fails
          loadDefaultMetrics();
        }
      } else {
        // Load defaults if no saved dashboard
        loadDefaultMetrics();
      }
      setIsFirstLoad(false);
    }
  }, [availableMetrics, isFirstLoad]);

  const loadDefaultMetrics = () => {
    const defaultKpiIds = ['customer-nps-overall', 'customer-nps-jibed', 'customer-resolution-overall', 'customer-resolution-jibed'];
    const initialMetrics: DashboardMetric[] = availableMetrics
      .filter(m => defaultKpiIds.includes(m.id))
      .map((m, i) => ({ ...m, category: 'KPIs', order: i }));
    setDashboardMetrics(initialMetrics);
  };

  // Generate Day over Day data
  const dayOverDayData = useMemo(() => {
    const days = [];
    const daysDiff = differenceInDays(dateRange.to, dateRange.from);
    
    for (let i = 0; i <= daysDiff; i++) {
      const currentDay = addDays(dateRange.from, i);
      const dayLabel = formatDate(currentDay, 'MMM d');
      
      const seed = (i + selectedTeam.charCodeAt(0) + selectedTicketFormat.charCodeAt(0)) % 10;
      const predictions = 30 + seed + Math.floor(Math.random() * 5);
      const responseRate = 4 + (seed % 3); // 4-6%
      const responses = Math.round(predictions * (responseRate / 100));
      
      const dataPoint: any = {
        date: dayLabel,
        predictions: predictions,
        responses: responses,
        responseRate: responseRate
      };
      
      // Add data for each dashboard metric
      dashboardMetrics.forEach((metric) => {
        const baseValue = typeof metric.value === 'number' ? metric.value : parseFloat(metric.value.toString());
        const variation = Math.floor(Math.random() * 6) - 3; // -3 to +3 variation
        dataPoint[metric.id] = Math.max(0, Math.min(100, baseValue + variation));
        
        // Add secondary value if exists
        if (metric.secondaryValue) {
          const secondaryBase = typeof metric.secondaryValue === 'number' ? metric.secondaryValue : parseFloat(metric.secondaryValue.toString());
          const secondaryVariation = Math.floor(Math.random() * 6) - 3;
          dataPoint[`${metric.id}-secondary`] = Math.max(0, Math.min(100, secondaryBase + secondaryVariation));
        }
      });
      
      days.push(dataPoint);
    }
    
    return days;
  }, [dateRange.from.getTime(), dateRange.to.getTime(), selectedTeam, selectedTicketFormat, dashboardMetrics]);

  // Generate Week over Week data
  const weekOverWeekData = useMemo(() => {
    const weeks = [];
    const weeksInRange = eachWeekOfInterval({ start: dateRange.from, end: dateRange.to });
    
    weeksInRange.forEach((weekStart, i) => {
      const weekEnd = endOfWeek(weekStart);
      const weekLabel = `${formatDate(weekStart, 'MMM d')} - ${formatDate(weekEnd, 'MMM d')}`;
      
      const seed = (i + selectedTeam.charCodeAt(0) + selectedTicketFormat.charCodeAt(0)) % 10;
      const predictions = 210 + seed * 5 + Math.floor(Math.random() * 20);
      const responseRate = 4 + (seed % 3); // 4-6%
      const responses = Math.round(predictions * (responseRate / 100));
      
      const dataPoint: any = {
        week: weekLabel,
        predictions: predictions,
        responses: responses,
        responseRate: responseRate
      };
      
      // Add data for each dashboard metric
      dashboardMetrics.forEach((metric) => {
        const baseValue = typeof metric.value === 'number' ? metric.value : parseFloat(metric.value.toString());
        const variation = Math.floor(Math.random() * 6) - 3; // -3 to +3 variation
        dataPoint[metric.id] = Math.max(0, Math.min(100, baseValue + variation));
        
        // Add secondary value if exists
        if (metric.secondaryValue) {
          const secondaryBase = typeof metric.secondaryValue === 'number' ? metric.secondaryValue : parseFloat(metric.secondaryValue.toString());
          const secondaryVariation = Math.floor(Math.random() * 6) - 3;
          dataPoint[`${metric.id}-secondary`] = Math.max(0, Math.min(100, secondaryBase + secondaryVariation));
        }
      });
      
      weeks.push(dataPoint);
    });
    
    return weeks;
  }, [dateRange.from.getTime(), dateRange.to.getTime(), selectedTeam, selectedTicketFormat, dashboardMetrics]);

  // Generate Month over Month data
  const monthOverMonthData = useMemo(() => {
    const months = [];
    const startMonth = startOfMonth(dateRange.from);
    const endMonth = startOfMonth(dateRange.to);
    const monthsDiff = differenceInMonths(endMonth, startMonth);
    
    for (let i = 0; i <= monthsDiff; i++) {
      const currentMonth = addMonths(startMonth, i);
      const monthLabel = formatDate(currentMonth, 'MMM yyyy');
      
      const seed = (i + selectedTeam.charCodeAt(0) + selectedTicketFormat.charCodeAt(0)) % 10;
      const predictions = 900 + seed * 20 + Math.floor(Math.random() * 50);
      const responseRate = 4 + (seed % 3); // 4-6%
      const responses = Math.round(predictions * (responseRate / 100));
      
      const dataPoint: any = {
        month: monthLabel,
        predictions: predictions,
        responses: responses,
        responseRate: responseRate
      };
      
      // Add data for each dashboard metric
      dashboardMetrics.forEach((metric) => {
        const baseValue = typeof metric.value === 'number' ? metric.value : parseFloat(metric.value.toString());
        const variation = Math.floor(Math.random() * 6) - 3; // -3 to +3 variation
        dataPoint[metric.id] = Math.max(0, Math.min(100, baseValue + variation));
        
        // Add secondary value if exists
        if (metric.secondaryValue) {
          const secondaryBase = typeof metric.secondaryValue === 'number' ? metric.secondaryValue : parseFloat(metric.secondaryValue.toString());
          const secondaryVariation = Math.floor(Math.random() * 6) - 3;
          dataPoint[`${metric.id}-secondary`] = Math.max(0, Math.min(100, secondaryBase + secondaryVariation));
        }
      });
      
      months.push(dataPoint);
    }
    
    return months;
  }, [dateRange.from.getTime(), dateRange.to.getTime(), selectedTeam, selectedTicketFormat, dashboardMetrics]);

  const getChartData = () => {
    switch (selectedView) {
      case 'dayoverday':
        return { data: dayOverDayData, xKey: 'date' };
      case 'weekoverweek':
        return { data: weekOverWeekData, xKey: 'week' };
      case 'monthovermonth':
        return { data: monthOverMonthData, xKey: 'month' };
      default:
        return null;
    }
  };

  const chartData = getChartData();

  const handleExport = () => {
    console.log('Exporting data...');
    // Export logic here
  };

  const handleSave = () => {
    const dashboardConfig = {
      dashboardMetrics,
      selectedView,
      selectedTeam,
      selectedTicketFormat
    };
    localStorage.setItem('reportingHubDashboard', JSON.stringify(dashboardConfig));
    
    // Show confirmation message
    setShowSaveConfirmation(true);
    setTimeout(() => {
      setShowSaveConfirmation(false);
    }, 3000);
  };

  const handleNew = () => {
    setShowNewDashboardModal(true);
  };

  const confirmNewDashboard = () => {
    // Clear saved dashboard
    localStorage.removeItem('reportingHubDashboard');
    
    // Reset to defaults
    setSelectedView('snapshot');
    setSelectedTeam('all');
    setSelectedTicketFormat('opendate');
    loadDefaultMetrics();
    
    setShowNewDashboardModal(false);
  };

  // Generate Line components with stable keys
  const chartLines = useMemo(() => {
    const colors = ['#0076CE', '#008000', '#D8282B', '#FF9500', '#9B59B6', '#3498DB'];
    const lines: JSX.Element[] = [];
    
    dashboardMetrics.forEach((metric, index) => {
      const color = colors[index % colors.length];
      
      lines.push(
        <Line 
          key={`line-primary-${metric.id}`}
          type="monotone" 
          dataKey={metric.id} 
          stroke={color} 
          strokeWidth={2}
          name={metric.label}
          dot={{ fill: color, r: 4 }}
        />
      );
      
      if (metric.secondaryValue) {
        lines.push(
          <Line 
            key={`line-secondary-${metric.id}`}
            type="monotone" 
            dataKey={`${metric.id}-secondary`} 
            stroke={color} 
            strokeWidth={2}
            strokeDasharray="5 5"
            name={`${metric.label} (${metric.secondaryLabel})`}
            dot={{ fill: color, r: 3 }}
          />
        );
      }
    });
    
    return lines;
  }, [dashboardMetrics.map(m => m.id).join(',')]);

  // Group metrics by category
  const metricsByCategory = useMemo(() => {
    const grouped: Record<string, DashboardMetric[]> = {};
    
    dashboardMetrics.forEach(metric => {
      const category = metric.category || 'Other';
      if (!grouped[category]) {
        grouped[category] = [];
      }
      grouped[category].push(metric);
    });
    
    return grouped;
  }, [dashboardMetrics]);

  // Generate chart lines for a specific category
  const generateChartLinesForCategory = (metrics: DashboardMetric[]) => {
    const colors = ['#0076CE', '#008000', '#D8282B', '#FF9500', '#9B59B6', '#3498DB'];
    const lines: JSX.Element[] = [];
    
    metrics.forEach((metric, index) => {
      const color = colors[index % colors.length];
      
      lines.push(
        <Line 
          key={`cat-line-primary-${metric.id}`}
          type="monotone" 
          dataKey={metric.id} 
          stroke={color} 
          strokeWidth={2}
          name={metric.label}
          dot={{ fill: color, r: 4 }}
        />
      );
      
      if (metric.secondaryValue) {
        lines.push(
          <Line 
            key={`cat-line-secondary-${metric.id}`}
            type="monotone" 
            dataKey={`${metric.id}-secondary`} 
            stroke={color} 
            strokeWidth={2}
            strokeDasharray="5 5"
            name={`${metric.label} (${metric.secondaryLabel})`}
            dot={{ fill: color, r: 3 }}
          />
        );
      }
    });
    
    return lines;
  };

  const addMetricToDashboard = (metric: MetricType) => {
    const exists = dashboardMetrics.find(m => m.id === metric.id);
    if (!exists) {
      setDashboardMetrics([...dashboardMetrics, { ...metric, order: dashboardMetrics.length }]);
    }
  };

  const removeMetricFromDashboard = (id: string) => {
    setDashboardMetrics(dashboardMetrics.filter(m => m.id !== id));
  };

  const clearAllMetrics = () => {
    setDashboardMetrics([]);
  };

  const moveCard = (dragIndex: number, hoverIndex: number) => {
    const updatedMetrics = [...dashboardMetrics];
    const [draggedItem] = updatedMetrics.splice(dragIndex, 1);
    updatedMetrics.splice(hoverIndex, 0, draggedItem);
    setDashboardMetrics(updatedMetrics.map((m, i) => ({ ...m, order: i })));
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex-1 ml-0 lg:ml-[200px] bg-white min-h-screen">
        <div className="px-8 py-6">
          {/* Header */}
          <div className="mb-6" style={{ width: '1469px' }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h1 className="text-[28px] font-normal" style={{ color: '#0076CE' }}>
                  Reporting Hub
                </h1>
                <span className="px-2 py-0.5 bg-gray-200 text-gray-600 text-[11px] font-semibold rounded">BETA</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-4 py-2 text-white text-[13px] rounded-md hover:opacity-90"
                  style={{ backgroundColor: '#008000' }}
                >
                  Save
                </button>
                <button
                  onClick={handleNew}
                  className="flex items-center gap-2 px-4 py-2 text-white text-[13px] rounded-md hover:opacity-90"
                  style={{ backgroundColor: '#0076CE' }}
                >
                  New
                </button>
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-4 py-2 text-white text-[13px] rounded-md hover:opacity-90"
                  style={{ backgroundColor: '#0076CE' }}
                >
                  <Download className="w-4 h-4" />
                  Export Data
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Filters */}
          <div className="sticky top-0 z-10 bg-white pb-6">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm px-4 py-2 mb-6 flex items-center gap-3" style={{ width: '1469px' }}>
              <div className="flex items-center gap-3 flex-wrap">
                <DateRangePicker
                  defaultRange={dateRange}
                  onRangeSelect={(range) => {
                    setDateRange(range);
                    if (propSetDateRange) propSetDateRange(range);
                    triggerLoading();
                  }}
                />

                <ReportingHubFiltersPanel
                  filtersPanelOpen={filtersPanelOpen}
                  setFiltersPanelOpen={setFiltersPanelOpen}
                  filtersPanelRef={filtersPanelRef}
                  selectedView={selectedView}
                  setSelectedView={setSelectedView}
                  selectedTeam={selectedTeam}
                  setSelectedTeam={setSelectedTeam}
                  selectedTicketFormat={selectedTicketFormat}
                  setSelectedTicketFormat={setSelectedTicketFormat}
                  selectedBPO={selectedBPO}
                  setSelectedBPO={setSelectedBPO}
                  viewTypeLabels={viewTypeLabels}
                  teamTypeLabels={teamTypeLabels}
                  ticketFormatTypeLabels={ticketFormatTypeLabels}
                  bpoOptions={bpoOptions}
                />
              </div>

              {/* Active Filter Pills */}
              <div className="mt-2 min-h-[44px]">
                <div className="flex flex-wrap gap-2">
                  {selectedView !== 'dayoverday' && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 border border-blue-300 rounded text-[13px]">
                      <span className="font-medium">View:</span>
                      <span>{viewTypeLabels[selectedView]}</span>
                      <button onClick={() => setSelectedView('dayoverday')} className="ml-1 hover:bg-blue-200 rounded-full p-0.5"><X className="w-3 h-3" /></button>
                    </div>
                  )}
                  {selectedTeam !== 'all' && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 border border-blue-300 rounded text-[13px]">
                      <span className="font-medium">Team:</span>
                      <span>{teamTypeLabels[selectedTeam]}</span>
                      <button onClick={() => setSelectedTeam('all')} className="ml-1 hover:bg-blue-200 rounded-full p-0.5"><X className="w-3 h-3" /></button>
                    </div>
                  )}
                  {selectedTicketFormat !== 'opendate' && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 border border-blue-300 rounded text-[13px]">
                      <span className="font-medium">Format:</span>
                      <span>{ticketFormatTypeLabels[selectedTicketFormat]}</span>
                      <button onClick={() => setSelectedTicketFormat('opendate')} className="ml-1 hover:bg-blue-200 rounded-full p-0.5"><X className="w-3 h-3" /></button>
                    </div>
                  )}
                  {selectedBPO !== 'All' && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 border border-blue-300 rounded text-[13px]">
                      <span className="font-medium">BPO:</span>
                      <span>{selectedBPO}</span>
                      <button onClick={() => setSelectedBPO('All')} className="ml-1 hover:bg-blue-200 rounded-full p-0.5"><X className="w-3 h-3" /></button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Custom Dashboard Metrics */}
          <div className="flex mb-6" style={{ gap: '16px' }}>
            {/* Left Column - Metrics and Charts */}
            <div style={{ width: '1173px' }}>
              {isLoadingData && (
                <div className="flex flex-col items-center justify-center" style={{ minHeight: '400px', paddingTop: '120px' }}>
                  <div className="relative mb-10 flex items-center justify-center gap-2" style={{ height: '80px' }}>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <motion.div className="absolute w-[80px] h-[80px] rounded-full border-4 border-[#0076CE] opacity-20" animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} style={{ borderStyle: 'dashed' }} />
                      <motion.div className="absolute w-[100px] h-[100px] rounded-full border-4 border-[#008000] opacity-20" animate={{ rotate: -360 }} transition={{ duration: 12, repeat: Infinity, ease: 'linear' }} style={{ borderStyle: 'dashed' }} />
                      <motion.div className="absolute w-[120px] h-[120px] rounded-full border-4 border-[#FF6600] opacity-20" animate={{ rotate: 360 }} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }} style={{ borderStyle: 'dashed' }} />
                    </div>
                    {[0, 0.2, 0.4].map((delay, i) => (
                      <motion.div key={i} className="w-3 h-3 rounded-full relative z-10" style={{ backgroundColor: loadingColors[loadingColorIndex] }} animate={{ y: [0, -15, 0, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', times: [0, 0.32, 0.64, 1], delay }} />
                    ))}
                  </div>
                  <h2 className="text-[32px] text-[#333333] font-normal tracking-tight mb-2">Loading Jibe Data</h2>
                  <p className="text-[14px] text-gray-500 mb-6">Please wait while we fetch your data...</p>
                  <div className="w-56 h-1 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-[#0076CE] rounded-full" animate={{ x: ['-100%', '200%'] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} style={{ width: '50%' }} />
                  </div>
                </div>
              )}
              {!isLoadingData && (
              <div>
              {/* Metrics Grid grouped by category */}
              <div style={{ marginBottom: '24px' }}>
                {Object.entries(
                  dashboardMetrics.reduce<Record<string, DashboardMetric[]>>((acc, metric) => {
                    const cat = metric.category || 'Other';
                    if (!acc[cat]) acc[cat] = [];
                    acc[cat].push(metric);
                    return acc;
                  }, {})
                ).map(([category, metrics]) => (
                  <div key={category} style={{ marginBottom: '16px' }}>
                    <div className="text-[11px] font-bold uppercase tracking-widest mb-2 pb-1 border-b border-gray-300" style={{ color: '#0076CE' }}>
                      {category === 'KPIs' ? 'KPI' : category}
                    </div>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(5, 225px)',
                      gap: '12px',
                      gridAutoRows: '100px',
                      alignContent: 'start',
                    }}>
                      {metrics.map((metric) => (
                        <DraggableMetricCard
                          key={metric.id}
                          metric={metric}
                          index={dashboardMetrics.findIndex(m => m.id === metric.id)}
                          moveCard={moveCard}
                          onDelete={removeMetricFromDashboard}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Section - Only show if not snapshot */}
              {selectedView !== 'snapshot' && chartData && dashboardMetrics.length > 0 && (
                <div className="space-y-6">
                  {/* Render charts grouped by category */}
                  {Object.entries(metricsByCategory).map(([category, metrics]) => (
                    <div key={category} className="bg-white border border-gray-200 rounded-lg shadow-sm p-6" style={{ borderLeft: '4px solid #0076CE' }}>
                      <h3 className="text-[16px] font-semibold mb-4" style={{ color: '#0076CE' }}>
                        {category === 'KPIs' ? 'KPI' : category} Trends
                      </h3>
                      <ResponsiveContainer width="100%" height={350}>
                        <LineChart key={`chart-${category}-${selectedView}-${metrics.map(m => m.id).join('-')}`} data={chartData.data}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis
                            dataKey={chartData.xKey}
                            tick={{ fontSize: 12, fill: '#666666' }}
                            stroke="#999999"
                          />
                          <YAxis
                            tick={{ fontSize: 12, fill: '#666666' }}
                            stroke="#999999"
                            domain={[0, 100]}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: 'white',
                              border: '1px solid #e5e7eb',
                              borderRadius: '8px',
                              fontSize: '12px'
                            }}
                          />
                          <Legend wrapperStyle={{ fontSize: '12px' }} />
                          {generateChartLinesForCategory(metrics)}
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  ))}
                </div>
              )}
              </div>
              )}
            </div>

            {/* Choose Your Metrics Panel */}
            <div className="w-[280px] border border-gray-200 rounded-lg bg-gray-50 p-4 flex-shrink-0">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[14px] font-semibold" style={{ color: '#0076CE' }}>Choose Your Metrics</h2>
                {dashboardMetrics.length > 0 && (
                  <button
                    onClick={clearAllMetrics}
                    className="text-[11px] px-2 py-1 rounded-md transition-colors"
                    style={{ color: '#D8282B', backgroundColor: '#FEF2F2' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEE2E2'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FEF2F2'}
                  >
                    Clear All
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {Object.keys(categorizedMetrics).map(category => (
                  <div key={category} className="mb-4">
                    <h3 className="text-[12px] font-semibold mb-2" style={{ color: '#0076CE' }}>{category}</h3>
                    <div className="space-y-2">
                      {categorizedMetrics[category].map((metric) => {
                        const isAdded = dashboardMetrics.find(m => m.id === metric.id);
                        const isHybridRestricted = (metric.id === 'hybrid-nps-overall' || metric.id === 'hybrid-resolution-overall') && selectedTicketFormat !== 'opendate';
                        return (
                          <div
                            key={metric.id}
                            className="flex items-center justify-between p-2 bg-white rounded-md border border-gray-200 transition-colors"
                            style={{ opacity: isHybridRestricted ? 0.45 : 1 }}
                          >
                            <span className="text-[11px]" style={{ color: '#333333' }}>{metric.label}</span>
                            <div className="flex items-center gap-1">
                              {isAdded && (
                                <button
                                  onClick={() => removeMetricFromDashboard(metric.id)}
                                  className="p-1 rounded-md transition-colors bg-red-100 text-red-500 hover:bg-red-200"
                                  title="Remove"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                              )}
                              <button
                                onClick={() => !isHybridRestricted && addMetricToDashboard(metric)}
                                disabled={!!isAdded || isHybridRestricted}
                                title={isHybridRestricted ? 'Only available with Open Date ticket format' : undefined}
                                className={`p-1 rounded-md transition-colors ${
                                  isAdded || isHybridRestricted
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-[#0076CE] text-white hover:opacity-90'
                                }`}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Save Confirmation Notification */}
      {showSaveConfirmation && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
          <div className="bg-white border-l-4 rounded-lg shadow-lg p-4 flex items-center gap-3" style={{ borderLeftColor: '#008000' }}>
            <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#008000' }}>
              <svg className="w-3 h-3 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <div>
              <p className="text-[14px] font-semibold" style={{ color: '#333333' }}>Dashboard Saved</p>
              <p className="text-[12px]" style={{ color: '#666666' }}>Your dashboard configuration has been saved successfully.</p>
            </div>
          </div>
        </div>
      )}

      {/* New Dashboard Confirmation Modal */}
      {showNewDashboardModal && (
        <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
            <h2 className="text-[18px] font-semibold mb-4" style={{ color: '#0076CE' }}>
              Create New Dashboard
            </h2>
            <p className="text-[14px] mb-6" style={{ color: '#333333' }}>
              Are you sure you want to create a new dashboard? Your current saved dashboard will be deleted.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowNewDashboardModal(false)}
                className="px-4 py-2 text-[13px] rounded-md border border-gray-300 hover:bg-gray-50 transition-colors"
                style={{ color: '#333333' }}
              >
                Cancel
              </button>
              <button
                onClick={confirmNewDashboard}
                className="px-4 py-2 text-white text-[13px] rounded-md hover:opacity-90 transition-colors"
                style={{ backgroundColor: '#D8282B' }}
              >
                Yes, Create New
              </button>
            </div>
          </div>
        </div>
      )}
    </DndProvider>
  );
}

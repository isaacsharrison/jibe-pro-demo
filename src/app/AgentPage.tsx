import { DateRangePicker } from './components/DateRangePicker';
import { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { Menu, ChevronDown, X, ArrowLeft, TrendingUp, Clock, Users, Target, Activity } from 'lucide-react';


interface AgentPageProps {
  agentName?: string;
  agentData?: {
    name: string;
    team: string;
    volume: number;
    surveys: number;
    nps: number;
    status: string;
    aht: string;
    participation: number;
    accuracy: string;
    sessions: number;
  };
  onBack?: () => void;
}

export default function AgentPage({ agentName = 'Maria Santos', agentData, onBack }: AgentPageProps) {
  const getDefaultDateRange = () => {
    const today = new Date(2026, 0, 5);
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 28);
    return { from: thirtyDaysAgo, to: today };
  };

  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>(getDefaultDateRange());
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState<string | null>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [predictionMatchDropdownOpen, setPredictionMatchDropdownOpen] = useState(false);
  const [predictionMatchFilter, setPredictionMatchFilter] = useState<'Yes' | 'No' | null>(null);
  const [completedSessions, setCompletedSessions] = useState<Set<string>>(new Set());
  const predictionMatchDropdownRef = useRef<HTMLDivElement>(null);
  
  // Transcript modal state
  const [showTranscriptModal, setShowTranscriptModal] = useState(false);
  const [selectedTranscript, setSelectedTranscript] = useState<{
    interactionId: string;
    timestamp: string;
    agentName: string;
    transcriptId: number;
    npsCustomer?: string;
    jibeSession?: string;
  } | null>(null);

  // Check if this is Ronnie Magno (worst performer - no awards)
  const isRonnieMagno = agentName.toLowerCase() === 'ronnie magno';
  
  // Check if this is Maria Santos
  const isMariaSantos = agentName.toLowerCase() === 'maria santos';
  
  // Check if this is Liza Bautista (Un-Jibed but close - 73% accuracy)
  const isLizaBautista = agentName.toLowerCase() === 'liza bautista';

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (predictionMatchDropdownRef.current && !predictionMatchDropdownRef.current.contains(event.target as Node)) {
        setPredictionMatchDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // First page data (exact as-is)
  const firstPageData = isRonnieMagno ? [
    { id: '00001083221769931320', date: '2025-12-17', time: '00:29:12', rfc: 'Login Issues: T...', handleTime: '15:00', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001107941756398984', date: '2025-12-10', time: '20:36:54', rfc: 'Transaction/Act...', handleTime: '17:48', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001132681756011642', date: '2025-12-17', time: '22:47:48', rfc: 'Move Money: Bil...', handleTime: '04:00', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001139191765587513', date: '2025-12-13', time: '00:59:00', rfc: 'Profile: Changes...', handleTime: '16:59', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001107631765935679', date: '2025-12-17', time: '01:41:47', rfc: 'Account Closure...', handleTime: '05:36', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001095631766954125', date: '2025-12-28', time: '20:35:43', rfc: 'Account Closure...', handleTime: '08:47', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001136511765428087', date: '2025-12-11', time: '04:41:51', rfc: 'Transaction/Act...', handleTime: '14:24', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001023511765738325', date: '2025-12-14', time: '19:01:50', rfc: 'Login Issues: T...', handleTime: '01:13', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001039701765663756', date: '2025-12-13', time: '22:09:45', rfc: 'Transaction/Act...', handleTime: '08:01', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001128271765423498', date: '2025-12-11', time: '03:32:01', rfc: 'Wireless: Inquiry', handleTime: '05:24', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
  ] : isLizaBautista ? [
    // For Liza Bautista: 7 matches (73% of 10 = 7.3), 3 non-matches with Required
    { id: '00001083221769931320', date: '2025-12-17', time: '00:29:12', rfc: 'Move Money: Bil...', handleTime: '15:00', npsAgent: 'Promoter', npsCustomer: 'Promoter', match: 'Yes', jibeSession: '' },
    { id: '00001107941756398984', date: '2025-12-10', time: '20:36:54', rfc: 'Transaction/Act...', handleTime: '17:48', npsAgent: 'Detractor', npsCustomer: 'Detractor', match: 'Yes', jibeSession: '' },
    { id: '00001132681756011642', date: '2025-12-17', time: '22:47:48', rfc: 'Move Money: Bil...', handleTime: '04:00', npsAgent: 'Promoter', npsCustomer: 'Promoter', match: 'Yes', jibeSession: '' },
    { id: '00001139191765587513', date: '2025-12-13', time: '00:59:00', rfc: 'Profile: Changes...', handleTime: '16:59', npsAgent: 'Detractor', npsCustomer: 'Promoter', match: 'No', jibeSession: 'Required' },
    { id: '00001107631765935679', date: '2025-12-17', time: '01:41:47', rfc: 'Account Closure...', handleTime: '05:36', npsAgent: 'Promoter', npsCustomer: 'Promoter', match: 'Yes', jibeSession: '' },
    { id: '00001095631766954125', date: '2025-12-28', time: '20:35:43', rfc: 'Transaction/Act...', handleTime: '08:47', npsAgent: 'Detractor', npsCustomer: 'Detractor', match: 'Yes', jibeSession: '' },
    { id: '00001136511765428087', date: '2025-12-11', time: '04:41:51', rfc: 'Profile: Changes...', handleTime: '14:24', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001023511765738325', date: '2025-12-14', time: '19:01:50', rfc: 'Move Money: Bil...', handleTime: '01:13', npsAgent: 'Promoter', npsCustomer: 'Promoter', match: 'Yes', jibeSession: '' },
    { id: '00001039701765663756', date: '2025-12-13', time: '22:09:45', rfc: 'Transaction/Act...', handleTime: '08:01', npsAgent: 'Detractor', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001128271765423498', date: '2025-12-11', time: '03:32:01', rfc: 'Move Money: Bil...', handleTime: '05:24', npsAgent: 'Promoter', npsCustomer: 'Promoter', match: 'Yes', jibeSession: '' },
  ] : isMariaSantos ? [
    // For Maria Santos: First 5 rows are matches, next 3 are completed non-matches, last 2 are blank
    { id: '00001083221769931320', date: '2025-12-17', time: '00:29:12', rfc: 'Login Issues: T...', handleTime: '15:00', npsAgent: 'Detractor', npsCustomer: 'Detractor', match: 'Yes', jibeSession: '' },
    { id: '00001107941756398984', date: '2025-12-10', time: '20:36:54', rfc: 'Transaction/Act...', handleTime: '17:48', npsAgent: 'Promoter', npsCustomer: 'Promoter', match: 'Yes', jibeSession: '' },
    { id: '00001132681756011642', date: '2025-12-17', time: '22:47:48', rfc: 'Move Money: Bil...', handleTime: '04:00', npsAgent: 'Detractor', npsCustomer: 'Detractor', match: 'Yes', jibeSession: '' },
    { id: '00001139191765587513', date: '2025-12-13', time: '00:59:00', rfc: 'Profile: Changes...', handleTime: '16:59', npsAgent: 'Promoter', npsCustomer: 'Promoter', match: 'Yes', jibeSession: '' },
    { id: '00001107631765935679', date: '2025-12-17', time: '01:41:47', rfc: 'Account Closure...', handleTime: '05:36', npsAgent: 'Promoter', npsCustomer: 'Promoter', match: 'Yes', jibeSession: '' },
    { id: '00001095631766954125', date: '2025-12-28', time: '20:35:43', rfc: 'Account Closure...', handleTime: '08:47', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Completed' },
    { id: '00001136511765428087', date: '2025-12-11', time: '04:41:51', rfc: 'Transaction/Act...', handleTime: '14:24', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Completed' },
    { id: '00001023511765738325', date: '2025-12-14', time: '19:01:50', rfc: 'Login Issues: T...', handleTime: '01:13', npsAgent: 'Detractor', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Completed' },
    { id: '00001039701765663756', date: '2025-12-13', time: '22:09:45', rfc: 'Transaction/Act...', handleTime: '08:01', npsAgent: 'Promoter', npsCustomer: '', match: '', jibeSession: '' },
    { id: '00001128271765423498', date: '2025-12-11', time: '03:32:01', rfc: 'Wireless: Inquiry', handleTime: '05:24', npsAgent: 'Detractor', npsCustomer: '', match: '', jibeSession: '' },
  ] : [
    { id: '00001083221769931320', date: '2025-12-17', time: '00:29:12', rfc: 'Login Issues: T...', handleTime: '15:00', npsAgent: 'Detractor', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001107941756398984', date: '2025-12-10', time: '20:36:54', rfc: 'Transaction/Act...', handleTime: '17:48', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001132681756011642', date: '2025-12-17', time: '22:47:48', rfc: 'Move Money: Bil...', handleTime: '04:00', npsAgent: 'Detractor', npsCustomer: 'Promoter', match: 'No', jibeSession: 'Required' },
    { id: '00001139191765587513', date: '2025-12-13', time: '00:59:00', rfc: 'Profile: Changes...', handleTime: '16:59', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001107631765935679', date: '2025-12-17', time: '01:41:47', rfc: 'Account Closure...', handleTime: '05:36', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001095631766954125', date: '2025-12-28', time: '20:35:43', rfc: 'Account Closure...', handleTime: '08:47', npsAgent: 'Promoter', npsCustomer: 'Detractor', match: 'No', jibeSession: 'Required' },
    { id: '00001136511765428087', date: '2025-12-11', time: '04:41:51', rfc: 'Transaction/Act...', handleTime: '14:24', npsAgent: 'Promoter', npsCustomer: '', match: '', jibeSession: '' },
    { id: '00001023511765738325', date: '2025-12-14', time: '19:01:50', rfc: 'Login Issues: T...', handleTime: '01:13', npsAgent: 'Passive', npsCustomer: '', match: '', jibeSession: '' },
    { id: '00001039701765663756', date: '2025-12-13', time: '22:09:45', rfc: 'Transaction/Act...', handleTime: '08:01', npsAgent: 'Promoter', npsCustomer: '', match: '', jibeSession: '' },
    { id: '00001128271765423498', date: '2025-12-11', time: '03:32:01', rfc: 'Wireless: Inquiry', handleTime: '05:24', npsAgent: 'Detractor', npsCustomer: '', match: '', jibeSession: '' },
  ];

  // Generate randomized data for pages 2-14
  const generateRandomData = () => {
    const rfcTypes = [
      'Login Issues: T...',
      'Transaction/Act...',
      'Move Money: Bil...',
      'Profile: Changes...',
      'Account Closure...',
      'Wireless: Inquiry',
      'Password Reset...',
      'Bill Payment: I...',
      'Account Access...',
      'Card Issues: Re...',
    ];
    const npsTypes = ['Promoter', 'Detractor'];
    
    const randomData = [];
    // Generate 283 more rows (293 total - 10 from first page)
    // For Ronnie: 10 Required (no match) + 9 Promoter matches + 264 blank
    
    for (let i = 0; i < 283; i++) {
      const interactionId = `0000${Math.floor(1000000000000000000 + Math.random() * 9000000000000000000)}`;
      const month = Math.random() < 0.5 ? 12 : 1;
      const day = month === 12 ? Math.floor(10 + Math.random() * 22) : Math.floor(1 + Math.random() * 6);
      const date = `2025-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
      const hour = Math.floor(Math.random() * 24).toString().padStart(2, '0');
      const minute = Math.floor(Math.random() * 60).toString().padStart(2, '0');
      const second = Math.floor(Math.random() * 60).toString().padStart(2, '0');
      const time = `${hour}:${minute}:${second}`;
      const rfc = rfcTypes[Math.floor(Math.random() * rfcTypes.length)];
      const handleMinutes = Math.floor(1 + Math.random() * 20).toString().padStart(2, '0');
      const handleSeconds = Math.floor(Math.random() * 60).toString().padStart(2, '0');
      const handleTime = `${handleMinutes}:${handleSeconds}`;
      
      // For Ronnie Magno, all NPS Agent predictions are "Promoter"
      const npsAgent = isRonnieMagno ? 'Promoter' : npsTypes[Math.floor(Math.random() * npsTypes.length)];
      
      let npsCustomer = '';
      let match = '';
      let jibeSession = '';
      
      if (isRonnieMagno) {
        // For Ronnie: 10 Required (indices 0-9), 9 matches (indices 10-18), rest blank
        if (i < 10) {
          // 10 Required rows with no match
          npsCustomer = 'Detractor';
          match = 'No';
          jibeSession = 'Required';
        } else if (i >= 10 && i < 19) {
          // 9 rows with Promoter match
          npsCustomer = 'Promoter';
          match = 'Yes';
          jibeSession = '';
        } else {
          // Rest are blank (264 rows)
          npsCustomer = '';
          match = '';
          jibeSession = '';
        }
      } else if (isMariaSantos) {
        // For Maria Santos: 48 matches + 5 non-matches with "Completed" = 53 total customer responses
        // Total interactions: 315 (from agentData), but table shows 140
        // Out of 283 generated rows:
        // First 48 rows: matching customer responses
        // Next 5 rows: non-matching customer responses with "Completed"
        // Rest: blank
        if (i < 43) {
          // 43 matching responses  
          npsCustomer = npsAgent;
          match = 'Yes';
          jibeSession = '';
        } else if (i >= 43 && i < 45) {
          // 5 non-matching responses with "Completed" button
          const differentNps = npsAgent === 'Promoter' ? 'Detractor' : 'Promoter';
          npsCustomer = differentNps;
          match = 'No';
          jibeSession = 'Completed';
        } else {
          // Rest are blank (87 rows to make 140 total)
          npsCustomer = '';
          match = '';
          jibeSession = '';
        }
      } else if (isLizaBautista) {
        // For Liza Bautista: 73% accuracy
        // Total interactions: 140 (10 on first page + 130 generated)
        // 73% of 140 = 102 matches (7 on first page, 95 generated)
        // 27% of 140 = 38 non-matches (3 on first page, 35 generated)
        if (i < 95) {
          // 95 matching responses
          npsCustomer = npsAgent;
          match = 'Yes';
          jibeSession = '';
        } else if (i >= 95 && i < 130) {
          // 35 non-matching responses with "Required" button
          const differentNps = npsAgent === 'Promoter' ? 'Detractor' : 'Promoter';
          npsCustomer = differentNps;
          match = 'No';
          jibeSession = 'Required';
        } else {
          // Rest are blank (to make 140 total)
          npsCustomer = '';
          match = '';
          jibeSession = '';
        }
      } else {
        // For other agents, 50% chance to have matching customer response
        const hasCustomerResponse = Math.random() < 0.5;
        npsCustomer = hasCustomerResponse ? npsAgent : '';
        match = hasCustomerResponse ? 'Yes' : '';
        jibeSession = '';
      }
      
      randomData.push({
        id: interactionId,
        date,
        time,
        rfc,
        handleTime,
        npsAgent,
        npsCustomer,
        match,
        jibeSession,
      });
    }
    
    return randomData;
  };

  const allData = [firstPageData, ...generateRandomData()].flat();
  
  // Calculate customer responses (rows with npsCustomer value)
  const customerResponsesCount = allData.filter(row => row.npsCustomer).length;
  
  // Apply prediction match filter
  const filteredData = predictionMatchFilter 
    ? allData.filter(row => row.match === predictionMatchFilter)
    : allData;
  
  // Sort data
  const sortedData = sortColumn ? [...filteredData].sort((a, b) => {
    const aVal = a[sortColumn as keyof typeof a];
    const bVal = b[sortColumn as keyof typeof b];
    
    // Handle empty values
    if (!aVal && !bVal) return 0;
    if (!aVal) return sortDirection === 'asc' ? 1 : -1;
    if (!bVal) return sortDirection === 'asc' ? -1 : 1;
    
    // String comparison
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortDirection === 'asc' 
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }
    
    return 0;
  }) : filteredData;
  
  const rowsPerPage = 10;
  const totalPages = Math.ceil(sortedData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentData = sortedData.slice(startIndex, startIndex + rowsPerPage);

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      // Toggle direction
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // New column, default to ascending
      setSortColumn(column);
      setSortDirection('asc');
    }
    setCurrentPage(1); // Reset to first page when sorting
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Prediction Accuracy chart data
  const predictionAccuracyData = isRonnieMagno ? [
    { date: '12/10', accuracy: 42 },
    { date: '12/11', accuracy: 41 },
    { date: '12/12', accuracy: 40 },
    { date: '12/13', accuracy: 39 },
    { date: '12/14', accuracy: 38 },
    { date: '12/15', accuracy: 37 },
    { date: '12/16', accuracy: 38 },
    { date: '12/17', accuracy: 37 },
    { date: '12/18', accuracy: 36 },
    { date: '12/19', accuracy: 37 },
    { date: '12/20', accuracy: 36 },
    { date: '12/21', accuracy: 35 },
    { date: '12/22', accuracy: 36 },
    { date: '12/23', accuracy: 35 },
    { date: '12/24', accuracy: 34 },
    { date: '12/25', accuracy: 35 },
    { date: '12/26', accuracy: 34 },
    { date: '12/27', accuracy: 33 },
    { date: '12/28', accuracy: 34 },
    { date: '12/29', accuracy: 33 },
    { date: '12/30', accuracy: 32 },
    { date: '12/31', accuracy: 33 },
    { date: '01/01', accuracy: 32 },
    { date: '01/02', accuracy: 31 },
    { date: '01/03', accuracy: 32 },
    { date: '01/04', accuracy: 31 },
    { date: '01/05', accuracy: 30 },
    { date: '01/06', accuracy: 31 },
  ] : isLizaBautista ? [
    { date: '12/10', accuracy: 58 },
    { date: '12/11', accuracy: 59 },
    { date: '12/12', accuracy: 60 },
    { date: '12/13', accuracy: 60 },
    { date: '12/14', accuracy: 61 },
    { date: '12/15', accuracy: 62 },
    { date: '12/16', accuracy: 62 },
    { date: '12/17', accuracy: 63 },
    { date: '12/18', accuracy: 64 },
    { date: '12/19', accuracy: 64 },
    { date: '12/20', accuracy: 65 },
    { date: '12/21', accuracy: 66 },
    { date: '12/22', accuracy: 66 },
    { date: '12/23', accuracy: 67 },
    { date: '12/24', accuracy: 67 },
    { date: '12/25', accuracy: 68 },
    { date: '12/26', accuracy: 68 },
    { date: '12/27', accuracy: 69 },
    { date: '12/28', accuracy: 69 },
    { date: '12/29', accuracy: 70 },
    { date: '12/30', accuracy: 70 },
    { date: '12/31', accuracy: 71 },
    { date: '01/01', accuracy: 71 },
    { date: '01/02', accuracy: 72 },
    { date: '01/03', accuracy: 72 },
    { date: '01/04', accuracy: 72 },
    { date: '01/05', accuracy: 73 },
    { date: '01/06', accuracy: 73 },
  ] : isMariaSantos ? [
    { date: '12/10', accuracy: 78 },
    { date: '12/11', accuracy: 79 },
    { date: '12/12', accuracy: 80 },
    { date: '12/13', accuracy: 81 },
    { date: '12/14', accuracy: 82 },
    { date: '12/15', accuracy: 83 },
    { date: '12/16', accuracy: 84 },
    { date: '12/17', accuracy: 85 },
    { date: '12/18', accuracy: 86 },
    { date: '12/19', accuracy: 87 },
    { date: '12/20', accuracy: 87 },
    { date: '12/21', accuracy: 88 },
    { date: '12/22', accuracy: 88 },
    { date: '12/23', accuracy: 89 },
    { date: '12/24', accuracy: 89 },
    { date: '12/25', accuracy: 90 },
    { date: '12/26', accuracy: 90 },
    { date: '12/27', accuracy: 90 },
    { date: '12/28', accuracy: 91 },
    { date: '12/29', accuracy: 91 },
    { date: '12/30', accuracy: 91 },
    { date: '12/31', accuracy: 91 },
    { date: '01/01', accuracy: 91 },
    { date: '01/02', accuracy: 91 },
    { date: '01/03', accuracy: 91 },
    { date: '01/04', accuracy: 91 },
    { date: '01/05', accuracy: 91 },
    { date: '01/06', accuracy: 91 },
  ] : [
    { date: '12/10', accuracy: 51 },
    { date: '12/11', accuracy: 53 },
    { date: '12/12', accuracy: 55 },
    { date: '12/13', accuracy: 57 },
    { date: '12/14', accuracy: 59 },
    { date: '12/15', accuracy: 61 },
    { date: '12/16', accuracy: 63 },
    { date: '12/17', accuracy: 65 },
    { date: '12/18', accuracy: 67 },
    { date: '12/19', accuracy: 69 },
    { date: '12/20', accuracy: 71 },
    { date: '12/21', accuracy: 73 },
    { date: '12/22', accuracy: 75 },
    { date: '12/23', accuracy: 77 },
    { date: '12/24', accuracy: 79 },
    { date: '12/25', accuracy: 81 },
    { date: '12/26', accuracy: 83 },
    { date: '12/27', accuracy: 85 },
    { date: '12/28', accuracy: 86 },
    { date: '12/29', accuracy: 87 },
    { date: '12/30', accuracy: 88 },
    { date: '12/31', accuracy: 89 },
    { date: '01/01', accuracy: 89 },
    { date: '01/02', accuracy: 90 },
    { date: '01/03', accuracy: 90 },
    { date: '01/04', accuracy: 91 },
    { date: '01/05', accuracy: 80 },
    { date: '01/06', accuracy: 81 },
  ];

  // Resolution data for agent
  const resolutionAccuracyData = isRonnieMagno ? [
    { date: '12/10', accuracy: 35 },
    { date: '12/11', accuracy: 36 },
    { date: '12/12', accuracy: 37 },
    { date: '12/13', accuracy: 38 },
    { date: '12/14', accuracy: 37 },
    { date: '12/15', accuracy: 38 },
    { date: '12/16', accuracy: 39 },
    { date: '12/17', accuracy: 40 },
    { date: '12/18', accuracy: 39 },
    { date: '12/19', accuracy: 40 },
    { date: '12/20', accuracy: 41 },
    { date: '12/21', accuracy: 42 },
    { date: '12/22', accuracy: 43 },
    { date: '12/23', accuracy: 42 },
    { date: '12/24', accuracy: 43 },
    { date: '12/25', accuracy: 44 },
    { date: '12/26', accuracy: 45 },
    { date: '12/27', accuracy: 46 },
    { date: '12/28', accuracy: 47 },
    { date: '12/29', accuracy: 48 },
    { date: '12/30', accuracy: 49 },
    { date: '12/31', accuracy: 50 },
    { date: '01/01', accuracy: 47 },
    { date: '01/02', accuracy: 46 },
    { date: '01/03', accuracy: 45 },
    { date: '01/04', accuracy: 46 },
    { date: '01/05', accuracy: 45 },
    { date: '01/06', accuracy: 45 },
  ] : isLizaBautista ? [
    { date: '12/10', accuracy: 60 },
    { date: '12/11', accuracy: 61 },
    { date: '12/12', accuracy: 62 },
    { date: '12/13', accuracy: 63 },
    { date: '12/14', accuracy: 64 },
    { date: '12/15', accuracy: 65 },
    { date: '12/16', accuracy: 66 },
    { date: '12/17', accuracy: 67 },
    { date: '12/18', accuracy: 68 },
    { date: '12/19', accuracy: 69 },
    { date: '12/20', accuracy: 70 },
    { date: '12/21', accuracy: 71 },
    { date: '12/22', accuracy: 72 },
    { date: '12/23', accuracy: 73 },
    { date: '12/24', accuracy: 74 },
    { date: '12/25', accuracy: 75 },
    { date: '12/26', accuracy: 76 },
    { date: '12/27', accuracy: 77 },
    { date: '12/28', accuracy: 78 },
    { date: '12/29', accuracy: 79 },
    { date: '12/30', accuracy: 80 },
    { date: '12/31', accuracy: 81 },
    { date: '01/01', accuracy: 76 },
    { date: '01/02', accuracy: 75 },
    { date: '01/03', accuracy: 74 },
    { date: '01/04', accuracy: 73 },
    { date: '01/05', accuracy: 73 },
    { date: '01/06', accuracy: 73 },
  ] : isMariaSantos ? [
    { date: '12/10', accuracy: 76 },
    { date: '12/11', accuracy: 77 },
    { date: '12/12', accuracy: 78 },
    { date: '12/13', accuracy: 79 },
    { date: '12/14', accuracy: 80 },
    { date: '12/15', accuracy: 81 },
    { date: '12/16', accuracy: 82 },
    { date: '12/17', accuracy: 83 },
    { date: '12/18', accuracy: 84 },
    { date: '12/19', accuracy: 85 },
    { date: '12/20', accuracy: 85 },
    { date: '12/21', accuracy: 86 },
    { date: '12/22', accuracy: 86 },
    { date: '12/23', accuracy: 87 },
    { date: '12/24', accuracy: 87 },
    { date: '12/25', accuracy: 88 },
    { date: '12/26', accuracy: 88 },
    { date: '12/27', accuracy: 88 },
    { date: '12/28', accuracy: 89 },
    { date: '12/29', accuracy: 89 },
    { date: '12/30', accuracy: 89 },
    { date: '12/31', accuracy: 89 },
    { date: '01/01', accuracy: 89 },
    { date: '01/02', accuracy: 89 },
    { date: '01/03', accuracy: 89 },
    { date: '01/04', accuracy: 89 },
    { date: '01/05', accuracy: 89 },
    { date: '01/06', accuracy: 89 },
  ] : [
    { date: '12/10', accuracy: 60 },
    { date: '12/11', accuracy: 62 },
    { date: '12/12', accuracy: 64 },
    { date: '12/13', accuracy: 66 },
    { date: '12/14', accuracy: 68 },
    { date: '12/15', accuracy: 70 },
    { date: '12/16', accuracy: 72 },
    { date: '12/17', accuracy: 74 },
    { date: '12/18', accuracy: 76 },
    { date: '12/19', accuracy: 78 },
    { date: '12/20', accuracy: 80 },
    { date: '12/21', accuracy: 82 },
    { date: '12/22', accuracy: 84 },
    { date: '12/23', accuracy: 85 },
    { date: '12/24', accuracy: 86 },
    { date: '12/25', accuracy: 87 },
    { date: '12/26', accuracy: 88 },
    { date: '12/27', accuracy: 89 },
    { date: '12/28', accuracy: 90 },
    { date: '12/29', accuracy: 91 },
    { date: '12/30', accuracy: 92 },
    { date: '12/31', accuracy: 93 },
    { date: '01/01', accuracy: 88 },
    { date: '01/02', accuracy: 87 },
    { date: '01/03', accuracy: 86 },
    { date: '01/04', accuracy: 85 },
    { date: '01/05', accuracy: 85 },
    { date: '01/06', accuracy: 85 },
  ];

  // Combined data for both NPS and Resolution accuracy
  const combinedAccuracyData = predictionAccuracyData.map((item, index) => ({
    date: item.date,
    npsAccuracy: item.accuracy,
    resolutionAccuracy: resolutionAccuracyData[index].accuracy
  }));

  const toggleJibeSession = (id: string) => {
    setCompletedSessions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };
  
  // Helper function to get Jibe Session Reason Summary
  const getJibeSessionSummary = (npsCustomer: string) => {
    const detractorSummaries = [
      "Customer expressed extreme frustration with the service provided. They felt the agent was dismissive and unhelpful, not taking their concerns seriously. The customer mentioned feeling like their time was wasted and that the agent showed a lack of empathy. They indicated they would likely switch to a competitor due to this poor experience.",
      "Customer was very dissatisfied with the resolution provided. They felt the agent didn't fully understand their problem and rushed through the call without properly addressing their needs. The customer expressed disappointment in the company's service quality and mentioned they would not recommend the service to others.",
      "Customer left the call feeling unheard and frustrated. They believed the agent was not properly trained to handle their issue and seemed uninterested in finding a solution. The customer indicated this was not their first poor experience and their patience with the company was wearing thin.",
      "Customer was upset about the lack of follow-through and felt the agent made promises that weren't kept. They expressed concern about the quality of service declining over time and mentioned considering canceling their service if improvements aren't made soon."
    ];
    
    const passiveSummaries = [
      "Customer felt the interaction was adequate but not exceptional. They mentioned the agent was polite but could have been more proactive in addressing their concerns. The customer indicated they got what they needed but the experience didn't exceed expectations.",
      "Customer expressed that while their issue was resolved, the process took longer than expected. They felt the agent was helpful but seemed to lack confidence in certain areas. The customer indicated they were satisfied enough but hoped for better service in the future.",
      "Customer was neutral about the experience. They acknowledged the agent tried to help but felt the resolution could have been more thorough. The customer mentioned they would continue using the service but would appreciate improvements in efficiency.",
      "Customer felt the interaction was neither particularly good nor bad. They noted the agent followed procedures but didn't go above and beyond. The customer indicated they were content with the outcome but weren't enthusiastic about the experience."
    ];
    
    if (npsCustomer === 'Detractor') {
      return detractorSummaries[Math.floor(Math.random() * detractorSummaries.length)];
    } else if (npsCustomer === 'Passive') {
      return passiveSummaries[Math.floor(Math.random() * passiveSummaries.length)];
    }
    return '';
  };
  
  // Helper function to get transcript data
  const getTranscriptData = (transcriptId: number) => {
    const transcripts = isRonnieMagno ? [
      {
        summary: {
          sentiment: 'Detractor',
          sentimentColor: 'text-red-600',
          topics: 'Account Access Issues, Poor Service, Unresolved Problem',
          callSummary: 'Agent failed to properly assist customer with account access. Demonstrated poor problem-solving skills and dismissive attitude. Customer left frustrated and dissatisfied with no resolution. Agent failed to follow proper security protocols and provided confusing information.'
        },
        exchanges: [
          { speaker: 'Customer', text: 'Hi, I can\'t log into my account and this is really frustrating.' },
          { speaker: 'Agent', text: 'Okay, what\'s the problem?' },
          { speaker: 'Customer', text: 'Like I said, I can\'t access my account. I keep getting an error message.' },
          { speaker: 'Agent', text: 'What error?' },
          { speaker: 'Customer', text: 'It says "Invalid credentials". But I know my password is correct.' },
          { speaker: 'Agent', text: 'Well, if it says invalid credentials, then your password is probably wrong.' },
          { speaker: 'Customer', text: 'I\'m telling you, I use the same password for everything and it\'s not working.' },
          { speaker: 'Agent', text: 'That\'s a bad idea to use the same password everywhere.' },
          { speaker: 'Customer', text: 'Can you just help me reset it instead of lecturing me?' },
          { speaker: 'Agent', text: 'I guess. What\'s your email?' },
          { speaker: 'Customer', text: 'It\'s sarah.jones@email.com' },
          { speaker: 'Agent', text: 'Hold on... I don\'t see that account.' },
          { speaker: 'Customer', text: 'What? That\'s impossible. I\'ve had this account for three years!' },
          { speaker: 'Agent', text: 'Well, I\'m looking at the system and it\'s not here. Are you sure that\'s the right email?' },
          { speaker: 'Customer', text: 'Yes! I\'m absolutely sure. Can you check again?' },
          { speaker: 'Agent', text: 'I already checked. Maybe you deleted it or something.' },
          { speaker: 'Customer', text: 'I definitely didn\'t delete it. This is ridiculous. Can I speak to your supervisor?' },
          { speaker: 'Agent', text: 'They\'re going to tell you the same thing I\'m telling you.' },
          { speaker: 'Customer', text: 'I don\'t care. I want to speak to someone else.' },
          { speaker: 'Agent', text: 'Fine. Hold on... Actually, all the supervisors are busy right now.' },
          { speaker: 'Customer', text: 'How convenient. So what am I supposed to do?' },
          { speaker: 'Agent', text: 'I don\'t know, maybe try creating a new account?' },
          { speaker: 'Customer', text: 'I don\'t want a new account! I want MY account that I\'ve been paying for!' },
          { speaker: 'Agent', text: 'Look, I\'m just telling you what I see in the system.' },
          { speaker: 'Customer', text: 'This is the worst customer service I\'ve ever experienced.' },
          { speaker: 'Agent', text: 'Is there anything else?' },
          { speaker: 'Customer', text: 'Yes, I want this issue actually resolved, not dismissed!' },
          { speaker: 'Agent', text: 'I told you what I can do. The account isn\'t showing up.' },
          { speaker: 'Customer', text: 'Can you at least send a reset link to my email just in case?' },
          { speaker: 'Agent', text: 'I suppose. But I don\'t think it\'s going to work.' },
          { speaker: 'Customer', text: 'Just try it please!' },
          { speaker: 'Agent', text: 'Okay, sent. Check your spam folder or whatever.' },
          { speaker: 'Customer', text: 'I\'m checking... I don\'t see anything.' },
          { speaker: 'Agent', text: 'See? Like I said, the account doesn\'t exist.' },
          { speaker: 'Customer', text: 'This is absolutely terrible. I\'m going to file a complaint.' },
          { speaker: 'Agent', text: 'That\'s your choice. Anything else?' },
          { speaker: 'Customer', text: 'No. This was completely unhelpful.' },
          { speaker: 'Agent', text: 'Okay then. Goodbye.' },
        ]
      },
      {
        summary: {
          sentiment: 'Detractor',
          sentimentColor: 'text-red-600',
          topics: 'Billing Dispute, Refund Denied, Poor Communication',
          callSummary: 'Agent mishandled billing inquiry and refused to properly investigate customer concerns. Demonstrated poor understanding of company policies and failed to show empathy. Customer was charged incorrectly and agent provided no resolution or follow-up plan.'
        },
        exchanges: [
          { speaker: 'Customer', text: 'I need to talk about a charge on my bill that\'s wrong.' },
          { speaker: 'Agent', text: 'What charge?' },
          { speaker: 'Customer', text: 'There\'s a $45.99 charge for something called "Premium Plus" but I never signed up for that.' },
          { speaker: 'Agent', text: 'Well, it\'s on your bill so you must have ordered it.' },
          { speaker: 'Customer', text: 'I\'m telling you I didn\'t. Can you check when this was added to my account?' },
          { speaker: 'Agent', text: 'Hold on... It says here it was activated on November 15th.' },
          { speaker: 'Customer', text: 'I was out of the country on November 15th. There\'s no way I could have done that.' },
          { speaker: 'Agent', text: 'Maybe someone else in your household did it?' },
          { speaker: 'Customer', text: 'I live alone! This is clearly an error.' },
          { speaker: 'Agent', text: 'I don\'t know what to tell you. The system shows it was activated.' },
          { speaker: 'Customer', text: 'Can you remove the charge and cancel this service I never wanted?' },
          { speaker: 'Agent', text: 'I can cancel it but I can\'t refund charges that have already been billed.' },
          { speaker: 'Customer', text: 'Why not? It\'s your company\'s mistake!' },
          { speaker: 'Agent', text: 'That\'s just the policy. Once it\'s billed, it\'s billed.' },
          { speaker: 'Customer', text: 'That\'s a terrible policy! I shouldn\'t have to pay for something I didn\'t authorize!' },
          { speaker: 'Agent', text: 'I understand you\'re upset but there\'s nothing I can do about it.' },
          { speaker: 'Customer', text: 'Can you escalate this to someone who CAN do something about it?' },
          { speaker: 'Agent', text: 'They\'re going to tell you the same thing.' },
          { speaker: 'Customer', text: 'I still want to speak to them. This is $45.99 that I shouldn\'t be charged!' },
          { speaker: 'Agent', text: 'Fine, but it\'s going to be a long wait. Probably like 30 minutes or more.' },
          { speaker: 'Customer', text: 'I don\'t care how long it takes. This is wrong.' },
          { speaker: 'Agent', text: 'Okay, whatever. Let me see if anyone is available... Nope, everyone is busy.' },
          { speaker: 'Customer', text: 'So what am I supposed to do? Just accept this incorrect charge?' },
          { speaker: 'Agent', text: 'You can try calling back later I guess.' },
          { speaker: 'Customer', text: 'This is awful service. You\'re not even trying to help me!' },
          { speaker: 'Agent', text: 'I told you what the policy is. I can\'t change the policy.' },
          { speaker: 'Customer', text: 'But you\'re not even investigating why this charge appeared on my account!' },
          { speaker: 'Agent', text: 'It says it was activated. That\'s all the information I have.' },
          { speaker: 'Customer', text: 'Did you check if there was a system error or unauthorized access?' },
          { speaker: 'Agent', text: 'I don\'t have access to that kind of information.' },
          { speaker: 'Customer', text: 'Then find someone who does!' },
          { speaker: 'Agent', text: 'Like I said, everyone is busy.' },
          { speaker: 'Customer', text: 'I want this documented that I disputed this charge.' },
          { speaker: 'Agent', text: 'Okay, I\'ll make a note.' },
          { speaker: 'Customer', text: 'What happens next?' },
          { speaker: 'Agent', text: 'I don\'t know. Someone might call you back, or they might not.' },
          { speaker: 'Customer', text: 'That\'s completely unacceptable!' },
          { speaker: 'Agent', text: 'Is there anything else?' },
          { speaker: 'Customer', text: 'Yes! I want this actually resolved!' },
          { speaker: 'Agent', text: 'Well, I can\'t help you with that today.' },
          { speaker: 'Customer', text: 'This is the worst experience I\'ve ever had with customer service.' },
          { speaker: 'Agent', text: 'Sorry you feel that way. Have a good day.' },
        ]
      },
    ] : [
      {
        summary: {
          sentiment: 'Promoter',
          sentimentColor: 'text-green-600',
          topics: 'Account Access, Password Reset, Security Verification',
          callSummary: 'Agent successfully helped customer reset their password and regain account access. Demonstrated excellent problem-solving skills and clear communication throughout the interaction. Agent went above and beyond by proactively offering security recommendations and ensuring customer felt confident with the resolution.'
        },
        exchanges: [
          { speaker: 'Customer', text: 'Hi, I can\'t log into my account.' },
          { speaker: 'Agent', text: 'I understand how frustrating that can be. Let me help you with that right away. Can you verify your email address for me?' },
          { speaker: 'Customer', text: 'Yes, it\'s john.smith@email.com' },
          { speaker: 'Agent', text: 'Thank you. And for security purposes, can you please verify the billing address we have on file?' },
          { speaker: 'Customer', text: 'Sure, it\'s 123 Main Street, Apartment 4B, Chicago, Illinois, 60601.' },
          { speaker: 'Agent', text: 'Perfect, that matches what we have. Now, let me ask - when was the last time you were able to successfully log in?' },
          { speaker: 'Customer', text: 'I think it was about a week ago. I\'ve been traveling and just got back.' },
          { speaker: 'Agent', text: 'I see. And are you receiving any specific error messages when you try to log in?' },
          { speaker: 'Customer', text: 'Yes, it says "Invalid password" but I\'m sure I\'m using the right one. I use the same password for everything.' },
          { speaker: 'Agent', text: 'I understand. Let me check your account activity. One moment please... Okay, I can see there were three failed login attempts from your account about two days ago from an unfamiliar location. For your security, the system may have locked your account.' },
          { speaker: 'Customer', text: 'Oh no, really? That\'s concerning. I haven\'t tried to log in for the past two days.' },
          { speaker: 'Agent', text: 'Don\'t worry, we take security very seriously and this is actually our system protecting your account. What I\'m going to do is send you a password reset link to your verified email address. This will allow you to create a new, secure password.' },
          { speaker: 'Customer', text: 'Okay, that sounds good. Should I be worried about my account security?' },
          { speaker: 'Agent', text: 'Your account appears to be secure - no unauthorized access was gained. However, I would recommend a few things: First, create a unique password that you don\'t use anywhere else. Second, consider enabling two-factor authentication for added security. Would you like me to walk you through that after we reset your password?' },
          { speaker: 'Customer', text: 'Yes, please. That would be great. I\'ve been meaning to set that up.' },
          { speaker: 'Agent', text: 'Excellent. I\'m sending the password reset email now. You should receive it within the next minute or two. Can you check your inbox?' },
          { speaker: 'Customer', text: 'Let me look... Yes, I just got it!' },
          { speaker: 'Agent', text: 'Perfect! Go ahead and click the link and create your new password. I\'ll wait on the line while you do that.' },
          { speaker: 'Customer', text: 'Okay, I\'m on the password reset page now. Should it be a certain length?' },
          { speaker: 'Agent', text: 'Yes, I recommend at least 12 characters with a mix of uppercase, lowercase, numbers, and special characters. Make it something memorable to you but difficult for others to guess.' },
          { speaker: 'Customer', text: 'Got it. Okay, I\'ve created a new password and it says it was successful.' },
          { speaker: 'Agent', text: 'Great! Now try logging in with your new password to make sure everything works.' },
          { speaker: 'Customer', text: 'Okay, trying now... Yes! I\'m in! Thank you so much!' },
          { speaker: 'Agent', text: 'Wonderful! I\'m so glad we got that resolved. Now, would you like me to help you set up two-factor authentication? It only takes a minute and will significantly improve your account security.' },
          { speaker: 'Customer', text: 'Yes, absolutely. How do we do that?' },
          { speaker: 'Agent', text: 'Perfect. In your account settings, you should see a "Security" tab. Can you click on that?' },
          { speaker: 'Customer', text: 'Yes, I see it. I\'m in the Security section now.' },
          { speaker: 'Agent', text: 'Great! Now look for the option that says "Two-Factor Authentication" or "2FA". There should be a button to enable it.' },
          { speaker: 'Customer', text: 'Okay, I see it. It says "Enable Two-Factor Authentication". Should I click it?' },
          { speaker: 'Agent', text: 'Yes, go ahead and click that. You\'ll have a choice between receiving codes via text message or using an authenticator app. Which would you prefer?' },
          { speaker: 'Customer', text: 'I think text message would be easiest for me.' },
          { speaker: 'Agent', text: 'That works perfectly. Select the SMS option and enter your mobile phone number. Is the number ending in 5432 correct?' },
          { speaker: 'Customer', text: 'Yes, that\'s my number.' },
          { speaker: 'Agent', text: 'Excellent. You should receive a verification code via text shortly. Let me know when you get it.' },
          { speaker: 'Customer', text: 'Just got it! The code is 847392.' },
          { speaker: 'Agent', text: 'Perfect! Go ahead and enter that code in the verification field on your screen.' },
          { speaker: 'Customer', text: 'Done! It says "Two-Factor Authentication Successfully Enabled". That was easy!' },
          { speaker: 'Agent', text: 'Excellent work! Now, from this point forward, whenever you log in, you\'ll enter your password and then receive a text with a code that you\'ll need to enter. This means even if someone gets your password, they can\'t access your account without your phone.' },
          { speaker: 'Customer', text: 'That makes me feel so much better. Thank you for walking me through all of this!' },
          { speaker: 'Agent', text: 'You\'re very welcome! I\'m happy I could help. Is there anything else I can assist you with today?' },
          { speaker: 'Customer', text: 'No, I think that covers everything. You\'ve been incredibly helpful!' },
          { speaker: 'Agent', text: 'I\'m so glad I could help you today. Have a wonderful rest of your day, and don\'t hesitate to reach out if you need anything in the future!' },
          { speaker: 'Customer', text: 'Thank you so much! You too!' },
        ]
      },
      {
        summary: {
          sentiment: 'Neutral',
          sentimentColor: 'text-gray-600',
          topics: 'Billing Inquiry, Payment Method, Account History',
          callSummary: 'Agent addressed billing questions and explained payment options. Customer was satisfied with the information provided. Agent demonstrated strong product knowledge and ability to explain complex billing structures in simple terms.'
        },
        exchanges: [
          { speaker: 'Customer', text: 'I have a question about my last bill.' },
          { speaker: 'Agent', text: 'Of course, I\'d be happy to review that with you. Let me pull up your account. Can you verify your account number for me?' },
          { speaker: 'Customer', text: 'Yes, it\'s AC-8847291.' },
          { speaker: 'Agent', text: 'Perfect, thank you. I have your account pulled up now. I can see your most recent bill dated January 5th for $87.48. What questions do you have about it?' },
          { speaker: 'Customer', text: 'Well, I see a charge I don\'t recognize. It\'s for $15.99 and just says "Premium Service".' },
          { speaker: 'Agent', text: 'Let me look into that charge for you. One moment... Okay, I can see that this is the charge for the premium service tier. Looking at your account history, it appears you upgraded to this tier on December 8th. Do you recall making that change?' },
          { speaker: 'Customer', text: 'Hmm, December 8th... That was about a month ago. I might have, but I don\'t remember what the premium service includes.' },
          { speaker: 'Agent', text: 'No problem at all, let me explain what you\'re getting with the premium tier. With premium, you receive priority customer support, which means shorter wait times when you call us. You also get access to our premium content library with over 5,000 additional titles, ad-free streaming, and the ability to download content for offline viewing. Additionally, you can stream on up to 4 devices simultaneously instead of the standard 2.' },
          { speaker: 'Customer', text: 'Oh, okay. I think I remember now. My daughter was visiting and she wanted to watch something that wasn\'t available on the basic plan. So I upgraded.' },
          { speaker: 'Agent', text: 'That makes perfect sense. And you\'ve been enjoying those benefits since then. The $15.99 charge is the monthly fee for maintaining that premium access.' },
          { speaker: 'Customer', text: 'Got it. And my basic plan was $71.49, so the total makes sense now.' },
          { speaker: 'Agent', text: 'Exactly! Your base service is $71.49 plus the $15.99 premium upgrade equals your total of $87.48. Is there anything else about your bill you\'d like me to clarify?' },
          { speaker: 'Customer', text: 'Actually, yes. I\'m looking at my payment history and I noticed my bill in October was only $71.49, but November was $73.12. Why was November higher if I didn\'t have the premium service yet?' },
          { speaker: 'Agent', text: 'Great question! Let me check that for you... I can see that in November, there was a one-time equipment fee of $1.63 for a replacement remote that was shipped to you on November 12th. Does that ring a bell?' },
          { speaker: 'Customer', text: 'Oh yes! I completely forgot about that. My old remote stopped working and I requested a new one.' },
          { speaker: 'Agent', text: 'Exactly. So that explains the slight increase in November. Your December bill was back to the standard $71.49, and then starting in January with your premium upgrade, it\'s now $87.48 per month.' },
          { speaker: 'Customer', text: 'That all makes sense now. Thank you for explaining everything so clearly.' },
          { speaker: 'Agent', text: 'You\'re very welcome! I\'m glad I could help clarify those charges for you. Now, I do want to mention - since you have the premium service, you might be interested to know that we\'re currently running a promotion where premium members can add our sports package for just $9.99 per month, which is 50% off the regular price. Would you like to hear more about that?' },
          { speaker: 'Customer', text: 'Actually, I\'m not really a sports person, so I think I\'ll pass on that.' },
          { speaker: 'Agent', text: 'Absolutely, no problem at all. I just wanted to make sure you were aware of the offer. Is there anything else I can help you with regarding your account or billing today?' },
          { speaker: 'Customer', text: 'No, I think that covers everything. You\'ve been very helpful.' },
          { speaker: 'Agent', text: 'Wonderful! I\'m so glad I could assist you today. If you ever have any questions about your bill or account, please don\'t hesitate to reach out. We\'re here 24/7. Have a great day!' },
          { speaker: 'Customer', text: 'Thank you, you too!' },
        ]
      },
    ];
    return transcripts[transcriptId % transcripts.length];
  };
  
  // Helper function to highlight text
  const highlightText = (text: string) => {
    const positiveWords = ['successfully', 'excellent', 'perfect', 'great', 'thank you', 'wonderful', 'happy', 'glad', 'thanks', 'helpful', 'appreciate', 'amazing', 'fantastic', 'outstanding', 'superb', 'terrific', 'brilliant', 'pleased', 'satisfied', 'delighted'];
    const negativeWords = ['frustrating', 'problem', 'issue', 'error', 'fail', 'failed', 'wrong', 'broken', 'upset', 'angry', 'disappointing', 'terrible', 'horrible', 'awful', 'bad', 'worst', 'annoying', 'confused', 'confusing', 'difficult', 'ridiculous', 'dismissed', 'unhelpful', 'unacceptable', 'complaint', 'unresolved', 'incorrect', 'denied', 'impossible'];
    
    let result = text;
    // Highlight negative words in red
    negativeWords.forEach(word => {
      const regex = new RegExp(`\\b(${word}(?:ed|ing|s)?)\\b`, 'gi');
      result = result.replace(regex, '<span class="bg-red-100 text-red-800 px-1 rounded">$1</span>');
    });
    
    // Highlight positive words in green
    positiveWords.forEach(word => {
      const regex = new RegExp(`\\b(${word})\\b`, 'gi');
      result = result.replace(regex, '<span class="bg-green-100 text-green-800 px-1 rounded">$1</span>');
    });
    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      {/* Header Section */}
      <div className="bg-[#d8d8d8] py-4">
        <div className="max-w-[1400px] px-8">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                {onBack && (
                  <button 
                    onClick={onBack}
                    className="mr-2 p-1 hover:bg-gray-300 rounded transition-colors"
                    title="Back to Supervisor View"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                )}
                <h1 className="text-[30px] font-normal">{agentName}</h1>
                {!isRonnieMagno && (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="10" cy="10" r="10" fill="#1DA1F2"/>
                  <path d="M8 10.5L9.5 12L13 8.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                )}
              </div>
              <p className="text-[13px] text-gray-700">Here's what's happening today</p>
            </div>
            
            <div className="flex items-center gap-3">
              <DateRangePicker 
                onRangeSelect={(range) => setDateRange(range)}
              />
              <button className="px-6 py-2 bg-[#3d3d3d] text-white text-[13px] rounded">
                Apply
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="max-w-[1400px] px-8 pt-6 pb-1.5">
        <div className="flex gap-1.5 justify-between">
          {/* Badge 1: First Accurate Prediction - Green for Ronnie */}
          <div className="bg-gradient-to-br from-emerald-50 to-green-100 rounded-lg w-[149px] h-[152px] flex flex-col items-center justify-between py-4 px-3 shadow-lg border-2 border-green-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-green-300 opacity-20 rounded-full blur-xl"></div>
            <div className="mt-2 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full animate-pulse opacity-50 blur-md"></div>
              <div className="relative w-[66px] h-[80px] flex items-center justify-center">
                <svg width="66" height="80" viewBox="0 0 66 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Scalloped outer circle */}
                  <circle cx="33" cy="22" r="20" fill="#333333"/>
                  <circle cx="33" cy="6" r="4" fill="#333333"/>
                  <circle cx="43" cy="8" r="4" fill="#333333"/>
                  <circle cx="50" cy="14" r="4" fill="#333333"/>
                  <circle cx="53" cy="22" r="4" fill="#333333"/>
                  <circle cx="50" cy="30" r="4" fill="#333333"/>
                  <circle cx="43" cy="36" r="4" fill="#333333"/>
                  <circle cx="33" cy="38" r="4" fill="#333333"/>
                  <circle cx="23" cy="36" r="4" fill="#333333"/>
                  <circle cx="16" cy="30" r="4" fill="#333333"/>
                  <circle cx="13" cy="22" r="4" fill="#333333"/>
                  <circle cx="16" cy="14" r="4" fill="#333333"/>
                  <circle cx="23" cy="8" r="4" fill="#333333"/>
                  {/* White ring */}
                  <circle cx="33" cy="22" r="15" fill="white"/>
                  {/* Colored center */}
                  <circle cx="33" cy="22" r="12" fill="#10b981"/>
                  {/* Checkmark */}
                  <path d="M27 22L31 26L39 17" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Left ribbon */}
                  <path d="M23 35L16 62L23 59L26 68L33 42L23 35Z" fill="#333333"/>
                  {/* Right ribbon */}
                  <path d="M43 35L50 62L43 59L40 68L33 42L43 35Z" fill="#333333"/>
                </svg>
              </div>
            </div>
            <p className="text-[11px] text-center font-semibold text-green-800 leading-tight mb-1 h-[32px] flex items-end justify-center relative z-10">
              First Accurate Prediction
            </p>
          </div>

          {/* Badge 2: Accurate Negative Prediction */}
          <div className={`${isRonnieMagno ? 'bg-gray-50' : 'bg-gradient-to-br from-emerald-50 to-green-100'} rounded-lg w-[149px] h-[152px] flex flex-col items-center justify-between py-4 px-3 shadow-lg border-2 ${isRonnieMagno ? 'border-gray-200' : 'border-green-200'} relative overflow-hidden`}>
            {!isRonnieMagno && <div className="absolute top-0 right-0 w-20 h-20 bg-green-300 opacity-20 rounded-full blur-xl"></div>}
            <div className="mt-2 relative">
              {!isRonnieMagno && <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full animate-pulse opacity-50 blur-md"></div>}
              <div className={`relative w-[66px] h-[80px] flex items-center justify-center`}>
                <svg width="66" height="80" viewBox="0 0 66 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Scalloped outer circle */}
                  <circle cx="33" cy="22" r="20" fill="#333333"/>
                  <circle cx="33" cy="6" r="4" fill="#333333"/>
                  <circle cx="43" cy="8" r="4" fill="#333333"/>
                  <circle cx="50" cy="14" r="4" fill="#333333"/>
                  <circle cx="53" cy="22" r="4" fill="#333333"/>
                  <circle cx="50" cy="30" r="4" fill="#333333"/>
                  <circle cx="43" cy="36" r="4" fill="#333333"/>
                  <circle cx="33" cy="38" r="4" fill="#333333"/>
                  <circle cx="23" cy="36" r="4" fill="#333333"/>
                  <circle cx="16" cy="30" r="4" fill="#333333"/>
                  <circle cx="13" cy="22" r="4" fill="#333333"/>
                  <circle cx="16" cy="14" r="4" fill="#333333"/>
                  <circle cx="23" cy="8" r="4" fill="#333333"/>
                  {/* White ring */}
                  <circle cx="33" cy="22" r="15" fill="white"/>
                  {/* Colored center */}
                  <circle cx="33" cy="22" r="12" fill={isRonnieMagno ? '#d1d5db' : '#10b981'}/>
                  {/* Checkmark */}
                  <path d="M27 22L31 26L39 17" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Left ribbon */}
                  <path d="M23 35L16 62L23 59L26 68L33 42L23 35Z" fill="#333333"/>
                  {/* Right ribbon */}
                  <path d="M43 35L50 62L43 59L40 68L33 42L43 35Z" fill="#333333"/>
                </svg>
              </div>
            </div>
            <p className={`text-[11px] text-center font-semibold ${isRonnieMagno ? 'text-gray-400' : 'text-green-800'} leading-tight mb-1 h-[32px] flex items-end justify-center relative z-10`}>
              Accurate Negative Prediction
            </p>
          </div>

          {/* Badge 3: Five Accurate Predictions */}
          <div className={`${(isRonnieMagno || isLizaBautista) ? 'bg-gray-50' : 'bg-gradient-to-br from-emerald-50 to-green-100'} rounded-lg w-[149px] h-[152px] flex flex-col items-center justify-between py-4 px-3 shadow-lg border-2 ${(isRonnieMagno || isLizaBautista) ? 'border-gray-200' : 'border-green-200'} relative overflow-hidden`}>
            {!(isRonnieMagno || isLizaBautista) && <div className="absolute top-0 right-0 w-20 h-20 bg-green-300 opacity-20 rounded-full blur-xl"></div>}
            <div className="mt-2 relative">
              {!(isRonnieMagno || isLizaBautista) && <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full animate-pulse opacity-50 blur-md"></div>}
              <div className={`relative w-[66px] h-[80px] flex items-center justify-center`}>
                <svg width="66" height="80" viewBox="0 0 66 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Scalloped outer circle */}
                  <circle cx="33" cy="22" r="20" fill="#333333"/>
                  <circle cx="33" cy="6" r="4" fill="#333333"/>
                  <circle cx="43" cy="8" r="4" fill="#333333"/>
                  <circle cx="50" cy="14" r="4" fill="#333333"/>
                  <circle cx="53" cy="22" r="4" fill="#333333"/>
                  <circle cx="50" cy="30" r="4" fill="#333333"/>
                  <circle cx="43" cy="36" r="4" fill="#333333"/>
                  <circle cx="33" cy="38" r="4" fill="#333333"/>
                  <circle cx="23" cy="36" r="4" fill="#333333"/>
                  <circle cx="16" cy="30" r="4" fill="#333333"/>
                  <circle cx="13" cy="22" r="4" fill="#333333"/>
                  <circle cx="16" cy="14" r="4" fill="#333333"/>
                  <circle cx="23" cy="8" r="4" fill="#333333"/>
                  {/* White ring */}
                  <circle cx="33" cy="22" r="15" fill="white"/>
                  {/* Colored center */}
                  <circle cx="33" cy="22" r="12" fill={(isRonnieMagno || isLizaBautista) ? '#d1d5db' : '#10b981'}/>
                  {/* Checkmark */}
                  <path d="M27 22L31 26L39 17" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Left ribbon */}
                  <path d="M23 35L16 62L23 59L26 68L33 42L23 35Z" fill="#333333"/>
                  {/* Right ribbon */}
                  <path d="M43 35L50 62L43 59L40 68L33 42L43 35Z" fill="#333333"/>
                </svg>
              </div>
            </div>
            <p className={`text-[11px] text-center font-semibold ${(isRonnieMagno || isLizaBautista) ? 'text-gray-400' : 'text-green-800'} leading-tight mb-1 h-[32px] flex items-end justify-center relative z-10`}>
              Five Accurate Predictions in a Row
            </p>
          </div>

          {/* Badge 4: Ten Accurate Predictions - Green for Maria Santos */}
          <div className={`${isMariaSantos ? 'bg-gradient-to-br from-emerald-50 to-green-100' : 'bg-gray-50'} rounded-lg w-[149px] h-[152px] flex flex-col items-center justify-between py-4 px-3 shadow-lg border-2 ${isMariaSantos ? 'border-green-200' : 'border-gray-200'} relative overflow-hidden`}>
            {isMariaSantos && (
              <>
                <div className="absolute top-0 right-0 w-20 h-20 bg-green-300 opacity-20 rounded-full blur-xl"></div>
              </>
            )}
            <div className="mt-2 relative">
              {isMariaSantos && <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full animate-pulse opacity-50 blur-md"></div>}
              <div className={`relative w-[66px] h-[80px] flex items-center justify-center`}>
                <svg width="66" height="80" viewBox="0 0 66 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Scalloped outer circle */}
                  <circle cx="33" cy="22" r="20" fill="#333333"/>
                  <circle cx="33" cy="6" r="4" fill="#333333"/>
                  <circle cx="43" cy="8" r="4" fill="#333333"/>
                  <circle cx="50" cy="14" r="4" fill="#333333"/>
                  <circle cx="53" cy="22" r="4" fill="#333333"/>
                  <circle cx="50" cy="30" r="4" fill="#333333"/>
                  <circle cx="43" cy="36" r="4" fill="#333333"/>
                  <circle cx="33" cy="38" r="4" fill="#333333"/>
                  <circle cx="23" cy="36" r="4" fill="#333333"/>
                  <circle cx="16" cy="30" r="4" fill="#333333"/>
                  <circle cx="13" cy="22" r="4" fill="#333333"/>
                  <circle cx="16" cy="14" r="4" fill="#333333"/>
                  <circle cx="23" cy="8" r="4" fill="#333333"/>
                  {/* White ring */}
                  <circle cx="33" cy="22" r="15" fill="white"/>
                  {/* Colored center */}
                  <circle cx="33" cy="22" r="12" fill={isMariaSantos ? '#10b981' : '#d1d5db'}/>
                  {/* Checkmark */}
                  <path d="M27 22L31 26L39 17" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Left ribbon */}
                  <path d="M23 35L16 62L23 59L26 68L33 42L23 35Z" fill="#333333"/>
                  {/* Right ribbon */}
                  <path d="M43 35L50 62L43 59L40 68L33 42L43 35Z" fill="#333333"/>
                </svg>
              </div>
            </div>
            <p className={`text-[11px] text-center font-semibold ${isMariaSantos ? 'text-green-800' : 'text-gray-400'} leading-tight mb-1 h-[32px] flex items-end justify-center relative z-10`}>
              Ten Accurate Predictions in a Row
            </p>
          </div>

          {/* Badge 5: Fifteen Accurate Predictions - Grey */}
          <div className="bg-gray-50 rounded-lg w-[149px] h-[152px] flex flex-col items-center justify-between py-4 px-3 shadow-lg border-2 border-gray-200 relative overflow-hidden">
            <div className="mt-2 relative">
              <div className="relative w-[66px] h-[80px] flex items-center justify-center">
                <svg width="66" height="80" viewBox="0 0 66 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Scalloped outer circle */}
                  <circle cx="33" cy="22" r="20" fill="#333333"/>
                  <circle cx="33" cy="6" r="4" fill="#333333"/>
                  <circle cx="43" cy="8" r="4" fill="#333333"/>
                  <circle cx="50" cy="14" r="4" fill="#333333"/>
                  <circle cx="53" cy="22" r="4" fill="#333333"/>
                  <circle cx="50" cy="30" r="4" fill="#333333"/>
                  <circle cx="43" cy="36" r="4" fill="#333333"/>
                  <circle cx="33" cy="38" r="4" fill="#333333"/>
                  <circle cx="23" cy="36" r="4" fill="#333333"/>
                  <circle cx="16" cy="30" r="4" fill="#333333"/>
                  <circle cx="13" cy="22" r="4" fill="#333333"/>
                  <circle cx="16" cy="14" r="4" fill="#333333"/>
                  <circle cx="23" cy="8" r="4" fill="#333333"/>
                  {/* White ring */}
                  <circle cx="33" cy="22" r="15" fill="white"/>
                  {/* Colored center */}
                  <circle cx="33" cy="22" r="12" fill="#d1d5db"/>
                  {/* Checkmark */}
                  <path d="M27 22L31 26L39 17" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Left ribbon */}
                  <path d="M23 35L16 62L23 59L26 68L33 42L23 35Z" fill="#333333"/>
                  {/* Right ribbon */}
                  <path d="M43 35L50 62L43 59L40 68L33 42L43 35Z" fill="#333333"/>
                </svg>
              </div>
            </div>
            <p className="text-[11px] text-center font-semibold text-gray-400 leading-tight mb-1 h-[32px] flex items-end justify-center relative z-10">
              Fifteen Accurate Predictions in a Row
            </p>
          </div>

          {/* Badge 6: Achieved Jibe Status - Star */}
          <div className={`${(isRonnieMagno || isLizaBautista) ? 'bg-gray-50' : 'bg-gradient-to-br from-blue-500 to-indigo-600'} rounded-lg w-[149px] h-[152px] flex flex-col items-center justify-between py-4 px-3 shadow-lg border-2 ${(isRonnieMagno || isLizaBautista) ? 'border-gray-200' : 'border-blue-400'} relative overflow-hidden`}>
            {!(isRonnieMagno || isLizaBautista) && (
              <>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-20 rounded-full blur-2xl"></div>
                <div className="absolute top-1 left-3 text-white text-xs opacity-75">⭐</div>
                <div className="absolute bottom-3 right-3 text-white text-xs opacity-75">⭐</div>
                <div className="absolute top-3 right-2 text-white text-[8px] opacity-75">✨</div>
              </>
            )}
            <div className="mt-2 relative">
              {!(isRonnieMagno || isLizaBautista) && <div className="absolute inset-0 bg-white rounded-full animate-pulse opacity-30 blur-lg"></div>}
              <svg width="66" height="66" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4 L28.854 17.708 L43.416 19.416 L33.708 28.854 L36.708 43.416 L24 36.562 L11.292 43.416 L14.292 28.854 L4.584 19.416 L19.146 17.708 Z" 
                      fill={(isRonnieMagno || isLizaBautista) ? '#d1d5db' : '#FFD700'} 
                      stroke="white" 
                      strokeWidth="2"/>
              </svg>
            </div>
            <p className={`text-[11px] text-center font-semibold ${(isRonnieMagno || isLizaBautista) ? 'text-gray-400' : 'text-white'} leading-tight mb-1 h-[32px] flex items-end justify-center relative z-10`}>
              Achieved Jibe Status
            </p>
          </div>

          {/* Badge 7: Fifty Percent Accuracy - Grey for Ronnie, Blue for Liza */}
          <div className={`${isRonnieMagno ? 'bg-gray-50' : 'bg-gradient-to-br from-blue-50 to-sky-100'} rounded-lg w-[149px] h-[152px] flex flex-col items-center justify-between py-4 px-3 shadow-lg border-2 ${isRonnieMagno ? 'border-gray-200' : 'border-blue-300'} relative overflow-hidden`}>
            {!isRonnieMagno && <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-20 rounded-full blur-xl"></div>}
            <div className="mt-2 relative">
              {!isRonnieMagno && <div className="absolute inset-0 bg-blue-400 rounded-full animate-pulse opacity-20 blur-lg"></div>}
              <svg width="66" height="66" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="24" cy="24" r="22" fill="white" stroke="white" strokeWidth="2"/>
                <path d="M24 2 L25 8 L29 5 L27.5 11 L32 9 L29 14 L34 14 L30 18 L35 20 L30 22 L35 24 L30 26 L35 28 L30 30 L34 34 L29 32 L32 37 L27.5 35 L29 41 L25 38 L24 44 L23 38 L19 41 L20.5 35 L16 37 L18 32 L13 34 L17 30 L12 28 L17 26 L12 24 L17 22 L12 20 L17 18 L13 14 L18 14 L15 9 L20.5 11 L19 5 L23 8 L24 2 Z" fill="white"/>
                <circle cx="24" cy="24" r="19" fill={isRonnieMagno ? '#d1d5db' : '#60a5fa'}/>
                <path d="M17 24 L21 28 L31 18" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className={`text-[11px] text-center font-semibold ${isRonnieMagno ? 'text-gray-400' : 'text-blue-700'} leading-tight mb-1 h-[32px] flex items-end justify-center relative z-10`}>
              Fifty Percent Prediction Accuracy
            </p>
          </div>

          {/* Badge 8: Seventy-five Percent Accuracy - Grey for Ronnie and Liza */}
          <div className={`${(isRonnieMagno || isLizaBautista) ? 'bg-gray-50' : 'bg-gradient-to-br from-blue-50 to-sky-100'} rounded-lg w-[149px] h-[152px] flex flex-col items-center justify-between py-4 px-3 shadow-lg border-2 ${(isRonnieMagno || isLizaBautista) ? 'border-gray-200' : 'border-blue-300'} relative overflow-hidden`}>
            {!(isRonnieMagno || isLizaBautista) && <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-20 rounded-full blur-xl"></div>}
            <div className="mt-2 relative">
              {!(isRonnieMagno || isLizaBautista) && <div className="absolute inset-0 bg-blue-400 rounded-full animate-pulse opacity-20 blur-lg"></div>}
              <svg width="66" height="66" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="24" cy="24" r="22" fill="white" stroke="white" strokeWidth="2"/>
                <path d="M24 2 L25 8 L29 5 L27.5 11 L32 9 L29 14 L34 14 L30 18 L35 20 L30 22 L35 24 L30 26 L35 28 L30 30 L34 34 L29 32 L32 37 L27.5 35 L29 41 L25 38 L24 44 L23 38 L19 41 L20.5 35 L16 37 L18 32 L13 34 L17 30 L12 28 L17 26 L12 24 L17 22 L12 20 L17 18 L13 14 L18 14 L15 9 L20.5 11 L19 5 L23 8 L24 2 Z" fill="white"/>
                <circle cx="24" cy="24" r="19" fill={(isRonnieMagno || isLizaBautista) ? '#d1d5db' : '#60a5fa'}/>
                <path d="M17 24 L21 28 L31 18" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className={`text-[11px] text-center font-semibold ${(isRonnieMagno || isLizaBautista) ? 'text-gray-400' : 'text-blue-700'} leading-tight mb-1 h-[32px] flex items-end justify-center relative z-10`}>
              Seventy-five Percent Prediction Accuracy
            </p>
          </div>

          {/* Badge 9: Ninety Percent Accuracy - Purple for Maria Santos */}
          <div className={`${isMariaSantos ? 'bg-gradient-to-br from-purple-500 to-violet-600' : 'bg-gray-50'} rounded-lg w-[149px] h-[152px] flex flex-col items-center justify-between py-4 px-3 shadow-lg border-2 ${isMariaSantos ? 'border-purple-600' : 'border-gray-200'} relative overflow-hidden`}>
            {isMariaSantos && (
              <>
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-300 opacity-30 rounded-full blur-xl"></div>
              </>
            )}
            <div className="mt-2 relative">
              {isMariaSantos && <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-violet-600 rounded-full animate-pulse opacity-30 blur-lg"></div>}
              <svg width="66" height="66" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="24" cy="24" r="22" fill="white" stroke="white" strokeWidth="2"/>
                <path d="M24 2 L25 8 L29 5 L27.5 11 L32 9 L29 14 L34 14 L30 18 L35 20 L30 22 L35 24 L30 26 L35 28 L30 30 L34 34 L29 32 L32 37 L27.5 35 L29 41 L25 38 L24 44 L23 38 L19 41 L20.5 35 L16 37 L18 32 L13 34 L17 30 L12 28 L17 26 L12 24 L17 22 L12 20 L17 18 L13 14 L18 14 L15 9 L20.5 11 L19 5 L23 8 L24 2 Z" fill="white"/>
                <circle cx="24" cy="24" r="19" fill={isMariaSantos ? '#8b5cf6' : '#d1d5db'}/>
                <path d="M17 24 L21 28 L31 18" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className={`text-[11px] text-center font-semibold ${isMariaSantos ? 'text-white' : 'text-gray-400'} leading-tight mb-1 h-[32px] flex items-end justify-center relative z-10`}>
              Ninety Percent Prediction Accuracy
            </p>
          </div>
        </div>
      </div>

      {/* Metric Cards Section */}
      <div className="max-w-[1400px] mt-2 px-8">
        <div className="grid grid-cols-5 gap-2 items-stretch">
          {/* Customer NPS */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className="bg-white px-3 py-3 rounded-lg flex flex-col flex-1">
              <div className="flex items-center gap-1 mb-2">
                <TrendingUp className="w-4 h-4 text-[#0076CE]" />
                <h2 className="text-[13px] font-semibold text-[#0076CE]">Customer NPS</h2>
              </div>
            
              <div className="mb-2">
                <div className={`text-[32px] font-bold leading-none mb-1 ${(isRonnieMagno || isLizaBautista) ? 'text-[#D8282B]' : 'text-[#008000]'}`}>{agentData?.nps || 56}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wide">You</div>
              </div>
              
              <div className="flex gap-3 items-center mt-auto">
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">{isRonnieMagno ? '43' : '83'}</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Team</div>
                </div>
                <div className="h-[24px] border-l border-gray-300"></div>
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">
                    {isRonnieMagno 
                      ? (agentData && agentData.nps ? agentData.nps - 43 : -15) 
                      : (agentData ? agentData.nps - 83 : 26)
                    }
                  </div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Variance</div>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Resolution */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className="bg-white px-3 py-3 rounded-lg flex flex-col flex-1">
              <div className="flex items-center gap-1 mb-2">
                <TrendingUp className="w-4 h-4 text-[#0076CE]" />
                <h2 className="text-[13px] font-semibold text-[#0076CE]">Customer Resolution</h2>
              </div>
            
              <div className="mb-2">
                <div className="text-[32px] font-bold leading-none mb-1" style={{ color: isRonnieMagno ? '#D8282B' : '#008000' }}>{isRonnieMagno ? '56' : (isMariaSantos ? '96' : '92')}%</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wide">Overall</div>
              </div>
              
              <div className="flex gap-3 items-center mt-auto">
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">{isRonnieMagno ? '84' : '92'}%</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Team</div>
                </div>
                <div className="h-[24px] border-l border-gray-300"></div>
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">{isRonnieMagno ? '-28' : '4'}%</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Variance</div>
                </div>
              </div>
            </div>
          </div>

          {/* Survey Participation */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className="bg-white px-3 py-3 rounded-lg flex flex-col flex-1">
              <div className="flex items-center gap-1 mb-2">
                <Users className="w-4 h-4 text-[#0076CE]" />
                <h2 className="text-[13px] font-semibold text-[#0076CE]">Survey Participation</h2>
              </div>
            
              <div className="mb-2">
                <div className={`text-[32px] font-bold leading-none mb-1 ${isRonnieMagno ? 'text-[#D8282B]' : 'text-[#008000]'}`}>{agentData?.participation || 99}%</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wide">Overall</div>
              </div>
              
              <div className="flex gap-3 items-center mt-auto">
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">{isRonnieMagno ? '293' : '140'}</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Interactions</div>
                </div>
                <div className="h-[24px] border-l border-gray-300"></div>
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">{isRonnieMagno ? '240' : '139'}</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Predictions</div>
                </div>
              </div>
            </div>
          </div>

          {/* NPS Accuracy */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className="bg-white px-3 py-3 rounded-lg flex flex-col flex-1">
              <div className="flex items-center gap-1 mb-2">
                <Target className="w-4 h-4 text-[#0076CE]" />
                <h2 className="text-[13px] font-semibold text-[#0076CE]">NPS Accuracy</h2>
              </div>
            
              <div className="mb-2">
                <div className={`text-[32px] font-bold leading-none mb-1 ${isRonnieMagno ? 'text-[#D8282B]' : 'text-[#008000]'}`}>{agentData?.accuracy ? Math.round(parseFloat(agentData.accuracy)) : '81'}%</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wide">NPS Accuracy</div>
              </div>
              
              <div className="flex gap-3 items-center mt-auto">
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">{isRonnieMagno ? '29' : (isMariaSantos ? '53' : '53')}</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Responses</div>
                </div>
                <div className="h-[24px] border-l border-gray-300"></div>
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">{isRonnieMagno ? '9' : (isMariaSantos ? '48' : '43')}</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Match</div>
                </div>
              </div>
            </div>
          </div>

          {/* Resolution Accuracy */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className="bg-white px-3 py-3 rounded-lg flex flex-col flex-1">
              <div className="flex items-center gap-1 mb-2">
                <Target className="w-4 h-4 text-[#0076CE]" />
                <h2 className="text-[13px] font-semibold text-[#0076CE]">Resolution Accuracy</h2>
              </div>
            
              <div className="mb-2">
                <div className={`text-[32px] font-bold leading-none mb-1 ${isRonnieMagno ? 'text-[#D8282B]' : 'text-[#008000]'}`}>{isRonnieMagno ? '45' : (isMariaSantos ? '89' : '85')}%</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wide">Res Accuracy</div>
              </div>
              
              <div className="flex gap-3 items-center mt-auto">
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">{isRonnieMagno ? '22' : (isMariaSantos ? '48' : '40')}</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Responses</div>
                </div>
                <div className="h-[24px] border-l border-gray-300"></div>
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">{isRonnieMagno ? '10' : (isMariaSantos ? '43' : '34')}</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Match</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prediction Accuracy Chart and Jibe AI Insights */}
      <div className="max-w-[1400px] mt-2 px-8">
        <div className="grid grid-cols-2 gap-1">
          {/* Prediction Accuracy Chart - Left Side */}
          <div className="bg-white shadow-md p-6 border border-gray-300 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#0076CE]" />
                <h2 className="text-[13px] font-semibold text-[#0076CE]">Prediction Accuracy</h2>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1">
                  <Menu className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
            
            <div className="relative border border-gray-300 p-4 rounded-lg shadow-sm">
              <ResponsiveContainer width="100%" height={266}>
                <LineChart data={combinedAccuracyData} margin={{ top: 10, right: 40, left: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="0" stroke="#e5e7eb" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#9ca3af' }}
                  />
                  <YAxis 
                    domain={[0, 100]}
                    ticks={[0, 20, 40, 60, 80, 100]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#9ca3af' }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip 
                    contentStyle={{ fontSize: '12px' }}
                    formatter={(value: any) => `${value}%`}
                    labelFormatter={(label) => `Date: ${label}`}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="npsAccuracy" 
                    stroke="#2563eb" 
                    strokeWidth={2}
                    dot={false}
                    name="NPS Accuracy"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="resolutionAccuracy" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    dot={false}
                    name="Resolution Accuracy"
                  />
                </LineChart>
              </ResponsiveContainer>
              
              {/* Legend */}
              <div className="flex justify-end mt-2 gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 bg-[#2563eb]"></div>
                  <span className="text-[11px] text-gray-600">NPS Accuracy</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 bg-[#10b981]"></div>
                  <span className="text-[11px] text-gray-600">Resolution Accuracy</span>
                </div>
              </div>
            </div>
          </div>

          {/* Jibe AI Insights - Right Side */}
          <div className="shadow-md rounded-lg relative bg-white px-6 pt-3 pb-1 overflow-hidden" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Jibe Insights</h2>
            </div>
            
            <div className="overflow-y-auto flex-1 pr-2" style={{ 
              maxHeight: '360px',
              scrollbarWidth: 'thin',
              scrollbarColor: '#d1d5db transparent'
            }}>
              <div className="space-y-3">
                <div>
                  <div className="text-[#333333] text-[11px] font-semibold mb-5 tracking-wider">
                    AGENT PERFORMANCE INSIGHTS
                  </div>
                  
                  {isRonnieMagno ? (
                    <>
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-orange-500">01.</span> CONTACT REASON TO FOCUS ON
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed mb-2"><span className="text-zinc-900 font-semibold">Billing Issues</span> - Your accuracy is <span className="text-red-600 font-semibold">18.2%</span> on this contact reason.</p>
                        <p className="text-[11px] text-zinc-500 italic">Best practice available for 'Billing Issues' - Contact your supervisor for more details.</p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-zinc-500">02.</span> STACK RANKING
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed">
                          <span className="font-semibold">Team:</span> <span className="text-red-600 font-semibold">13th</span> of 13 agents<br />
                          <span className="font-semibold">Organization:</span> <span className="text-red-600 font-semibold">237th</span> of 237 agents
                        </p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-green-500">03.</span> CONTACT REASON DOING WELL
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed"><span className="text-zinc-900 font-semibold">Wireless Inquiry</span> - Your accuracy is <span className="text-green-600 font-semibold">62.5%</span>. Keep up the good work!</p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-zinc-500">04.</span> ACCURACY TREND
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed">Your accuracy has declined by <span className="text-red-600 font-semibold">-12%</span> over the past 28 days.</p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-blue-500">05.</span> NEXT MILESTONE
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed">Complete <span className="text-zinc-900 font-semibold">20 required</span> Jibe sessions to improve your accuracy.</p>
                      </div>
                    </>
                  ) : isLizaBautista ? (
                    <>
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-orange-500">01.</span> CONTACT REASON TO FOCUS ON
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed mb-2"><span className="text-zinc-900 font-semibold">Billing Issues</span> - Your accuracy is <span className="text-orange-600 font-semibold">68.4%</span> on this contact reason.</p>
                        <p className="text-[11px] text-zinc-500 italic">Best practice available for 'Billing Issues' - Contact your supervisor for more details.</p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-zinc-500">02.</span> STACK RANKING
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed">
                          <span className="font-semibold">Team:</span> <span className="text-orange-600 font-semibold">10th</span> of 13 agents<br />
                          <span className="font-semibold">Organization:</span> <span className="text-orange-600 font-semibold">156th</span> of 237 agents
                        </p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-green-500">03.</span> CONTACT REASON DOING WELL
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed"><span className="text-zinc-900 font-semibold">Move Money: Bill Pay</span> - Your accuracy is <span className="text-green-600 font-semibold">82.3%</span>. Keep up the good work!</p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-zinc-500">04.</span> ACCURACY TREND
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed">Your accuracy has improved by <span className="text-green-600 font-semibold">+8 percentage points</span> over the past 28 days.</p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-blue-500">05.</span> NEXT MILESTONE
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed">You're only <span className="text-zinc-900 font-semibold">2 percentage points</span> away from achieving Jibe Status!</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-orange-500">01.</span> CONTACT REASON TO FOCUS ON
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed mb-2"><span className="text-zinc-900 font-semibold">Billing Issues</span> - Your accuracy is <span className="text-orange-600 font-semibold">73.8%</span> on this contact reason.</p>
                        <p className="text-[11px] text-zinc-500 italic">Best practice available for 'Billing Issues' - Contact your supervisor for more details.</p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-zinc-500">02.</span> STACK RANKING
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed">
                          <span className="font-semibold">Team:</span> <span className="text-green-600 font-semibold">1st</span> of 13 agents<br />
                          <span className="font-semibold">Organization:</span> <span className="text-green-600 font-semibold">3rd</span> of 237 agents
                        </p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-green-500">03.</span> CONTACT REASON DOING WELL
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed"><span className="text-zinc-900 font-semibold">Transaction/Activity</span> - Your accuracy is <span className="text-green-600 font-semibold">94.2%</span>. Keep up the excellent work!</p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-zinc-500">04.</span> ACCURACY TREND
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed">Your accuracy has improved by <span className="text-green-600 font-semibold">+34 percentage points</span> over the past 28 days.</p>
                      </div>
                      
                      <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                        <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                          <span className="text-blue-500">05.</span> NEXT MILESTONE
                        </h4>
                        <p className="text-[12px] text-zinc-600 leading-relaxed">You're <span className="text-zinc-900 font-semibold">8 accurate predictions</span> away from the "Ninety Percent Prediction Accuracy" badge!</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interaction Summary Table */}
      <div className="max-w-[1400px] mt-2 px-8 pb-8">
        <div className="bg-white shadow-md p-6 border border-gray-300 rounded-lg">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Interaction Summary</h2>
              <span className="text-[13px] text-gray-600">({isRonnieMagno ? '293' : '140'} interactions, {customerResponsesCount} customer responses)</span>
            </div>
            <div className="flex items-center gap-2">
              {predictionMatchFilter && (
                <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded text-[13px]">
                  <span>Prediction Match: {predictionMatchFilter}</span>
                  <button 
                    onClick={() => {
                      setPredictionMatchFilter(null);
                      setCurrentPage(1);
                    }}
                    className="ml-1 hover:text-red-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
              <div className="relative">
                <button 
                  className="px-4 py-1.5 border border-gray-300 text-[13px] rounded bg-white hover:bg-gray-50"
                  onClick={() => setPredictionMatchDropdownOpen(!predictionMatchDropdownOpen)}
                >
                  Prediction Match
                </button>
                {predictionMatchDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-1 bg-white border border-gray-300 shadow-sm z-10"
                    ref={predictionMatchDropdownRef}
                  >
                    <div 
                      className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                      onClick={() => {
                        setPredictionMatchFilter('Yes');
                        setPredictionMatchDropdownOpen(false);
                        setCurrentPage(1);
                      }}
                    >
                      Yes
                    </div>
                    <div 
                      className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                      onClick={() => {
                        setPredictionMatchFilter('No');
                        setPredictionMatchDropdownOpen(false);
                        setCurrentPage(1);
                      }}
                    >
                      No
                    </div>
                    <div 
                      className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                      onClick={() => {
                        setPredictionMatchFilter(null);
                        setPredictionMatchDropdownOpen(false);
                        setCurrentPage(1);
                      }}
                    >
                      All
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full table-fixed">
              <thead>
                <tr className="border-b-2 border-black">
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[90px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('id')}
                  >
                    <div className="flex items-center gap-1">
                      Interaction
                      {sortColumn === 'id' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[100px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('date')}
                  >
                    <div className="flex items-center gap-1">
                      When
                      {sortColumn === 'date' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[0px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('DELETE')}
                  >
                    <div className="flex items-center gap-1">
                      
                      {sortColumn === 'time' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[120px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('rfc')}
                  >
                    <div className="flex items-center gap-1">
                      RFC
                      {sortColumn === 'rfc' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[90px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('npsAgent')}
                  >
                    <div className="flex items-center gap-1">
                      Agent NPS
                      {sortColumn === 'npsAgent' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[80px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('npsCustomer')}
                  >
                    <div className="flex items-center gap-1">
                      CX NPS
                      {sortColumn === 'npsCustomer' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[80px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('match2')}
                  >
                    <div className="flex items-center gap-1">
                      Match?
                      {sortColumn === 'match2' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[85px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('agentRes')}
                  >
                    <div className="flex items-center gap-1">
                      Agent Res
                      {sortColumn === 'agentRes' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[75px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('cxRes')}
                  >
                    <div className="flex items-center gap-1">
                      CX Res
                      {sortColumn === 'cxRes' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[80px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('match')}
                  >
                    <div className="flex items-center gap-1">
                      Match?
                      {sortColumn === 'match' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="text-left py-3 px-2 font-semibold text-[#0076CE] text-[13px] w-[90px] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('jibeSession')}
                  >
                    <div className="flex items-center gap-1">
                      Jibe Session
                      {sortColumn === 'jibeSession' && (
                        <span className="text-[10px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="h-[410px]">
                {currentData.map((row) => (
                  <tr key={row.id} className="border-b border-gray-200 h-[41px]">
                    <td className="py-3 px-2 text-[13px]">
                      <button
                        onClick={() => {
                          setSelectedTranscript({
                            interactionId: row.id,
                            timestamp: `${row.date} ${row.time}`,
                            agentName: agentName,
                            transcriptId: Math.floor(Math.random() * 2),
                            npsCustomer: row.npsCustomer,
                            jibeSession: row.jibeSession
                          });
                          setShowTranscriptModal(true);
                        }}
                        className="text-blue-600 hover:text-blue-800 hover:underline cursor-pointer text-[13px]"
                      >
                        {row.id.slice(-8)}
                      </button>
                    </td>
                    <td className="py-3 px-2 text-[13px]">{`${row.date.slice(5).replace('-', '/')}/${row.date.slice(2, 4)} ${row.time.slice(0, 5)}`}</td>
                    <td style={{ width: 0, padding: 0, border: 'none' }}></td>
                    <td className="py-3 px-2 text-[13px] truncate overflow-hidden whitespace-nowrap" title={row.rfc}>{row.rfc}</td>
                    <td className="py-3 px-2 text-[13px]">{row.npsAgent}</td>
                    <td className="py-3 px-2 text-[13px]">{row.npsCustomer}</td>
                    <td className="py-3 px-2 text-[13px]">{row.match2 || row.match}</td>
                    <td className="py-3 px-2 text-[13px]">{row.agentRes || 'Yes'}</td>
                    <td className="py-3 px-2 text-[13px]">{row.cxRes || 'Yes'}</td>
                    <td className="py-3 px-2 text-[13px]">{row.match}</td>
                    <td className="py-3 px-2 text-[13px]">
                      {row.jibeSession === 'Required' ? (
                        <button 
                          onClick={() => toggleJibeSession(row.id)}
                          className={`${completedSessions.has(row.id) ? 'bg-[#22c55e]' : 'bg-red-600'} text-white px-3 py-1 text-[11px] rounded inline-block cursor-pointer hover:opacity-80 transition-opacity`}
                        >
                          {completedSessions.has(row.id) ? 'Complete' : 'Required'}
                        </button>
                      ) : row.jibeSession === 'Completed' ? (
                        <span className="bg-[#22c55e] text-white px-3 py-1 text-[11px] rounded inline-block">
                          Completed
                        </span>
                      ) : (
                        <span className="inline-block h-[22px]"></span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 bg-gray-200 py-3 px-4 rounded">
            <button 
              className="text-[13px] text-gray-600 hover:text-gray-900 border border-gray-400 px-3 py-1 rounded bg-white" 
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <div className="flex items-center gap-3">
              <span className="text-[13px]">Page</span>
              <input 
                type="text" 
                value={currentPage} 
                readOnly
                className="w-12 text-center border border-gray-300 rounded px-2 py-1 text-[13px]"
              />
              <span className="text-[13px]">of {totalPages}</span>
              <select className="border border-gray-300 rounded px-2 py-1 text-[13px] bg-white">
                <option>10 rows</option>
                <option>25 rows</option>
                <option>50 rows</option>
                <option>100 rows</option>
              </select>
            </div>
            <button 
              className="text-[13px] text-gray-600 hover:text-gray-900 border border-gray-400 px-3 py-1 rounded bg-white" 
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      </div>
      
      {/* Transcript Modal */}
      {showTranscriptModal && selectedTranscript && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed z-60"
            style={{ 
              top: 0,
              bottom: 0,
              left: 0,
              right: '32%',
              backdropFilter: 'blur(2px)' 
            }}
            onClick={() => setShowTranscriptModal(false)}
          />
          
          {/* Slide-out Panel */}
          <div 
            className="fixed top-0 right-0 h-full w-[68%] bg-white shadow-2xl z-[102] transform transition-transform duration-300 ease-out flex"
            style={{
              animation: 'slideInRight 0.3s ease-out'
            }}
          >
            {/* Tab on left edge */}
            <div className="w-12 bg-gradient-to-b from-green-800 to-green-900 flex-shrink-0 flex items-center justify-center z-[102] cursor-pointer hover:from-green-900 hover:to-green-800 transition-colors">
              <div className="transform -rotate-90 whitespace-nowrap text-white text-xs font-semibold tracking-wider">
                TRANSCRIPT
              </div>
            </div>
            
            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Header */}
              <div className="border-b border-gray-200 p-6 flex justify-between items-start sticky top-0 bg-white z-10">
                <div>
                  <h2 className="text-[18px] font-semibold text-gray-900">Call Transcript</h2>
                  <p className="text-[13px] text-gray-600 mt-1">{selectedTranscript.interactionId} • {selectedTranscript.timestamp}</p>
                  <div className="grid grid-cols-2 gap-6 mt-3">
                    <div>
                      <div className="text-[12px] font-semibold text-gray-700 mb-1">Sentiment</div>
                      <div className={`text-[13px] font-medium ${getTranscriptData(selectedTranscript.transcriptId).summary.sentimentColor}`}>{getTranscriptData(selectedTranscript.transcriptId).summary.sentiment}</div>
                    </div>
                    <div>
                      <div className="text-[12px] font-semibold text-gray-700 mb-1">Key Topics</div>
                      <div className="text-[13px] text-gray-600">{getTranscriptData(selectedTranscript.transcriptId).summary.topics}</div>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setShowTranscriptModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Transcript Content */}
              <div className="p-6 space-y-4">
                {(() => {
                  const transcriptData = getTranscriptData(selectedTranscript.transcriptId);
                  const agentFirstName = selectedTranscript.agentName.split(' ')[0];
                  
                  return (
                    <>
                      {/* Jibe Session Reason Summary - Show for Required and Completed jibe sessions */}
                      {(selectedTranscript.jibeSession === 'Required' || selectedTranscript.jibeSession === 'Completed') && selectedTranscript.npsCustomer && (
                        <div className="mb-6 p-5 bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-300 rounded-lg shadow-sm">
                          <div className="text-[18px] font-bold text-black mb-3">Jibe Session Reason Summary</div>
                          <div className="text-[14px] text-gray-700 leading-relaxed max-w-[720px]">{getJibeSessionSummary(selectedTranscript.npsCustomer)}</div>
                        </div>
                      )}

                      <div className="space-y-4">
                        {transcriptData.exchanges.map((exchange, idx) => (
                          <div key={idx} className="flex gap-3">
                            <div className="flex-shrink-0 w-16 text-[12px] text-gray-500 font-medium">{exchange.speaker}:</div>
                            <div className="flex-1 text-[13px] text-gray-900 leading-relaxed">
                              {highlightText(exchange.text.replace('{agent}', agentFirstName))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
// App.tsx - Main Application Component
import productImage from 'figma:asset/1abc09d216cabc60fa9472fa0870a50a0fffc0e5.png';
import sidebarImage from 'figma:asset/0fc7b1bd0d167cfddd2cac072969e7af14358c8a.png';
import logoImage from '../imports/Jibe_Pro_Transback.png';
import newLoginLogo from '../imports/Image_6-18-26_at_10.47_AM.png';
import profileImage from 'figma:asset/ac19200e4d87685039cdf80c59b9d284a7ff9285.png';
import timProfileImage from 'figma:asset/b166fde1ffb1679907637106c10a0339d6fd3aa3.png';
import alexCarterProfileImage from 'figma:asset/40c46427ca22916b2f62a1f410209e1b8c1dcf56.png';
import saraAliProfileImage from 'figma:asset/e3e4b4c63711444bf4537091fe617bcb79f0f5b7.png';
import mariaSantosProfileImage from 'figma:asset/ff2459bfea174cd05eb62aca0980d2bc6629ebb2.png';
import archerProfileImage from 'figma:asset/6586804b0239b6096f4b172339a86f3dd5907c8d.png';
import salesforceLogo from 'figma:asset/2ae7a565a60096fe9e648de7fe6c60bcbdfa73af.png';
import salesforceMenuBar from 'figma:asset/60693c9a16cdea4896e7875d6b8b0b1b87d18d12.png';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ComposedChart, Tooltip } from 'recharts';
import { Menu, ChevronRight, ChevronDown, X, Download, TrendingUp, Activity, Users, Target, CheckCircle, CheckSquare, AlertCircle, Zap, HelpCircle, Star, ClipboardList, CheckCircle2, Clock, Award, Filter } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { DateRangePicker } from './components/DateRangePicker';
import { format } from 'date-fns';
import AgentPage from './AgentPage';
import AdminPage from './AdminPage';
import HeatmapPage from './HeatmapPage';
import { ROIPage } from './components/ROIPage';
import { AgentSurveyPage } from './components/AgentSurveyPage';
import ReportingPage from './ReportingPage';
import ReportingHubPage from './components/ReportingHubPage';
import SalesforceInterface from './components/SalesforceInterface';
import { SettingsPage } from './components/SettingsPage';
import { LoadingPage } from './components/LoadingPage';
import { SurveysPage } from './components/SurveysPage';
import { ProfilePhotoModal } from './components/ProfilePhotoModal';
import { ViewAllCoachingModal } from './components/modals/ViewAllCoachingModal';
import { AllInteractionsModal } from './components/modals/AllInteractionsModal';
import { ViewAllAuditsModal } from './components/modals/ViewAllAuditsModal';
import { QAAuditModal } from './components/modals/QAAuditModal';
import { FiltersPanel } from './components/FiltersPanel';
import * as XLSX from 'xlsx';
import { downloadChartAsImage, downloadChartAsPDF, downloadChartAsSVG } from './utils/chartExport';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<'Jake' | 'Tim' | 'Archer' | ''>('');
  const [currentView, setCurrentView] = useState<'executive' | 'manager' | 'supervisor' | 'agent' | 'survey' | 'admin'>('manager');
  const [activePage, setActivePage] = useState<'home' | 'agent' | 'analytics' | 'reportinghub' | 'admin' | 'heatmap' | 'settings' | 'loadingpage' | 'surveys' | 'loginscreen' | 'jibeiq' | 'coaching' | 'lightyear' | 'one-question' | 'three-questions' | 'alt-designs' | 'home-page-alt' | 'roi' | 'agentsurvey'>('home');
  const [activeTab, setActiveTab] = useState<'teams' | 'agents'>('teams');
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [teamsCurrentPage, setTeamsCurrentPage] = useState(1);
  const [agentsCurrentPage, setAgentsCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const [sortColumn, setSortColumn] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [homeTableSearch, setHomeTableSearch] = useState('');
  const [rfcDropdownOpen, setRfcDropdownOpen] = useState(false);
  const rfcDropdownRef = useRef<HTMLDivElement>(null);
  const [bpoDropdownOpen, setBpoDropdownOpen] = useState(false);
  const bpoDropdownRef = useRef<HTMLDivElement>(null);
  
  // Profile photo state
  const [profilePhotoModalOpen, setProfilePhotoModalOpen] = useState(false);
  const [customProfilePhoto, setCustomProfilePhoto] = useState<string | null>(null);
  
  // Survey view login state
  const [surveyLoggedIn, setSurveyLoggedIn] = useState(false);
  const [surveyUsername, setSurveyUsername] = useState('');
  const [surveyPassword, setSurveyPassword] = useState('');
  const [surveyLoginError, setSurveyLoginError] = useState(false);
  
  const [siteDropdownOpen, setSiteDropdownOpen] = useState(false);
  const siteDropdownRef = useRef<HTMLDivElement>(null);
  const [managerDropdownOpen, setManagerDropdownOpen] = useState(false);
  const managerDropdownRef = useRef<HTMLDivElement>(null);
  const [supervisorDropdownOpen, setSupervisorDropdownOpen] = useState(false);
  const supervisorDropdownRef = useRef<HTMLDivElement>(null);
  const [channelDropdownOpen, setChannelDropdownOpen] = useState(false);
  const channelDropdownRef = useRef<HTMLDivElement>(null);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const [subcategoryDropdownOpen, setSubcategoryDropdownOpen] = useState(false);
  const subcategoryDropdownRef = useRef<HTMLDivElement>(null);
  const [typeDropdownOpen, setTypeDropdownOpen] = useState(false);
  const typeDropdownRef = useRef<HTMLDivElement>(null);
  const [filtersPanelOpen, setFiltersPanelOpen] = useState(false);
  const filtersPanelRef = useRef<HTMLDivElement>(null);

  // Helper function to format numbers with commas
  const formatNumber = (num: number): string => {
    return num.toLocaleString('en-US');
  };
  const [agentDropdownOpen, setAgentDropdownOpen] = useState(false);
  const agentDropdownRef = useRef<HTMLDivElement>(null);
  const [activeFilters, setActiveFilters] = useState<{type: string, value: string}[]>([]);
  const [hasPendingChanges, setHasPendingChanges] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<{type: string, value: string}[]>([]);
  const [viewDropdownOpen, setViewDropdownOpen] = useState(false);
  const viewDropdownRef = useRef<HTMLDivElement>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [adminSubmenuOpen, setAdminSubmenuOpen] = useState(false);
  const [analyticsSubmenuOpen, setAnalyticsSubmenuOpen] = useState(false);
  const [altDesignsSubmenuOpen, setAltDesignsSubmenuOpen] = useState(false);
  const [chartMenuOpen, setChartMenuOpen] = useState(false);
  const chartMenuRef = useRef<HTMLDivElement>(null);
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [isChartFullscreen, setIsChartFullscreen] = useState(false);

  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [activePage, currentView]);
  
  // Separate filter states for JibeIQ page
  const [jibeiqActiveFilters, setJibeiqActiveFilters] = useState<{type: string, value: string}[]>([]);
  const [jibeiqAppliedFilters, setJibeiqAppliedFilters] = useState<{type: string, value: string}[]>([]);
  
  // Calculate default date range (last 28 days)
  const getDefaultDateRange = () => {
    const to = new Date(); // Today
    const from = new Date();
    from.setDate(to.getDate() - 27); // 28 days ago (today minus 27 days = 28 total days)
    return { from, to };
  };
  
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>(getDefaultDateRange());
  const [appliedDateRange, setAppliedDateRange] = useState(getDefaultDateRange());
  const [showScore, setShowScore] = useState(true);
  const [showCount, setShowCount] = useState(true);
  const [showingNPS, setShowingNPS] = useState(true);
  
  // QA Audit modal state
  const [showQAAuditModal, setShowQAAuditModal] = useState(false);
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);
  const [selectedAuditForm, setSelectedAuditForm] = useState<'Phone' | 'Email' | 'Form' | 'SMS' | ''>('');
  const [showViewAllAudits, setShowViewAllAudits] = useState(false);
  
  // All Interactions modal state
  const [showAllInteractions, setShowAllInteractions] = useState(false);
  const [allInteractionsPage, setAllInteractionsPage] = useState(1);
  const [allInteractionsSearch, setAllInteractionsSearch] = useState('');
  const [allInteractionsSortColumn, setAllInteractionsSortColumn] = useState<string>('');
  const [allInteractionsSortDirection, setAllInteractionsSortDirection] = useState<'asc' | 'desc'>('asc');
  const [allInteractionsSelectedAgent, setAllInteractionsSelectedAgent] = useState<string>('');
  const [allInteractionsSelectedReason, setAllInteractionsSelectedReason] = useState<string>('');
  const [allInteractionsSelectedChannel, setAllInteractionsSelectedChannel] = useState<string>('');
  const [allInteractionsSearched, setAllInteractionsSearched] = useState(false);
  
  // View All Audits modal state
  const [viewAllAuditsSearch, setViewAllAuditsSearch] = useState('');
  const [viewAllAuditsDateRange, setViewAllAuditsDateRange] = useState<{ from: Date; to: Date } | null>(null);
  const [viewAllAuditsSortColumn, setViewAllAuditsSortColumn] = useState<string>('');
  const [viewAllAuditsSortDirection, setViewAllAuditsSortDirection] = useState<'asc' | 'desc'>('asc');
  const [viewAllAuditsPage, setViewAllAuditsPage] = useState(1);
  
  // All Interactions date range state
  const [allInteractionsDateRange, setAllInteractionsDateRange] = useState<{ from: Date; to: Date } | null>(null);
  
  // QA Audit form answers state
  const [auditAnswers, setAuditAnswers] = useState<Record<string, boolean | null>>({});
  const [criticalErrors, setCriticalErrors] = useState<Record<string, boolean>>({});
  const [jibeSession, setJibeSession] = useState<'Yes' | 'No' | 'NA' | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [showCriticalErrorFlash, setShowCriticalErrorFlash] = useState(false);
  
  // Suggested evaluations state
  const [suggestedPickIndex, setSuggestedPickIndex] = useState(0);
  const [currentAuditAgent, setCurrentAuditAgent] = useState<any>(null);
  const [isViewingCompletedAudit, setIsViewingCompletedAudit] = useState(false);
  const [selectedJibeIQAuditForm, setSelectedJibeIQAuditForm] = useState('Phone');
  
  // Coaching Form modal state
  const [showCoachingForm, setShowCoachingForm] = useState(false);
  const [coachingFormNotes, setCoachingFormNotes] = useState('');
  
  // Goals state - loaded from localStorage with defaults
  const [npsGoal, setNpsGoal] = useState<number>(() => {
    const saved = localStorage.getItem('npsGoal');
    return saved ? Number(saved) : 70;
  });
  const [resolutionGoal, setResolutionGoal] = useState<number>(() => {
    const saved = localStorage.getItem('resolutionGoal');
    return saved ? Number(saved) : 85;
  });
  const [ahtGoal, setAhtGoal] = useState<number>(() => {
    const saved = localStorage.getItem('ahtGoal');
    return saved ? Number(saved) : 360;
  });
  const [qaScoreGoal, setQaScoreGoal] = useState<number>(() => {
    const saved = localStorage.getItem('qaScoreGoal');
    return saved ? Number(saved) : 90;
  });
  const [weeklyJibeSessionsGoal, setWeeklyJibeSessionsGoal] = useState<number>(() => {
    const saved = localStorage.getItem('weeklyJibeSessionsGoal');
    return saved ? Number(saved) : 5;
  });
  const [weeklyAuditsSupGoal, setWeeklyAuditsSupGoal] = useState<number>(() => {
    const saved = localStorage.getItem('weeklyAuditsSupGoal');
    return saved ? Number(saved) : 3;
  });
  const [weeklyAuditsQAGoal, setWeeklyAuditsQAGoal] = useState<number>(() => {
    const saved = localStorage.getItem('weeklyAuditsQAGoal');
    return saved ? Number(saved) : 10;
  });
  
  // Save goals to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('npsGoal', npsGoal.toString());
  }, [npsGoal]);
  
  useEffect(() => {
    localStorage.setItem('resolutionGoal', resolutionGoal.toString());
  }, [resolutionGoal]);
  
  useEffect(() => {
    localStorage.setItem('ahtGoal', ahtGoal.toString());
  }, [ahtGoal]);
  
  useEffect(() => {
    localStorage.setItem('qaScoreGoal', qaScoreGoal.toString());
  }, [qaScoreGoal]);
  
  useEffect(() => {
    localStorage.setItem('weeklyJibeSessionsGoal', weeklyJibeSessionsGoal.toString());
  }, [weeklyJibeSessionsGoal]);
  
  useEffect(() => {
    localStorage.setItem('weeklyAuditsSupGoal', weeklyAuditsSupGoal.toString());
  }, [weeklyAuditsSupGoal]);
  
  useEffect(() => {
    localStorage.setItem('weeklyAuditsQAGoal', weeklyAuditsQAGoal.toString());
  }, [weeklyAuditsQAGoal]);
  
  // Color ranges state - loaded from localStorage with defaults
  const [npsYellowThreshold, setNpsYellowThreshold] = useState<number>(() => {
    const saved = localStorage.getItem('npsYellowThreshold');
    return saved ? Number(saved) : 60;
  });
  const [npsRedThreshold, setNpsRedThreshold] = useState<number>(() => {
    const saved = localStorage.getItem('npsRedThreshold');
    return saved ? Number(saved) : 50;
  });
  
  const [resolutionYellowThreshold, setResolutionYellowThreshold] = useState<number>(() => {
    const saved = localStorage.getItem('resolutionYellowThreshold');
    return saved ? Number(saved) : 75;
  });
  const [resolutionRedThreshold, setResolutionRedThreshold] = useState<number>(() => {
    const saved = localStorage.getItem('resolutionRedThreshold');
    return saved ? Number(saved) : 65;
  });
  
  const [ahtYellowThreshold, setAhtYellowThreshold] = useState<number>(() => {
    const saved = localStorage.getItem('ahtYellowThreshold');
    return saved ? Number(saved) : 420;
  });
  const [ahtRedThreshold, setAhtRedThreshold] = useState<number>(() => {
    const saved = localStorage.getItem('ahtRedThreshold');
    return saved ? Number(saved) : 480;
  });
  
  const [qaScoreYellowThreshold, setQaScoreYellowThreshold] = useState<number>(() => {
    const saved = localStorage.getItem('qaScoreYellowThreshold');
    return saved ? Number(saved) : 80;
  });
  const [qaScoreRedThreshold, setQaScoreRedThreshold] = useState<number>(() => {
    const saved = localStorage.getItem('qaScoreRedThreshold');
    return saved ? Number(saved) : 70;
  });
  
  // Save color ranges to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('npsYellowThreshold', npsYellowThreshold.toString());
  }, [npsYellowThreshold]);
  
  useEffect(() => {
    localStorage.setItem('npsRedThreshold', npsRedThreshold.toString());
  }, [npsRedThreshold]);
  
  useEffect(() => {
    localStorage.setItem('resolutionYellowThreshold', resolutionYellowThreshold.toString());
  }, [resolutionYellowThreshold]);
  
  useEffect(() => {
    localStorage.setItem('resolutionRedThreshold', resolutionRedThreshold.toString());
  }, [resolutionRedThreshold]);
  
  useEffect(() => {
    localStorage.setItem('ahtYellowThreshold', ahtYellowThreshold.toString());
  }, [ahtYellowThreshold]);
  
  useEffect(() => {
    localStorage.setItem('ahtRedThreshold', ahtRedThreshold.toString());
  }, [ahtRedThreshold]);
  
  useEffect(() => {
    localStorage.setItem('qaScoreYellowThreshold', qaScoreYellowThreshold.toString());
  }, [qaScoreYellowThreshold]);
  
  useEffect(() => {
    localStorage.setItem('qaScoreRedThreshold', qaScoreRedThreshold.toString());
  }, [qaScoreRedThreshold]);
  
  useEffect(() => {
    localStorage.setItem('ahtYellowThreshold', ahtYellowThreshold.toString());
  }, [ahtYellowThreshold]);
  
  useEffect(() => {
    localStorage.setItem('ahtRedThreshold', ahtRedThreshold.toString());
  }, [ahtRedThreshold]);
  
  // Helper function to get color based on value and thresholds
  const getMetricColor = (value: number, goal: number, yellowThreshold: number, redThreshold: number, lowerIsBetter: boolean = false) => {
    if (lowerIsBetter) {
      // For AHT - lower is better
      if (value <= goal) return '#008000'; // Green
      if (value <= yellowThreshold) return '#FFA500'; // Yellow/Orange
      return '#D8282B'; // Red
    } else {
      // For NPS and Resolution - higher is better
      if (value >= goal) return '#008000'; // Green
      if (value >= yellowThreshold) return '#FFA500'; // Yellow/Orange
      return '#D8282B'; // Red
    }
  };
  const [coachingFormInteractionId, setCoachingFormInteractionId] = useState('');
  const [coachingFormQaScore, setCoachingFormQaScore] = useState('');
  const [showCoachingExitConfirmation, setShowCoachingExitConfirmation] = useState(false);
  const [completedCoachingForms, setCompletedCoachingForms] = useState<any[]>([]);
  const [viewingCompletedCoaching, setViewingCompletedCoaching] = useState<any>(null);
  const [showViewAllCoaching, setShowViewAllCoaching] = useState(false);
  const [viewAllCoachingSearch, setViewAllCoachingSearch] = useState('');
  
  // All suggested agents for cycling
  const suggestedAgents = [
    { agent: 'Samantha Goodson', reason: 'Auto Renewal', volume: '14%', aht: '24:12', csat: 'Dissatisfied', resolution: 'No', rfcNps: 22 },
    { agent: 'Juan Dela Cruz', reason: 'Outage / Blackout', volume: '17%', aht: '15:42', csat: 'Neutral', resolution: 'Yes', rfcNps: 35 },
    { agent: 'Maria Santos', reason: 'Refund', volume: '22%', aht: '11:03', csat: 'Satisfied', resolution: 'Yes', rfcNps: 18 },
    { agent: 'Jose Ramirez', reason: 'Payments', volume: '12%', aht: '12:20', csat: 'Dissatisfied', resolution: 'No', rfcNps: 25 },
    { agent: 'Ana Lopez', reason: 'Billing', volume: '19%', aht: '06:44', csat: 'Neutral', resolution: 'Yes', rfcNps: 29 },
  ];
  
  // Recently audited agents
  const [recentlyAuditedAgents, setRecentlyAuditedAgents] = useState([
    { interactionId: 'AHZ1A0C3', when: '12/01 12:23', reason: 'Outage / Blackout', agent: 'Juan Dela Cruz', pickChoice: 'Followed Suggestion', qaScore: '62%', aht: '15:42', csat: 'Neutral', resolution: 'Yes' },
    { interactionId: 'KKDM2Q8', when: '12/02 16:55', reason: 'Refund', agent: 'Maria Santos', pickChoice: 'Overrode Suggestion', qaScore: '94%', aht: '11:03', csat: 'Satisfied', resolution: 'Yes' },
    { interactionId: '98F84uDH', when: '12/02 09:33', reason: 'Payments', agent: 'Jose Ramirez', pickChoice: 'Followed Suggestion', qaScore: '83%', aht: '12:20', csat: 'Dissatisfied', resolution: 'No' },
    { interactionId: 'F8UJWA0H', when: '12/03 17:14', reason: 'Billing', agent: 'Ana Lopez', pickChoice: 'Overrode Suggestion', qaScore: '100%', aht: '06:44', csat: 'Neutral', resolution: 'Yes' },
  ]);
  
  // Generate all 50 audited interactions for "View All" modal
  const generateAllAuditedInteractions = () => {
    const agents = ['Juan Dela Cruz', 'Maria Santos', 'Jose Ramirez', 'Ana Lopez', 'Miguel Reyes', 'Carla Mendoza', 'Daniel Cruz', 'Patricia Flores', 'Roberto Garcia', 'Liza Bautista'];
    const reasons = ['Outage / Blackout', 'Refund', 'Payments', 'Billing', 'Auto Renewal', 'Technical Support', 'Account Changes', 'Service Inquiry'];
    const pickChoices = ['Followed Suggestion', 'Overrode Suggestion'];
    const csatOptions = ['Satisfied', 'Neutral', 'Dissatisfied'];
    const resolutionOptions = ['Yes', 'No'];
    
    const allAudits = [...recentlyAuditedAgents];
    
    // Generate 46 more interactions (total 50)
    for (let i = 4; i < 50; i++) {
      const randomAgent = agents[Math.floor(Math.random() * agents.length)];
      const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
      const randomPickChoice = pickChoices[Math.floor(Math.random() * pickChoices.length)];
      const randomQaScore = Math.floor(Math.random() * 40) + 60; // 60-100%
      const randomCsat = csatOptions[Math.floor(Math.random() * csatOptions.length)];
      const randomResolution = resolutionOptions[Math.floor(Math.random() * resolutionOptions.length)];
      
      // Generate random date in December
      const day = Math.floor(Math.random() * 30) + 1;
      const hour = Math.floor(Math.random() * 24);
      const minute = Math.floor(Math.random() * 60);
      const when = `12/${String(day).padStart(2, '0')} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
      
      // Generate random AHT
      const ahtMinutes = Math.floor(Math.random() * 20) + 5;
      const ahtSeconds = Math.floor(Math.random() * 60);
      const aht = `${String(ahtMinutes).padStart(2, '0')}:${String(ahtSeconds).padStart(2, '0')}`;
      
      // Generate random interaction ID
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let interactionId = '';
      for (let j = 0; j < 8; j++) {
        interactionId += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      
      allAudits.push({
        interactionId,
        when,
        reason: randomReason,
        agent: randomAgent,
        pickChoice: randomPickChoice,
        qaScore: `${randomQaScore}%`,
        aht,
        csat: randomCsat,
        resolution: randomResolution
      });
    }
    
    return allAudits;
  };
  
  // Generate all completed coaching data for "View All" modal
  const generateAllCompletedCoaching = () => {
    const agents = ['Juan Dela Cruz', 'Maria Santos', 'Jose Ramirez', 'Ana Lopez', 'Miguel Reyes', 'Carla Mendoza', 'Daniel Cruz', 'Patricia Flores', 'Roberto Garcia', 'Liza Bautista'];
    const successOptions = ['Successful', 'Unsuccessful', 'Pending'];
    
    const allCoaching = [
      ...completedCoachingForms,
      { agent: 'Ana Lopez', coached: '12/01 12:23', preCoachMetrics: 'NPS: 28', postCoachMetrics: 'NPS: 55', success: 'Successful' },
      { agent: 'Carla Mendoza', coached: '12/02 16:55', preCoachMetrics: 'NPS: 22', postCoachMetrics: 'NPS: 15', success: 'Unsuccessful' },
      { agent: 'Patricia Flores', coached: '12/02 09:33', preCoachMetrics: 'NPS: 35', postCoachMetrics: 'NPS: 62', success: 'Successful' },
      { agent: 'Liza Bautista', coached: '12/03 17:14', preCoachMetrics: 'NPS: 42', postCoachMetrics: '-', success: 'Pending' }
    ];
    
    // Generate more coaching records
    for (let i = allCoaching.length; i < 30; i++) {
      const randomAgent = agents[Math.floor(Math.random() * agents.length)];
      const randomSuccess = successOptions[Math.floor(Math.random() * successOptions.length)];
      
      const day = Math.floor(Math.random() * 30) + 1;
      const hour = Math.floor(Math.random() * 24);
      const minute = Math.floor(Math.random() * 60);
      const coached = `12/${String(day).padStart(2, '0')} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
      
      const preNPS = Math.floor(Math.random() * 60) + 10;
      const preCoachMetrics = `NPS: ${preNPS}`;
      
      let postCoachMetrics;
      if (randomSuccess === 'Pending') {
        postCoachMetrics = '-';
      } else if (randomSuccess === 'Successful') {
        const postNPS = preNPS + Math.floor(Math.random() * 30) + 10;
        postCoachMetrics = `NPS: ${postNPS}`;
      } else {
        const postNPS = Math.max(5, preNPS - Math.floor(Math.random() * 15));
        postCoachMetrics = `NPS: ${postNPS}`;
      }
      
      allCoaching.push({
        agent: randomAgent,
        coached,
        preCoachMetrics,
        postCoachMetrics,
        success: randomSuccess
      });
    }
    
    return allCoaching;
  };
  
  // Export audited interactions to Excel
  const exportAuditsToExcel = () => {
    const allAudits = generateAllAuditedInteractions();
    const worksheet = XLSX.utils.json_to_sheet(allAudits);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Audited Interactions');
    XLSX.writeFile(workbook, 'audited_interactions.xlsx');
  };
  
  // Generate all 100 interactions for All Interactions modal
  const generateAllInteractions = () => {
    const agents = ['Juan Dela Cruz', 'Maria Santos', 'Jose Ramirez', 'Ana Lopez', 'Miguel Reyes', 'Carla Mendoza', 'Daniel Cruz', 'Patricia Flores', 'Roberto Garcia', 'Liza Bautista', 'Antonio Villanueva', 'Sofia Navarro', 'Ramon Castillo', 'Erika Valdez', 'Mark Aquino'];
    const reasons = ['Outage / Blackout', 'Refund', 'Payments', 'Billing', 'Auto Renewal', 'Technical Support', 'Account Changes', 'Service Inquiry', 'Product Information', 'Complaint'];
    const pickChoices = ['Suggested', 'Not Optimal'];
    const csatOptions = ['Satisfied', 'Neutral', 'Dissatisfied'];
    const resolutionOptions = ['Yes', 'No'];
    const npsScores = [10, 15, 22, 28, 35, 42, 48, 55, 62, 68, 75, 82, 88];
    
    const allInteractions = [];
    
    for (let i = 0; i < 100; i++) {
      const randomAgent = agents[Math.floor(Math.random() * agents.length)];
      const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
      const randomPickChoice = pickChoices[Math.floor(Math.random() * pickChoices.length)];
      const randomCsat = csatOptions[Math.floor(Math.random() * csatOptions.length)];
      const randomResolution = resolutionOptions[Math.floor(Math.random() * resolutionOptions.length)];
      const randomNps = npsScores[Math.floor(Math.random() * npsScores.length)];
      
      // Generate random date in December
      const day = Math.floor(Math.random() * 30) + 1;
      const hour = Math.floor(Math.random() * 24);
      const minute = Math.floor(Math.random() * 60);
      const when = `12/${String(day).padStart(2, '0')} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
      
      // Generate random AHT
      const ahtMinutes = Math.floor(Math.random() * 20) + 5;
      const ahtSeconds = Math.floor(Math.random() * 60);
      const aht = `${String(ahtMinutes).padStart(2, '0')}:${String(ahtSeconds).padStart(2, '0')}`;
      
      // Generate random interaction ID
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let interactionId = '';
      for (let j = 0; j < 8; j++) {
        interactionId += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      
      allInteractions.push({
        interactionId,
        when,
        reason: randomReason,
        agent: randomAgent,
        pickChoice: randomPickChoice,
        aht,
        csat: randomCsat,
        resolution: randomResolution,
        rfcKpi: randomNps
      });
    }
    
    return allInteractions;
  };
  
  // Hardcoded audit data for completed audits
  const [completedAuditData, setCompletedAuditData] = useState<Record<string, any>>({
    'AHZ1A0C3': {
      // 62 points = 56%
      answers: {
        'main_1': true, 'main_2': true, 'main_3': true,  // 30 points
        'willing_1': true, 'willing_2': true, 'willing_3': true, 'willing_4': true, 'willing_5': true, 'willing_6': true, // 26 points
        'call_1': false, 'call_2': true, 'call_3': false, 'call_4': false, 'call_5': false, // 6 points
        'system_1': false, // 0 points
        'bonus_1': false // 0 points
      },
      jibeSession: 'Yes'
    },
    'KKDM2Q8': {
      // 94 points = 85%
      answers: {
        'main_1': true, 'main_2': true, 'main_3': true, // 30 points
        'willing_1': true, 'willing_2': true, 'willing_3': true, 'willing_4': true, 'willing_5': true, 'willing_6': true, // 26 points
        'call_1': true, 'call_2': true, 'call_3': true, 'call_4': true, 'call_5': false, // 28 points
        'system_1': true, // 10 points
        'bonus_1': false // 0 points
      },
      jibeSession: 'Yes'
    },
    '98F84uDH': {
      // 83 points = 75%
      answers: {
        'main_1': true, 'main_2': true, 'main_3': true, // 30 points
        'willing_1': false, 'willing_2': true, 'willing_3': false, 'willing_4': true, 'willing_5': false, 'willing_6': true, // 15 points
        'call_1': true, 'call_2': true, 'call_3': true, 'call_4': true, 'call_5': false, // 28 points
        'system_1': true, // 10 points
        'bonus_1': false // 0 points
      },
      jibeSession: 'No'
    },
    'F8UJWA0H': {
      // 100 points = 91%
      answers: {
        'main_1': true, 'main_2': true, 'main_3': true, // 30 points
        'willing_1': true, 'willing_2': true, 'willing_3': true, 'willing_4': true, 'willing_5': true, 'willing_6': true, // 26 points
        'call_1': true, 'call_2': true, 'call_3': true, 'call_4': true, 'call_5': true, // 34 points
        'system_1': true, // 10 points
        'bonus_1': false // 0 points
      },
      jibeSession: 'Yes'
    },
    // Coaching Required - Bad Audits
    'COACH001': {
      // Critical Fail - Missing main questions (30 points = 27%)
      answers: {
        'main_1': false, 'main_2': true, 'main_3': false,  // 10 points
        'willing_1': false, 'willing_2': false, 'willing_3': true, 'willing_4': false, 'willing_5': true, 'willing_6': false, // 8 points
        'call_1': false, 'call_2': true, 'call_3': false, 'call_4': false, 'call_5': false, // 6 points
        'system_1': true, // 10 points
        'bonus_1': false // 0 points
      },
      jibeSession: 'No',
      criticalFail: true
    },
    'COACH002': {
      // Low score (42 points = 38%)
      answers: {
        'main_1': true, 'main_2': false, 'main_3': true,  // 20 points
        'willing_1': false, 'willing_2': true, 'willing_3': false, 'willing_4': false, 'willing_5': false, 'willing_6': true, // 9 points
        'call_1': false, 'call_2': false, 'call_3': true, 'call_4': false, 'call_5': false, // 7 points
        'system_1': false, // 0 points
        'bonus_1': false // 0 points
      },
      jibeSession: 'No'
    },
    'COACH003': {
      // Critical Fail - Missing multiple main questions (36 points = 33%)
      answers: {
        'main_1': false, 'main_2': false, 'main_3': true,  // 10 points
        'willing_1': true, 'willing_2': false, 'willing_3': true, 'willing_4': false, 'willing_5': false, 'willing_6': true, // 10 points
        'call_1': true, 'call_2': false, 'call_3': false, 'call_4': true, 'call_5': false, // 15 points
        'system_1': false, // 0 points
        'bonus_1': false // 0 points
      },
      jibeSession: 'Yes',
      criticalFail: true
    },
    'COACH004': {
      // Very low score (48 points = 44%)
      answers: {
        'main_1': true, 'main_2': true, 'main_3': false,  // 20 points
        'willing_1': false, 'willing_2': true, 'willing_3': false, 'willing_4': true, 'willing_5': false, 'willing_6': false, // 9 points
        'call_1': false, 'call_2': true, 'call_3': false, 'call_4': true, 'call_5': true, // 19 points
        'system_1': false, // 0 points
        'bonus_1': false // 0 points
      },
      jibeSession: 'No'
    }
  });
  
  // Get current top pick
  const currentTopPick = suggestedAgents[suggestedPickIndex];
  
  // Get the remaining agents for the table (everyone except the current top pick)
  const remainingAgents = [
    ...suggestedAgents.slice(suggestedPickIndex + 1),
    ...suggestedAgents.slice(0, suggestedPickIndex)
  ];
  
  // Handle skip button
  const handleSkipTopPick = () => {
    setSuggestedPickIndex((prev) => (prev + 1) % suggestedAgents.length);
  };
  
  // Handle critical error selection with animation
  const handleCriticalErrorClick = (errorKey: string, value: boolean) => {
    // If clicking the same value, deselect it
    if (criticalErrors[errorKey] === value) {
      const newErrors = {...criticalErrors};
      delete newErrors[errorKey];
      setCriticalErrors(newErrors);
      return;
    }
    
    setCriticalErrors({...criticalErrors, [errorKey]: value});
    
    // If "Yes" is clicked (error exists), trigger animations
    if (value === true) {
      setShowCriticalErrorFlash(true);
      
      // Remove animations after duration
      setTimeout(() => {
        setShowCriticalErrorFlash(false);
      }, 1000);
    }
  };
  
  // Handle regular audit answer selection with deselect capability
  const handleAuditAnswerClick = (answerKey: string, value: boolean) => {
    // If clicking the same value, deselect it
    if (auditAnswers[answerKey] === value) {
      const newAnswers = {...auditAnswers};
      delete newAnswers[answerKey];
      setAuditAnswers(newAnswers);
      return;
    }
    
    setAuditAnswers({...auditAnswers, [answerKey]: value});
  };
  
  // Load hardcoded audit answers for completed audits
  const loadCompletedAuditAnswers = (agentToUpdate?: any) => {
    if (agentToUpdate && agentToUpdate.interactionId && completedAuditData[agentToUpdate.interactionId]) {
      const auditData = completedAuditData[agentToUpdate.interactionId];
      
      // Set the hardcoded answers
      setAuditAnswers({...auditData.answers});
      
      // Set critical errors if this audit has critical fail
      if (auditData.criticalFail) {
        setCriticalErrors({
          'main_1': !auditData.answers.main_1,
          'main_2': !auditData.answers.main_2,
          'main_3': !auditData.answers.main_3
        });
      } else {
        setCriticalErrors({});
      }
      
      // Set the hardcoded Jibe Session
      setJibeSession(auditData.jibeSession);
      
      console.log('Loaded completed audit answers for:', agentToUpdate.interactionId);
    }
  };
  
  // Calculate points earned
  const calculatePointsEarned = () => {
    const pointsMap: Record<string, number> = {
      'main_1': 10, 'main_2': 10, 'main_3': 10,
      'willing_1': 3, 'willing_2': 6, 'willing_3': 4, 'willing_4': 6, 'willing_5': 4, 'willing_6': 3,
      'call_1': 9, 'call_2': 6, 'call_3': 7, 'call_4': 6, 'call_5': 6,
      'system_1': 10,
      'bonus_1': 10
    };
    
    let total = 0;
    Object.keys(auditAnswers).forEach(key => {
      if (auditAnswers[key] === true && pointsMap[key]) {
        total += pointsMap[key];
      }
    });
    return total;
  };
  
  // Calculate section points
  const calculateSectionPoints = (sectionKeys: string[]) => {
    const pointsMap: Record<string, number> = {
      'main_1': 10, 'main_2': 10, 'main_3': 10,
      'willing_1': 3, 'willing_2': 6, 'willing_3': 4, 'willing_4': 6, 'willing_5': 4, 'willing_6': 3,
      'call_1': 9, 'call_2': 6, 'call_3': 7, 'call_4': 6, 'call_5': 6,
      'system_1': 10,
      'bonus_1': 10
    };
    
    let earned = 0;
    sectionKeys.forEach(key => {
      if (auditAnswers[key] === true && pointsMap[key]) {
        earned += pointsMap[key];
      }
    });
    return earned;
  };
  
  // Check if any critical error is checked
  const hasCriticalError = () => {
    return Object.values(criticalErrors).some(error => error === true);
  };
  
  // Generate random interaction ID
  const generateInteractionId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const length = Math.floor(Math.random() * 3) + 6; // 6-8 characters
    let id = '';
    for (let i = 0; i < length; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
  };

  // Handle audit submission
  const handleSubmitAudit = () => {
    // Calculate QA Score
    const pointsEarned = calculatePointsEarned();
    const qaScore = Math.round((pointsEarned / 110) * 100);
    
    // Generate and store interaction ID when opening coaching form
    setCoachingFormInteractionId(generateInteractionId());
    setCoachingFormQaScore(`${qaScore}%`);
    // Open the coaching form modal
    setShowCoachingForm(true);
  };
  
  // Handle actual audit submission (old function)
  const handleActualAuditSubmission = () => {
    if (!currentAuditAgent) return;
    
    // Generate interaction ID
    const interactionId = generateInteractionId();
    
    // Calculate QA Score
    const pointsEarned = calculatePointsEarned();
    const qaScore = Math.round((pointsEarned / 110) * 100);
    console.log('Points earned:', pointsEarned, 'QA Score:', qaScore + '%');
    
    // Get current date/time
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const when = `${month}/${day} ${hours}:${minutes}`;
    
    // Create new audit entry
    const newAudit = {
      interactionId: interactionId,
      when: when,
      reason: currentAuditAgent.reason,
      agent: currentAuditAgent.agent,
      pickChoice: 'Followed Suggestion', // Default to Followed Suggestion
      qaScore: `${qaScore}%`,
      aht: currentAuditAgent.aht,
      csat: currentAuditAgent.csat,
      resolution: currentAuditAgent.resolution
    };
    
    // Save audit form data
    const auditFormData = {
      answers: { ...auditAnswers },
      jibeSession: jibeSession
    };
    
    // Add to beginning of recently audited agents
    setRecentlyAuditedAgents(prev => [newAudit, ...prev]);
    
    // Save audit data for viewing later
    setCompletedAuditData(prev => ({
      ...prev,
      [interactionId]: auditFormData
    }));
    
    console.log('Audit submitted:', newAudit);
    console.log('Audit form data saved:', auditFormData);
    
    // Move to next suggested agent (same as Skip button)
    setSuggestedPickIndex((prev) => (prev + 1) % suggestedAgents.length);
    
    // Close modal and reset form
    resetAuditForm();
    setIsViewingCompletedAudit(false);
    setShowQAAuditModal(false);
  };
  
  // Handle coaching form submission
  const handleCoachingFormSubmit = () => {
    // Submit the coaching form with notes
    console.log('Coaching form submitted with notes:', coachingFormNotes);
    
    // Add to completed coaching forms
    const completedEntry = {
      agent: currentAuditAgent?.agent || 'Samantha Goodson',
      supervisor: currentAuditAgent?.supervisor || 'Ali Said',
      reasonForContact: currentAuditAgent?.reasonForContact || 'Billing',
      dateOfCall: currentAuditAgent?.dateOfCall || new Date().toLocaleString(),
      aht: currentAuditAgent?.ait || '24:12',
      interactionId: coachingFormInteractionId,
      channel: currentAuditAgent?.channel || 'Phone',
      nps: currentAuditAgent?.rfcNps || 22,
      qaScore: coachingFormQaScore,
      coachingNotes: coachingFormNotes,
      coached: new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' }) + ' ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      auditForm: selectedJibeIQAuditForm,
      auditAnswers: { ...auditAnswers }
    };
    
    setCompletedCoachingForms(prev => [completedEntry, ...prev]);
    
    // Close coaching form
    setShowCoachingForm(false);
    setCoachingFormNotes('');
    setCoachingFormInteractionId('');
    setCoachingFormQaScore('');
    
    // Now complete the actual audit submission
    handleActualAuditSubmission();
  };
  
  // Check if all required fields are filled for audit form
  const isAuditFormComplete = () => {
    // All question keys that need answers
    const requiredQuestions = [
      'main_1', 'main_2', 'main_3',
      'willing_1', 'willing_2', 'willing_3', 'willing_4', 'willing_5', 'willing_6',
      'call_1', 'call_2', 'call_3', 'call_4', 'call_5',
      'system_1',
      'bonus_1'
    ];
    
    // Check all questions have been answered
    const allQuestionsAnswered = requiredQuestions.every(key => auditAnswers[key] !== undefined && auditAnswers[key] !== null);
    
    // Check jibe session is selected
    const jibeSessionSelected = jibeSession !== null;
    
    // Check sub-category is selected
    const subCategorySelected = selectedSubCategory !== null;
    
    return allQuestionsAnswered && jibeSessionSelected && subCategorySelected;
  };
  
  // Reset audit form
  const resetAuditForm = () => {
    setAuditAnswers({});
    setCriticalErrors({});
    setJibeSession(null);
    setSelectedSubCategory(null);
    setSelectedAuditForm('');
  };
  
  // Convert NPS score to category label
  const getNPSCategoryLabel = (npsValue: number): string => {
    if (npsValue >= 0 && npsValue <= 6) return 'Detractor';
    if (npsValue >= 7 && npsValue <= 8) return 'Passive';
    if (npsValue >= 9 && npsValue <= 10) return 'Promoter';
    // For aggregate scores (higher numbers), map to categories based on ranges
    if (npsValue < 30) return 'Detractor';
    if (npsValue < 50) return 'Passive';
    return 'Promoter';
  };
  
  // Metrics state
  const [metrics, setMetrics] = useState({
    customerNPS: { overall: 67, jibed: 78, unJibed: 55 },
    jibedStatus: { percent: 80, agents: 100, jibed: 80 },
    surveyParticipation: { overall: 99, interactions: 10092, predictions: 10013 },
    npsAccuracy: { percent: 79, responses: 1303, match: 1029 },
    customerResolution: { overall: 92, jibed: 94, unJibed: 89 },
    resolutionAccuracy: { percent: 85, responses: 1303, match: 1107 },
    customerCSAT: { overall: 83, jibed: 89, unJibed: 77 },
    csatAccuracy: { percent: 81, responses: 1303, match: 1055 }
  });
  
  // JibeIQ metrics state
  const [jibeIQMetrics, setJibeIQMetrics] = useState({
    yourPicks: 78,
    qaProductivity: { completed: 125, goal: 250 },
    averageQAScore: 84
  });
  
  const [jibeIQChartData, setJibeIQChartData] = useState<Array<{date: string, scores: number, productivity: number}>>([]);
  
  const [insightsText, setInsightsText] = useState({
    topPerforming: 'In terms of NPS, Team Cristiano Ronaldo (NPS 82.35) leads all teams with exceptional customer satisfaction, followed by Team Usain Bolt (NPS 70) and Team Lionel Messi (NPS 68.12).',
    topAHT: 'Average Handle Time (AHT): Team Usain Bolt (04:02) demonstrates the most efficient call handling, followed by Team Lionel Messi and Team Tom Brady (both 04:37).',
    topAccuracy: 'Jibe Accuracy: Team Tom Brady (74.51%) shows the highest predictive accuracy, followed by Team Usain Bolt (69.05%) and Team Cristiano Ronaldo (63.64%).',
    excellence: 'Team Usain Bolt achieves excellence across all metrics - combining the best AHT with second-highest NPS and strong accuracy, making it the most well-rounded performing team.',
    underNPS: 'Team LeBron James has the lowest NPS (40.63) despite handling the highest interaction volume (2,295), indicating significant customer satisfaction issues that need immediate attention.',
    underAccuracy: 'Team Simone Biles shows the lowest Jibe Accuracy (45.45%) with 41 surveys, suggesting difficulty in predicting customer sentiment accurately.',
    underAHT: 'Team Cristiano Ronaldo, while achieving the highest NPS, has the longest AHT (06:07), indicating potential for efficiency improvements without sacrificing quality.',
    rec1: 'Focus coaching resources on Team LeBron James to improve their NPS score - with their high volume, even small improvements will have significant impact.',
    rec2: 'Share best practices from Team Usain Bolt across all teams to improve efficiency and customer satisfaction simultaneously.',
    rec3: 'Investigate Team Tom Brady\'s high accuracy methods to help Team Simone Biles improve their predictive capabilities.'
  });

  const [chartData, setChartData] = useState([
    { date: '12/01', score: 65, count: 18 },
    { date: '12/02', score: 67, count: 20 },
    { date: '12/03', score: 70, count: 22 },
    { date: '12/04', score: 68, count: 19 },
    { date: '12/05', score: 72, count: 23 },
    { date: '12/06', score: 69, count: 21 },
    { date: '12/07', score: 71, count: 22 },
    { date: '12/08', score: 68, count: 20 },
    { date: '12/09', score: 72, count: 21 },
    { date: '12/10', score: 75, count: 24 },
    { date: '12/11', score: 65, count: 23 },
    { date: '12/12', score: 70, count: 25 },
    { date: '12/13', score: 58, count: 22 },
    { date: '12/14', score: 52, count: 19 },
    { date: '12/15', score: 62, count: 20 },
    { date: '12/16', score: 68, count: 22 },
    { date: '12/17', score: 71, count: 23 },
    { date: '12/18', score: 74, count: 25 },
    { date: '12/19', score: 67, count: 22 },
    { date: '12/20', score: 63, count: 21 },
    { date: '12/21', score: 78, count: 20 },
    { date: '12/22', score: 82, count: 18 },
    { date: '12/23', score: 73, count: 23 },
    { date: '12/24', score: 55, count: 24 },
    { date: '12/25', score: 48, count: 21 },
    { date: '12/26', score: 66, count: 22 },
    { date: '12/27', score: 72, count: 20 },
    { date: '12/28', score: 70, count: 21 },
    { date: '12/29', score: 77, count: 25 },
    { date: '12/30', score: 81, count: 26 },
    { date: '12/31', score: 76, count: 23 },
  ]);

  const [resolutionData, setResolutionData] = useState([
    { date: '12/01', score: 60, count: 19 },
    { date: '12/02', score: 62, count: 21 },
    { date: '12/03', score: 63, count: 23 },
    { date: '12/04', score: 64, count: 20 },
    { date: '12/05', score: 66, count: 24 },
    { date: '12/06', score: 65, count: 22 },
    { date: '12/07', score: 68, count: 23 },
    { date: '12/08', score: 67, count: 21 },
    { date: '12/09', score: 69, count: 22 },
    { date: '12/10', score: 71, count: 25 },
    { date: '12/11', score: 70, count: 24 },
    { date: '12/12', score: 72, count: 26 },
    { date: '12/13', score: 73, count: 23 },
    { date: '12/14', score: 72, count: 20 },
    { date: '12/15', score: 74, count: 21 },
    { date: '12/16', score: 75, count: 23 },
    { date: '12/17', score: 76, count: 24 },
    { date: '12/18', score: 78, count: 26 },
    { date: '12/19', score: 77, count: 23 },
    { date: '12/20', score: 79, count: 22 },
    { date: '12/21', score: 80, count: 21 },
    { date: '12/22', score: 82, count: 19 },
    { date: '12/23', score: 83, count: 24 },
    { date: '12/24', score: 84, count: 25 },
    { date: '12/25', score: 83, count: 22 },
    { date: '12/26', score: 85, count: 23 },
    { date: '12/27', score: 86, count: 21 },
    { date: '12/28', score: 87, count: 22 },
    { date: '12/29', score: 88, count: 26 },
    { date: '12/30', score: 90, count: 27 },
    { date: '12/31', score: 89, count: 24 },
  ]);

  const allSupervisorNames = ['Sara Ali', 'Ali Said', 'Hassan Ahmed', 'Maya Samir', 'Karim Adel', 'Nadia Fathi', 'Tarek Nabil', 'Lina Yasin', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas', 'Ibrahim Saleh', 'Maryam Rashid', 'Khalid Zahra', 'Samira Noor', 'Rashid Majid', 'Layla Aziz', 'Hamza Bakr', 'Asma Qasim', 'Tariq Farah', 'Huda Jamil'];
  const supervisorNames = currentView === 'manager' ? ['Sara Ali', 'Nadia Fathi', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas'] : allSupervisorNames;
  
  // NPS Impact state
  const [npsImpact, setNpsImpact] = useState({
    negative: [
      { label: 'Equipment issues', value: -5.1 },
      { label: 'No Connectivity', value: -2.6 },
      { label: 'Slow Speeds', value: -1.9 }
    ],
    positive: [
      { label: 'First Call Resolution', value: 0.79 },
      { label: 'Billing - Resolved Quickly', value: 1.09 },
      { label: 'Install - Successful', value: 1.18 }
    ]
  });
  
  const agentsData = [
    { name: 'juan.dela.cruz', team: 'Ali Said', volume: 295, surveys: 30, nps: 78, status: 'Jibed', aht: '04:52', participation: 100, accuracy: '82.5', sessions: 1 },
    { name: 'maria.santos', team: 'Sara Ali', volume: 315, surveys: 32, nps: 86, status: 'Jibed', aht: '04:22', participation: 100, accuracy: '92.3', sessions: 2 },
    { name: 'jose.ramirez', team: 'Hassan Ahmed', volume: 305, surveys: 31, nps: 72, status: 'Un-Jibed', aht: '06:30', participation: 98, accuracy: '68.4', sessions: 3 },
    { name: 'ana.lopez', team: 'Maya Samir', volume: 290, surveys: 29, nps: 79, status: 'Jibed', aht: '04:48', participation: 100, accuracy: '84.1', sessions: 1 },
    { name: 'miguel.reyes', team: 'Karim Adel', volume: 300, surveys: 30, nps: 65, status: 'Un-Jibed', aht: '07:12', participation: 96, accuracy: '61.2', sessions: 5 },
    { name: 'carla.mendoza', team: 'Nadia Fathi', volume: 295, surveys: 30, nps: 76, status: 'Jibed', aht: '04:35', participation: 100, accuracy: '77.6', sessions: 2 },
    { name: 'daniel.cruz', team: 'Tarek Nabil', volume: 305, surveys: 31, nps: 68, status: 'Un-Jibed', aht: '06:55', participation: 97, accuracy: '64.8', sessions: 4 },
    { name: 'patricia.flores', team: 'Lina Yasin', volume: 300, surveys: 30, nps: 80, status: 'Jibed', aht: '04:18', participation: 100, accuracy: '85.2', sessions: 0 },
    { name: 'roberto.garcia', team: 'Ali Said', volume: 285, surveys: 29, nps: 62, status: 'Un-Jibed', aht: '07:20', participation: 94, accuracy: '55.6', sessions: 6 },
    { name: 'liza.bautista', team: 'Sara Ali', volume: 318, surveys: 32, nps: 61, status: 'Un-Jibed', aht: '05:15', participation: 100, accuracy: '73.0', sessions: 2 },
    { name: 'antonio.villanueva', team: 'Hassan Ahmed', volume: 310, surveys: 31, nps: 75, status: 'Jibed', aht: '04:40', participation: 100, accuracy: '76.7', sessions: 2 },
    { name: 'sofia.navarro', team: 'Maya Samir', volume: 292, surveys: 29, nps: 77, status: 'Jibed', aht: '04:25', participation: 100, accuracy: '81.4', sessions: 1 },
    { name: 'ramon.castillo', team: 'Karim Adel', volume: 298, surveys: 30, nps: 70, status: 'Un-Jibed', aht: '06:45', participation: 97, accuracy: '66.5', sessions: 4 },
    { name: 'erika.valdez', team: 'Nadia Fathi', volume: 303, surveys: 30, nps: 78, status: 'Jibed', aht: '04:28', participation: 100, accuracy: '79.9', sessions: 1 },
    { name: 'mark.aquino', team: 'Tarek Nabil', volume: 290, surveys: 29, nps: 66, status: 'Un-Jibed', aht: '07:30', participation: 95, accuracy: '60.3', sessions: 5 },
    { name: 'jasmine.rojas', team: 'Lina Yasin', volume: 297, surveys: 30, nps: 79, status: 'Jibed', aht: '04:08', participation: 100, accuracy: '83.7', sessions: 1 },
    { name: 'luis.ortega', team: 'Ali Said', volume: 305, surveys: 31, nps: 71, status: 'Un-Jibed', aht: '06:45', participation: 96, accuracy: '69.2', sessions: 3 },
    { name: 'michelle.panganiban', team: 'Sara Ali', volume: 313, surveys: 31, nps: 88, status: 'Jibed', aht: '04:15', participation: 100, accuracy: '91.4', sessions: 3 },
    { name: 'eduardo.macapagal', team: 'Hassan Ahmed', volume: 295, surveys: 30, nps: 69, status: 'Un-Jibed', aht: '07:18', participation: 95, accuracy: '63.8', sessions: 4 },
    { name: 'nina.tolentino', team: 'Maya Samir', volume: 298, surveys: 30, nps: 76, status: 'Jibed', aht: '04:20', participation: 100, accuracy: '80.5', sessions: 1 },
    { name: 'paolo.hernandez', team: 'Karim Adel', volume: 302, surveys: 30, nps: 73, status: 'Jibed', aht: '04:55', participation: 100, accuracy: '75.1', sessions: 2 },
    { name: 'kristine.abad', team: 'Nadia Fathi', volume: 308, surveys: 31, nps: 77, status: 'Jibed', aht: '04:38', participation: 100, accuracy: '78.7', sessions: 1 },
    { name: 'victor.morales', team: 'Tarek Nabil', volume: 293, surveys: 29, nps: 70, status: 'Un-Jibed', aht: '06:50', participation: 97, accuracy: '67.4', sessions: 3 },
    { name: 'angelica.fajardo', team: 'Lina Yasin', volume: 300, surveys: 30, nps: 78, status: 'Jibed', aht: '04:42', participation: 100, accuracy: '82.3', sessions: 1 },
    { name: 'francis.domingo', team: 'Ali Said', volume: 310, surveys: 31, nps: 74, status: 'Jibed', aht: '04:32', participation: 100, accuracy: '79.9', sessions: 2 },
    { name: 'rowena.alonzo', team: 'Sara Ali', volume: 316, surveys: 32, nps: 82, status: 'Jibed', aht: '04:35', participation: 100, accuracy: '90.2', sessions: 2 },
    { name: 'ryan.pascual', team: 'Hassan Ahmed', volume: 288, surveys: 29, nps: 67, status: 'Un-Jibed', aht: '07:45', participation: 94, accuracy: '62.7', sessions: 5 },
    { name: 'katrina.lim', team: 'Maya Samir', volume: 295, surveys: 30, nps: 80, status: 'Jibed', aht: '03:42', participation: 100, accuracy: '85.8', sessions: 0 },
    { name: 'noel.salazar', team: 'Karim Adel', volume: 306, surveys: 31, nps: 74, status: 'Jibed', aht: '04:35', participation: 100, accuracy: '76.3', sessions: 2 },
    { name: 'bianca.chua', team: 'Nadia Fathi', volume: 297, surveys: 30, nps: 79, status: 'Jibed', aht: '04:15', participation: 100, accuracy: '80.1', sessions: 1 },
    { name: 'jerome.evangelista', team: 'Tarek Nabil', volume: 308, surveys: 31, nps: 69, status: 'Un-Jibed', aht: '06:58', participation: 96, accuracy: '65.5', sessions: 4 },
    { name: 'maricel.de.guzman', team: 'Lina Yasin', volume: 302, surveys: 30, nps: 80, status: 'Jibed', aht: '04:38', participation: 100, accuracy: '84.6', sessions: 1 },
    { name: 'alvin.manalo', team: 'Ali Said', volume: 298, surveys: 30, nps: 77, status: 'Jibed', aht: '04:55', participation: 100, accuracy: '81.2', sessions: 1 },
    { name: 'rochelle.espinoza', team: 'Sara Ali', volume: 320, surveys: 32, nps: 87, status: 'Jibed', aht: '04:12', participation: 100, accuracy: '93.1', sessions: 1 },
    { name: 'carlo.ibarra', team: 'Hassan Ahmed', volume: 292, surveys: 29, nps: 72, status: 'Un-Jibed', aht: '06:45', participation: 97, accuracy: '69.4', sessions: 3 },
    { name: 'denise.uy', team: 'Maya Samir', volume: 300, surveys: 30, nps: 79, status: 'Jibed', aht: '04:08', participation: 100, accuracy: '83.1', sessions: 1 },
    { name: 'patrick.soriano', team: 'Karim Adel', volume: 295, surveys: 30, nps: 75, status: 'Jibed', aht: '04:48', participation: 100, accuracy: '77.8', sessions: 2 },
    { name: 'may.ann.corpuz', team: 'Nadia Fathi', volume: 305, surveys: 31, nps: 78, status: 'Jibed', aht: '04:25', participation: 100, accuracy: '80.3', sessions: 1 },
    { name: 'jeffrey.monteverde', team: 'Tarek Nabil', volume: 310, surveys: 31, nps: 68, status: 'Un-Jibed', aht: '07:22', participation: 95, accuracy: '63.9', sessions: 5 },
    { name: 'hannah.co', team: 'Lina Yasin', volume: 298, surveys: 30, nps: 80, status: 'Jibed', aht: '04:28', participation: 100, accuracy: '85.5', sessions: 0 },
    { name: 'benigno.lacson', team: 'Ali Said', volume: 307, surveys: 31, nps: 76, status: 'Jibed', aht: '04:22', participation: 100, accuracy: '78.6', sessions: 2 },
    { name: 'clarissa.go', team: 'Sara Ali', volume: 312, surveys: 31, nps: 85, status: 'Jibed', aht: '04:20', participation: 100, accuracy: '91.7', sessions: 2 },
    { name: 'renato.fabella', team: 'Hassan Ahmed', volume: 303, surveys: 30, nps: 73, status: 'Jibed', aht: '04:38', participation: 100, accuracy: '75.1', sessions: 2 },
    { name: 'joanna.tan', team: 'Maya Samir', volume: 293, surveys: 29, nps: 78, status: 'Jibed', aht: '04:18', participation: 100, accuracy: '82.2', sessions: 1 },
    { name: 'kenneth.maliksi', team: 'Karim Adel', volume: 301, surveys: 30, nps: 76, status: 'Jibed', aht: '04:38', participation: 100, accuracy: '78.5', sessions: 2 },
    { name: 'sheryl.andrada', team: 'Nadia Fathi', volume: 296, surveys: 30, nps: 77, status: 'Jibed', aht: '04:32', participation: 100, accuracy: '79.4', sessions: 1 },
    { name: 'oscar.esguerra', team: 'Tarek Nabil', volume: 290, surveys: 29, nps: 67, status: 'Un-Jibed', aht: '07:28', participation: 94, accuracy: '61.6', sessions: 5 },
    { name: 'pauline.sy', team: 'Lina Yasin', volume: 304, surveys: 30, nps: 79, status: 'Jibed', aht: '04:38', participation: 100, accuracy: '84.8', sessions: 1 },
    { name: 'adrian.yap', team: 'Ali Said', volume: 308, surveys: 31, nps: 73, status: 'Un-Jibed', aht: '06:18', participation: 97, accuracy: '71.7', sessions: 3 },
    { name: 'cynthia.beltran', team: 'Sara Ali', volume: 318, surveys: 32, nps: 83, status: 'Jibed', aht: '04:42', participation: 100, accuracy: '90.8', sessions: 3 },
    { name: 'ferdinand.del.rosario', team: 'Hassan Ahmed', volume: 294, surveys: 29, nps: 71, status: 'Un-Jibed', aht: '06:42', participation: 96, accuracy: '68.2', sessions: 4 },
    { name: 'tricia.pineda', team: 'Maya Samir', volume: 289, surveys: 29, nps: 80, status: 'Jibed', aht: '03:55', participation: 100, accuracy: '85.4', sessions: 0 },
    { name: 'allan.jimenez', team: 'Karim Adel', volume: 299, surveys: 30, nps: 75, status: 'Jibed', aht: '04:52', participation: 100, accuracy: '76.1', sessions: 2 },
    { name: 'rosemarie.quinto', team: 'Nadia Fathi', volume: 302, surveys: 30, nps: 78, status: 'Jibed', aht: '04:35', participation: 100, accuracy: '81.8', sessions: 1 },
    { name: 'marvin.alcantara', team: 'Tarek Nabil', volume: 307, surveys: 31, nps: 70, status: 'Un-Jibed', aht: '07:18', participation: 95, accuracy: '66.3', sessions: 4 },
    { name: 'ivy.angeles', team: 'Lina Yasin', volume: 298, surveys: 30, nps: 80, status: 'Jibed', aht: '04:35', participation: 100, accuracy: '86.7', sessions: 0 },
    { name: 'leo.caballero', team: 'Ali Said', volume: 311, surveys: 31, nps: 76, status: 'Jibed', aht: '04:48', participation: 100, accuracy: '79.9', sessions: 1 },
    { name: 'mylene.roxas', team: 'Sara Ali', volume: 314, surveys: 31, nps: 86, status: 'Jibed', aht: '04:32', participation: 100, accuracy: '92.5', sessions: 1 },
    { name: 'gilbert.madarang', team: 'Hassan Ahmed', volume: 296, surveys: 30, nps: 72, status: 'Jibed', aht: '04:45', participation: 100, accuracy: '75.8', sessions: 2 },
    { name: 'aileen.tiongson', team: 'Maya Samir', volume: 291, surveys: 29, nps: 78, status: 'Jibed', aht: '04:15', participation: 100, accuracy: '82.5', sessions: 1 },
    { name: 'armando.de.la.peña', team: 'Karim Adel', volume: 304, surveys: 30, nps: 76, status: 'Jibed', aht: '04:42', participation: 100, accuracy: '77.2', sessions: 2 },
    { name: 'faith.lumibao', team: 'Nadia Fathi', volume: 299, surveys: 30, nps: 79, status: 'Jibed', aht: '04:30', participation: 100, accuracy: '81.9', sessions: 1 },
    { name: 'bryan.carpio', team: 'Tarek Nabil', volume: 305, surveys: 31, nps: 69, status: 'Un-Jibed', aht: '07:25', participation: 96, accuracy: '64.1', sessions: 4 },
    { name: 'janine.escobar', team: 'Lina Yasin', volume: 301, surveys: 30, nps: 79, status: 'Jibed', aht: '04:18', participation: 100, accuracy: '84.1', sessions: 1 },
    { name: 'nelson.balagtas', team: 'Ali Said', volume: 309, surveys: 31, nps: 77, status: 'Jibed', aht: '04:58', participation: 100, accuracy: '80.4', sessions: 1 },
    { name: 'peachy.ong', team: 'Sara Ali', volume: 319, surveys: 32, nps: 84, status: 'Jibed', aht: '04:25', participation: 100, accuracy: '89.3', sessions: 2 },
    { name: 'roland.samar', team: 'Hassan Ahmed', volume: 297, surveys: 30, nps: 73, status: 'Un-Jibed', aht: '06:45', participation: 97, accuracy: '70.6', sessions: 3 },
    { name: 'kristel.cunanan', team: 'Maya Samir', volume: 292, surveys: 29, nps: 80, status: 'Jibed', aht: '04:00', participation: 100, accuracy: '86.8', sessions: 0 },
    { name: 'dominic.estrella', team: 'Karim Adel', volume: 303, surveys: 30, nps: 75, status: 'Jibed', aht: '04:56', participation: 100, accuracy: '76.8', sessions: 2 },
    { name: 'valerie.legaspi', team: 'Nadia Fathi', volume: 298, surveys: 30, nps: 78, status: 'Jibed', aht: '04:25', participation: 100, accuracy: '81.5', sessions: 1 },
    { name: 'enrique.san.pedro', team: 'Tarek Nabil', volume: 308, surveys: 31, nps: 70, status: 'Un-Jibed', aht: '07:20', participation: 94, accuracy: '66.7', sessions: 4 },
    { name: 'melissa.borja', team: 'Lina Yasin', volume: 300, surveys: 30, nps: 79, status: 'Jibed', aht: '04:32', participation: 100, accuracy: '83.2', sessions: 1 },
    { name: 'alfred.dizon', team: 'Ali Said', volume: 306, surveys: 31, nps: 76, status: 'Jibed', aht: '04:42', participation: 100, accuracy: '80.3', sessions: 1 },
    { name: 'kayla.medrano', team: 'Sara Ali', volume: 315, surveys: 32, nps: 88, status: 'Jibed', aht: '04:08', participation: 100, accuracy: '94.2', sessions: 3 },
    { name: 'ruben.hilario', team: 'Hassan Ahmed', volume: 299, surveys: 30, nps: 72, status: 'Jibed', aht: '04:50', participation: 100, accuracy: '75.1', sessions: 2 },
    { name: 'cherry.mae.yumul', team: 'Maya Samir', volume: 290, surveys: 29, nps: 79, status: 'Jibed', aht: '04:08', participation: 100, accuracy: '84.7', sessions: 1 },
    { name: 'timothy.villamor', team: 'Karim Adel', volume: 302, surveys: 30, nps: 76, status: 'Jibed', aht: '04:40', participation: 100, accuracy: '78.5', sessions: 2 },
    { name: 'phoebe.katigbak', team: 'Nadia Fathi', volume: 303, surveys: 30, nps: 79, status: 'Jibed', aht: '04:32', participation: 100, accuracy: '82.6', sessions: 1 },
    { name: 'arnel.bayani', team: 'Tarek Nabil', volume: 309, surveys: 31, nps: 69, status: 'Un-Jibed', aht: '07:30', participation: 95, accuracy: '64.4', sessions: 4 },
    { name: 'louisa.montemayor', team: 'Lina Yasin', volume: 305, surveys: 31, nps: 80, status: 'Jibed', aht: '04:28', participation: 100, accuracy: '85.8', sessions: 0 },
    { name: 'cesar.malabanan', team: 'Ali Said', volume: 312, surveys: 31, nps: 77, status: 'Jibed', aht: '04:52', participation: 100, accuracy: '80.2', sessions: 1 },
    { name: 'rica.araneta', team: 'Sara Ali', volume: 313, surveys: 31, nps: 81, status: 'Jibed', aht: '04:48', participation: 100, accuracy: '88.6', sessions: 2 },
    { name: 'joel.natividad', team: 'Hassan Ahmed', volume: 302, surveys: 30, nps: 71, status: 'Un-Jibed', aht: '06:48', participation: 97, accuracy: '68.8', sessions: 3 },
    { name: 'bernadette.lacuesta', team: 'Maya Samir', volume: 288, surveys: 29, nps: 80, status: 'Jibed', aht: '03:52', participation: 100, accuracy: '86.5', sessions: 0 },
    { name: 'ivan.pagdanganan', team: 'Karim Adel', volume: 300, surveys: 30, nps: 75, status: 'Jibed', aht: '04:50', participation: 100, accuracy: '75.2', sessions: 2 },
    { name: 'tessa.marasigan', team: 'Nadia Fathi', volume: 296, surveys: 30, nps: 79, status: 'Jibed', aht: '04:22', participation: 100, accuracy: '82.9', sessions: 1 },
    { name: 'sonny.magbanua', team: 'Tarek Nabil', volume: 310, surveys: 31, nps: 70, status: 'Un-Jibed', aht: '07:22', participation: 96, accuracy: '66.1', sessions: 4 },
    { name: 'camille.recto', team: 'Lina Yasin', volume: 303, surveys: 30, nps: 79, status: 'Jibed', aht: '04:42', participation: 100, accuracy: '84.9', sessions: 1 },
    { name: 'oscar.pilapil', team: 'Ali Said', volume: 307, surveys: 31, nps: 76, status: 'Jibed', aht: '04:48', participation: 100, accuracy: '79.6', sessions: 2 },
    { name: 'joy.ann.banzon', team: 'Sara Ali', volume: 317, surveys: 32, nps: 87, status: 'Jibed', aht: '04:18', participation: 100, accuracy: '92.9', sessions: 1 },
    { name: 'rodrigo.magsaysay', team: 'Hassan Ahmed', volume: 295, surveys: 30, nps: 72, status: 'Jibed', aht: '04:42', participation: 100, accuracy: '75.5', sessions: 2 },
    { name: 'sheena.gatchalian', team: 'Maya Samir', volume: 294, surveys: 29, nps: 79, status: 'Jibed', aht: '04:12', participation: 100, accuracy: '83.2', sessions: 1 },
    { name: 'wilfredo.cordero', team: 'Karim Adel', volume: 301, surveys: 30, nps: 76, status: 'Jibed', aht: '04:44', participation: 100, accuracy: '78.8', sessions: 2 },
    { name: 'abby.ladrido', team: 'Nadia Fathi', volume: 304, surveys: 30, nps: 79, status: 'Jibed', aht: '04:34', participation: 100, accuracy: '82.2', sessions: 1 },
    { name: 'stefan.vergara', team: 'Tarek Nabil', volume: 306, surveys: 31, nps: 68, status: 'Un-Jibed', aht: '07:26', participation: 94, accuracy: '62.7', sessions: 5 },
    { name: 'danica.laurel', team: 'Lina Yasin', volume: 302, surveys: 30, nps: 80, status: 'Jibed', aht: '04:38', participation: 100, accuracy: '86.1', sessions: 0 },
    { name: 'reynaldo.dimaculangan', team: 'Ali Said', volume: 311, surveys: 31, nps: 77, status: 'Jibed', aht: '04:55', participation: 100, accuracy: '79.9', sessions: 2 },
    { name: 'patrice.yulo', team: 'Sara Ali', volume: 314, surveys: 31, nps: 85, status: 'Jibed', aht: '04:28', participation: 100, accuracy: '91.1', sessions: 3 },
    { name: 'christopher.caluag', team: 'Hassan Ahmed', volume: 301, surveys: 30, nps: 73, status: 'Jibed', aht: '04:44', participation: 100, accuracy: '75.9', sessions: 2 },
    { name: 'monique.baltazar', team: 'Maya Samir', volume: 297, surveys: 30, nps: 80, status: 'Jibed', aht: '03:56', participation: 100, accuracy: '86.3', sessions: 0 },
    // Omar Hassan's team (10 agents) - WORST PERFORMING TEAM
    { name: 'angelo.matias', team: 'Omar Hassan', volume: 298, surveys: 30, nps: 52, status: 'Un-Jibed', aht: '08:42', participation: 65, accuracy: '48.4', sessions: 0 },
    { name: 'gina.posadas', team: 'Omar Hassan', volume: 305, surveys: 31, nps: 48, status: 'Un-Jibed', aht: '09:18', participation: 62, accuracy: '42.7', sessions: 1 },
    { name: 'ronnie.magno', team: 'Omar Hassan', volume: 293, surveys: 29, nps: 28, status: 'Un-Jibed', aht: '17:12', participation: 59, accuracy: '35.2', sessions: 0 },
    { name: 'jackie.arellano', team: 'Omar Hassan', volume: 301, surveys: 30, nps: 50, status: 'Un-Jibed', aht: '08:55', participation: 64, accuracy: '46.2', sessions: 1 },
    { name: 'emilio.sevilla', team: 'Omar Hassan', volume: 296, surveys: 30, nps: 53, status: 'Un-Jibed', aht: '08:38', participation: 66, accuracy: '50.5', sessions: 0 },
    { name: 'cecilia.delos.santos', team: 'Omar Hassan', volume: 308, surveys: 31, nps: 49, status: 'Un-Jibed', aht: '09:25', participation: 63, accuracy: '44.8', sessions: 1 },
    { name: 'dennis.cayetano', team: 'Omar Hassan', volume: 294, surveys: 29, nps: 56, status: 'Jibed', aht: '13:15', participation: 68, accuracy: '78', sessions: 0 },
    { name: 'grace.tuazon', team: 'Omar Hassan', volume: 303, surveys: 30, nps: 51, status: 'Un-Jibed', aht: '08:52', participation: 65, accuracy: '47.4', sessions: 1 },
    { name: 'edgar.gonzaga', team: 'Omar Hassan', volume: 290, surveys: 29, nps: 58, status: 'Jibed', aht: '12:58', participation: 69, accuracy: '81', sessions: 0 },
    { name: 'marites.alcala', team: 'Omar Hassan', volume: 307, surveys: 31, nps: 47, status: 'Un-Jibed', aht: '09:35', participation: 61, accuracy: '41.3', sessions: 1 },
    // Zainab Khalil's team (10 agents)
    { name: 'ramon.ocampo', team: 'Zainab Khalil', volume: 297, surveys: 30, nps: 77, status: 'Jibed', aht: '04:48', participation: 67, accuracy: '79.8', sessions: 2 },
    { name: 'josie.villarin', team: 'Zainab Khalil', volume: 306, surveys: 31, nps: 70, status: 'Jibed', aht: '11:52', participation: 65, accuracy: '75.5', sessions: 4 },
    { name: 'danilo.padilla', team: 'Zainab Khalil', volume: 292, surveys: 29, nps: 79, status: 'Jibed', aht: '04:42', participation: 67, accuracy: '84.6', sessions: 1 },
    { name: 'elvira.cortez', team: 'Zainab Khalil', volume: 302, surveys: 30, nps: 75, status: 'Jibed', aht: '05:30', participation: 67, accuracy: '77.1', sessions: 2 },
    { name: 'nestor.briones', team: 'Zainab Khalil', volume: 295, surveys: 30, nps: 78, status: 'Jibed', aht: '04:35', participation: 67, accuracy: '81.7', sessions: 1 },
    { name: 'teresita.marquez', team: 'Zainab Khalil', volume: 310, surveys: 31, nps: 72, status: 'Jibed', aht: '12:02', participation: 63, accuracy: '75.9', sessions: 4 },
    { name: 'salvador.velasco', team: 'Zainab Khalil', volume: 294, surveys: 29, nps: 79, status: 'Jibed', aht: '04:28', participation: 67, accuracy: '83.3', sessions: 1 },
    { name: 'linda.buenaventura', team: 'Zainab Khalil', volume: 304, surveys: 30, nps: 76, status: 'Jibed', aht: '04:45', participation: 67, accuracy: '78.6', sessions: 2 },
    { name: 'alfredo.galang', team: 'Zainab Khalil', volume: 291, surveys: 29, nps: 80, status: 'Jibed', aht: '04:38', participation: 67, accuracy: '85.4', sessions: 0 },
    { name: 'lourdes.samson', team: 'Zainab Khalil', volume: 308, surveys: 31, nps: 73, status: 'Jibed', aht: '11:58', participation: 64, accuracy: '76.2', sessions: 3 },
    // Amina Mansour's team (10 agents)
    { name: 'ricardo.sarmiento', team: 'Amina Mansour', volume: 299, surveys: 30, nps: 53, status: 'Jibed', aht: '04:45', participation: 93, accuracy: '79.1', sessions: 2 },
    { name: 'delia.palacio', team: 'Amina Mansour', volume: 307, surveys: 31, nps: 48, status: 'Jibed', aht: '11:50', participation: 91, accuracy: '75.4', sessions: 4 },
    { name: 'eduardo.esguerra', team: 'Amina Mansour', volume: 293, surveys: 29, nps: 55, status: 'Jibed', aht: '04:20', participation: 93, accuracy: '82.2', sessions: 1 },
    { name: 'aurora.lazaro', team: 'Amina Mansour', volume: 303, surveys: 30, nps: 52, status: 'Jibed', aht: '05:20', participation: 93, accuracy: '76.8', sessions: 2 },
    { name: 'edmundo.solis', team: 'Amina Mansour', volume: 296, surveys: 30, nps: 54, status: 'Jibed', aht: '04:55', participation: 93, accuracy: '80.5', sessions: 1 },
    { name: 'norma.valenzuela', team: 'Amina Mansour', volume: 309, surveys: 31, nps: 49, status: 'Jibed', aht: '12:08', participation: 89, accuracy: '75.7', sessions: 4 },
    { name: 'ernesto.dimaano', team: 'Amina Mansour', volume: 295, surveys: 30, nps: 56, status: 'Jibed', aht: '04:32', participation: 93, accuracy: '83.9', sessions: 1 },
    { name: 'consuelo.manalansan', team: 'Amina Mansour', volume: 305, surveys: 31, nps: 52, status: 'Jibed', aht: '04:48', participation: 93, accuracy: '77.3', sessions: 2 },
    { name: 'herminio.pagtakhan', team: 'Amina Mansour', volume: 290, surveys: 29, nps: 57, status: 'Jibed', aht: '04:45', participation: 93, accuracy: '85.8', sessions: 0 },
    { name: 'rosario.salonga', team: 'Amina Mansour', volume: 308, surveys: 31, nps: 50, status: 'Un-Jibed', aht: '07:15', participation: 90, accuracy: '71.1', sessions: 3 },
    // Yusuf Rahman's team (10 agents)
    { name: 'felipe.tolentino', team: 'Yusuf Rahman', volume: 298, surveys: 30, nps: 54, status: 'Jibed', aht: '04:50', participation: 66, accuracy: '80.3', sessions: 2 },
    { name: 'leticia.buenaflor', team: 'Yusuf Rahman', volume: 306, surveys: 31, nps: 47, status: 'Jibed', aht: '11:55', participation: 65, accuracy: '75.6', sessions: 4 },
    { name: 'gerardo.agcaoili', team: 'Yusuf Rahman', volume: 292, surveys: 29, nps: 55, status: 'Jibed', aht: '04:28', participation: 66, accuracy: '82.7', sessions: 1 },
    { name: 'carmela.dimayuga', team: 'Yusuf Rahman', volume: 303, surveys: 30, nps: 52, status: 'Jibed', aht: '05:42', participation: 66, accuracy: '77.9', sessions: 2 },
    { name: 'lorenzo.suarez', team: 'Yusuf Rahman', volume: 296, surveys: 30, nps: 55, status: 'Jibed', aht: '04:55', participation: 66, accuracy: '81.4', sessions: 1 },
    { name: 'visitacion.trinidad', team: 'Yusuf Rahman', volume: 310, surveys: 31, nps: 48, status: 'Jibed', aht: '12:12', participation: 63, accuracy: '75.2', sessions: 4 },
    { name: 'rodrigo.lanuza', team: 'Yusuf Rahman', volume: 294, surveys: 29, nps: 56, status: 'Jibed', aht: '04:35', participation: 66, accuracy: '83.6', sessions: 1 },
    { name: 'remedios.montano', team: 'Yusuf Rahman', volume: 305, surveys: 31, nps: 53, status: 'Jibed', aht: '04:50', participation: 66, accuracy: '78.5', sessions: 2 },
    { name: 'eusebio.bernardo', team: 'Yusuf Rahman', volume: 291, surveys: 29, nps: 57, status: 'Jibed', aht: '04:52', participation: 66, accuracy: '85.2', sessions: 0 },
    { name: 'corazon.paredes', team: 'Yusuf Rahman', volume: 308, surveys: 31, nps: 51, status: 'Un-Jibed', aht: '07:05', participation: 64, accuracy: '72.8', sessions: 3 },
    // Leila Abbas's team (10 agents)
    { name: 'virgilio.mercado', team: 'Leila Abbas', volume: 299, surveys: 30, nps: 77, status: 'Jibed', aht: '04:55', participation: 96, accuracy: '79.5', sessions: 2 },
    { name: 'milagros.villarosa', team: 'Leila Abbas', volume: 307, surveys: 31, nps: 72, status: 'Jibed', aht: '11:58', participation: 91, accuracy: '75.9', sessions: 3 },
    { name: 'leonilo.custodio', team: 'Leila Abbas', volume: 293, surveys: 29, nps: 79, status: 'Jibed', aht: '04:48', participation: 96, accuracy: '84.3', sessions: 1 },
    { name: 'soledad.enriquez', team: 'Leila Abbas', volume: 304, surveys: 30, nps: 76, status: 'Jibed', aht: '05:45', participation: 96, accuracy: '78.6', sessions: 2 },
    { name: 'remigio.bonifacio', team: 'Leila Abbas', volume: 296, surveys: 30, nps: 78, status: 'Jibed', aht: '04:48', participation: 96, accuracy: '82.8', sessions: 1 },
    { name: 'presentacion.guevarra', team: 'Leila Abbas', volume: 311, surveys: 31, nps: 73, status: 'Un-Jibed', aht: '07:18', participation: 92, accuracy: '70.4', sessions: 4 },
    { name: 'amadeo.victorino', team: 'Leila Abbas', volume: 295, surveys: 30, nps: 78, status: 'Jibed', aht: '04:38', participation: 96, accuracy: '82.1', sessions: 1 },
    { name: 'felicidad.medina', team: 'Leila Abbas', volume: 305, surveys: 31, nps: 75, status: 'Jibed', aht: '05:12', participation: 96, accuracy: '77.1', sessions: 2 },
    { name: 'severino.paguio', team: 'Leila Abbas', volume: 291, surveys: 29, nps: 80, status: 'Jibed', aht: '04:25', participation: 96, accuracy: '85.7', sessions: 0 },
    { name: 'esmeralda.guiao', team: 'Leila Abbas', volume: 309, surveys: 31, nps: 74, status: 'Un-Jibed', aht: '07:22', participation: 94, accuracy: '72.2', sessions: 3 },
  ];

  const handleSort = (column: string) => {
    const newDirection = sortColumn === column && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortColumn(column);
    setSortDirection(newDirection);
  };

  // Sites list
  const sites = ['Phoenix', 'Dallas', 'Austin', 'Miami', 'Denver', 'Seattle'];

  // Manager options
  const managerOptions = ['Lena Moore', 'Alex Carter', 'Maya Stone', 'Evan Cole'];
  
  // Teams data with BPO, Site, and Manager
  const teamsDataBase = [
    { name: 'Ali Said', volume: 576, surveys: 52, nps: 62.5, aht: '05:22', participation: 100, accuracy: 60.61, bpo: 'Teleperformance', site: 'Phoenix', manager: 'Lena Moore' },
    { name: 'Sara Ali', volume: 4100, surveys: 369, nps: 85.08, aht: '04:18', participation: 100, accuracy: 95, bpo: 'Teleperformance', site: 'Dallas', manager: 'Alex Carter' },
    { name: 'Hassan Ahmed', volume: 1723, surveys: 155, nps: 68.12, aht: '07:15', participation: 99, accuracy: 58.67, bpo: 'Intouch', site: 'Austin', manager: 'Maya Stone' },
    { name: 'Maya Samir', volume: 2295, surveys: 183, nps: 40.63, aht: '04:32', participation: 100, accuracy: 57.29, bpo: 'Teleperformance', site: 'Miami', manager: 'Lena Moore' },
    { name: 'Karim Adel', volume: 1275, surveys: 102, nps: 70, aht: '05:48', participation: 99, accuracy: 69.05, bpo: 'Intouch', site: 'Denver', manager: 'Evan Cole' },
    { name: 'Nadia Fathi', volume: 4050, surveys: 324, nps: 76.5, aht: '04:42', participation: 100, accuracy: 92, bpo: 'Teleperformance', site: 'Seattle', manager: 'Alex Carter' },
    { name: 'Tarek Nabil', volume: 1138, surveys: 102, nps: 62.5, aht: '08:35', participation: 99, accuracy: 45.45, bpo: 'Intouch', site: 'Phoenix', manager: 'Maya Stone' },
    { name: 'Lina Yasin', volume: 1079, surveys: 97, nps: 82.35, aht: '04:28', participation: 100, accuracy: 63.64, bpo: 'Intouch', site: 'Dallas', manager: 'Evan Cole' },
    { name: 'Omar Hassan', volume: 3980, surveys: 318, nps: 42.5, aht: '13:45', participation: 63, accuracy: 64, bpo: 'Teleperformance', site: 'Phoenix', manager: 'Alex Carter' },
    { name: 'Zainab Khalil', volume: 4180, surveys: 376, nps: 77.2, aht: '06:12', participation: 66, accuracy: 92, bpo: 'Teleperformance', site: 'Dallas', manager: 'Alex Carter' },
    { name: 'Amina Mansour', volume: 3920, surveys: 314, nps: 52.6, aht: '06:28', participation: 92, accuracy: 91, bpo: 'Intouch', site: 'Austin', manager: 'Alex Carter' },
    { name: 'Yusuf Rahman', volume: 4140, surveys: 373, nps: 52.8, aht: '06:45', participation: 65, accuracy: 94, bpo: 'Teleperformance', site: 'Miami', manager: 'Alex Carter' },
    { name: 'Leila Abbas', volume: 4030, surveys: 443, nps: 78.6, aht: '06:18', participation: 95, accuracy: 93, bpo: 'Intouch', site: 'Denver', manager: 'Alex Carter' },
    { name: 'Ibrahim Saleh', volume: 1156, surveys: 104, nps: 64.44, aht: '05:33', participation: 89, accuracy: 58.91, bpo: 'Teleperformance', site: 'Seattle', manager: 'Lena Moore' },
    { name: 'Maryam Rashid', volume: 894, surveys: 71, nps: 61.29, aht: '05:42', participation: 91, accuracy: 60.17, bpo: 'Intouch', site: 'Phoenix', manager: 'Maya Stone' },
    { name: 'Khalid Zahra', volume: 1207, surveys: 109, nps: 76.32, aht: '04:21', participation: 94, accuracy: 71.44, bpo: 'Intouch', site: 'Dallas', manager: 'Evan Cole' },
    { name: 'Samira Noor', volume: 1048, surveys: 84, nps: 59.26, aht: '05:53', participation: 87, accuracy: 55.72, bpo: 'Teleperformance', site: 'Austin', manager: 'Lena Moore' },
    { name: 'Rashid Majid', volume: 923, surveys: 74, nps: 63.89, aht: '05:08', participation: 90, accuracy: 62.83, bpo: 'Intouch', site: 'Miami', manager: 'Maya Stone' },
    { name: 'Layla Aziz', volume: 1085, surveys: 119, nps: 79.31, aht: '04:38', participation: 96, accuracy: 68.99, bpo: 'Intouch', site: 'Denver', manager: 'Evan Cole' },
    { name: 'Hamza Bakr', volume: 976, surveys: 88, nps: 66.67, aht: '05:24', participation: 88, accuracy: 63.41, bpo: 'Teleperformance', site: 'Seattle', manager: 'Lena Moore' },
    { name: 'Asma Qasim', volume: 1139, surveys: 91, nps: 60.42, aht: '05:51', participation: 93, accuracy: 57.68, bpo: 'Intouch', site: 'Phoenix', manager: 'Maya Stone' },
    { name: 'Tariq Farah', volume: 1021, surveys: 92, nps: 80, aht: '04:29', participation: 97, accuracy: 72.11, bpo: 'Intouch', site: 'Dallas', manager: 'Evan Cole' },
    { name: 'Huda Jamil', volume: 1094, surveys: 88, nps: 62.5, aht: '05:19', participation: 86, accuracy: 61.29, bpo: 'Teleperformance', site: 'Austin', manager: 'Lena Moore' },
  ];
  
  // Filter teams based on applied filters
  const teamsData = teamsDataBase.filter(team => {
    // Manager view: only show Alex Carter's teams (7 supervisors)
    const alexCarterTeams = ['Sara Ali', 'Nadia Fathi', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas'];
    if (currentView === 'manager' && !alexCarterTeams.includes(team.name)) {
      return false;
    }
    
    // Check BPO filter
    const bpoFilters = appliedFilters.filter(f => f.type === 'BPO');
    if (bpoFilters.length > 0 && !bpoFilters.some(f => team.bpo === f.value)) return false;
    
    // Check Site filter
    const siteFilters = appliedFilters.filter(f => f.type === 'Site');
    if (siteFilters.length > 0 && !siteFilters.some(f => team.site === f.value)) return false;
    
    // Check Manager filter
    const managerFilters = appliedFilters.filter(f => f.type === 'Manager');
    if (managerFilters.length > 0 && !managerFilters.some(f => team.manager === f.value)) return false;
    
    // Check Supervisor filter
    const supervisorFilters = appliedFilters.filter(f => f.type === 'Supervisor');
    if (supervisorFilters.length > 0 && !supervisorFilters.some(f => team.name === f.value)) return false;
    
    return true;
  });

  // Format agent names: remove periods and capitalize properly
  const formatAgentName = (name: string) => {
    return name
      .split('.')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };
  
  // Helper to get BPO, Site, and Manager for an agent based on their team
  const getAgentAttributes = (teamName: string) => {
    const team = teamsDataBase.find(t => t.name === teamName);
    return team ? { bpo: team.bpo, site: team.site, manager: team.manager } : { bpo: '', site: '', manager: '' };
  };
  
  // Filter agents based on applied filters
  const agentsDataFiltered = agentsData.filter(agent => {
    const { bpo, site, manager } = getAgentAttributes(agent.team);
    
    // Supervisor view: only show agents from Sara Ali's team
    if (currentView === 'supervisor' && agent.team !== 'Sara Ali') {
      return false;
    }
    
    // Manager view: only show agents from Alex Carter's 7 teams
    const alexCarterTeams = ['Sara Ali', 'Nadia Fathi', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas'];
    if (currentView === 'manager' && !alexCarterTeams.includes(agent.team)) {
      return false;
    }
    
    // Check BPO filter
    const bpoFilters = appliedFilters.filter(f => f.type === 'BPO');
    if (bpoFilters.length > 0 && !bpoFilters.some(f => bpo === f.value)) return false;
    
    // Check Site filter
    const siteFilters = appliedFilters.filter(f => f.type === 'Site');
    if (siteFilters.length > 0 && !siteFilters.some(f => site === f.value)) return false;
    
    // Check Manager filter
    const managerFilters = appliedFilters.filter(f => f.type === 'Manager');
    if (managerFilters.length > 0 && !managerFilters.some(f => manager === f.value)) return false;
    
    // Check Supervisor filter
    const supervisorFilters = appliedFilters.filter(f => f.type === 'Supervisor');
    if (supervisorFilters.length > 0 && !supervisorFilters.some(f => agent.team === f.value)) return false;
    
    // Check Agent filter
    const agentFilters = appliedFilters.filter(f => f.type === 'Agent');
    if (agentFilters.length > 0) {
      const formattedAgentName = agent.name.split('.').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
      if (!agentFilters.some(f => formattedAgentName === f.value)) return false;
    }
    
    return true;
  });

  // Apply search filter to teams data
  let filteredTeamsData = teamsData;
  if (homeTableSearch) {
    const searchLower = homeTableSearch.toLowerCase();
    filteredTeamsData = teamsData.filter(team => 
      team.name.toLowerCase().includes(searchLower)
    );
  }

  // Sort teams data if applicable
  const sortedTeamsData = sortColumn ? [...filteredTeamsData].sort((a, b) => {
    let aVal: any = a[sortColumn as keyof typeof a];
    let bVal: any = b[sortColumn as keyof typeof b];
    
    // Handle time format (MM:SS)
    if (sortColumn === 'aht') {
      const [aMin, aSec] = aVal.split(':').map(Number);
      const [bMin, bSec] = bVal.split(':').map(Number);
      aVal = aMin * 60 + aSec;
      bVal = bMin * 60 + bSec;
    }
    
    if (typeof aVal === 'string') {
      return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
  }) : filteredTeamsData;

  // Apply search filter to agents data
  let filteredAgentsData = agentsDataFiltered;
  if (homeTableSearch) {
    const searchLower = homeTableSearch.toLowerCase();
    filteredAgentsData = agentsDataFiltered.filter(agent => {
      const formattedName = agent.name.split('.').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
      return formattedName.toLowerCase().includes(searchLower) ||
             agent.team.toLowerCase().includes(searchLower);
    });
  }

  // Sort agents data if applicable
  const sortedAgentsData = sortColumn ? [...filteredAgentsData].sort((a, b) => {
    let aVal: any = a[sortColumn as keyof typeof a];
    let bVal: any = b[sortColumn as keyof typeof b];
    
    // Handle time format (MM:SS)
    if (sortColumn === 'aht') {
      const [aMin, aSec] = aVal.split(':').map(Number);
      const [bMin, bSec] = bVal.split(':').map(Number);
      aVal = aMin * 60 + aSec;
      bVal = bMin * 60 + bSec;
    }
    
    // Handle accuracy which is a string number
    if (sortColumn === 'accuracy') {
      aVal = parseFloat(aVal) || 0;
      bVal = parseFloat(bVal) || 0;
    }
    
    if (typeof aVal === 'string') {
      return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
  }) : filteredAgentsData;

  const totalPages = Math.ceil(sortedAgentsData.length / rowsPerPage);
  const agentsStartIndex = (agentsCurrentPage - 1) * rowsPerPage;
  const agentsEndIndex = agentsStartIndex + rowsPerPage;
  const currentAgents = sortedAgentsData.slice(agentsStartIndex, agentsEndIndex);

  // Pagination for teams
  const totalPagesTeams = Math.ceil(sortedTeamsData.length / rowsPerPage);
  const teamsStartIndex = (teamsCurrentPage - 1) * rowsPerPage;
  const teamsEndIndex = teamsStartIndex + rowsPerPage;
  const currentTeams = sortedTeamsData.slice(teamsStartIndex, teamsEndIndex);

  // Calculate attention data - 3 lowest performing teams/agents (using base data, not filtered)
  // For supervisor view: use Sara Ali's agents only
  // For manager view: use Alex Carter's 7 teams only
  // For other views: use all data
  const attentionBaseAgents = currentView === 'supervisor' 
    ? agentsData.filter(agent => agent.team === 'Sara Ali')
    : currentView === 'manager'
    ? agentsData.filter(agent => ['Sara Ali', 'Nadia Fathi', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas'].includes(agent.team))
    : agentsData;
  
  const attentionBaseTeams = currentView === 'manager'
    ? teamsDataBase.filter(team => ['Sara Ali', 'Nadia Fathi', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas'].includes(team.name))
    : teamsDataBase;
  
  const attentionNPS = currentView === 'supervisor' 
    ? [...attentionBaseAgents].sort((a, b) => a.nps - b.nps).slice(0, 3)
    : [...attentionBaseTeams].sort((a, b) => a.nps - b.nps).slice(0, 3);
  const attentionParticipation = currentView === 'supervisor'
    ? [...attentionBaseAgents].sort((a, b) => a.participation - b.participation).slice(0, 3)
    : [...attentionBaseTeams].sort((a, b) => a.participation - b.participation).slice(0, 3);

  // RFC dropdown options
  const rfcOptions = ['No Connectivity', 'Slow Speeds', 'Billing', 'No Picture/Signal', 'Appointment', 'Install', 'Equipment issues'];
  
  // BPO dropdown options - filtered for manager view (Alex Carter has both BPOs)
  const allBpoOptions = ['Teleperformance', 'Intouch'];
  const bpoOptions = currentView === 'manager' ? ['Teleperformance', 'Intouch'] : allBpoOptions;
  
  // Site dropdown options - filtered for manager view
  const allSiteOptions = sites;
  const siteOptions = currentView === 'manager' ? ['Egypt', 'Manila'] : allSiteOptions;
  
  // Supervisor dropdown options - filtered for manager view
  const allSupervisorOptions = ['Sara Ali', 'Ali Said', 'Hassan Ahmed', 'Maya Samir', 'Karim Adel', 'Nadia Fathi', 'Tarek Nabil', 'Lina Yasin', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas', 'Ibrahim Saleh', 'Maryam Rashid', 'Khalid Zahra', 'Samira Noor', 'Rashid Majid', 'Layla Aziz', 'Hamza Bakr', 'Asma Qasim', 'Tariq Farah', 'Huda Jamil'];
  const supervisorOptions = currentView === 'manager' ? ['Sara Ali', 'Nadia Fathi', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas'] : allSupervisorOptions;

  // Agent dropdown options - filtered for supervisor view (Sara Ali's agents)
  const aliSaidAgents = agentsData
    .filter(agent => agent.team === 'Ali Said')
    .map(agent => {
      // Convert "juan.dela.cruz" to "Juan Dela Cruz"
      return agent.name.split('.').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    });
  const agentOptions = aliSaidAgents;

  // Channel dropdown options
  const channelOptions = ['Phone', 'Chat', 'Email', 'Social Media'];
  
  // Category dropdown options
  const categoryOptions = ['Technical Support', 'Billing', 'Sales', 'General Inquiry'];
  
  // Sub-Category dropdown options
  const subcategoryOptions = ['Password Reset', 'Account Setup', 'Payment Issues', 'Upgrade Request', 'Cancellation', 'Troubleshooting'];
  
  // Type dropdown options
  const typeOptions = ['Inbound', 'Outbound'];

  // Handle removing a filter
  const removeFilter = (type: string, value: string) => {
    setActiveFilters(prev => {
      const newFilters = prev.filter(f => !(f.type === type && f.value === value));
      
      // Check if filters have changed from applied state
      const filtersChanged = JSON.stringify(newFilters.sort()) !== JSON.stringify(appliedFilters.sort());
      setHasPendingChanges(filtersChanged || JSON.stringify(dateRange) !== JSON.stringify(appliedDateRange));
      
      return newFilters;
    });
  };

  const toggleFilter = (type: string, value: string) => {
    setActiveFilters(prev => {
      const exists = prev.find(f => f.type === type && f.value === value);
      const newFilters = exists
        ? prev.filter(f => !(f.type === type && f.value === value))
        : [...prev, { type, value }];
      
      // Check if filters have changed from applied state
      const filtersChanged = JSON.stringify(newFilters.sort()) !== JSON.stringify(appliedFilters.sort());
      setHasPendingChanges(filtersChanged || JSON.stringify(dateRange) !== JSON.stringify(appliedDateRange));
      
      return newFilters;
    });
  };

  const isFilterSelected = (type: string, value: string) => {
    return activeFilters.some(f => f.type === type && f.value === value);
  };

  // Helper functions to generate random data
  const generateRandomChartData = (fromDate: Date, toDate: Date) => {
    const data = [];
    const currentDate = new Date(fromDate);
    
    // Calculate number of days for gradual trend
    const daysDiff = Math.ceil((toDate.getTime() - fromDate.getTime()) / (1000 * 60 * 60 * 24));
    
    // Random starting and ending scores - CONSTRAINED between 40 and 90 NPS
    const startScore = Math.floor(Math.random() * 30) + 50; // 50-79
    const endScore = Math.min(90, Math.max(40, startScore + Math.floor(Math.random() * 20) - 5)); // End between 40-90
    const scoreIncrement = (endScore - startScore) / daysDiff;
    
    // Static count pattern that cycles
    const staticCounts = [20, 24, 28, 22, 31, 35, 19, 27, 32, 23, 29, 26, 24, 30, 33, 21, 28, 25, 31, 27, 23, 29, 26, 32, 24, 30, 28, 25, 31, 27, 29];
    
    // MUCH SMALLER variation pattern - gentle deviations to keep within 40-90 range
    const variationPattern = [0, 1.5, 2.5, 1, -1.5, 2, 0.5, -2, 1.5, 2.5, -1, 1.5, 3, -2, 2, 1, -2.5, 2, 2.5, -1.5, 0.5, 2, -1, 1.5, 2.5, -2, 1.5, 2, -1, 2, 1];
    let countIndex = 0;
    
    let currentScore = startScore;
    while (currentDate <= toDate) {
      const month = currentDate.getMonth() + 1;
      const day = currentDate.getDate();
      const dateStr = `${month.toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}`;
      
      // Add subtle variation to create gentle peaks and dips while maintaining overall trend
      const variation = variationPattern[countIndex % variationPattern.length];
      const scoreWithVariation = currentScore + variation;
      
      // CLAMP to ensure score stays between 40 and 90
      const clampedScore = Math.min(90, Math.max(40, scoreWithVariation));
      
      data.push({
        date: dateStr,
        score: Math.round(clampedScore * 10) / 10, // Round to 1 decimal
        count: staticCounts[countIndex % staticCounts.length]
      });
      
      currentScore += scoreIncrement;
      currentDate.setDate(currentDate.getDate() + 1);
      countIndex++;
    }
    
    return data;
  };

  const generateRandomMetrics = () => {
    const overall = Math.floor(Math.random() * 30) + 50; // 50-79
    const jibedNPS = overall + Math.floor(Math.random() * 15) + 5; // overall+5 to overall+20
    const unJibed = overall - Math.floor(Math.random() * 20) - 5; // overall-5 to overall-25
    
    const jibedPercent = Math.floor(Math.random() * 30) + 60; // 60-89
    const agents = Math.floor(Math.random() * 50) + 80; // 80-129
    const jibedAgents = Math.floor(agents * jibedPercent / 100);
    
    const surveyOverall = Math.floor(Math.random() * 5) + 95; // 95-99
    const interactions = Math.floor(Math.random() * 5000) + 8000; // 8000-12999
    const predictions = Math.floor(interactions * surveyOverall / 100);
    
    const accuracyPercent = Math.floor(Math.random() * 25) + 65; // 65-89
    const responses = Math.floor(Math.random() * 1000) + 1000; // 1000-1999
    const match = Math.floor(responses * accuracyPercent / 100);
    
    const resolutionOverall = Math.floor(Math.random() * 10) + 85; // 85-94
    const resolutionJibed = resolutionOverall + Math.floor(Math.random() * 5); // slightly higher than overall
    const resolutionUnJibed = resolutionOverall - Math.floor(Math.random() * 8) - 2; // lower than overall
    
    const resolutionAccuracyPercent = Math.floor(Math.random() * 15) + 80; // 80-94
    const resolutionMatch = Math.floor(responses * resolutionAccuracyPercent / 100);
    
    // Calculate CSAT
    const csatOverall = Math.floor(Math.random() * 20) + 75; // 75-94
    const csatJibed = Math.min(98, csatOverall + Math.floor(Math.random() * 6));
    const csatUnJibed = Math.max(65, csatOverall - Math.floor(Math.random() * 10));
    const csatAccuracyPercent = Math.floor(Math.random() * 15) + 78; // 78-92
    const csatMatch = Math.floor(responses * csatAccuracyPercent / 100);
    
    return {
      customerNPS: { overall, jibed: jibedNPS, unJibed },
      jibedStatus: { percent: jibedPercent, agents, jibed: jibedAgents },
      surveyParticipation: { overall: surveyOverall, interactions, predictions },
      npsAccuracy: { percent: accuracyPercent, responses, match },
      customerResolution: { overall: resolutionOverall, jibed: resolutionJibed, unJibed: resolutionUnJibed },
      resolutionAccuracy: { percent: resolutionAccuracyPercent, responses, match: resolutionMatch },
      customerCSAT: { overall: csatOverall, jibed: csatJibed, unJibed: csatUnJibed },
      csatAccuracy: { percent: csatAccuracyPercent, responses, match: csatMatch }
    };
  };

  const calculateMetricsFromData = (filteredAgents: any[]) => {
    if (filteredAgents.length === 0) {
      // Return default values if no data
      return {
        customerNPS: { overall: 0, jibed: 0, unJibed: 0 },
        jibedStatus: { percent: 0, agents: 0, jibed: 0 },
        surveyParticipation: { overall: 0, interactions: 0, predictions: 0 },
        npsAccuracy: { percent: 0, responses: 0, match: 0 },
        customerResolution: { overall: 0, jibed: 0, unJibed: 0 },
        resolutionAccuracy: { percent: 0, responses: 0, match: 0 },
        customerCSAT: { overall: 0, jibed: 0, unJibed: 0 },
        csatAccuracy: { percent: 0, responses: 0, match: 0 }
      };
    }

    // Calculate Customer NPS
    const totalNPS = filteredAgents.reduce((sum, agent) => sum + agent.nps, 0);
    const overallNPS = Math.round(totalNPS / filteredAgents.length);
    
    const jibedAgents = filteredAgents.filter(a => a.status === 'Jibed');
    const unJibedAgents = filteredAgents.filter(a => a.status === 'Un-Jibed');
    
    const jibedNPS = jibedAgents.length > 0 
      ? Math.round(jibedAgents.reduce((sum, a) => sum + a.nps, 0) / jibedAgents.length)
      : 0;
    const unJibedNPS = unJibedAgents.length > 0
      ? Math.round(unJibedAgents.reduce((sum, a) => sum + a.nps, 0) / unJibedAgents.length)
      : 0;

    // Calculate Jibed Status
    const totalAgents = filteredAgents.length;
    const jibedCount = jibedAgents.length;
    const jibedPercent = Math.round((jibedCount / totalAgents) * 100);

    // Calculate Survey Participation
    const totalVolume = filteredAgents.reduce((sum, agent) => sum + agent.volume, 0);
    const totalSurveys = filteredAgents.reduce((sum, agent) => sum + agent.surveys, 0);
    const avgParticipation = filteredAgents.reduce((sum, agent) => sum + agent.participation, 0) / filteredAgents.length;
    const participationPercent = Math.round(avgParticipation);
    const predictionsCount = Math.floor(totalVolume * participationPercent / 100);

    // Calculate NPS Accuracy
    const totalAccuracy = filteredAgents.reduce((sum, agent) => {
      const acc = typeof agent.accuracy === 'string' ? parseFloat(agent.accuracy) : agent.accuracy;
      return sum + (isNaN(acc) ? 0 : acc);
    }, 0);
    const accuracyPercent = Math.round(totalAccuracy / filteredAgents.length);
    const matchCount = Math.floor(totalSurveys * accuracyPercent / 100);

    // Calculate Customer Resolution (using generated data based on NPS)
    const resolutionOverall = Math.min(95, Math.max(85, 85 + Math.floor((overallNPS - 50) / 3)));
    const resolutionJibed = Math.min(98, resolutionOverall + Math.floor(Math.random() * 5));
    const resolutionUnJibed = Math.max(75, resolutionOverall - Math.floor(Math.random() * 8) - 2);
    
    // Calculate Resolution Accuracy
    const resolutionAccuracyPercent = Math.min(95, Math.max(75, accuracyPercent + Math.floor(Math.random() * 10) - 5));
    const resolutionMatch = Math.floor(totalSurveys * resolutionAccuracyPercent / 100);

    // Calculate Customer CSAT (using generated data based on NPS)
    const csatOverall = Math.min(95, Math.max(75, Math.round((overallNPS + 100) / 2))); // Convert -100-100 NPS to 0-100 CSAT scale
    const csatJibed = Math.min(98, csatOverall + Math.floor(Math.random() * 4));
    const csatUnJibed = Math.max(65, csatOverall - Math.floor(Math.random() * 8) - 3);
    
    // Calculate CSAT Accuracy
    const csatAccuracyPercent = Math.min(94, Math.max(72, accuracyPercent + Math.floor(Math.random() * 12) - 6));
    const csatMatch = Math.floor(totalSurveys * csatAccuracyPercent / 100);

    return {
      customerNPS: { overall: overallNPS, jibed: jibedNPS, unJibed: unJibedNPS },
      jibedStatus: { percent: jibedPercent, agents: totalAgents, jibed: jibedCount },
      surveyParticipation: { overall: participationPercent, interactions: totalVolume, predictions: predictionsCount },
      npsAccuracy: { percent: accuracyPercent, responses: totalSurveys, match: matchCount },
      customerResolution: { overall: resolutionOverall, jibed: resolutionJibed, unJibed: resolutionUnJibed },
      resolutionAccuracy: { percent: resolutionAccuracyPercent, responses: totalSurveys, match: resolutionMatch },
      customerCSAT: { overall: csatOverall, jibed: csatJibed, unJibed: csatUnJibed },
      csatAccuracy: { percent: csatAccuracyPercent, responses: totalSurveys, match: csatMatch }
    };
  };

  const generateRandomJibeIQMetrics = () => {
    const yourPicks = Math.floor(Math.random() * 20) + 70; // 70-89
    const completed = Math.floor(Math.random() * 100) + 100; // 100-199
    const goal = 250;
    const averageQAScore = Math.floor(Math.random() * 15) + 80; // 80-94
    
    return {
      yourPicks,
      qaProductivity: { completed, goal },
      averageQAScore
    };
  };

  const generateRandomJibeIQChartData = () => {
    const dates = ['1/11/26', '1/12/26', '1/13/26', '1/14/26', '1/15/26', '1/16/26', '1/17/26'];
    return dates.map(date => ({
      date,
      scores: Math.floor(Math.random() * 25) + 75, // 75-99
      productivity: Math.floor(Math.random() * 11) + 20, // 20-30
    }));
  };

  const generateJibeIQChartDataForDateRange = (from: Date, to: Date) => {
    const data = [];
    const currentDate = new Date(from);
    
    while (currentDate <= to) {
      const month = currentDate.getMonth() + 1;
      const day = currentDate.getDate();
      const year = currentDate.getFullYear().toString().slice(-2);
      const dateStr = `${month}/${day}/${year}`;
      
      data.push({
        date: dateStr,
        scores: Math.floor(Math.random() * 25) + 75, // 75-99
        productivity: Math.floor(Math.random() * 11) + 20, // 20-30
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return data;
  };

  const generateRandomInsights = () => {
    if (currentView === 'supervisor') {
      // Supervisor view - insights about agents in Ali Said's team
      const agents = ['Juan Dela Cruz', 'Roberto Garcia', 'Luis Ortega', 'Francis Domingo', 'Alvin Manalo'];
      const shuffled = [...agents].sort(() => Math.random() - 0.5);
      
      const npsScores = [95, 62, 76, 77, 79].map(s => s + Math.floor(Math.random() * 6) - 3);
      const ahtTimes = ['03:22', '07:20', '05:45', '06:02', '05:42'];
      const accuracies = [87, 45, 64, 65, 68].map(a => a + Math.floor(Math.random() * 5) - 2);
      
      return {
        topPerforming: `In terms of NPS, ${shuffled[0]} (NPS ${npsScores[0]}) leads all agents with exceptional customer satisfaction, followed by ${shuffled[1]} (NPS ${npsScores[1]}) and ${shuffled[2]} (NPS ${npsScores[2]}).`,
        topAHT: `Average Handle Time (AHT): ${shuffled[3]} (${ahtTimes[0]}) demonstrates the most efficient call handling, followed by ${shuffled[4]} (${ahtTimes[1]}).`,
        topAccuracy: `Jibe Accuracy: ${shuffled[0]} (${accuracies[0]}%) shows the highest predictive accuracy, followed by ${shuffled[2]} (${accuracies[1]}%) and ${shuffled[1]} (${accuracies[2]}%).`,
        excellence: `${shuffled[0]} achieves excellence across all metrics - combining strong AHT with highest NPS and great accuracy, making them the most well-rounded performing agent.`,
        underNPS: `${shuffled[Math.floor(Math.random() * 2) + 3]} has the lowest NPS (${npsScores[npsScores.length - 1]}) despite handling good volume, indicating customer satisfaction issues that need immediate coaching attention.`,
        underAccuracy: `${shuffled[Math.floor(Math.random() * 2) + 3]} shows lower Jibe Accuracy (${accuracies[accuracies.length - 1]}%), suggesting difficulty in predicting customer sentiment accurately.`,
        underAHT: `${shuffled[1]}, while having room for NPS improvement, has longer AHT (${ahtTimes[ahtTimes.length - 1]}), indicating potential for efficiency improvements.`,
        rec1: `Provide focused coaching to ${shuffled[Math.floor(Math.random() * 2) + 3]} to improve their NPS score and customer satisfaction metrics.`,
        rec2: `Share best practices from ${shuffled[0]} with other team members to improve efficiency and customer satisfaction simultaneously.`,
        rec3: `Pair ${shuffled[Math.floor(Math.random() * 2) + 3]} with ${shuffled[0]} for mentoring to improve their predictive capabilities and overall performance.`
      };
    } else if (currentView === 'manager') {
      // Manager view - insights about teams under Alex Carter (Ali Said and Nadia Fathi)
      const teams = ['Ali Said', 'Nadia Fathi'];
      
      const npsScores = [64, 50].map(s => s + Math.floor(Math.random() * 8) - 4);
      const ahtTimes = ['05:45', '04:37'];
      const accuracies = [56, 74].map(a => a + Math.floor(Math.random() * 6) - 3);
      
      return {
        topPerforming: `In terms of NPS, Team ${teams[0]} (NPS ${npsScores[0]}) outperforms Team ${teams[1]} (NPS ${npsScores[1]}) in customer satisfaction metrics.`,
        topAHT: `Average Handle Time (AHT): Team ${teams[1]} (${ahtTimes[1]}) demonstrates more efficient call handling compared to Team ${teams[0]} (${ahtTimes[0]}).`,
        topAccuracy: `Jibe Accuracy: Team ${teams[1]} (${accuracies[1]}%) shows significantly higher predictive accuracy than Team ${teams[0]} (${accuracies[0]}%).`,
        excellence: `Team ${teams[1]} shows strong performance in AHT and accuracy, demonstrating efficient and precise customer interactions.`,
        underNPS: `Team ${teams[1]} has lower NPS (${npsScores[1]}) compared to Team ${teams[0]}, indicating opportunities for improving customer satisfaction despite efficient operations.`,
        underAccuracy: `Team ${teams[0]} shows lower Jibe Accuracy (${accuracies[0]}%) with higher survey volume, suggesting challenges in accurately predicting customer sentiment.`,
        underAHT: `Team ${teams[0]} has longer average handle times (${ahtTimes[0]}), indicating potential for efficiency improvements while maintaining quality.`,
        rec1: `Focus coaching resources on Team ${teams[1]} to improve NPS while maintaining their strong efficiency and accuracy metrics.`,
        rec2: `Share best practices from Team ${teams[1]}'s efficient call handling with Team ${teams[0]} to improve their AHT performance.`,
        rec3: `Investigate Team ${teams[1]}'s high accuracy methods to help Team ${teams[0]} improve their predictive capabilities with their larger survey volume.`
      };
    } else {
      // Executive view - insights about all teams
      const teams = ['Lina Yasin', 'Karim Adel', 'Hassan Ahmed', 'Maya Samir', 'Tarek Nabil', 'Nadia Fathi', 'Sara Ali', 'Ali Said'];
      const shuffled = [...teams].sort(() => Math.random() - 0.5);
      
      const npsScores = [82, 75, 68, 41, 58, 72, 65, 79].map(s => s + Math.floor(Math.random() * 10) - 5);
      const ahtTimes = ['04:02', '04:37', '05:12', '06:21', '03:45', '05:30', '04:55', '05:08'];
      const accuracies = [74, 69, 63, 45, 52, 68, 59, 71].map(a => a + Math.floor(Math.random() * 8) - 4);
      
      return {
        topPerforming: `In terms of NPS, Team ${shuffled[0]} (NPS ${npsScores[0]}) leads all teams with exceptional customer satisfaction, followed by Team ${shuffled[1]} (NPS ${npsScores[1]}) and Team ${shuffled[2]} (NPS ${npsScores[2]}).`,
        topAHT: `Average Handle Time (AHT): Team ${shuffled[3]} (${ahtTimes[0]}) demonstrates the most efficient call handling, followed by Team ${shuffled[4]} and Team ${shuffled[5]} (both ${ahtTimes[1]}).`,
        topAccuracy: `Jibe Accuracy: Team ${shuffled[6]} (${accuracies[0]}%) shows the highest predictive accuracy, followed by Team ${shuffled[7]} (${accuracies[1]}%) and Team ${shuffled[0]} (${accuracies[2]}%).`,
        excellence: `Team ${shuffled[3]} achieves excellence across all metrics - combining the best AHT with second-highest NPS and strong accuracy, making it the most well-rounded performing team.`,
        underNPS: `Team ${shuffled[Math.floor(Math.random() * 4) + 4]} has the lowest NPS (${npsScores[npsScores.length - 1]}) despite handling high interaction volume, indicating significant customer satisfaction issues that need immediate attention.`,
        underAccuracy: `Team ${shuffled[Math.floor(Math.random() * 3) + 5]} shows the lowest Jibe Accuracy (${accuracies[accuracies.length - 1]}%) with limited surveys, suggesting difficulty in predicting customer sentiment accurately.`,
        underAHT: `Team ${shuffled[1]}, while achieving high NPS, has the longest AHT (${ahtTimes[ahtTimes.length - 1]}), indicating potential for efficiency improvements without sacrificing quality.`,
        rec1: `Focus coaching resources on Team ${shuffled[Math.floor(Math.random() * 4) + 4]} to improve their NPS score - with their volume, even small improvements will have significant impact.`,
        rec2: `Share best practices from Team ${shuffled[3]} across all teams to improve efficiency and customer satisfaction simultaneously.`,
        rec3: `Investigate Team ${shuffled[6]}'s high accuracy methods to help Team ${shuffled[Math.floor(Math.random() * 3) + 5]} improve their predictive capabilities.`
      };
    }
  };

  const generateRandomNPSImpact = () => {
    return {
      negative: [
        { label: 'Equipment issues', value: -5.1 },
        { label: 'No Connectivity', value: -2.6 },
        { label: 'Slow Speeds', value: -1.9 }
      ],
      positive: [
        { label: 'First Call Resolution', value: 0.79 },
        { label: 'Billing - Resolved Quickly', value: 1.09 },
        { label: 'Install - Successful', value: 1.18 }
      ]
    };
  };

  // Handler for JibeIQ audit form selection change
  const handleJibeIQAuditFormChange = (formType: string) => {
    setSelectedJibeIQAuditForm(formType);
    
    // Only randomize data if a form type is selected (not the default option)
    if (formType !== 'Select Audit Form') {
      const newJibeIQChartData = generateRandomJibeIQChartData();
      const newJibeIQMetrics = generateRandomJibeIQMetrics();
      
      setJibeIQChartData(newJibeIQChartData);
      setJibeIQMetrics(newJibeIQMetrics);
    }
  };

  // Update data when filters or date range change
  useEffect(() => {
    // Use static data for supervisor view ONLY when no filters are applied
    if (currentView === 'supervisor' && appliedFilters.length === 0) {
      // Set static data for supervisor view
      const supervisorChartData = [];
      const startDate = new Date(appliedDateRange.from);
      const endDate = new Date(appliedDateRange.to);
      const currentDate = new Date(startDate);
      
      // Calculate number of days for gradual increase
      const daysDiff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
      const startScore = 44;
      const endScore = 83;
      const scoreIncrement = (endScore - startScore) / daysDiff;
      
      // Static count pattern that cycles
      const staticCounts = [15, 18, 21, 16, 23, 26, 14, 20, 24, 17, 22, 19, 18, 23, 25, 16, 21, 19, 24, 20, 17, 22, 20, 25, 18, 23, 21, 19, 24, 20, 22];
      
      // Variation pattern - repeating sequence of sharp deviations from the trend line
      const variationPattern = [0, 5, 8, -4, -7, 2, 6, -5, 3, 7, -6, -3, 4, 8, -8, 5, -4, 2, 7, -6, -2, 6, -7, 4, 8, -5, 3, -4, 6, 5, -6];
      let countIndex = 0;
      
      let currentScore = startScore;
      while (currentDate <= endDate) {
        const month = currentDate.getMonth() + 1;
        const day = currentDate.getDate();
        const dateStr = `${month.toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}`;
        
        // Add variation to create peaks and dips while maintaining overall trend
        const variation = variationPattern[countIndex % variationPattern.length];
        const scoreWithVariation = currentScore + variation;
        
        supervisorChartData.push({
          date: dateStr,
          score: Math.round(scoreWithVariation * 10) / 10, // Round to 1 decimal
          count: staticCounts[countIndex % staticCounts.length]
        });
        
        currentScore += scoreIncrement;
        currentDate.setDate(currentDate.getDate() + 1);
        countIndex++;
      }
      
      // Calculate metrics from Sara Ali's agents
      const saraAliAgents = agentsData.filter(agent => agent.team === 'Sara Ali');
      const jibedAgents = saraAliAgents.filter(a => a.status === 'Jibed');
      const unJibedAgents = saraAliAgents.filter(a => a.status === 'Un-Jibed');
      
      const overallNPS = Math.round(saraAliAgents.reduce((sum, a) => sum + a.nps, 0) / saraAliAgents.length);
      const jibedNPS = jibedAgents.length > 0 
        ? Math.round(jibedAgents.reduce((sum, a) => sum + a.nps, 0) / jibedAgents.length)
        : 0;
      const unJibedNPS = unJibedAgents.length > 0
        ? Math.round(unJibedAgents.reduce((sum, a) => sum + a.nps, 0) / unJibedAgents.length)
        : 0;
      
      const jibedPercent = Math.round((jibedAgents.length / saraAliAgents.length) * 100);
      const totalVolume = saraAliAgents.reduce((sum, a) => sum + a.volume, 0);
      const totalSurveys = saraAliAgents.reduce((sum, a) => sum + a.surveys, 0);
      const avgParticipation = saraAliAgents.reduce((sum, a) => sum + a.participation, 0) / saraAliAgents.length;
      const participationPercent = Math.round(avgParticipation);
      
      const accuracySum = saraAliAgents.reduce((sum, a) => sum + parseFloat(a.accuracy), 0);
      const accuracyPercent = Math.round(accuracySum / saraAliAgents.length);
      const matchCount = Math.floor(totalSurveys * accuracyPercent / 100);
      
      const supervisorMetrics = {
        customerNPS: { overall: overallNPS, jibed: jibedNPS, unJibed: unJibedNPS },
        jibedStatus: { percent: jibedPercent, agents: saraAliAgents.length, jibed: jibedAgents.length },
        surveyParticipation: { overall: participationPercent, interactions: totalVolume, predictions: Math.floor(totalVolume * participationPercent / 100) },
        npsAccuracy: { percent: accuracyPercent, responses: totalSurveys, match: matchCount },
        customerResolution: { overall: 92, jibed: 94, unJibed: 89 },
        resolutionAccuracy: { percent: 85, responses: totalSurveys, match: Math.floor(totalSurveys * 0.85) },
        customerCSAT: { overall: 84, jibed: 90, unJibed: 78 },
        csatAccuracy: { percent: 82, responses: totalSurveys, match: Math.floor(totalSurveys * 0.82) }
      };
      
      const supervisorNPSImpact = {
        negative: [
          { label: 'Equipment issues', value: -5.1 },
          { label: 'No Connectivity', value: -2.6 },
          { label: 'Slow Speeds', value: -1.9 }
        ],
        positive: [
          { label: 'First Call Resolution', value: 0.79 },
          { label: 'Billing - Resolved Quickly', value: 1.09 },
          { label: 'Install - Successful', value: 1.18 }
        ]
      };
      
      setChartData(supervisorChartData);
      setMetrics(supervisorMetrics);
      setNpsImpact(supervisorNPSImpact);
      return;
    }
    
    // Use static data for manager view ONLY when no filters are applied
    if (currentView === 'manager' && appliedFilters.length === 0) {
      // Set static data for manager view
      const managerChartData = [];
      const startDate = new Date(appliedDateRange.from);
      const endDate = new Date(appliedDateRange.to);
      const currentDate = new Date(startDate);
      
      // Calculate number of days for gradual increase
      const daysDiff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
      const startScore = 61.3;
      const endScore = 73;
      const scoreIncrement = (endScore - startScore) / daysDiff;
      
      // Static count pattern that cycles
      const staticCounts = [18, 22, 25, 19, 28, 31, 17, 24, 29, 20, 26, 23, 21, 27, 30, 19, 25, 22, 28, 24, 20, 26, 23, 29, 21, 27, 25, 22, 28, 24, 26];
      
      // Variation pattern - subtle deviations for natural look (much less volatile than supervisor)
      const variationPattern = [0, 0.5, 1, 0.3, -0.4, 0.8, 0.2, -0.6, 0.4, 0.9, -0.3, 0.5, 1.2, -0.5, 0.7, 0.3, -0.8, 0.6, 1, -0.4, 0.2, 0.8, -0.2, 0.5, 0.9, -0.6, 0.4, 0.7, -0.3, 0.6, 0.3];
      let countIndex = 0;
      
      let currentScore = startScore;
      while (currentDate <= endDate) {
        const month = currentDate.getMonth() + 1;
        const day = currentDate.getDate();
        const dateStr = `${month.toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}`;
        
        // Add subtle variation to create gentle peaks and dips while maintaining overall trend
        const variation = variationPattern[countIndex % variationPattern.length];
        const scoreWithVariation = currentScore + variation;
        
        managerChartData.push({
          date: dateStr,
          score: Math.round(scoreWithVariation * 10) / 10, // Round to 1 decimal
          count: staticCounts[countIndex % staticCounts.length]
        });
        
        currentScore += scoreIncrement;
        currentDate.setDate(currentDate.getDate() + 1);
        countIndex++;
      }
      
      // Calculate metrics from Alex Carter's 7 supervisor teams (from teamsDataBase)
      const alexCarterTeams = ['Sara Ali', 'Nadia Fathi', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas'];
      const alexCarterSupervisors = teamsDataBase.filter(team => alexCarterTeams.includes(team.name));
      
      // Calculate NPS from supervisor-level data
      const totalSupervisorNPS = alexCarterSupervisors.reduce((sum, team) => sum + team.nps, 0);
      const overallNPS = Math.round(totalSupervisorNPS / alexCarterSupervisors.length);
      
      // Calculate Jibed vs Un-Jibed from agent data
      const alexCarterAgents = agentsData.filter(agent => alexCarterTeams.includes(agent.team));
      const jibedAgents = alexCarterAgents.filter(a => a.status === 'Jibed');
      const unJibedAgents = alexCarterAgents.filter(a => a.status === 'Un-Jibed');
      
      const jibedNPS = jibedAgents.length > 0 
        ? Math.round(jibedAgents.reduce((sum, a) => sum + a.nps, 0) / jibedAgents.length)
        : 0;
      const unJibedNPS = unJibedAgents.length > 0
        ? Math.round(unJibedAgents.reduce((sum, a) => sum + a.nps, 0) / unJibedAgents.length)
        : 0;
      
      const jibedPercent = Math.round((jibedAgents.length / alexCarterAgents.length) * 100);
      const totalVolume = alexCarterSupervisors.reduce((sum, team) => sum + team.volume, 0);
      const totalSurveys = alexCarterSupervisors.reduce((sum, team) => sum + team.surveys, 0);
      const avgParticipation = alexCarterSupervisors.reduce((sum, team) => sum + team.participation, 0) / alexCarterSupervisors.length;
      const participationPercent = Math.round(avgParticipation);
      
      const totalAccuracy = alexCarterSupervisors.reduce((sum, team) => sum + team.accuracy, 0);
      const accuracyPercent = Math.round(totalAccuracy / alexCarterSupervisors.length);
      const matchCount = Math.floor(totalSurveys * accuracyPercent / 100);
      
      const managerMetrics = {
        customerNPS: { overall: overallNPS, jibed: jibedNPS, unJibed: unJibedNPS },
        jibedStatus: { percent: jibedPercent, agents: alexCarterAgents.length, jibed: jibedAgents.length },
        surveyParticipation: { overall: participationPercent, interactions: totalVolume, predictions: Math.floor(totalVolume * participationPercent / 100) },
        npsAccuracy: { percent: accuracyPercent, responses: totalSurveys, match: matchCount },
        customerResolution: { overall: 90, jibed: 93, unJibed: 86 },
        resolutionAccuracy: { percent: 83, responses: totalSurveys, match: Math.floor(totalSurveys * 0.83) },
        customerCSAT: { overall: 83, jibed: 89, unJibed: 77 },
        csatAccuracy: { percent: 81, responses: totalSurveys, match: Math.floor(totalSurveys * 0.81) }
      };
      
      const managerNPSImpact = {
        negative: [
          { label: 'Billing Issues', value: -7.3 },
          { label: 'Equipment issues', value: -5.1 },
          { label: 'No Connectivity', value: -2.6 }
        ],
        positive: [
          { label: 'Password Change', value: 2.9 },
          { label: 'Appointment Check', value: 2.3 },
          { label: 'New Install', value: 1.9 }
        ]
      };
      
      setChartData(managerChartData);
      setMetrics(managerMetrics);
      setNpsImpact(managerNPSImpact);
      return;
    }
    
    // Calculate filtered agents for metrics
    const filteredAgentsForMetrics = agentsData.filter(agent => {
      const team = teamsDataBase.find(t => t.name === agent.team);
      const bpo = team?.bpo || '';
      const site = team?.site || '';
      const manager = team?.manager || '';
      
      // Supervisor view: only show agents from Sara Ali's team
      if (currentView === 'supervisor' && agent.team !== 'Sara Ali') {
        return false;
      }
      
      // Check filters
      const bpoFilters = appliedFilters.filter(f => f.type === 'BPO');
      if (bpoFilters.length > 0 && !bpoFilters.some(f => bpo === f.value)) return false;
      
      const siteFilters = appliedFilters.filter(f => f.type === 'Site');
      if (siteFilters.length > 0 && !siteFilters.some(f => site === f.value)) return false;
      
      const managerFilters = appliedFilters.filter(f => f.type === 'Manager');
      if (managerFilters.length > 0 && !managerFilters.some(f => manager === f.value)) return false;
      
      const supervisorFilters = appliedFilters.filter(f => f.type === 'Supervisor');
      if (supervisorFilters.length > 0 && !supervisorFilters.some(f => agent.team === f.value)) return false;
      
      // RFC filter is handled differently - we don't filter agents by RFC in the base dataset
      // RFC affects the data through randomization to simulate filtering by reason for call
      
      return true;
    });
    
    // Check if RFC filter is applied - if so, randomize to simulate RFC-specific data
    const hasRFCFilter = appliedFilters.some(f => f.type === 'RFC');
    
    const newChartData = generateRandomChartData(appliedDateRange.from, appliedDateRange.to);
    const newMetrics = hasRFCFilter ? generateRandomMetrics() : calculateMetricsFromData(filteredAgentsForMetrics);
    const newInsights = generateRandomInsights();
    const newNPSImpact = generateRandomNPSImpact();
    const newJibeIQMetrics = generateRandomJibeIQMetrics();
    
    setChartData(newChartData);
    setMetrics(newMetrics);
    setInsightsText(newInsights);
    setNpsImpact(newNPSImpact);
    setJibeIQMetrics(newJibeIQMetrics);
  }, [appliedDateRange, appliedFilters, currentView]);

  // Initialize JibeIQ chart data on mount
  useEffect(() => {
    const initialData = generateJibeIQChartDataForDateRange(appliedDateRange.from, appliedDateRange.to);
    setJibeIQChartData(initialData);
  }, []);

  // Update JibeIQ chart data when the applied date range changes
  useEffect(() => {
    if (activePage === 'jibeiq') {
      const newJibeIQChartData = generateJibeIQChartDataForDateRange(appliedDateRange.from, appliedDateRange.to);
      setJibeIQChartData(newJibeIQChartData);
    }
  }, [appliedDateRange, activePage]);

  // Initialize metrics from agentsData on mount
  useEffect(() => {
    if (currentView === 'manager') {
      // Calculate metrics from Alex Carter's 7 supervisor teams (from teamsDataBase)
      const alexCarterTeams = ['Sara Ali', 'Nadia Fathi', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas'];
      const alexCarterSupervisors = teamsDataBase.filter(team => alexCarterTeams.includes(team.name));
      
      // Calculate NPS from supervisor-level data
      const totalSupervisorNPS = alexCarterSupervisors.reduce((sum, team) => sum + team.nps, 0);
      const overallNPS = Math.round(totalSupervisorNPS / alexCarterSupervisors.length);
      
      // Calculate Jibed vs Un-Jibed from agent data
      const alexCarterAgents = agentsData.filter(agent => alexCarterTeams.includes(agent.team));
      const jibedAgents = alexCarterAgents.filter(a => a.status === 'Jibed');
      const unJibedAgents = alexCarterAgents.filter(a => a.status === 'Un-Jibed');
      
      const jibedNPS = jibedAgents.length > 0 
        ? Math.round(jibedAgents.reduce((sum, a) => sum + a.nps, 0) / jibedAgents.length)
        : 0;
      const unJibedNPS = unJibedAgents.length > 0
        ? Math.round(unJibedAgents.reduce((sum, a) => sum + a.nps, 0) / unJibedAgents.length)
        : 0;
      
      const jibedPercent = Math.round((jibedAgents.length / alexCarterAgents.length) * 100);
      const totalVolume = alexCarterSupervisors.reduce((sum, team) => sum + team.volume, 0);
      const totalSurveys = alexCarterSupervisors.reduce((sum, team) => sum + team.surveys, 0);
      const avgParticipation = alexCarterSupervisors.reduce((sum, team) => sum + team.participation, 0) / alexCarterSupervisors.length;
      const participationPercent = Math.round(avgParticipation);
      
      const totalAccuracy = alexCarterSupervisors.reduce((sum, team) => sum + team.accuracy, 0);
      const accuracyPercent = Math.round(totalAccuracy / alexCarterSupervisors.length);
      const matchCount = Math.floor(totalSurveys * accuracyPercent / 100);
      
      setMetrics({
        customerNPS: { overall: overallNPS, jibed: jibedNPS, unJibed: unJibedNPS },
        jibedStatus: { percent: jibedPercent, agents: alexCarterAgents.length, jibed: jibedAgents.length },
        surveyParticipation: { overall: participationPercent, interactions: totalVolume, predictions: Math.floor(totalVolume * participationPercent / 100) },
        npsAccuracy: { percent: accuracyPercent, responses: totalSurveys, match: matchCount },
        customerResolution: { overall: 90, jibed: 93, unJibed: 86 },
        resolutionAccuracy: { percent: 83, responses: totalSurveys, match: Math.floor(totalSurveys * 0.83) },
        customerCSAT: { overall: 83, jibed: 89, unJibed: 77 },
        csatAccuracy: { percent: 81, responses: totalSurveys, match: Math.floor(totalSurveys * 0.81) }
      });
    } else {
      // Filter agents based on current view
      let filteredAgents = agentsData;
      
      if (currentView === 'supervisor') {
        filteredAgents = agentsData.filter(agent => agent.team === 'Sara Ali');
      }
      
      const initialMetrics = calculateMetricsFromData(filteredAgents);
      setMetrics(initialMetrics);
    }
  }, [currentView]);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage, selectedAgent]);

  // Reset survey login when navigating to survey view
  useEffect(() => {
    if (currentView === 'survey') {
      setSurveyLoggedIn(false);
      setSurveyUsername('');
      setSurveyPassword('');
      setSurveyLoginError(false);
    }
  }, [currentView]);

  // Load hardcoded audit answers when viewing a completed audit
  useEffect(() => {
    if (showQAAuditModal && isViewingCompletedAudit) {
      setSelectedAuditForm('Phone'); // Set default form type for completed audits
      loadCompletedAuditAnswers(currentAuditAgent);
    }
  }, [showQAAuditModal, isViewingCompletedAudit]);

  // Handle click outside for RFC dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rfcDropdownRef.current && !rfcDropdownRef.current.contains(event.target as Node)) {
        setRfcDropdownOpen(false);
      }
      if (bpoDropdownRef.current && !bpoDropdownRef.current.contains(event.target as Node)) {
        setBpoDropdownOpen(false);
      }
      if (siteDropdownRef.current && !siteDropdownRef.current.contains(event.target as Node)) {
        setSiteDropdownOpen(false);
      }
      if (managerDropdownRef.current && !managerDropdownRef.current.contains(event.target as Node)) {
        setManagerDropdownOpen(false);
      }
      if (supervisorDropdownRef.current && !supervisorDropdownRef.current.contains(event.target as Node)) {
        setSupervisorDropdownOpen(false);
      }
      if (agentDropdownRef.current && !agentDropdownRef.current.contains(event.target as Node)) {
        setAgentDropdownOpen(false);
      }
      if (channelDropdownRef.current && !channelDropdownRef.current.contains(event.target as Node)) {
        setChannelDropdownOpen(false);
      }
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
        setCategoryDropdownOpen(false);
      }
      if (subcategoryDropdownRef.current && !subcategoryDropdownRef.current.contains(event.target as Node)) {
        setSubcategoryDropdownOpen(false);
      }
      if (typeDropdownRef.current && !typeDropdownRef.current.contains(event.target as Node)) {
        setTypeDropdownOpen(false);
      }
      if (filtersPanelRef.current && !filtersPanelRef.current.contains(event.target as Node)) {
        setFiltersPanelOpen(false);
      }
      if (viewDropdownRef.current && !viewDropdownRef.current.contains(event.target as Node)) {
        setViewDropdownOpen(false);
      }
      if (chartMenuRef.current && !chartMenuRef.current.contains(event.target as Node)) {
        setChartMenuOpen(false);
      }
    }

    if (rfcDropdownOpen || bpoDropdownOpen || siteDropdownOpen || managerDropdownOpen || supervisorDropdownOpen || agentDropdownOpen || channelDropdownOpen || categoryDropdownOpen || subcategoryDropdownOpen || typeDropdownOpen || filtersPanelOpen || viewDropdownOpen || chartMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [rfcDropdownOpen, bpoDropdownOpen, siteDropdownOpen, managerDropdownOpen, supervisorDropdownOpen, agentDropdownOpen, channelDropdownOpen, categoryDropdownOpen, subcategoryDropdownOpen, typeDropdownOpen, filtersPanelOpen, viewDropdownOpen, chartMenuOpen]);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Allow login without validation
    setIsAuthenticated(true);
    setPasswordError(false);
    // Default to 'Jake' if no username provided
    const normalizedUsername = usernameInput.toLowerCase();
    if (normalizedUsername === 'jake raska' || normalizedUsername === '') {
      setLoggedInUser('Jake');
    } else if (normalizedUsername === 'tim lavin') {
      setLoggedInUser('Tim');
    } else {
      setLoggedInUser('Archer');
    }
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending reset email
    setResetEmailSent(true);
    setTimeout(() => {
      setShowForgotPassword(false);
      setResetEmailSent(false);
      setResetEmail('');
    }, 3000);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsernameInput('');
    setPasswordInput('');
    setPasswordError(false);
    setLoggedInUser('');
    setCurrentView('executive');
    setActivePage('home');
    setAdminSubmenuOpen(false);
    setAnalyticsSubmenuOpen(false);
  };

  const handleSurveyLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Allow login without validation
    setSurveyLoggedIn(true);
    setSurveyLoginError(false);
  };

  // Chart download and fullscreen functions
  const handleDownloadImage = async (format: 'png' | 'jpeg') => {
    if (!chartContainerRef.current) return;
    await downloadChartAsImage(
      chartContainerRef.current,
      format,
      `${showingNPS ? 'nps' : 'resolution'}-performance-chart`
    );
  };

  const handleDownloadPDF = async () => {
    if (!chartContainerRef.current) return;
    await downloadChartAsPDF(
      chartContainerRef.current,
      `${showingNPS ? 'nps' : 'resolution'}-performance-chart`
    );
  };

  const handleDownloadSVG = async () => {
    if (!chartContainerRef.current) return;
    await downloadChartAsSVG(
      chartContainerRef.current,
      `${showingNPS ? 'nps' : 'resolution'}-performance-chart`
    );
  };

  const toggleFullscreen = () => {
    setIsChartFullscreen(!isChartFullscreen);
  };

  const handlePrintChart = () => {
    if (!chartContainerRef.current) return;
    
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    
    const chartHTML = chartContainerRef.current.innerHTML;
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${showingNPS ? 'NPS' : 'Resolution'} Performance Chart</title>
          <style>
            body { margin: 20px; font-family: Helvetica, Arial, sans-serif; }
            @media print {
              body { margin: 0; }
            }
          </style>
        </head>
        <body>
          <h2>${showingNPS ? 'Customer Survey NPS Performance' : 'Customer Resolution Performance'}</h2>
          ${chartHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };


  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg w-[400px]">
          <div className="mb-6 flex justify-center">
            <img src={newLoginLogo} alt="Zacoustic Jibe" className="w-[200px]" />
          </div>
          {!showForgotPassword ? (
            <>
              <h2 className="text-[24px] font-semibold text-center mb-6">Login</h2>
              <form onSubmit={handlePasswordSubmit}>
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => {
                    setUsernameInput(e.target.value);
                    setPasswordError(false);
                  }}
                  placeholder="Username"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md mb-4 text-[14px]"
                  autoFocus
                />
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setPasswordError(false);
                  }}
                  placeholder="Password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md mb-2 text-[14px]"
                />
                <div className="text-right mb-4">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="text-[13px] hover:underline"
                    style={{ color: '#0076CE' }}
                  >
                    Forgot Password?
                  </button>
                </div>
                {passwordError && (
                  <p className="text-red-500 text-[13px] mb-4">Incorrect username or password. Please try again.</p>
                )}
                <button
                  type="submit"
                  className="w-full bg-[#3d3d3d] text-white py-3 rounded-md hover:bg-[#2d2d2d] transition-colors text-[14px] font-semibold"
                >
                  Login
                </button>
              </form>
            </>
          ) : (
            <>
              <h2 className="text-[24px] font-semibold text-center mb-6">Reset Password</h2>
              {!resetEmailSent ? (
                <form onSubmit={handleForgotPasswordSubmit}>
                  <p className="text-[13px] text-gray-600 mb-4 text-center">
                    Enter your email address and we'll send you a link to reset your password.
                  </p>
                  <input
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md mb-4 text-[14px]"
                    required
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="w-full text-white py-3 rounded-md hover:opacity-90 transition-colors text-[14px] font-semibold mb-3"
                    style={{ backgroundColor: '#0076CE' }}
                  >
                    Send Reset Link
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotPassword(false);
                      setResetEmail('');
                    }}
                    className="w-full bg-gray-200 text-gray-700 py-3 rounded-md hover:bg-gray-300 transition-colors text-[14px] font-semibold"
                  >
                    Back to Login
                  </button>
                </form>
              ) : (
                <div className="text-center">
                  <div className="mb-4 p-4 rounded-md" style={{ backgroundColor: '#E8F5E9' }}>
                    <p className="text-[14px]" style={{ color: '#008000' }}>
                      Password reset link has been sent to {resetEmail}
                    </p>
                  </div>
                  <p className="text-[13px] text-gray-600">
                    Check your email for instructions to reset your password.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="jibe-app-shell min-h-screen bg-[#f5f5f5] flex">
      <button
        type="button"
        aria-label={mobileSidebarOpen ? 'Close navigation' : 'Open navigation'}
        title={mobileSidebarOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setMobileSidebarOpen((open) => !open)}
        className="lg:hidden fixed top-3 left-3 z-[181] w-10 h-10 bg-white border border-gray-300 shadow-md flex items-center justify-center text-[#333333]"
      >
        {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {mobileSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileSidebarOpen(false)}
          className="lg:hidden fixed inset-0 z-[160] bg-black/30"
        />
      )}

      {/* Left Sidebar */}
      <div className={`jibe-sidebar w-[200px] flex flex-col fixed inset-y-0 left-0 z-[170] h-screen overflow-visible transition-transform duration-200 lg:translate-x-0 ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`} style={{ background: 'linear-gradient(to bottom, #ffffff 0%, #2f2f2f 100%)' }}>
        {/* Logo and Navigation */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
          <div className="pb-2 px-2 flex justify-center" style={{ marginTop: '-20px' }}>
            <img src={logoImage} alt="JPro" style={{ width: '260px', maxWidth: 'none' }} />
          </div>

          <nav className="mt-2">
            <div 
              className={`px-6 py-3 text-[14px] cursor-pointer ${activePage === 'home' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
              onClick={() => setActivePage('home')}
            >
              Home
            </div>
            {currentView !== 'agent' && (
              <div 
                className={`px-6 py-3 text-[14px] cursor-pointer ${activePage === 'analytics' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                onClick={() => setActivePage('analytics')}
              >
                Analytics Hub
              </div>
            )}
            {(currentView === 'admin' || currentView === 'manager' || currentView === 'supervisor') && (
              <div 
                className={`px-6 py-3 text-[14px] cursor-pointer ${activePage === 'jibeiq' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                onClick={() => setActivePage('jibeiq')}
              >
                Quality Assurance
              </div>
            )}
            {(currentView === 'admin' || currentView === 'manager' || currentView === 'supervisor') && (
              <div 
                className={`px-6 py-3 text-[14px] cursor-pointer ${activePage === 'coaching' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                onClick={() => setActivePage('coaching')}
              >
                Coaching
              </div>
            )}
            {(currentView === 'admin' || currentView === 'executive' || currentView === 'manager' || currentView === 'supervisor') && (
              <div 
                className={`px-6 py-3 text-[14px] cursor-pointer flex items-center gap-2 ${activePage === 'reportinghub' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                onClick={() => setActivePage('reportinghub')}
              >
                <span>Reporting Hub</span>
              </div>
            )}
            {currentView !== 'agent' && (
              <div 
                className={`px-6 py-3 text-[14px] cursor-pointer flex items-center gap-2 ${activePage === 'lightyear' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                onClick={() => setActivePage('lightyear')}
              >
                <span>Jibe AI</span>
                <span className="text-[10px] text-gray-400 bg-gray-700 px-2 py-0.5 rounded">Beta</span>
              </div>
            )}
            {currentView !== 'supervisor' && currentView !== 'agent' && (
              <>
                <div 
                  className={`px-6 py-3 text-[14px] flex items-center justify-between cursor-pointer ${activePage === 'admin' || activePage === 'heatmap' || activePage === 'settings' || activePage === 'loadingpage' || activePage === 'surveys' || activePage === 'loginscreen' || activePage === 'alt-designs' || activePage === 'one-question' || activePage === 'three-questions' || activePage === 'home-page-alt' || activePage === 'roi' || activePage === 'agentsurvey' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                  onClick={() => {
                    setActivePage('admin');
                    setAdminSubmenuOpen(true);
                  }}
                >
                  <span>Admin</span>
                  {(activePage === 'admin' || activePage === 'heatmap' || activePage === 'settings' || activePage === 'loadingpage' || activePage === 'surveys' || activePage === 'loginscreen' || activePage === 'alt-designs' || activePage === 'one-question' || activePage === 'three-questions' || activePage === 'home-page-alt' || activePage === 'roi' || activePage === 'agentsurvey') ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </div>
                {(activePage === 'admin' || activePage === 'heatmap' || activePage === 'settings' || activePage === 'loadingpage' || activePage === 'surveys' || activePage === 'loginscreen' || activePage === 'alt-designs' || activePage === 'one-question' || activePage === 'three-questions' || activePage === 'home-page-alt' || activePage === 'roi' || activePage === 'agentsurvey') && adminSubmenuOpen && (
                  <div className="pl-10 py-2">
                    <div 
                      className={`px-6 py-2 text-[13px] cursor-pointer ${activePage === 'heatmap' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                      onClick={() => setActivePage('heatmap')}
                    >
                      Heatmap
                    </div>
                    {(currentView === 'admin' || currentView === 'manager' || currentView === 'executive') && (
                      <>
                        <div 
                          className={`px-6 py-2 text-[13px] cursor-pointer ${activePage === 'settings' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                          onClick={() => setActivePage('settings')}
                        >
                          Settings
                        </div>
                        <div 
                          className={`px-6 py-2 text-[13px] cursor-pointer ${activePage === 'loadingpage' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                          onClick={() => setActivePage('loadingpage')}
                        >
                          Loading Page
                        </div>
                        <div
                          className={`px-6 py-2 text-[13px] cursor-pointer ${activePage === 'surveys' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                          onClick={() => setActivePage('surveys')}
                        >
                          Surveys
                        </div>
                        <div
                          className={`px-6 py-2 text-[13px] cursor-pointer ${activePage === 'loginscreen' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                          onClick={() => setActivePage('loginscreen')}
                        >
                          Log in screen
                        </div>
                        <div
                          className={`px-6 py-2 text-[13px] cursor-pointer ${activePage === 'agentsurvey' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                          onClick={() => setActivePage('agentsurvey')}
                        >
                          Agent Survey
                        </div>
                        <div
                          className={`px-6 py-2 text-[13px] flex items-center justify-between cursor-pointer ${(activePage === 'alt-designs' || activePage === 'one-question' || activePage === 'three-questions' || activePage === 'home-page-alt' || activePage === 'roi') ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                          onClick={() => {
                            setActivePage('alt-designs');
                            setAltDesignsSubmenuOpen(!altDesignsSubmenuOpen);
                          }}
                        >
                          <span>Alt Designs</span>
                          {(activePage === 'alt-designs' || activePage === 'one-question' || activePage === 'three-questions' || activePage === 'home-page-alt' || activePage === 'roi') && altDesignsSubmenuOpen ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </div>
                        {(activePage === 'alt-designs' || activePage === 'one-question' || activePage === 'three-questions' || activePage === 'home-page-alt' || activePage === 'roi') && altDesignsSubmenuOpen && (
                          <div className="pl-6 py-2">
                            <div
                              className={`px-6 py-2 text-[13px] cursor-pointer ${activePage === 'one-question' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                              onClick={() => setActivePage('one-question')}
                            >
                              1 Question
                            </div>
                            <div
                              className={`px-6 py-2 text-[13px] cursor-pointer ${activePage === 'three-questions' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                              onClick={() => setActivePage('three-questions')}
                            >
                              3 Questions
                            </div>
                            <div
                              className={`px-6 py-2 text-[13px] cursor-pointer ${activePage === 'home-page-alt' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                              onClick={() => setActivePage('home-page-alt')}
                            >
                              Home Page
                            </div>
                            <div
                              className={`px-6 py-2 text-[13px] cursor-pointer ${activePage === 'roi' ? 'text-[#0076CE] font-semibold' : 'text-[#333333] font-semibold'}`}
                              onClick={() => setActivePage('roi')}
                            >
                              ROI
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </>
            )}
            <div 
              className="px-6 py-3 text-[14px] cursor-pointer text-[#333333]"
              onClick={handleLogout}
            >
              Logout
            </div>
          </nav>
        </div>
        
        {/* User Profile at Bottom */}
        <div className="px-6 pb-6 pt-3 flex-shrink-0">
          <div className="text-white text-[13px] mb-3 pb-3 border-b border-gray-400">
            {currentView === 'supervisor' ? 'Sara Ali' : currentView === 'manager' ? 'Alex Carter' : currentView === 'agent' ? 'Maria Santos' : loggedInUser === 'Tim' ? 'Tim Lavin' : loggedInUser === 'Archer' ? 'Archer Alvandi' : 'Jake Raska'}
          </div>
          <div className="flex items-center justify-between">
            <div 
              className="w-11 h-11 rounded-full overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-400 transition-all"
              onClick={() => setProfilePhotoModalOpen(true)}
              title="Click to change photo"
            >
              <img 
                src={customProfilePhoto || (currentView === 'supervisor' ? saraAliProfileImage : currentView === 'manager' ? alexCarterProfileImage : currentView === 'agent' ? mariaSantosProfileImage : loggedInUser === 'Tim' ? timProfileImage : loggedInUser === 'Archer' ? archerProfileImage : profileImage)} 
                alt={currentView === 'supervisor' ? 'Sara Ali' : currentView === 'manager' ? 'Alex Carter' : currentView === 'agent' ? 'Maria Santos' : loggedInUser === 'Tim' ? 'Tim Lavin' : loggedInUser === 'Archer' ? 'Archer Alvandi' : 'Jake Raska'} 
                className="w-full h-full object-cover" 
              />
            </div>
            
            {/* View Dropdown */}
            <div className="relative" ref={viewDropdownRef}>
              <button 
                onClick={() => setViewDropdownOpen(!viewDropdownOpen)}
                className="text-white text-[12px] flex items-center gap-1 hover:text-gray-300"
              >
                {currentView === 'executive' ? 'Executive' : currentView === 'manager' ? 'Manager' : currentView === 'supervisor' ? 'Supervisor' : currentView === 'agent' ? 'Agent' : currentView === 'survey' ? 'Survey' : 'Admin'}
                <ChevronDown className="w-3 h-3" />
              </button>
              {viewDropdownOpen && (
                <div className="absolute bottom-full right-0 mb-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 min-w-[140px]">
                  <button
                    onClick={() => {
                      setCurrentView('admin');
                      setViewDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-[12px] hover:bg-gray-100 text-gray-800"
                  >
                    Admin View
                  </button>
                  <button
                    onClick={() => {
                      setCurrentView('manager');
                      setViewDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-[12px] hover:bg-gray-100 text-gray-800"
                  >
                    Manager View
                  </button>
                  <button
                    onClick={() => {
                      setCurrentView('supervisor');
                      setViewDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-[12px] hover:bg-gray-100 text-gray-800"
                  >
                    Supervisor View
                  </button>
                  <button
                    onClick={() => {
                      setCurrentView('agent');
                      setViewDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-[12px] hover:bg-gray-100 text-gray-800"
                  >
                    Agent View
                  </button>
                  <button
                    onClick={() => {
                      setCurrentView('executive');
                      setViewDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-[12px] hover:bg-gray-100 text-gray-800"
                  >
                    Executive View
                  </button>
                  <button
                    onClick={() => {
                      setCurrentView('survey');
                      setViewDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-[12px] hover:bg-gray-100 text-gray-800"
                  >
                    Survey View
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Conditional Rendering */}
      {activePage === 'admin' ? (
        <AdminPage />
      ) : activePage === 'heatmap' ? (
        <HeatmapPage />
      ) : activePage === 'settings' ? (
        <SettingsPage
          npsGoal={npsGoal}
          setNpsGoal={setNpsGoal}
          resolutionGoal={resolutionGoal}
          setResolutionGoal={setResolutionGoal}
          ahtGoal={ahtGoal}
          setAhtGoal={setAhtGoal}
          qaScoreGoal={qaScoreGoal}
          setQaScoreGoal={setQaScoreGoal}
          weeklyJibeSessionsGoal={weeklyJibeSessionsGoal}
          setWeeklyJibeSessionsGoal={setWeeklyJibeSessionsGoal}
          weeklyAuditsSupGoal={weeklyAuditsSupGoal}
          setWeeklyAuditsSupGoal={setWeeklyAuditsSupGoal}
          weeklyAuditsQAGoal={weeklyAuditsQAGoal}
          setWeeklyAuditsQAGoal={setWeeklyAuditsQAGoal}
          npsYellowThreshold={npsYellowThreshold}
          setNpsYellowThreshold={setNpsYellowThreshold}
          npsRedThreshold={npsRedThreshold}
          setNpsRedThreshold={setNpsRedThreshold}
          resolutionYellowThreshold={resolutionYellowThreshold}
          setResolutionYellowThreshold={setResolutionYellowThreshold}
          resolutionRedThreshold={resolutionRedThreshold}
          setResolutionRedThreshold={setResolutionRedThreshold}
          ahtYellowThreshold={ahtYellowThreshold}
          setAhtYellowThreshold={setAhtYellowThreshold}
          ahtRedThreshold={ahtRedThreshold}
          setAhtRedThreshold={setAhtRedThreshold}
          qaScoreYellowThreshold={qaScoreYellowThreshold}
          setQaScoreYellowThreshold={setQaScoreYellowThreshold}
          qaScoreRedThreshold={qaScoreRedThreshold}
          setQaScoreRedThreshold={setQaScoreRedThreshold}
        />
      ) : activePage === 'loadingpage' ? (
        <LoadingPage />
      ) : activePage === 'surveys' ? (
        <SurveysPage />
      ) : activePage === 'loginscreen' ? (
        <div className="flex-1 ml-0 lg:ml-[200px] min-h-screen bg-[#f5f5f5] flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg shadow-lg w-[400px]">
            <div className="mb-6 flex justify-center">
              <img src={newLoginLogo} alt="Zacoustic Jibe" className="w-[200px]" />
            </div>
            {!showForgotPassword ? (
              <>
                <h2 className="text-[24px] font-semibold text-center mb-6">Login</h2>
                <form onSubmit={handlePasswordSubmit}>
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={(e) => {
                      setUsernameInput(e.target.value);
                      setPasswordError(false);
                    }}
                    placeholder="Username"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md mb-4 text-[14px]"
                    autoFocus
                  />
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      setPasswordError(false);
                    }}
                    placeholder="Password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md mb-2 text-[14px]"
                  />
                  <div className="text-right mb-4">
                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(true)}
                      className="text-[13px] hover:underline"
                      style={{ color: '#0076CE' }}
                    >
                      Forgot Password?
                    </button>
                  </div>
                  {passwordError && (
                    <p className="text-red-500 text-[13px] mb-4">Incorrect username or password. Please try again.</p>
                  )}
                  <button
                    type="submit"
                    className="w-full bg-[#3d3d3d] text-white py-3 rounded-md hover:bg-[#2d2d2d] transition-colors text-[14px] font-semibold"
                  >
                    Login
                  </button>
                </form>
              </>
            ) : (
              <>
                <h2 className="text-[24px] font-semibold text-center mb-6">Reset Password</h2>
                {!resetEmailSent ? (
                  <form onSubmit={handleForgotPasswordSubmit}>
                    <p className="text-[13px] text-gray-600 mb-4 text-center">
                      Enter your email address and we'll send you a link to reset your password.
                    </p>
                    <input
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="Email Address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-md mb-4 text-[14px]"
                      required
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="w-full text-white py-3 rounded-md hover:opacity-90 transition-colors text-[14px] font-semibold mb-3"
                      style={{ backgroundColor: '#0076CE' }}
                    >
                      Send Reset Link
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowForgotPassword(false);
                        setResetEmail('');
                      }}
                      className="w-full bg-gray-200 text-gray-700 py-3 rounded-md hover:bg-gray-300 transition-colors text-[14px] font-semibold"
                    >
                      Back to Login
                    </button>
                  </form>
                ) : (
                  <div className="text-center">
                    <div className="mb-4 p-4 rounded-md" style={{ backgroundColor: '#E8F5E9' }}>
                      <p className="text-[14px]" style={{ color: '#008000' }}>
                        Password reset link has been sent to {resetEmail}
                      </p>
                    </div>
                    <p className="text-[13px] text-gray-600 mb-4">
                      Please check your email and follow the instructions to reset your password.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setShowForgotPassword(false);
                        setResetEmail('');
                        setResetEmailSent(false);
                      }}
                      className="w-full text-white py-3 rounded-md hover:opacity-90 transition-colors text-[14px] font-semibold"
                      style={{ backgroundColor: '#0076CE' }}
                    >
                      Back to Login
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      ) : activePage === 'jibeiq' ? (
        <div className={`flex-1 ml-0 lg:ml-[200px] min-h-screen ${showQAAuditModal ? 'overflow-hidden h-screen' : ''}`}>
          {/* Header Section */}
          <div className="bg-[#f5f5f5] py-4 sticky top-0 z-[120]">
            <div className="max-w-[1400px] px-4 sm:px-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                <div>
                  <h1 className="text-[30px] font-normal mb-1">
                    {currentView === 'supervisor' ? 'Hello, Sara!' : currentView === 'manager' ? 'Hello, Alex!' : currentView === 'admin' ? (loggedInUser === 'Tim' ? 'Hello, Tim!' : loggedInUser === 'Archer' ? 'Hello, Archer!' : 'Hello, Jake!') : loggedInUser === 'Tim' ? 'Hello, Tim!' : loggedInUser === 'Archer' ? 'Hello, Archer!' : 'Hello, Jake!'}
                  </h1>
                  <p className="text-[13px] text-[#0076CE]">Here's what's happening today</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  <DateRangePicker 
                    defaultRange={dateRange}
                    onRangeSelect={(range) => {
                      setDateRange(range);
                      const dateChanged = JSON.stringify(range) !== JSON.stringify(appliedDateRange);
                      const filtersChanged = JSON.stringify(jibeiqActiveFilters.sort()) !== JSON.stringify(jibeiqAppliedFilters.sort());
                      setHasPendingChanges(dateChanged || filtersChanged);
                    }}
                  />
                  
                  {/* Active Filters Display */}
                  <div className="min-h-[44px] max-w-[calc(100%-100px)]">
                    {jibeiqActiveFilters.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {jibeiqActiveFilters.map((filter, index) => (
                          <div 
                            key={`${filter.type}-${filter.value}-${index}`}
                            className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 border border-blue-300 rounded text-[13px]"
                          >
                            <span className="font-medium">{filter.type}:</span>
                            <span>{filter.value}</span>
                            <button 
                              onClick={() => {
                                setJibeiqActiveFilters(prev => {
                                  const newFilters = prev.filter(f => !(f.type === filter.type && f.value === filter.value));
                                  const filtersChanged = JSON.stringify(newFilters.sort()) !== JSON.stringify(jibeiqAppliedFilters.sort());
                                  setHasPendingChanges(filtersChanged || JSON.stringify(dateRange) !== JSON.stringify(appliedDateRange));
                                  return newFilters;
                                });
                              }}
                              className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="shadow-md rounded-lg relative shrink-0 bg-white">
                    <button 
                      onClick={() => {
                        setJibeiqAppliedFilters(jibeiqActiveFilters);
                        setAppliedDateRange(dateRange);
                        setHasPendingChanges(false);
                      }}
                      className="w-full px-4 py-2 bg-white border border-gray-400 rounded-lg shadow-sm text-[13px] text-[#0076CE] hover:bg-gray-50"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* JibeIQ Content */}
          <div className="max-w-[1400px] mt-6 px-4 sm:px-8 pb-8">
            {/* Top Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
              {/* Your Picks Card */}
              <div className="bg-white shadow-md px-7 py-7 rounded-lg" style={{ borderLeft: '4px solid #0076CE' }}>
                <h2 className="text-center text-[17px] font-normal mb-6 text-[#0076CE] flex items-center justify-center gap-2">
                  <Star className="w-5 h-5" />
                  Your Picks
                </h2>
                <div className="text-center mb-4">
                  <div className="text-[52px] font-normal leading-none">{jibeIQMetrics.yourPicks}%</div>
                </div>
                <div className="text-center text-[13px] text-gray-600">
                  Followed suggestions during this period
                </div>
              </div>

              {/* QA Productivity Card */}
              <div className="bg-white shadow-md px-7 py-7 rounded-lg" style={{ borderLeft: '4px solid #0076CE' }}>
                <h2 className="text-center text-[17px] font-normal mb-6 text-[#0076CE] flex items-center justify-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  QA Productivity
                </h2>
                <div className="text-center mb-4">
                  <div className="text-[52px] font-normal leading-none">{jibeIQMetrics.qaProductivity.completed} / {jibeIQMetrics.qaProductivity.goal}</div>
                </div>
                <div className="text-center text-[13px] text-gray-600">
                  Completed vs. Goal = {Math.round((jibeIQMetrics.qaProductivity.completed / jibeIQMetrics.qaProductivity.goal) * 100)}%
                </div>
              </div>
            </div>

            {/* QA Scores Chart */}
            <div className="bg-white shadow-md px-7 py-7 rounded-lg">
              <div className="flex gap-6">
                {/* Left side - Chart */}
                <div className="flex-1">
                  <div className="mb-4">
                    <h2 className="text-[17px] font-normal text-[#0076CE] mb-4 flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      QA Scores and Productivity Over Time
                    </h2>
                  </div>
                  
                  <div className="text-[13px] font-normal mb-3">
                    {format(appliedDateRange.from, 'MMM d, yyyy')} - {format(appliedDateRange.to, 'MMM d, yyyy')}
                  </div>

                  <div className="relative border border-gray-300 p-4 rounded-lg shadow-sm">
                    <ResponsiveContainer width="100%" height={266}>
                      <ComposedChart
                        data={jibeIQChartData}
                        margin={{ top: 10, right: 40, left: 10, bottom: 10 }}
                      >
                        <CartesianGrid strokeDasharray="0" stroke="#d1d5db" vertical={false} />
                        <XAxis 
                          dataKey="date" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 10, fill: '#9ca3af' }}
                        />
                        <YAxis 
                          domain={[0, 100]}
                          ticks={[0, 25, 50, 75, 100]}
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 10, fill: '#9ca3af' }}
                        />
                        <Tooltip 
                          contentStyle={{ fontSize: '12px' }}
                        />
                        <Bar
                          dataKey="productivity"
                          name="jibeiq-productivity"
                          fill="#22c55e"
                          barSize={12}
                        />
                        <Line
                          type="monotone"
                          dataKey="scores"
                          name="jibeiq-scores"
                          stroke="#2563eb"
                          strokeWidth={2}
                          dot={false}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>

                    {/* Legend */}
                    <div className="absolute bottom-2 right-2 flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-[#22c55e]"></div>
                        <span className="text-[10px] text-gray-700">Productivity</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-0.5 bg-[#2563eb]"></div>
                        <span className="text-[10px] text-gray-700">Scores</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right side - Average QA Score */}
                <div className="flex-shrink-0 flex flex-col gap-2">
                  <div style={{ height: '70px' }} className="flex items-center justify-center">
                    <div className="relative">
                      <select 
                        className="px-4 py-2 border border-gray-400 rounded text-[12px] bg-white pr-10 appearance-none min-w-[240px]"
                        value={selectedJibeIQAuditForm}
                        onChange={(e) => handleJibeIQAuditFormChange(e.target.value)}
                      >
                        <option>Phone</option>
                        <option>Email</option>
                        <option>SMS</option>
                        <option>Form</option>
                      </select>
                      <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600" />
                    </div>
                  </div>
                  <div className="border border-gray-300 rounded-lg shadow-sm p-4 flex flex-col justify-center -mt-1" style={{ height: '145px', borderLeft: '4px solid #0076CE' }}>
                    <div className="text-center">
                      <h3 className="text-[15px] font-normal mb-2 text-[#0076CE]">Average QA Score</h3>
                      <div className="text-[56px] font-normal leading-none mb-2">{jibeIQMetrics.averageQAScore}%</div>
                      <div className="text-[13px] text-gray-600">During this period</div>
                    </div>
                  </div>
                  <div className="border border-gray-300 rounded-lg shadow-sm p-4 flex flex-col justify-center" style={{ height: '145px', borderLeft: '4px solid #0076CE' }}>
                    <div className="text-center">
                      <h3 className="text-[15px] font-normal mb-2 text-[#0076CE]">Audits Completed</h3>
                      <div className="text-[56px] font-normal leading-none mb-2">127</div>
                      <div className="text-[13px] text-gray-600">This period</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Suggested Audit (Top Pick) */}
            <div className="bg-white shadow-md rounded-lg mt-2 overflow-hidden">
              <div className="bg-[#0066cc] text-white px-7 py-4 flex items-center justify-between">
                <h2 className="text-[15px] font-normal flex items-center gap-2">
                  Suggested Audit (Top Pick) <span className="text-yellow-400">⭐</span>
                </h2>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      setCurrentAuditAgent(currentTopPick);
                      setIsViewingCompletedAudit(false);
                      setAuditAnswers({});
                      setCriticalErrors({});
                      setJibeSession(null);
                      setSelectedAuditForm(''); // Reset form type for new audits
                      setShowQAAuditModal(true);
                    }}
                    className="px-4 py-1.5 bg-gray-100 text-gray-700 border border-gray-300 rounded text-[13px] hover:bg-gray-200"
                  >
                    Audit
                  </button>
                  <button 
                    onClick={handleSkipTopPick}
                    className="px-4 py-1.5 border border-white text-white rounded text-[13px] hover:bg-blue-700"
                  >
                    Skip
                  </button>
                </div>
              </div>
              <div className="px-7 py-4">
                <div className="grid grid-cols-6 gap-6">
                  <div>
                    <div className="text-[11px] text-gray-600 mb-1">Agent</div>
                    <div className="text-[13px]">{currentTopPick.agent}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-gray-600 mb-1">Reason for Contact</div>
                    <div className="text-[13px]">{currentTopPick.reason}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-gray-600 mb-1">Volume</div>
                    <div className="text-[13px]">{currentTopPick.volume}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-gray-600 mb-1">RFC KPI</div>
                    <div className="text-[13px]">{currentTopPick.rfcNps} NPS</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-gray-600 mb-1">AHT</div>
                    <div className="text-[13px]">{currentTopPick.aht}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-gray-600 mb-1">Jibe Survey Response</div>
                    <div className="text-[13px]">NPS: Detractor</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Suggested Evaluations (More Picks) */}
            <div className="bg-white shadow-md rounded-lg mt-2">
              <div className="px-7 py-4 flex items-center justify-between border-b border-gray-200">
                <h2 className="text-[15px] font-normal text-[#0076CE]">Suggested Evaluations (More Picks)</h2>
                <button 
                  onClick={() => {
                    setShowAllInteractions(true);
                    setAllInteractionsPage(1);
                    setAllInteractionsSearch('');
                    setAllInteractionsDateRange(null);
                  }}
                  className="px-4 py-1.5 border border-gray-400 rounded text-[13px] bg-white hover:bg-gray-50"
                >
                  Search all interactions
                </button>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left px-7 py-3 text-[12px] font-semibold text-[#0076CE]">Agent</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Reason for Contact</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Volume</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold text-[#0076CE]">RFC KPI</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold text-[#0076CE]">AHT</th>
                    <th className="text-center px-7 py-3 text-[12px] font-semibold text-[#0076CE]">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {remainingAgents.map((agent, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="px-7 py-3 text-[12px]">{agent.agent}</td>
                      <td className="px-4 py-3 text-[12px]">{agent.reason}</td>
                      <td className="px-4 py-3 text-[12px]">{agent.volume}</td>
                      <td className="px-4 py-3 text-[12px]">{agent.rfcNps} NPS</td>
                      <td className="px-4 py-3 text-[12px]">{agent.aht}</td>
                      <td className="px-7 py-3 text-center">
                        <button 
                          onClick={() => {
                            setCurrentAuditAgent(agent);
                            setIsViewingCompletedAudit(false);
                            setAuditAnswers({});
                            setCriticalErrors({});
                            setJibeSession(null);
                            setShowQAAuditModal(true);
                          }}
                          className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-gray-100 text-gray-700 hover:bg-gray-200"
                        >
                          Audit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Recently Audited */}
            <div className="bg-white shadow-md rounded-lg mt-2 mb-8">
              <div className="px-7 py-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-[15px] font-normal text-[#0076CE]">Recently Audited</h2>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      setShowViewAllAudits(true);
                      setViewAllAuditsSearch('');
                    }}
                    className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-white text-gray-700 hover:bg-gray-50"
                  >
                    View All
                  </button>
                  <button 
                    onClick={exportAuditsToExcel}
                    className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-white text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                  >
                    Export
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left px-7 py-3 text-[12px] font-semibold text-[#0076CE]">Interaction ID</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold text-[#0076CE]">When</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Reason for Contact</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Agent</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Pick Choice</th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold text-[#0076CE]">QA Score</th>
                    <th className="text-center px-7 py-3 text-[12px] font-semibold text-[#0076CE]">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentlyAuditedAgents.map((auditedAgent, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="px-7 py-3 text-[12px]">{auditedAgent.interactionId}</td>
                      <td className="px-4 py-3 text-[12px]">{auditedAgent.when}</td>
                      <td className="px-4 py-3 text-[12px]">{auditedAgent.reason}</td>
                      <td className="px-4 py-3 text-[12px]">{auditedAgent.agent}</td>
                      <td className="px-4 py-3 text-[12px]">
                        <span className={auditedAgent.pickChoice === 'Followed Suggestion' ? 'text-black' : 'text-red-500'}>
                          {auditedAgent.pickChoice}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[12px]">{auditedAgent.qaScore}</td>
                      <td className="px-7 py-3 text-center">
                        <button 
                          onClick={() => {
                            setCurrentAuditAgent(auditedAgent);
                            setIsViewingCompletedAudit(true);
                            setSelectedAuditForm('Phone');
                            setShowQAAuditModal(true);
                          }}
                          className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-white text-gray-700 hover:bg-gray-50"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : activePage === 'coaching' ? (
        selectedAgent ? (
          <div className="flex-1 ml-0 lg:ml-[200px]">
            <AgentPage agentName={formatAgentName(selectedAgent)} onBack={() => setSelectedAgent(null)} />
          </div>
        ) : (
        <div className="flex-1 ml-0 lg:ml-[200px] min-h-screen">
          {/* Header Section */}
          <div className="bg-[#f5f5f5] py-4 sticky top-0 z-[120]">
            <div className="max-w-[1400px] px-4 sm:px-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                <div>
                  <h1 className="text-[30px] font-normal mb-1">
                    {currentView === 'supervisor' ? 'Hello, Sara!' : currentView === 'manager' ? 'Hello, Alex!' : loggedInUser === 'Tim' ? 'Hello, Tim!' : loggedInUser === 'Archer' ? 'Hello, Archer!' : 'Hello, Jake!'}
                  </h1>
                  <p className="text-[13px] text-[#0076CE]">Here's what's happening today</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  <DateRangePicker 
                    defaultRange={dateRange}
                    onRangeSelect={(range) => {
                      setDateRange(range);
                      const dateChanged = JSON.stringify(range) !== JSON.stringify(appliedDateRange);
                      const filtersChanged = JSON.stringify(activeFilters.sort()) !== JSON.stringify(appliedFilters.sort());
                      setHasPendingChanges(dateChanged || filtersChanged);
                    }}
                  />
                  
                  <div className="shadow-md rounded-lg relative shrink-0 bg-white">
                    <button 
                      onClick={() => {
                        setAppliedFilters(activeFilters);
                        setAppliedDateRange(dateRange);
                        setHasPendingChanges(false);
                      }}
                      className="w-full px-4 py-2 bg-white border border-gray-400 rounded-lg shadow-sm text-[13px] text-[#0076CE] hover:bg-gray-50"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Coaching Content */}
          <div className="max-w-[1400px] mt-6 px-4 sm:px-8 pb-8">
            {/* Top Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
              <div className="bg-white shadow-md px-7 py-7 rounded-lg border-l-4 border-[#0076CE]">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <ClipboardList className="w-5 h-5" style={{ color: '#0076CE' }} />
                  <h2 className="text-center text-[13px] font-semibold text-[#0076CE]">Coaching Sessions Available</h2>
                </div>
                <div className="text-center mb-4">
                  <div className="text-[52px] font-normal leading-none">12</div>
                </div>
                <div className="text-center text-[11px] text-gray-600">
                  Number of QA evaluations that have been submitted and require coaching
                </div>
              </div>

              <div className="bg-white shadow-md px-7 py-7 rounded-lg border-l-4 border-[#0076CE]">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <CheckCircle2 className="w-5 h-5" style={{ color: '#0076CE' }} />
                  <h2 className="text-center text-[13px] font-semibold text-[#0076CE]">Coaching Sessions Completed</h2>
                </div>
                <div className="text-center mb-4">
                  <div className="text-[52px] font-normal leading-none">8</div>
                </div>
                <div className="text-center text-[11px] text-gray-600">
                  66% of your coaching sessions completed within this date range
                </div>
              </div>

              <div className="bg-white shadow-md px-7 py-7 rounded-lg border-l-4 border-[#0076CE]">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Clock className="w-5 h-5" style={{ color: '#0076CE' }} />
                  <h2 className="text-center text-[13px] font-semibold text-[#0076CE]">Speed to Deliver Coaching</h2>
                </div>
                <div className="text-center mb-4">
                  <div className="text-[52px] font-normal leading-none">27H 18M</div>
                </div>
                <div className="text-center text-[11px] text-gray-600">
                  Median time between QA submission and coaching session completed
                </div>
              </div>

              <div className="bg-white shadow-md px-7 py-7 rounded-lg border-l-4 border-[#0076CE]">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Award className="w-5 h-5" style={{ color: '#0076CE' }} />
                  <h2 className="text-center text-[13px] font-semibold text-[#0076CE]">Coaching Success Rate</h2>
                </div>
                <div className="text-center mb-4">
                  <div className="text-[52px] font-normal leading-none">72%</div>
                </div>
                <div className="text-center text-[11px] text-gray-600">
                  Percentage of agents whose post-coaching Jibe metrics improved
                </div>
              </div>
            </div>

            {/* Coaching Impact Section */}
            <div className="bg-white shadow-md px-7 py-7 rounded-lg mb-6">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5" style={{ color: '#0076CE' }} />
                <h2 className="text-[17px] font-normal" style={{ color: '#0076CE' }}>Coaching Impact</h2>
              </div>
              
              {/* Customer Metrics Change Charts */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* NPS Chart */}
                <div>
                  <h3 className="text-[15px] font-normal mb-4">NPS Change</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={[
                      { metric: 'NPS', previous: 28, next: 55 }
                    ]} barSize={40}>
                      <CartesianGrid strokeDasharray="0" stroke="#d1d5db" vertical={false} />
                      <XAxis dataKey="metric" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #d1d5db',
                          borderRadius: '6px',
                          fontSize: '12px'
                        }}
                        formatter={(value: number) => `${value}`}
                      />
                      <Bar dataKey="previous" fill="#0076CE" name="Prev NPS" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="next" fill="#22c55e" name="Next NPS" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Resolution Chart */}
                <div>
                  <h3 className="text-[15px] font-normal mb-4">Resolution Change</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={[
                      { metric: 'Resolution', previous: 68, next: 84 }
                    ]} barSize={40}>
                      <CartesianGrid strokeDasharray="0" stroke="#d1d5db" vertical={false} />
                      <XAxis dataKey="metric" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #d1d5db',
                          borderRadius: '6px',
                          fontSize: '12px'
                        }}
                        formatter={(value: number) => `${value}%`}
                      />
                      <Bar dataKey="previous" fill="#0076CE" name="Prev Resolution" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="next" fill="#22c55e" name="Next Resolution" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* AHT Chart */}
                <div>
                  <h3 className="text-[15px] font-normal mb-4">AHT Change</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={[
                      { metric: 'AHT', previous: 512, next: 407 }
                    ]} barSize={40}>
                      <CartesianGrid strokeDasharray="0" stroke="#d1d5db" vertical={false} />
                      <XAxis dataKey="metric" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #d1d5db',
                          borderRadius: '6px',
                          fontSize: '12px'
                        }}
                        formatter={(value: number) => {
                          const minutes = Math.floor(value / 60);
                          const seconds = value % 60;
                          return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
                        }}
                      />
                      <Bar dataKey="previous" fill="#0076CE" name="Prev AHT" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="next" fill="#22c55e" name="Next AHT" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-6 mt-4 text-[11px]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#0076CE]"></div>
                  <span>Previous 5 Customer Surveys</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#22c55e]"></div>
                  <span>Next 5 Customer Surveys</span>
                </div>
              </div>
            </div>

            {/* Coaching Required Table */}
            <div className="bg-white shadow-md rounded-lg mb-6">
              <div className="px-7 py-4 border-b border-gray-200">
                <h2 className="text-[15px] font-normal" style={{ color: '#0076CE' }}>Coaching Required</h2>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left px-7 py-3 text-[12px] font-semibold text-[#0076CE]">Agent</th>
                    <th className="text-center px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Reason for Contact</th>
                    <th className="text-center px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Audit Date</th>
                    <th className="text-center px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Audit Score</th>
                    <th className="text-center px-7 py-3 text-[12px] font-semibold text-[#0076CE]">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="px-7 py-3 text-[12px]">Jose Ramirez</td>
                    <td className="px-4 py-3 text-[12px] text-center">Outage / Blackout</td>
                    <td className="px-4 py-3 text-[12px] text-center">12/01 12:23</td>
                    <td className="px-4 py-3 text-[12px] text-center">27%</td>
                    <td className="px-7 py-3 text-center">
                      <button 
                        className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-gray-100 text-gray-700 hover:bg-gray-200"
                        onClick={() => {
                          setCurrentAuditAgent({ 
                            agent: 'Jose Ramirez',
                            interactionId: 'COACH001',
                            supervisor: 'Hassan Ahmed',
                            reasonForContact: 'Outage / Blackout',
                            channel: 'Phone',
                            csat: 'Dissatisfied',
                            resolution: 'No',
                            dateOfCall: 'Dec 1, 2025 - 12:23 PM',
                            ait: '32:45'
                          });
                          setIsViewingCompletedAudit(true);
                          setShowQAAuditModal(true);
                        }}
                      >
                        Coach
                      </button>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-7 py-3 text-[12px]">Miguel Reyes</td>
                    <td className="px-4 py-3 text-[12px] text-center">Refund</td>
                    <td className="px-4 py-3 text-[12px] text-center">12/02 16:55</td>
                    <td className="px-4 py-3 text-[12px] text-center">38%</td>
                    <td className="px-7 py-3 text-center">
                      <button 
                        className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-gray-100 text-gray-700 hover:bg-gray-200"
                        onClick={() => {
                          setCurrentAuditAgent({ 
                            agent: 'Miguel Reyes',
                            interactionId: 'COACH002',
                            supervisor: 'Karim Adel',
                            reasonForContact: 'Refund',
                            channel: 'Phone',
                            csat: 'Dissatisfied',
                            resolution: 'No',
                            dateOfCall: 'Dec 2, 2025 - 4:55 PM',
                            ait: '28:18'
                          });
                          setIsViewingCompletedAudit(true);
                          setShowQAAuditModal(true);
                        }}
                      >
                        Coach
                      </button>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-7 py-3 text-[12px]">Daniel Cruz</td>
                    <td className="px-4 py-3 text-[12px] text-center">Payments</td>
                    <td className="px-4 py-3 text-[12px] text-center">12/02 09:33</td>
                    <td className="px-4 py-3 text-[12px] text-center">33%</td>
                    <td className="px-7 py-3 text-center">
                      <button 
                        className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-gray-100 text-gray-700 hover:bg-gray-200"
                        onClick={() => {
                          setCurrentAuditAgent({ 
                            agent: 'Daniel Cruz',
                            interactionId: 'COACH003',
                            supervisor: 'Tarek Nabil',
                            reasonForContact: 'Payments',
                            channel: 'Phone',
                            csat: 'Dissatisfied',
                            resolution: 'No',
                            dateOfCall: 'Dec 2, 2025 - 9:33 AM',
                            ait: '35:52'
                          });
                          setIsViewingCompletedAudit(true);
                          setShowQAAuditModal(true);
                        }}
                      >
                        Coach
                      </button>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-7 py-3 text-[12px]">Roberto Garcia</td>
                    <td className="px-4 py-3 text-[12px] text-center">Billing</td>
                    <td className="px-4 py-3 text-[12px] text-center">12/03 17:14</td>
                    <td className="px-4 py-3 text-[12px] text-center">44%</td>
                    <td className="px-7 py-3 text-center">
                      <button 
                        className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-gray-100 text-gray-700 hover:bg-gray-200"
                        onClick={() => {
                          setCurrentAuditAgent({ 
                            agent: 'Roberto Garcia',
                            interactionId: 'COACH004',
                            supervisor: 'Ali Said',
                            reasonForContact: 'Billing',
                            channel: 'Phone',
                            csat: 'Dissatisfied',
                            resolution: 'No',
                            dateOfCall: 'Dec 3, 2025 - 5:14 PM',
                            ait: '26:37'
                          });
                          setIsViewingCompletedAudit(true);
                          setShowQAAuditModal(true);
                        }}
                      >
                        Coach
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Coaching Completed Table */}
            <div className="bg-white shadow-md rounded-lg mb-8">
              <div className="px-7 py-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-[15px] font-normal" style={{ color: '#0076CE' }}>Coaching Completed</h2>
                <button 
                  onClick={() => {
                    setShowViewAllCoaching(true);
                    setViewAllCoachingSearch('');
                  }}
                  className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-white text-gray-700 hover:bg-gray-50"
                >
                  View All
                </button>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left px-7 py-3 text-[12px] font-semibold text-[#0076CE]">Agent</th>
                    <th className="text-center px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Coached</th>
                    <th className="text-center px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Pre-Coach Jibe Metrics</th>
                    <th className="text-center px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Post-Coach Jibe Metrics</th>
                    <th className="text-center px-4 py-3 text-[12px] font-semibold text-[#0076CE]">Coaching Success</th>
                    <th className="text-center px-7 py-3 text-[12px] font-semibold text-[#0076CE]">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {completedCoachingForms.map((coaching, idx) => (
                    <tr key={idx} className="border-b border-gray-200">
                      <td className="px-7 py-3 text-[12px]">{coaching.agent}</td>
                      <td className="px-4 py-3 text-[12px] text-center">{coaching.coached}</td>
                      <td className="px-4 py-3 text-[12px] text-center">NPS: 28</td>
                      <td className="px-4 py-3 text-[12px] text-center">-</td>
                      <td className="px-4 py-3 text-[12px] text-center">
                        <span className="px-3 py-1 bg-gray-400 text-white rounded-full text-[11px] font-medium">Pending</span>
                      </td>
                      <td className="px-7 py-3 text-center">
                        <button 
                          className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-white text-gray-700 hover:bg-gray-50"
                          onClick={() => {
                            setViewingCompletedCoaching(coaching);
                            setCurrentAuditAgent({
                              agent: coaching.agent,
                              supervisor: coaching.supervisor,
                              reasonForContact: coaching.reasonForContact,
                              dateOfCall: coaching.dateOfCall,
                              ait: coaching.aht,
                              interactionId: coaching.interactionId,
                              channel: coaching.channel,
                              csat: coaching.csat,
                              resolution: coaching.resolution
                            });
                            setSelectedJibeIQAuditForm(coaching.auditForm);
                            setAuditAnswers(coaching.auditAnswers);
                            setJibeSession('Yes');
                            setCoachingFormInteractionId(coaching.interactionId);
                            setCoachingFormQaScore(coaching.qaScore);
                            setCoachingFormNotes(coaching.coachingNotes);
                            setIsViewingCompletedAudit(true);
                            setShowQAAuditModal(true);
                            setShowCoachingForm(true);
                          }}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr className="border-b border-gray-200">
                    <td className="px-7 py-3 text-[12px]">Ana Lopez</td>
                    <td className="px-4 py-3 text-[12px] text-center">12/01 12:23</td>
                    <td className="px-4 py-3 text-[12px] text-center">NPS: 28</td>
                    <td className="px-4 py-3 text-[12px] text-center">NPS: 55</td>
                    <td className="px-4 py-3 text-[12px] text-center">
                      <span className="px-3 py-1 bg-green-500 text-white rounded-full text-[11px] font-medium">Successful</span>
                    </td>
                    <td className="px-7 py-3 text-center">
                      <button 
                        className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-white text-gray-700 hover:bg-gray-50"
                        onClick={() => {
                          const mockCoaching = {
                            agent: 'Ana Lopez',
                            supervisor: 'Ali Said',
                            reasonForContact: 'Billing',
                            dateOfCall: 'Dec 1, 2025 - 12:23 PM',
                            aht: '24:12',
                            interactionId: 'COACH101',
                            channel: 'Phone',
                            csat: 'Satisfied',
                            resolution: 'Yes',
                            qaScore: '56%',
                            coachingNotes: 'Reviewed the importance of maintaining professional tone throughout the call. Agent showed improvement in empathy and active listening. Continue to practice tone modulation during difficult customer interactions.'
                          };
                          setViewingCompletedCoaching(mockCoaching);
                          setCurrentAuditAgent({
                            agent: mockCoaching.agent,
                            supervisor: mockCoaching.supervisor,
                            reasonForContact: mockCoaching.reasonForContact,
                            dateOfCall: mockCoaching.dateOfCall,
                            ait: mockCoaching.aht,
                            interactionId: mockCoaching.interactionId,
                            channel: mockCoaching.channel,
                            csat: mockCoaching.csat,
                            resolution: mockCoaching.resolution
                          });
                          setSelectedJibeIQAuditForm('Phone');
                          setAuditAnswers({
                            'main_1': true, 'main_2': true, 'main_3': true,
                            'willing_1': true, 'willing_2': true, 'willing_3': true, 'willing_4': true, 'willing_5': true, 'willing_6': true,
                            'call_1': false, 'call_2': true, 'call_3': false, 'call_4': false, 'call_5': false,
                            'system_1': false,
                            'bonus_1': false
                          });
                          setJibeSession('Yes');
                          setCoachingFormInteractionId(mockCoaching.interactionId);
                          setCoachingFormQaScore(mockCoaching.qaScore);
                          setCoachingFormNotes(mockCoaching.coachingNotes);
                          setIsViewingCompletedAudit(true);
                          setShowQAAuditModal(true);
                          setShowCoachingForm(true);
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-7 py-3 text-[12px]">Carla Mendoza</td>
                    <td className="px-4 py-3 text-[12px] text-center">12/02 16:55</td>
                    <td className="px-4 py-3 text-[12px] text-center">NPS: 22</td>
                    <td className="px-4 py-3 text-[12px] text-center">NPS: 15</td>
                    <td className="px-4 py-3 text-[12px] text-center">
                      <span className="px-3 py-1 bg-red-500 text-white rounded-full text-[11px] font-medium">Unsuccessful</span>
                    </td>
                    <td className="px-7 py-3 text-center">
                      <button 
                        className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-white text-gray-700 hover:bg-gray-50"
                        onClick={() => {
                          const mockCoaching = {
                            agent: 'Carla Mendoza',
                            supervisor: 'Mohammed Hassan',
                            reasonForContact: 'Auto Renewal',
                            dateOfCall: 'Dec 2, 2025 - 4:55 PM',
                            aht: '22:45',
                            interactionId: 'COACH102',
                            channel: 'Phone',
                            csat: 'Dissatisfied',
                            resolution: 'No',
                            qaScore: '33%',
                            coachingNotes: 'Discussed critical areas for improvement including greeting protocol and compliance requirements. Agent needs to focus on following the opening script and ensuring all required disclosures are made. Schedule follow-up coaching in one week.'
                          };
                          setViewingCompletedCoaching(mockCoaching);
                          setCurrentAuditAgent({
                            agent: mockCoaching.agent,
                            supervisor: mockCoaching.supervisor,
                            reasonForContact: mockCoaching.reasonForContact,
                            dateOfCall: mockCoaching.dateOfCall,
                            ait: mockCoaching.aht,
                            interactionId: mockCoaching.interactionId,
                            channel: mockCoaching.channel,
                            csat: mockCoaching.csat,
                            resolution: mockCoaching.resolution
                          });
                          setSelectedJibeIQAuditForm('Phone');
                          setAuditAnswers({
                            'main_1': false, 'main_2': false, 'main_3': true,
                            'willing_1': true, 'willing_2': false, 'willing_3': true, 'willing_4': false, 'willing_5': false, 'willing_6': true,
                            'call_1': true, 'call_2': false, 'call_3': false, 'call_4': true, 'call_5': false,
                            'system_1': false,
                            'bonus_1': false
                          });
                          setJibeSession('Yes');
                          setCriticalErrors({
                            'main_1': true,
                            'main_2': true,
                            'main_3': false
                          });
                          setCoachingFormInteractionId(mockCoaching.interactionId);
                          setCoachingFormQaScore('Critical Fail');
                          setCoachingFormNotes(mockCoaching.coachingNotes);
                          setIsViewingCompletedAudit(true);
                          setShowQAAuditModal(true);
                          setShowCoachingForm(true);
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-7 py-3 text-[12px]">Patricia Flores</td>
                    <td className="px-4 py-3 text-[12px] text-center">12/02 09:33</td>
                    <td className="px-4 py-3 text-[12px] text-center">NPS: 35</td>
                    <td className="px-4 py-3 text-[12px] text-center">NPS: 62</td>
                    <td className="px-4 py-3 text-[12px] text-center">
                      <span className="px-3 py-1 bg-green-500 text-white rounded-full text-[11px] font-medium">Successful</span>
                    </td>
                    <td className="px-7 py-3 text-center">
                      <button 
                        className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-white text-gray-700 hover:bg-gray-50"
                        onClick={() => {
                          const mockCoaching = {
                            agent: 'Patricia Flores',
                            supervisor: 'Ahmed Al-Farsi',
                            reasonForContact: 'Technical Support',
                            dateOfCall: 'Dec 2, 2025 - 9:33 AM',
                            aht: '18:22',
                            interactionId: 'COACH103',
                            channel: 'Phone',
                            csat: 'Satisfied',
                            resolution: 'Yes',
                            qaScore: '85%',
                            coachingNotes: 'Excellent call handling overall. Agent demonstrated strong product knowledge and problem-solving skills. Minor improvement needed in system navigation speed. Keep up the great work!'
                          };
                          setViewingCompletedCoaching(mockCoaching);
                          setCurrentAuditAgent({
                            agent: mockCoaching.agent,
                            supervisor: mockCoaching.supervisor,
                            reasonForContact: mockCoaching.reasonForContact,
                            dateOfCall: mockCoaching.dateOfCall,
                            ait: mockCoaching.aht,
                            interactionId: mockCoaching.interactionId,
                            channel: mockCoaching.channel,
                            csat: mockCoaching.csat,
                            resolution: mockCoaching.resolution
                          });
                          setSelectedJibeIQAuditForm('Phone');
                          setAuditAnswers({
                            'main_1': true, 'main_2': true, 'main_3': true,
                            'willing_1': true, 'willing_2': true, 'willing_3': true, 'willing_4': true, 'willing_5': true, 'willing_6': true,
                            'call_1': true, 'call_2': true, 'call_3': true, 'call_4': true, 'call_5': false,
                            'system_1': true,
                            'bonus_1': false
                          });
                          setJibeSession('Yes');
                          setCriticalErrors({});
                          setCoachingFormInteractionId(mockCoaching.interactionId);
                          setCoachingFormQaScore(mockCoaching.qaScore);
                          setCoachingFormNotes(mockCoaching.coachingNotes);
                          setIsViewingCompletedAudit(true);
                          setShowQAAuditModal(true);
                          setShowCoachingForm(true);
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-7 py-3 text-[12px]">Liza Bautista</td>
                    <td className="px-4 py-3 text-[12px] text-center">12/03 17:14</td>
                    <td className="px-4 py-3 text-[12px] text-center">NPS: 42</td>
                    <td className="px-4 py-3 text-[12px] text-center">-</td>
                    <td className="px-4 py-3 text-[12px] text-center">
                      <span className="px-3 py-1 bg-gray-400 text-white rounded-full text-[11px] font-medium">Pending</span>
                    </td>
                    <td className="px-7 py-3 text-center">
                      <button 
                        className="px-4 py-1.5 border border-gray-300 rounded text-[12px] bg-white text-gray-700 hover:bg-gray-50"
                        onClick={() => {
                          const mockCoaching = {
                            agent: 'Liza Bautista',
                            supervisor: 'Khalid Rahman',
                            reasonForContact: 'Refund',
                            dateOfCall: 'Dec 3, 2025 - 5:14 PM',
                            aht: '26:37',
                            interactionId: 'COACH104',
                            channel: 'Phone',
                            csat: 'Neutral',
                            resolution: 'Yes',
                            qaScore: '75%',
                            coachingNotes: 'Good progress on handling customer objections and maintaining composure under pressure. Agent needs to work on reducing call handling time while maintaining quality. Practice efficient system navigation.'
                          };
                          setViewingCompletedCoaching(mockCoaching);
                          setCurrentAuditAgent({
                            agent: mockCoaching.agent,
                            supervisor: mockCoaching.supervisor,
                            reasonForContact: mockCoaching.reasonForContact,
                            dateOfCall: mockCoaching.dateOfCall,
                            ait: mockCoaching.aht,
                            interactionId: mockCoaching.interactionId,
                            channel: mockCoaching.channel,
                            csat: mockCoaching.csat,
                            resolution: mockCoaching.resolution
                          });
                          setSelectedJibeIQAuditForm('Phone');
                          setAuditAnswers({
                            'main_1': true, 'main_2': true, 'main_3': true,
                            'willing_1': false, 'willing_2': true, 'willing_3': false, 'willing_4': true, 'willing_5': false, 'willing_6': true,
                            'call_1': true, 'call_2': true, 'call_3': true, 'call_4': true, 'call_5': false,
                            'system_1': true,
                            'bonus_1': false
                          });
                          setJibeSession('No');
                          setCriticalErrors({});
                          setCoachingFormInteractionId(mockCoaching.interactionId);
                          setCoachingFormQaScore(mockCoaching.qaScore);
                          setCoachingFormNotes(mockCoaching.coachingNotes);
                          setIsViewingCompletedAudit(true);
                          setShowQAAuditModal(true);
                          setShowCoachingForm(true);
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        )
      ) : activePage === 'analytics' ? (
        <ReportingPage 
          currentView={currentView} 
          loggedInUser={loggedInUser} 
          teamsData={sortedTeamsData}
          agentsData={agentsDataFiltered}
          setShowQAAuditModal={setShowQAAuditModal}
          setCurrentAuditAgent={setCurrentAuditAgent}
          setSelectedAuditForm={setSelectedAuditForm}
          dateRange={dateRange}
          setDateRange={setDateRange}
        />
      ) : activePage === 'reportinghub' ? (
        <ReportingHubPage currentView={currentView} dateRange={dateRange} setDateRange={setDateRange} />
      ) : activePage === 'lightyear' ? (
        <div className="flex-1 ml-0 lg:ml-[200px] min-h-screen bg-white" aria-label="Jibe AI Beta" />
      ) : activePage === 'roi' ? (
        <ROIPage />
      ) : activePage === 'agentsurvey' ? (
        <AgentSurveyPage />
      ) : currentView === 'survey' ? (
        <div className="flex-1 ml-0 lg:ml-[200px] min-h-screen bg-white flex items-center justify-center">
          {!surveyLoggedIn ? (
            <div className="bg-white p-8 rounded-lg shadow-lg w-[400px] border border-gray-200">
              <div className="mb-6 flex justify-center">
                <img src={salesforceLogo} alt="Salesforce" className="w-[240px]" />
              </div>
              <form onSubmit={handleSurveyLogin}>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-semibold mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={surveyUsername}
                    onChange={(e) => {
                      setSurveyUsername(e.target.value);
                      setSurveyLoginError(false);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter username"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-gray-700 text-sm font-semibold mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={surveyPassword}
                    onChange={(e) => {
                      setSurveyPassword(e.target.value);
                      setSurveyLoginError(false);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter password"
                  />
                </div>
                {surveyLoginError && (
                  <div className="mb-4 text-red-600 text-sm">
                    Invalid username or password. Please try again.
                  </div>
                )}
                <button
                  type="submit"
                  className="w-full bg-[#0176D3] text-white py-2 rounded hover:bg-[#014486] transition-colors font-semibold"
                >
                  Log In
                </button>
              </form>
            </div>
          ) : (
            <SalesforceInterface loggedInUser={surveyUsername} />
          )}
        </div>
      ) : currentView === 'agent' ? (
        <div className="flex-1 ml-0 lg:ml-[200px]">
          <AgentPage 
            agentName="Maria Santos" 
            agentData={agentsData.find(a => a.name === 'maria.santos')}
          />
        </div>
      ) : selectedAgent ? (
        <div className="flex-1 ml-0 lg:ml-[200px]">
          <AgentPage 
            agentName={formatAgentName(selectedAgent)} 
            agentData={agentsData.find(a => a.name === selectedAgent)}
            onBack={() => setSelectedAgent(null)} 
          />
        </div>
      ) : currentView === 'executive' ? (
        <div className="flex-1 ml-0 lg:ml-[200px] min-h-screen">
          <iframe 
            src="https://hidden-topaz-89509164.figma.site" 
            className="w-full h-screen border-0"
            title="Executive Dashboard"
          />
        </div>
      ) : (
        <div className="flex-1 ml-0 lg:ml-[200px] min-h-screen">
        {/* Header Section */}
        <div className="bg-[#f5f5f5] py-4 sticky top-0 z-[120]">
          <div className="max-w-[1400px] px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
              <div>
                <h1 className="text-[30px] font-normal mb-1">
                  {currentView === 'supervisor' ? 'Hello, Sara!' : currentView === 'manager' ? 'Hello, Alex!' : currentView === 'admin' ? (loggedInUser === 'Tim' ? 'Hello, Tim!' : loggedInUser === 'Archer' ? 'Hello, Archer!' : 'Hello, Jake!') : loggedInUser === 'Tim' ? 'Hello, Tim!' : loggedInUser === 'Archer' ? 'Hello, Archer!' : 'Hello, Jake!'}
                </h1>
                <p className="text-[13px] text-[#0076CE]">
                  {activePage === 'one-question' ? "Here's what's happening today - 1 Question Design" :
                   activePage === 'three-questions' ? "Here's what's happening today - 3 Questions Design" :
                   activePage === 'home-page-alt' ? "Here's what's happening today - Home Page Alt" :
                   "Here's what's happening today"}
                </p>
              </div>
              
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <DateRangePicker 
                  defaultRange={dateRange}
                  onRangeSelect={(range) => {
                    setDateRange(range);
                    const dateChanged = JSON.stringify(range) !== JSON.stringify(appliedDateRange);
                    const filtersChanged = JSON.stringify(activeFilters.sort()) !== JSON.stringify(appliedFilters.sort());
                    setHasPendingChanges(dateChanged || filtersChanged);
                  }}
                />
                
                <FiltersPanel
                  filtersPanelOpen={filtersPanelOpen}
                  setFiltersPanelOpen={setFiltersPanelOpen}
                  filtersPanelRef={filtersPanelRef}
                  activeFilters={activeFilters}
                  setActiveFilters={setActiveFilters}
                  appliedFilters={appliedFilters}
                  dateRange={dateRange}
                  appliedDateRange={appliedDateRange}
                  setHasPendingChanges={setHasPendingChanges}
                  toggleFilter={toggleFilter}
                  isFilterSelected={isFilterSelected}
                  currentView={currentView}
                  rfcOptions={rfcOptions}
                  bpoOptions={bpoOptions}
                  siteOptions={siteOptions}
                  managerOptions={managerOptions}
                  supervisorOptions={supervisorOptions}
                  agentOptions={agentOptions}
                  channelOptions={channelOptions}
                  categoryOptions={categoryOptions}
                  subcategoryOptions={subcategoryOptions}
                  typeOptions={typeOptions}
                />
                
                <button 
                  onClick={() => {
                    setAppliedFilters(activeFilters);
                    setAppliedDateRange(dateRange);
                    setHasPendingChanges(false);
                    setFiltersPanelOpen(false);
                  }}
                  className="px-4 py-2 bg-white border border-gray-400 rounded-lg shadow-md text-[13px] text-[#0076CE] hover:bg-gray-50"
                >
                  Apply
                </button>
              </div>
            </div>
            
            {/* Active Filters Display */}
            <div className="mt-2 min-h-[44px]">
              {activeFilters.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {activeFilters.map((filter, index) => (
                    <div 
                      key={`${filter.type}-${filter.value}-${index}`}
                      className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 border border-blue-300 rounded text-[13px]"
                    >
                      <span className="font-medium">{filter.type}:</span>
                      <span>{filter.value}</span>
                      <button 
                        onClick={() => removeFilter(filter.type, filter.value)}
                        className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

      {/* Metrics Section */}
      <div className="max-w-[1400px] mt-2 px-4 sm:px-8">
        <div className={`grid ${activePage === 'one-question' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4' : activePage === 'three-questions' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8' : 'grid-cols-1 sm:grid-cols-3 xl:grid-cols-6'} gap-2 items-stretch`}>
          {/* Customer NPS */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className={`bg-white rounded-lg flex flex-col flex-1 ${activePage === 'three-questions' ? 'px-2 py-2' : 'px-3 py-3'}`}>
              <div className="flex items-center gap-1 mb-2">
                <TrendingUp className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-[#0076CE]`} />
                <h2 className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[13px]'} font-semibold text-[#0076CE]`}>Customer NPS</h2>
                <div className="relative group ml-auto">
                  <HelpCircle className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-gray-400 cursor-help`} />
                  <div className="absolute right-0 top-full mt-2 hidden group-hover:block w-48 bg-gray-900 text-white text-xs rounded py-2 px-3 z-50">
                    Jibed Vs. Un-Jibed NPS Performance
                    <div className="absolute right-2 bottom-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
                  </div>
                </div>
              </div>
            
            <div className="mb-2">
              <div className={`${activePage === 'three-questions' ? 'text-[24px]' : 'text-[32px]'} font-bold leading-none mb-1`} style={{ color: '#008000' }}>{metrics.customerNPS.overall}</div>
              <div className={`${activePage === 'three-questions' ? 'text-[8px]' : 'text-[10px]'} text-gray-500 uppercase tracking-wide`}>Overall</div>
            </div>
            
            <div className={`flex ${activePage === 'three-questions' ? 'gap-2' : 'gap-3'} items-center mt-auto`}>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold text-[#008000] leading-none mb-1`}>{metrics.customerNPS.jibed}</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Jibed</div>
              </div>
              <div className={`${activePage === 'three-questions' ? 'h-[18px]' : 'h-[24px]'} border-l border-gray-300`}></div>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold text-[#D8282B] leading-none mb-1`}>{metrics.customerNPS.unJibed}</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Un-Jibed</div>
              </div>
            </div>
            </div>
          </div>

          {/* Customer Resolution */}
          {activePage !== 'one-question' && (
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className={`bg-white rounded-lg flex flex-col flex-1 ${activePage === 'three-questions' ? 'px-2 py-2' : 'px-3 py-3'}`}>
              <div className="flex items-center gap-1 mb-2">
                <TrendingUp className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-[#0076CE]`} />
                <h2 className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[13px]'} font-semibold text-[#0076CE]`}>Customer Resolution</h2>
                <div className="relative group ml-auto">
                  <HelpCircle className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-gray-400 cursor-help`} />
                  <div className="absolute right-0 top-full mt-2 hidden group-hover:block w-48 bg-gray-900 text-white text-xs rounded py-2 px-3 z-50">
                    Jibed Vs. Un-Jibed Resolution Performance
                    <div className="absolute right-2 bottom-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
                  </div>
                </div>
              </div>
            
            <div className="mb-2">
              <div className={`${activePage === 'three-questions' ? 'text-[24px]' : 'text-[32px]'} font-bold text-[#008000] leading-none mb-1`}>{metrics.customerResolution.overall}%</div>
              <div className={`${activePage === 'three-questions' ? 'text-[8px]' : 'text-[10px]'} text-gray-500 uppercase tracking-wide`}>Overall</div>
            </div>
            
            <div className={`flex ${activePage === 'three-questions' ? 'gap-2' : 'gap-3'} items-center mt-auto`}>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold text-[#008000] leading-none mb-1`}>{metrics.customerResolution.jibed}%</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Jibed</div>
              </div>
              <div className={`${activePage === 'three-questions' ? 'h-[18px]' : 'h-[24px]'} border-l border-gray-300`}></div>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold text-[#D8282B] leading-none mb-1`}>{metrics.customerResolution.unJibed}%</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Un-Jibed</div>
              </div>
            </div>
            </div>
          </div>
          )}

          {/* Jibed Status */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className={`bg-white rounded-lg flex flex-col flex-1 ${activePage === 'three-questions' ? 'px-2 py-2' : 'px-3 py-3'}`}>
              <div className="flex items-center gap-1 mb-2">
                <CheckCircle className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-[#0076CE]`} />
                <h2 className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[13px]'} font-semibold text-[#0076CE]`}>Jibed Status</h2>
                <div className="relative group ml-auto">
                  <HelpCircle className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-gray-400 cursor-help`} />
                  <div className="absolute right-0 top-full mt-2 hidden group-hover:block w-48 bg-gray-900 text-white text-xs rounded py-2 px-3 z-50">
                    Percent agents achieving Jibed status
                    <div className="absolute right-2 bottom-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
                  </div>
                </div>
              </div>
            
            <div className="mb-2">
              <div className={`${activePage === 'three-questions' ? 'text-[24px]' : 'text-[32px]'} font-bold leading-none mb-1 ${metrics.jibedStatus.percent === 71 ? 'text-[#eab308]' : metrics.jibedStatus.percent >= 70 ? 'text-[#008000]' : 'text-[#D8282B]'}`}>{metrics.jibedStatus.percent}%</div>
              <div className={`${activePage === 'three-questions' ? 'text-[8px]' : 'text-[10px]'} text-gray-500 uppercase tracking-wide`}>Percent</div>
            </div>
            
            <div className={`flex ${activePage === 'three-questions' ? 'gap-2' : 'gap-3'} items-center mt-auto`}>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold leading-none mb-1`}>{metrics.jibedStatus.agents}</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Agents</div>
              </div>
              <div className={`${activePage === 'three-questions' ? 'h-[18px]' : 'h-[24px]'} border-l border-gray-300`}></div>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold leading-none mb-1`}>{metrics.jibedStatus.jibed}</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Jibed</div>
              </div>
            </div>
            </div>
          </div>

          {/* Survey Participation */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className={`bg-white rounded-lg flex flex-col flex-1 ${activePage === 'three-questions' ? 'px-2 py-2' : 'px-3 py-3'}`}>
              <div className="flex items-center gap-1 mb-2">
                <Users className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-[#0076CE]`} />
                <h2 className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[13px]'} font-semibold text-[#0076CE]`}>Survey Participation</h2>
                <div className="relative group ml-auto">
                  <HelpCircle className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-gray-400 cursor-help`} />
                  <div className="absolute right-0 top-full mt-2 hidden group-hover:block w-48 bg-gray-900 text-white text-xs rounded py-2 px-3 z-50">
                    Percent predictions vs. interactions
                    <div className="absolute right-2 bottom-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
                  </div>
                </div>
              </div>
            
            <div className="mb-2">
              <div className={`${activePage === 'three-questions' ? 'text-[24px]' : 'text-[32px]'} font-bold text-[#008000] leading-none mb-1`}>{metrics.surveyParticipation.overall}%</div>
              <div className={`${activePage === 'three-questions' ? 'text-[8px]' : 'text-[10px]'} text-gray-500 uppercase tracking-wide`}>Overall</div>
            </div>
            
            <div className={`flex ${activePage === 'three-questions' ? 'gap-2' : 'gap-3'} items-center mt-auto`}>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold leading-none mb-1`}>{formatNumber(metrics.surveyParticipation.interactions)}</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Interactions</div>
              </div>
              <div className={`${activePage === 'three-questions' ? 'h-[18px]' : 'h-[24px]'} border-l border-gray-300`}></div>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold leading-none mb-1`}>{formatNumber(metrics.surveyParticipation.predictions)}</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Predictions</div>
              </div>
            </div>
            </div>
          </div>

          {/* NPS Accuracy */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className={`bg-white rounded-lg flex flex-col flex-1 ${activePage === 'three-questions' ? 'px-2 py-2' : 'px-3 py-3'}`}>
              <div className="flex items-center gap-1 mb-2">
                <Target className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-[#0076CE]`} />
                <h2 className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[13px]'} font-semibold text-[#0076CE]`}>NPS Accuracy</h2>
                <div className="relative group ml-auto">
                  <HelpCircle className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-gray-400 cursor-help`} />
                  <div className="absolute right-0 top-full mt-2 hidden group-hover:block w-48 bg-gray-900 text-white text-xs rounded py-2 px-3 z-50">
                    Accuracy vs. survey responses
                    <div className="absolute right-2 bottom-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
                  </div>
                </div>
              </div>
            
            <div className="mb-2">
              <div className={`${activePage === 'three-questions' ? 'text-[24px]' : 'text-[32px]'} font-bold leading-none mb-1 ${
                (currentView === 'admin' ? 89 : metrics.npsAccuracy.percent) < 70 
                  ? 'text-[#D8282B]' 
                  : (currentView === 'admin' ? 89 : metrics.npsAccuracy.percent) >= 70 && (currentView === 'admin' ? 89 : metrics.npsAccuracy.percent) <= 74
                    ? 'text-[#eab308]'
                    : 'text-[#008000]'
              }`}>{currentView === 'admin' ? 89 : metrics.npsAccuracy.percent}%</div>
              <div className={`${activePage === 'three-questions' ? 'text-[8px]' : 'text-[10px]'} text-gray-500 uppercase tracking-wide`}>NPS Accuracy</div>
            </div>
            
            <div className={`flex ${activePage === 'three-questions' ? 'gap-2' : 'gap-3'} items-center mt-auto`}>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold leading-none mb-1`}>{formatNumber(metrics.npsAccuracy.responses)}</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Responses</div>
              </div>
              <div className={`${activePage === 'three-questions' ? 'h-[18px]' : 'h-[24px]'} border-l border-gray-300`}></div>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold leading-none mb-1`}>{formatNumber(metrics.npsAccuracy.match)}</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Match</div>
              </div>
            </div>
            </div>
          </div>

          {/* Resolution Accuracy */}
          {activePage !== 'one-question' && (
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className={`bg-white rounded-lg flex flex-col flex-1 ${activePage === 'three-questions' ? 'px-2 py-2' : 'px-3 py-3'}`}>
              <div className="flex items-center gap-1 mb-2">
                <Target className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-[#0076CE]`} />
                <h2 className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[13px]'} font-semibold text-[#0076CE]`}>Resolution Accuracy</h2>
                <div className="relative group ml-auto">
                  <HelpCircle className={`${activePage === 'three-questions' ? 'w-3 h-3' : 'w-4 h-4'} text-gray-400 cursor-help`} />
                  <div className="absolute right-0 top-full mt-2 hidden group-hover:block w-48 bg-gray-900 text-white text-xs rounded py-2 px-3 z-50">
                    Accuracy vs. survey responses
                    <div className="absolute right-2 bottom-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
                  </div>
                </div>
              </div>
            
            <div className="mb-2">
              <div className={`${activePage === 'three-questions' ? 'text-[24px]' : 'text-[32px]'} font-bold text-[#008000] leading-none mb-1`}>{metrics.resolutionAccuracy.percent}%</div>
              <div className={`${activePage === 'three-questions' ? 'text-[8px]' : 'text-[10px]'} text-gray-500 uppercase tracking-wide`}>Accuracy</div>
            </div>
            
            <div className={`flex ${activePage === 'three-questions' ? 'gap-2' : 'gap-3'} items-center mt-auto`}>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold leading-none mb-1`}>{formatNumber(metrics.resolutionAccuracy.responses)}</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Responses</div>
              </div>
              <div className={`${activePage === 'three-questions' ? 'h-[18px]' : 'h-[24px]'} border-l border-gray-300`}></div>
              <div>
                <div className={`${activePage === 'three-questions' ? 'text-[11px]' : 'text-[14px]'} font-semibold leading-none mb-1`}>{formatNumber(metrics.resolutionAccuracy.match)}</div>
                <div className={`${activePage === 'three-questions' ? 'text-[7px]' : 'text-[9px]'} text-gray-500 uppercase tracking-wide`}>Match</div>
              </div>
            </div>
            </div>
          </div>
          )}

          {/* Customer CSAT - only for 3 Questions page */}
          {activePage === 'three-questions' && metrics.customerCSAT && (
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className="bg-white px-2 py-2 rounded-lg flex flex-col flex-1">
              <div className="flex items-center gap-1 mb-2">
                <TrendingUp className="w-3 h-3 text-[#0076CE]" />
                <h2 className="text-[11px] font-semibold text-[#0076CE]">Customer CSAT</h2>
                <div className="relative group ml-auto">
                  <HelpCircle className="w-3 h-3 text-gray-400 cursor-help" />
                  <div className="absolute right-0 top-full mt-2 hidden group-hover:block w-48 bg-gray-900 text-white text-xs rounded py-2 px-3 z-50">
                    Jibed Vs. Un-Jibed CSAT Performance
                    <div className="absolute right-2 bottom-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
                  </div>
                </div>
              </div>
            
            <div className="mb-2">
              <div className="text-[24px] font-bold leading-none mb-1 text-[#008000]">{metrics.customerCSAT?.overall ?? 0}%</div>
              <div className="text-[8px] text-gray-500 uppercase tracking-wide">Overall</div>
            </div>
            
            <div className="flex gap-2 items-center mt-auto">
              <div>
                <div className="text-[11px] font-semibold text-[#008000] leading-none mb-1">{metrics.customerCSAT?.jibed ?? 0}%</div>
                <div className="text-[7px] text-gray-500 uppercase tracking-wide">Jibed</div>
              </div>
              <div className="h-[18px] border-l border-gray-300"></div>
              <div>
                <div className="text-[11px] font-semibold text-[#D8282B] leading-none mb-1">{metrics.customerCSAT?.unJibed ?? 0}%</div>
                <div className="text-[7px] text-gray-500 uppercase tracking-wide">Un-Jibed</div>
              </div>
            </div>
            </div>
          </div>
          )}

          {/* CSAT Accuracy - only for 3 Questions page */}
          {activePage === 'three-questions' && metrics.csatAccuracy && (
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className="bg-white px-2 py-2 rounded-lg flex flex-col flex-1">
              <div className="flex items-center gap-1 mb-2">
                <Target className="w-3 h-3 text-[#0076CE]" />
                <h2 className="text-[11px] font-semibold text-[#0076CE]">CSAT Accuracy</h2>
                <div className="relative group ml-auto">
                  <HelpCircle className="w-3 h-3 text-gray-400 cursor-help" />
                  <div className="absolute right-0 top-full mt-2 hidden group-hover:block w-48 bg-gray-900 text-white text-xs rounded py-2 px-3 z-50">
                    Accuracy vs. survey responses
                    <div className="absolute right-2 bottom-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
                  </div>
                </div>
              </div>
            
            <div className="mb-2">
              <div className="text-[24px] font-bold text-[#008000] leading-none mb-1">{metrics.csatAccuracy?.percent ?? 0}%</div>
              <div className="text-[8px] text-gray-500 uppercase tracking-wide">CSAT Accuracy</div>
            </div>
            
            <div className="flex gap-2 items-center mt-auto">
              <div>
                <div className="text-[11px] font-semibold leading-none mb-1">{formatNumber(metrics.csatAccuracy?.responses ?? 0)}</div>
                <div className="text-[7px] text-gray-500 uppercase tracking-wide">Responses</div>
              </div>
              <div className="h-[18px] border-l border-gray-300"></div>
              <div>
                <div className="text-[11px] font-semibold leading-none mb-1">{formatNumber(metrics.csatAccuracy?.match ?? 0)}</div>
                <div className="text-[7px] text-gray-500 uppercase tracking-wide">Match</div>
              </div>
            </div>
            </div>
          </div>
          )}
        </div>
      </div>

      {/* Chart and Insights Section */}
      <div className="max-w-[1400px] mt-2 px-4 sm:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-2">
          {/* Customer Survey NPS Performance / Jibing Sessions Required */}
          {currentView === 'supervisor' ? (
            // Jibing Sessions Required box for Supervisor view
            <div className="shadow-md rounded-lg relative bg-white" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div className="px-6 pt-4 pb-4 flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <CheckSquare className="w-5 h-5 text-[#0076CE]" />
                    <h2 className="text-[15px] font-semibold text-[#0076CE]">Jibing Sessions Required</h2>
                  </div>
                  <div className="relative group">
                    <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                    <div className="absolute right-0 top-6 w-64 bg-gray-800 text-white text-xs rounded py-2 px-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none">
                      The amount of jibe sessions required and completed within the given period
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col flex-1">
                  {/* Three metrics on same line */}
                  <div className="flex justify-around items-start mb-6">
                    <div className="flex flex-col items-center">
                      <div className="text-[48px] text-[#333333] leading-none mb-1">47</div>
                      <div className="text-[12px] text-gray-600">Interactions</div>
                    </div>
                    
                    <div className="h-[60px] border-l border-gray-300"></div>
                    
                    <div className="flex flex-col items-center">
                      <div className="text-[48px] text-[#D8282B] leading-none mb-1">6</div>
                      <div className="text-[12px] text-gray-600">Sessions Required</div>
                    </div>
                    
                    <div className="h-[60px] border-l border-gray-300"></div>
                    
                    <div className="flex flex-col items-center">
                      <div className="text-[48px] text-[#008000] leading-none mb-1">41</div>
                      <div className="text-[12px] text-gray-600">Session Completed</div>
                    </div>
                  </div>
                  
                  {/* Agent table */}
                  <div className="flex-1">
                    <table className="w-full">
                      <thead>
                        <tr className="border-t border-b border-gray-300">
                          <th className="text-left py-2 text-[12px] font-semibold text-[#0076CE]">Agent Name</th>
                          <th className="text-center py-2 text-[12px] font-semibold text-[#0076CE]">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="py-2 text-[12px]">Liza Bautista</td>
                          <td className="py-2 text-[12px] text-center">
                            <button 
                              onClick={() => setSelectedAgent('liza.bautista')}
                              className="text-[#0076CE] hover:text-[#005a9e] cursor-pointer text-[12px]"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-2 text-[12px]">Michelle Panganiban</td>
                          <td className="py-2 text-[12px] text-center">
                            <button 
                              onClick={() => setSelectedAgent('michelle.panganiban')}
                              className="text-[#0076CE] hover:text-[#005a9e] cursor-pointer text-[12px]"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-2 text-[12px]">Rowena Alonzo</td>
                          <td className="py-2 text-[12px] text-center">
                            <button 
                              onClick={() => setSelectedAgent('rowena.alonzo')}
                              className="text-[#0076CE] hover:text-[#005a9e] cursor-pointer text-[12px]"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2 text-[12px]">Rochelle Espinoza</td>
                          <td className="py-2 text-[12px] text-center">
                            <button 
                              onClick={() => setSelectedAgent('rochelle.espinoza')}
                              className="text-[#0076CE] hover:text-[#005a9e] cursor-pointer text-[12px]"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Customer Survey NPS Performance chart for other views
          <div ref={chartContainerRef} className="shadow-md rounded-lg relative bg-white px-6 pt-3 overflow-hidden" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-[#0076CE]" />
                  <h2 className="text-[15px] font-semibold text-[#0076CE]">
                    {activePage === 'one-question' ? 'Customer Survey NPS Performance' : (showingNPS ? 'Customer Survey NPS Performance' : 'Customer Resolution Performance')}
                  </h2>
                  <div className="flex items-center gap-1 ml-2 bg-gray-100 rounded-md p-0.5">
                    <button
                      onClick={() => setShowingNPS(true)}
                      className={`px-2 py-0.5 text-[11px] rounded transition-colors ${
                        showingNPS ? 'bg-white text-[#0076CE] font-semibold shadow-sm' : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      NPS
                    </button>
                    {activePage !== 'one-question' && (
                    <button
                      onClick={() => setShowingNPS(false)}
                      className={`px-2 py-0.5 text-[11px] rounded transition-colors ${
                        !showingNPS ? 'bg-white text-[#0076CE] font-semibold shadow-sm' : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Resolution
                    </button>
                    )}
                  </div>
                </div>
              <div className="relative" ref={chartMenuRef}>
                <button 
                  onClick={() => setChartMenuOpen(!chartMenuOpen)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Menu className="w-5 h-5 text-gray-600" />
                </button>
                {chartMenuOpen && (
                  <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-md z-50 min-w-[160px] py-0.5">
                    <button
                      onClick={() => {
                        toggleFullscreen();
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      View in full screen
                    </button>
                    <button
                      onClick={() => {
                        handlePrintChart();
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      Print chart
                    </button>
                    <button
                      onClick={() => {
                        handleDownloadImage('png');
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      Download PNG image
                    </button>
                    <button
                      onClick={() => {
                        handleDownloadImage('jpeg');
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      Download JPEG image
                    </button>
                    <button
                      onClick={() => {
                        handleDownloadPDF();
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      Download PDF document
                    </button>
                    <button
                      onClick={() => {
                        handleDownloadSVG();
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      Download SVG vector image
                    </button>
                  </div>
                )}
              </div>
              </div>
              
              <div className="relative" style={{ flex: 1, minHeight: 0, height: '300px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={showingNPS ? chartData : resolutionData} margin={{ top: 5, right: 35, left: 5, bottom: 5 }}>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22c55e" />
                      <stop offset="100%" stopColor="#22c55e" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="0" stroke="#d1d5db" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#9ca3af' }}
                  />
                  <YAxis 
                    yAxisId="left"
                    domain={[0, 40]}
                    ticks={[0, 10, 20, 30, 40]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: showCount ? '#9ca3af' : 'transparent' }}
                    orientation="left"
                  />
                  <YAxis 
                    yAxisId="right"
                    domain={[-25, 100]}
                    ticks={[100, 75, 50, 25, 0, -25]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#9ca3af' }}
                    orientation="right"
                  />
                  <Tooltip 
                    contentStyle={{ fontSize: '12px' }}
                    formatter={(value: number, name: string) => {
                      if (name === 'score') {
                        return showingNPS ? [`${value} NPS`, 'Score'] : [`${value}%`, 'Resolution'];
                      }
                      return [value, name];
                    }}
                  />
                  {showCount && (
                    <Bar
                      yAxisId="left"
                      dataKey="count"
                      name="chart1-count"
                      fill="url(#barGradient)"
                    />
                  )}
                  {showScore && (
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="score"
                      name="chart1-score"
                      stroke="#0076CE"
                      strokeWidth={2}
                      dot={false}
                    />
                  )}
                </ComposedChart>
                </ResponsiveContainer>

                <div className="absolute bottom-3 right-1 flex flex-col items-end gap-1">
                  <button 
                    onClick={() => setShowCount(!showCount)}
                    className="flex items-center gap-1.5 cursor-pointer"
                  >
                    <div className={`w-2 h-2 rounded-full ${showCount ? 'bg-[#22c55e]' : 'bg-gray-300'}`}></div>
                    <span className={`text-[10px] ${showCount ? 'text-gray-700' : 'text-gray-300'}`}>Count</span>
                  </button>
                  <button 
                    onClick={() => setShowScore(!showScore)}
                    className="flex items-center gap-1.5 cursor-pointer"
                  >
                    <div className={`w-3 h-0.5 ${showScore ? 'bg-[#0076CE]' : 'bg-gray-300'}`}></div>
                    <span className={`text-[10px] ${showScore ? 'text-gray-700' : 'text-gray-300'}`}>Score</span>
                  </button>
                </div>
              </div>
          </div>
          )}

          {/* Jibe Insights */}
          <div className="shadow-md rounded-lg relative bg-white px-6 pt-3 pb-3 overflow-hidden" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Jibe Insights</h2>
            </div>
            
            <div className="overflow-y-auto flex-1 pr-2" style={{ 
              maxHeight: '310px',
              scrollbarWidth: 'thin',
              scrollbarColor: '#d1d5db transparent'
            }}>
              <div className="space-y-3">
              <div>
                <div className="text-[#333333] text-[11px] font-semibold mb-5 tracking-wider">
                  ANALYSIS & KEY INSIGHTS
                </div>
                
                {currentView === 'manager' || currentView === 'admin' ? (
                  <>
                    <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">01.</span> PERFORMANCE TRENDING & STACK RANKING
                      </h4>
                      <p className="text-[12px] text-zinc-600 leading-relaxed">Your NPS has improved by <span className="text-zinc-900 font-semibold">11.7%</span> over the past quarter, moving from <span className="text-zinc-900">61.3</span> to <span className="text-zinc-900">73</span>, placing you <span className="text-zinc-900 font-semibold">2nd out of 4</span> managers company-wide.</p>
                    </div>
                    
                    <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-3 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">02.</span> SUPERVISOR RANKINGS (BY NPS)
                      </h4>
                      <ul className="space-y-2 text-[12px] text-zinc-600 list-none pl-0">
                        <li className="flex items-center gap-3 p-2 bg-zinc-200/50 rounded border border-zinc-300/70">
                          <span className="text-zinc-100 font-bold text-[10px] bg-zinc-700 px-2 py-0.5 rounded">01</span>
                          <span className="flex-1">Sara Ali</span>
                          <span className="text-zinc-900 font-semibold">85.2 NPS</span>
                        </li>
                        <li className="flex items-center gap-3 p-2 bg-zinc-200/50 rounded border border-zinc-300/70">
                          <span className="text-zinc-100 font-bold text-[10px] bg-zinc-700 px-2 py-0.5 rounded">02</span>
                          <span className="flex-1">Ali Said</span>
                          <span className="text-zinc-900 font-semibold">78.3 NPS</span>
                        </li>
                        <li className="flex items-center gap-3 p-2 bg-zinc-200/50 rounded border border-zinc-300/70">
                          <span className="text-zinc-100 font-bold text-[10px] bg-zinc-700 px-2 py-0.5 rounded">03</span>
                          <span className="flex-1">Hassan Ahmed</span>
                          <span className="text-zinc-900 font-semibold">76.1 NPS</span>
                        </li>
                        <li className="flex items-center gap-3 p-2 bg-zinc-100/50 rounded">
                          <span className="text-zinc-100 font-bold text-[10px] bg-zinc-600 px-2 py-0.5 rounded">04</span>
                          <span className="flex-1">Maya Samir</span>
                          <span className="text-zinc-800">73.8 NPS</span>
                        </li>
                        <li className="flex items-center gap-3 p-2 bg-zinc-100/50 rounded">
                          <span className="text-zinc-100 font-bold text-[10px] bg-zinc-600 px-2 py-0.5 rounded">05</span>
                          <span className="flex-1">Karim Adel</span>
                          <span className="text-zinc-800">71.5 NPS</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">03.</span> LOWEST NPS RFC
                      </h4>
                      <p className="text-[12px] text-zinc-600 mb-2 leading-relaxed"><span className="text-zinc-800 font-semibold">Lowest RFC:</span> Billing (<span className="text-zinc-900">64.2 NPS</span>)</p>
                    </div>
                    
                    <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">04.</span> TOP PERFORMERS
                      </h4>
                      <p className="text-[12px] text-zinc-600 mb-2 leading-relaxed"><span className="text-zinc-800 font-semibold">Supervisors 25%+ above overall NPS (min. 200 responses):</span></p>
                      <ul className="space-y-1.5 text-[12px] text-zinc-600 list-none pl-0">
                        <li className="flex items-center gap-2 p-1.5 bg-zinc-100/50 rounded">
                          <span className="text-zinc-500">▸</span> Sara Ali - <span className="text-zinc-900">85.2 NPS</span> (487 responses)
                        </li>
                        <li className="flex items-center gap-2 p-1.5 bg-zinc-100/50 rounded">
                          <span className="text-zinc-500">▸</span> Ali Said - <span className="text-zinc-900">78.3 NPS</span> (392 responses)
                        </li>
                        <li className="flex items-center gap-2 p-1.5 bg-zinc-100/50 rounded">
                          <span className="text-zinc-500">▸</span> Hassan Ahmed - <span className="text-zinc-900">76.1 NPS</span> (418 responses)
                        </li>
                      </ul>
                    </div>
                    
                    <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">05.</span> UNDERPERFORMING SUPERVISORS BY RFC
                      </h4>
                      <p className="text-[12px] text-zinc-600 leading-relaxed">Three supervisors are significantly underperforming in Refund requests (Team avg: <span className="text-zinc-900">71.3 NPS</span>): Omar Hassan at <span className="text-zinc-900">42.5 NPS</span> (<span className="text-zinc-800">-28.8</span>), Layla Aziz at <span className="text-zinc-900">58.9 NPS</span> (<span className="text-zinc-800">-12.4</span>), and Hamza Bakr at <span className="text-zinc-900">61.2 NPS</span> (<span className="text-zinc-800">-10.1</span>), each with 200+ responses.</p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">06.</span> WEEKLY PERFORMANCE ANALYSIS
                      </h4>
                      <p className="text-[12px] text-zinc-600 leading-relaxed">Tuesday had the lowest NPS at <span className="text-zinc-900">68.4</span>, driven primarily by Billing (<span className="text-zinc-800">127 cases, 59.2 NPS</span>), Payments (<span className="text-zinc-800">89 cases, 61.7 NPS</span>), and Technical Support (<span className="text-zinc-800">64 cases, 63.1 NPS</span>).</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">01.</span> LOWEST NPS RFC
                      </h4>
                      <p className="text-[12px] text-zinc-600 mb-2 leading-relaxed"><span className="text-zinc-800 font-semibold">Lowest RFC:</span> Technical Support (<span className="text-zinc-900">62.8 NPS</span>, 31 responses)</p>
                    </div>
                    
                    <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">02.</span> TOP PERFORMERS
                      </h4>
                      <p className="text-[12px] text-zinc-600 mb-2 leading-relaxed"><span className="text-zinc-800 font-semibold">Agents 25%+ above overall NPS (min. 10 responses):</span></p>
                      <ul className="space-y-1.5 text-[12px] text-zinc-600 list-none pl-0">
                        <li className="flex items-center gap-2 p-1.5 bg-zinc-100/50 rounded">
                          <span className="text-zinc-500">▸</span> Maria Santos - <span className="text-zinc-900">84.7 NPS</span> (14 responses)
                        </li>
                        <li className="flex items-center gap-2 p-1.5 bg-zinc-100/50 rounded">
                          <span className="text-zinc-500">▸</span> Carlos Reyes - <span className="text-zinc-900">83.2 NPS</span> (12 responses)
                        </li>
                        <li className="flex items-center gap-2 p-1.5 bg-zinc-100/50 rounded">
                          <span className="text-zinc-500">▸</span> Ana Rodriguez - <span className="text-zinc-900">81.9 NPS</span> (13 responses)
                        </li>
                      </ul>
                    </div>
                    
                    <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">03.</span> UNDERPERFORMING AGENTS BY RFC
                      </h4>
                      <p className="text-[12px] text-zinc-600 mb-2 leading-relaxed">Three agents are significantly underperforming in Billing (Team avg: <span className="text-zinc-900">68.5 NPS</span>): Jose Garcia at <span className="text-zinc-900">47.3 NPS</span> (<span className="text-zinc-800">-21.2</span>), Miguel Torres at <span className="text-zinc-900">51.8 NPS</span> (<span className="text-zinc-800">-16.7</span>), and Luis Fernandez at <span className="text-zinc-900">54.2 NPS</span> (<span className="text-zinc-800">-14.3</span>), each with 10+ responses.</p>
                    </div>
                    
                    <div className="mb-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">04.</span> TEAM PERFORMANCE TRENDS
                      </h4>
                      <p className="text-[12px] text-zinc-600 mb-2 leading-relaxed">7 agents are trending upward with an average NPS improvement of <span className="text-zinc-900">+6.3</span> (including Maria Santos at <span className="text-zinc-900">84.7</span>, Carlos Reyes at <span className="text-zinc-900">83.2</span>, and Ana Rodriguez at <span className="text-zinc-900">81.9</span>), while 5 agents are trending downward with an average decline of <span className="text-zinc-900">-4.8</span> (including Jose Garcia at <span className="text-zinc-900">47.3</span>, Miguel Torres at <span className="text-zinc-900">51.8</span>, and Luis Fernandez at <span className="text-zinc-900">54.2</span>).</p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded border border-blue-200 p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-300 opacity-10 rounded-full blur-2xl"></div>
                      <h4 className="font-semibold text-[12px] mb-2 text-zinc-800 tracking-wide flex items-center gap-2">
                        <span className="text-zinc-500">05.</span> PERFORMANCE TRENDING & STACK RANKING
                      </h4>
                      <p className="text-[12px] text-zinc-600 leading-relaxed">Your NPS has improved by <span className="text-zinc-900">5.7</span> over the past quarter, moving from <span className="text-zinc-900">72.6</span> to <span className="text-zinc-900">78.3</span>, placing you <span className="text-zinc-900 font-semibold">2nd out of 8</span> supervisors reporting to Lena Moore.</p>
                    </div>
                  </>
                )}
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* NPS Impact and Attention Section */}
      <div className="max-w-[1400px] mt-2 px-4 sm:px-8">
        <div className={`grid ${
          activePage === 'three-questions' ? 'grid-cols-1 md:grid-cols-3' : 
          activePage === 'one-question' ? 'grid-cols-1 md:grid-cols-3' : 
          'grid-cols-1 xl:grid-cols-2'
        } gap-2`}>
          {/* Customer NPS Impact */}
          <div className="shadow-md rounded-lg relative bg-white">
            <div className="flex items-center gap-2 py-4 px-6">
              <Zap className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Customer NPS Impact</h2>
            </div>
            
            <div className="grid grid-cols-2 border-t border-gray-300">
              {/* Negative Impact */}
              <div className="px-6 py-4 border-r border-gray-200">
                <h3 className="text-[12px] font-semibold mb-3 text-[#0076CE]">Negative Impact</h3>
                
                <div className="space-y-2">
                  {npsImpact.negative.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-[12px]">{item.label}</span>
                      <span className="text-[#D8282B] text-[12px]">▼ {item.value.toFixed(2)}%</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Positive Impact */}
              <div className="px-6 py-4">
                <h3 className="text-[12px] font-semibold mb-3 text-[#0076CE]">Positive Impact</h3>
                
                <div className="space-y-2">
                  {npsImpact.positive.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-[12px]">{item.label}</span>
                      <span className="text-[#008000] text-[12px]">▲ {item.value.toFixed(2)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Customer Resolution Impact */}
          {activePage !== 'one-question' && (
          <div className="shadow-md rounded-lg relative bg-white">
            <div className="flex items-center gap-2 py-4 px-6">
              <Zap className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Customer Resolution Impact</h2>
            </div>
            
            <div className="grid grid-cols-2 border-t border-gray-300">
              {/* Negative Impact */}
              <div className="px-6 py-4 border-r border-gray-200">
                <h3 className="text-[12px] font-semibold mb-3 text-[#0076CE]">Negative Impact</h3>
                
                <div className="space-y-2">
                  {npsImpact.negative.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-[12px]">{item.label}</span>
                      <span className="text-[#D8282B] text-[12px]">▼ {item.value.toFixed(2)}%</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Positive Impact */}
              <div className="px-6 py-4">
                <h3 className="text-[12px] font-semibold mb-3 text-[#0076CE]">Positive Impact</h3>
                
                <div className="space-y-2">
                  {npsImpact.positive.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-[12px]">{item.label}</span>
                      <span className="text-[#008000] text-[12px]">▲ {item.value.toFixed(2)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Customer CSAT Impact - only for 3 Questions page */}
          {activePage === 'three-questions' && (
          <div className="shadow-md rounded-lg relative bg-white">
            <div className="flex items-center gap-2 py-4 px-6">
              <Zap className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Customer CSAT Impact</h2>
            </div>
            
            <div className="grid grid-cols-2 border-t border-gray-300">
              {/* Negative Impact */}
              <div className="px-6 py-4 border-r border-gray-200">
                <h3 className="text-[12px] font-semibold mb-3 text-[#0076CE]">Negative Impact</h3>
                
                <div className="space-y-2">
                  {npsImpact.negative.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-[12px]">{item.label}</span>
                      <span className="text-[#D8282B] text-[12px]">▼ {item.value.toFixed(2)}%</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Positive Impact */}
              <div className="px-6 py-4">
                <h3 className="text-[12px] font-semibold mb-3 text-[#0076CE]">Positive Impact</h3>
                
                <div className="space-y-2">
                  {npsImpact.positive.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-[12px]">{item.label}</span>
                      <span className="text-[#008000] text-[12px]">▲ {item.value.toFixed(2)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          )}
          {/* Attention: Customer NPS - shown in same row on 1 Question page */}
          {activePage === 'one-question' && (
          <div className="shadow-md rounded-lg relative bg-white">
            <div className="flex items-center gap-2 py-4 px-6">
              <AlertCircle className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Attention: Customer NPS</h2>
            </div>
            
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="text-left px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Name</th>
                  <th className="text-right px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Score</th>
                </tr>
              </thead>
              <tbody>
                {attentionNPS.map((team) => (
                  <tr key={team.name} className="border-b border-gray-200">
                    <td className="px-6 py-3 text-[12px]">{currentView === 'supervisor' ? formatAgentName(team.name) : team.name}</td>
                    <td className="px-6 py-3 text-[12px] text-right">{typeof team.nps === 'number' ? team.nps.toFixed(1) : team.nps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          )}

          {/* Attention: Survey Participation - shown in same row on 1 Question page */}
          {activePage === 'one-question' && (
          <div className="shadow-md rounded-lg relative bg-white">
            <div className="flex items-center gap-2 py-4 px-6">
              <AlertCircle className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Attention: Survey Participation</h2>
            </div>
            
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="text-left px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Name</th>
                  <th className="text-right px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Participation</th>
                </tr>
              </thead>
              <tbody>
                {attentionParticipation.map((team) => (
                  <tr key={team.name} className="border-b border-gray-200">
                    <td className="px-6 py-3 text-[12px]">{currentView === 'supervisor' ? formatAgentName(team.name) : team.name}</td>
                    <td className="px-6 py-3 text-[12px] text-right">{team.participation}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          )}
        </div>

        {/* Attention Tables - separate row for non-1-question pages */}
        {activePage !== 'one-question' && (
        <div className={`grid ${activePage === 'three-questions' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4' : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'} gap-2 mt-2`}>
          {/* Attention: Customer NPS */}
          <div className="shadow-md rounded-lg relative bg-white">
            <div className="flex items-center gap-2 py-4 px-6">
              <AlertCircle className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Attention: Customer NPS</h2>
            </div>
            
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="text-left px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Name</th>
                  <th className="text-right px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Score</th>
                </tr>
              </thead>
              <tbody>
                {attentionNPS.map((team) => (
                  <tr key={team.name} className="border-b border-gray-200">
                    <td className="px-6 py-3 text-[12px]">{currentView === 'supervisor' ? formatAgentName(team.name) : team.name}</td>
                    <td className="px-6 py-3 text-[12px] text-right">{typeof team.nps === 'number' ? team.nps.toFixed(1) : team.nps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Attention: Customer Resolution */}
          <div className="shadow-md rounded-lg relative bg-white">
            <div className="flex items-center gap-2 py-4 px-6">
              <AlertCircle className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Attention: Customer Resolution</h2>
            </div>
            
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="text-left px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Name</th>
                  <th className="text-right px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Resolution</th>
                </tr>
              </thead>
              <tbody>
                {attentionNPS.map((team) => (
                  <tr key={team.name} className="border-b border-gray-200">
                    <td className="px-6 py-3 text-[12px]">{currentView === 'supervisor' ? formatAgentName(team.name) : team.name}</td>
                    <td className="px-6 py-3 text-[12px] text-right">{typeof team.nps === 'number' ? Math.min(98, Math.max(50, Math.round(team.nps + 20))) : team.nps}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Attention: Survey Participation */}
          <div className="shadow-md rounded-lg relative bg-white">
            <div className="flex items-center gap-2 py-4 px-6">
              <AlertCircle className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Attention: Survey Participation</h2>
            </div>
            
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="text-left px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Name</th>
                  <th className="text-right px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Participation</th>
                </tr>
              </thead>
              <tbody>
                {attentionParticipation.map((team) => (
                  <tr key={team.name} className="border-b border-gray-200">
                    <td className="px-6 py-3 text-[12px]">{currentView === 'supervisor' ? formatAgentName(team.name) : team.name}</td>
                    <td className="px-6 py-3 text-[12px] text-right">{team.participation}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Attention: CSAT - only for 3 Questions page */}
          {activePage === 'three-questions' && (
          <div className="shadow-md rounded-lg relative bg-white">
            <div className="flex items-center gap-2 py-4 px-6">
              <AlertCircle className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Attention: CSAT</h2>
            </div>
            
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="text-left px-6 py-3 text-[12px] font-semibold text-[#0076CE]">Name</th>
                  <th className="text-right px-6 py-3 text-[12px] font-semibold text-[#0076CE]">CSAT</th>
                </tr>
              </thead>
              <tbody>
                {attentionNPS.map((team) => (
                  <tr key={team.name} className="border-b border-gray-200">
                    <td className="px-6 py-3 text-[12px]">{currentView === 'supervisor' ? formatAgentName(team.name) : team.name}</td>
                    <td className="px-6 py-3 text-[12px] text-right">{typeof team.nps === 'number' ? Math.min(95, Math.max(60, Math.round(team.nps + 15))) : team.nps}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          )}
        </div>
        )}
      </div>

      {/* Graph Section for Supervisor View */}
      {currentView === 'supervisor' && (
        <div className="max-w-[1400px] mt-2 px-4 sm:px-8">
          <div className="shadow-md rounded-lg relative bg-white px-4 pt-3 pb-3 overflow-hidden" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-4 h-4 text-[#0076CE]" />
                <h2 className="text-[13px] font-semibold text-[#0076CE]">
                  {activePage === 'one-question' ? 'Customer Survey NPS Performance' : (showingNPS ? 'Customer Survey NPS Performance' : 'Customer Resolution Performance')}
                </h2>
                <div className="flex items-center gap-1 ml-2 bg-gray-100 rounded-md p-0.5">
                  <button
                    onClick={() => setShowingNPS(true)}
                    className={`px-2 py-0.5 text-[10px] rounded transition-colors ${
                      showingNPS ? 'bg-white text-[#0076CE] font-semibold shadow-sm' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    NPS
                  </button>
                  {activePage !== 'one-question' && (
                  <button
                    onClick={() => setShowingNPS(false)}
                    className={`px-2 py-0.5 text-[10px] rounded transition-colors ${
                      !showingNPS ? 'bg-white text-[#0076CE] font-semibold shadow-sm' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Resolution
                  </button>
                  )}
                </div>
              </div>
            </div>
            
            <div className="relative" style={{ height: '220px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={showingNPS ? chartData : resolutionData} margin={{ top: 5, right: 25, left: 0, bottom: 5 }}>
                  <defs>
                    <linearGradient id="barGradient2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#33cc33" />
                      <stop offset="100%" stopColor="#008000" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="0" stroke="#d1d5db" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 9, fill: '#9ca3af' }}
                  />
                  <YAxis 
                    yAxisId="left"
                    domain={[0, 40]}
                    ticks={[0, 10, 20, 30, 40]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 9, fill: showCount ? '#9ca3af' : 'transparent' }}
                    orientation="left"
                  />
                  <YAxis 
                    yAxisId="right"
                    domain={[-25, 100]}
                    ticks={[100, 75, 50, 25, 0, -25]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 9, fill: '#9ca3af' }}
                    orientation="right"
                  />
                  <Tooltip 
                    contentStyle={{ fontSize: 11 }}
                    formatter={(value: number, name: string) => {
                      if (name === 'score') {
                        return showingNPS ? [`${value} NPS`, 'Score'] : [`${value}%`, 'Resolution'];
                      }
                      return [value, name];
                    }}
                  />
                  {showCount && (
                    <Bar
                      yAxisId="left"
                      dataKey="count"
                      name="chart2-count"
                      fill="url(#barGradient2)"
                    />
                  )}
                  {showScore && (
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="score"
                      name="chart2-score"
                      stroke="#0076CE"
                      strokeWidth={2}
                      dot={false}
                    />
                  )}
                </ComposedChart>
              </ResponsiveContainer>
              
              <div className="absolute bottom-1 right-1 flex flex-col items-end gap-0.5">
                <button 
                  onClick={() => setShowCount(!showCount)}
                  className="flex items-center gap-1 cursor-pointer"
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${showCount ? 'bg-[#6b7280]' : 'bg-gray-300'}`}></div>
                  <span className={`text-[9px] ${showCount ? 'text-gray-700' : 'text-gray-300'}`}>Count</span>
                </button>
                <button 
                  onClick={() => setShowScore(!showScore)}
                  className="flex items-center gap-1 cursor-pointer"
                >
                  <div className={`w-2.5 h-0.5 ${showScore ? 'bg-[#0076CE]' : 'bg-gray-300'}`}></div>
                  <span className={`text-[9px] ${showScore ? 'text-gray-700' : 'text-gray-300'}`}>Score</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Teams Table Section */}
      <div className="max-w-[1400px] mt-2 px-4 sm:px-8 pb-16">
        <div className="shadow-md rounded-lg relative bg-white">
          {/* Teams/Agents Toggle and Search */}
          {currentView !== 'supervisor' && (
            <div className="px-7 pt-6 pb-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                <div className="flex gap-2">
                  <button 
                    className={`px-3 py-1 ${activeTab === 'teams' ? 'bg-[#0076CE] text-white' : 'bg-white border border-gray-400 text-gray-700'} rounded-full text-[10px]`}
                    onClick={() => setActiveTab('teams')}
                  >
                    Teams
                  </button>
                  <button 
                    className={`px-3 py-1 ${activeTab === 'agents' ? 'bg-[#0076CE] text-white' : 'bg-white border border-gray-400 text-gray-700'} rounded-full text-[10px]`}
                    onClick={() => setActiveTab('agents')}
                  >
                    Agents
                  </button>
                </div>
                <input
                  type="text"
                  placeholder={`Search ${activeTab === 'teams' ? 'teams' : 'agents'}...`}
                  value={homeTableSearch}
                  onChange={(e) => {
                    setHomeTableSearch(e.target.value);
                    if (activeTab === 'teams') {
                      setTeamsCurrentPage(1);
                    } else {
                      setAgentsCurrentPage(1);
                    }
                  }}
                  className="w-full sm:w-64 px-3 py-1.5 border border-gray-300 rounded text-[12px] focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}
          {currentView === 'supervisor' && (
            <div className="px-7 pt-6 pb-4">
              <input
                type="text"
                placeholder="Search agents..."
                value={homeTableSearch}
                onChange={(e) => {
                  setHomeTableSearch(e.target.value);
                  setAgentsCurrentPage(1);
                }}
                className="w-full sm:w-64 px-3 py-1.5 border border-gray-300 rounded text-[12px] focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Data Table */}
          <div className={`${currentView === 'supervisor' ? 'px-4 sm:px-7 pt-6' : 'px-4 sm:px-7'} overflow-x-auto`}>
            {(activeTab === 'teams' && currentView !== 'supervisor') ? (
              <table className="w-full">
                <thead>
                  <tr className="border-t-2 border-b-2 border-black">
                    <th className="text-left py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50 w-[200px]" onClick={() => handleSort('name')}>
                      Supervisor Name {sortColumn === 'name' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('volume')}>
                      Volume {sortColumn === 'volume' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('surveys')}>
                      CX Surveys {sortColumn === 'surveys' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('nps')}>
                      CX NPS {sortColumn === 'nps' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('res')}>
                      CX Res {sortColumn === 'res' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('participation')}>
                      Survey Participation {sortColumn === 'participation' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('accuracy')}>
                      NPS Accuracy {sortColumn === 'accuracy' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('resAccuracy')}>
                      Res Accuracy {sortColumn === 'resAccuracy' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {currentTeams.map((team, index) => (
                    <tr key={team.name} className="border-b border-gray-200">
                      <td className="py-4 text-[12px] w-[200px] max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap">{team.name}</td>
                      <td className="py-4 text-[12px] text-center">{team.volume}</td>
                      <td className="py-4 text-[12px] text-center">{team.surveys}</td>
                      <td className="py-4 text-[12px] text-center">{typeof team.nps === 'number' ? team.nps.toFixed(1) : team.nps}</td>
                      <td className="py-4 text-[12px] text-center">{typeof team.nps === 'number' ? Math.min(98, Math.max(50, Math.round(team.nps + 20))) : team.nps}%</td>
                      <td className="py-4 text-[12px] text-center">{team.participation}%</td>
                      <td className="py-4 text-[12px] text-center">{Math.round(parseFloat(team.accuracy))}%</td>
                      <td className="py-4 text-[12px] text-center">{Math.round(parseFloat(team.accuracy) + 5)}%</td>
                    </tr>
                  ))}
                  {/* Empty rows to maintain table height */}
                  {Array.from({ length: Math.max(0, rowsPerPage - currentTeams.length) }).map((_, index) => (
                    <tr key={`empty-team-${index}`} className="border-b border-gray-200">
                      <td className="py-4 text-[12px] w-[200px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-t-2 border-b-2 border-black">
                    <th className="text-left py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50 w-[200px]" onClick={() => handleSort('name')}>
                      Name {sortColumn === 'name' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    {currentView !== 'supervisor' && (
                      <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('team')}>
                        Team {sortColumn === 'team' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                    )}
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('volume')}>
                      {activeTab === 'agents' || activeTab === 'teams' ? 'Volume' : 'Interaction Volume'} {sortColumn === 'volume' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('surveys')}>
                      {activeTab === 'agents' || activeTab === 'teams' ? 'CX Surveys' : 'Customer Surveys'} {sortColumn === 'surveys' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('nps')}>
                      {activeTab === 'agents' || activeTab === 'teams' ? 'CX NPS' : 'Customer NPS'} {sortColumn === 'nps' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    {currentView === 'supervisor' && (
                      <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('res')}>
                        {activeTab === 'teams' ? 'CX Res' : 'Customer Res'} {sortColumn === 'res' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                    )}
                    {currentView !== 'supervisor' && (
                      <>
                        {activeTab !== 'agents' && (
                          <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('resAgent')}>
                            Res Agent {sortColumn === 'resAgent' && (sortDirection === 'asc' ? '▲' : '▼')}
                          </th>
                        )}
                        <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('resCustomer')}>
                          {activeTab === 'agents' || activeTab === 'teams' ? 'CX Res' : 'Res Customer'} {sortColumn === 'resCustomer' && (sortDirection === 'asc' ? '▲' : '▼')}
                        </th>
                        <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('status')}>
                          {activeTab === 'agents' ? 'Jibed NPS' : 'Jibe Status (NPS)'} {sortColumn === 'status' && (sortDirection === 'asc' ? '▲' : '▼')}
                        </th>
                        {activeTab === 'agents' && (
                          <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('jibedRes')}>
                            Jibed Res {sortColumn === 'jibedRes' && (sortDirection === 'asc' ? '▲' : '▼')}
                          </th>
                        )}
                      </>
                    )}
                    {currentView === 'supervisor' && (
                      <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('status')}>
                        Jibe Status (NPS) {sortColumn === 'status' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                    )}
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('participation')}>
                      Survey Participation {sortColumn === 'participation' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('accuracy')}>
                      {activeTab === 'agents' || activeTab === 'teams' ? 'NPS Accuracy' : 'JibeAccuracy on NPS'} {sortColumn === 'accuracy' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    {currentView === 'supervisor' && (
                      <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('resAccuracy')}>
                        {activeTab === 'teams' ? 'Res Accuracy' : 'JibeAccuracy on Res'} {sortColumn === 'resAccuracy' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                    )}
                    {currentView !== 'supervisor' && activeTab === 'agents' && (
                      <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('resAccuracy')}>
                        Res Accuracy {sortColumn === 'resAccuracy' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                    )}
                    <th className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50" onClick={() => handleSort('sessions')}>
                      {activeTab === 'agents' ? 'Jibe Sessions' : 'JibeSession'} {sortColumn === 'sessions' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {currentAgents.map((agent, index) => (
                    <tr key={agent.name} className="border-b border-gray-200">
                      <td className="py-4 text-[12px] w-[200px] max-w-[200px]">
                        <button 
                          onClick={() => setSelectedAgent(agent.name)}
                          className="text-[#0076CE] hover:text-[#005a9e] cursor-pointer text-[12px] overflow-hidden text-ellipsis whitespace-nowrap block max-w-full text-left"
                        >
                          {formatAgentName(agent.name)}
                        </button>
                      </td>
                      {currentView !== 'supervisor' && (
                        <td className="py-4 text-[12px] text-center">{agent.team}</td>
                      )}
                      <td className="py-4 text-[12px] text-center">{agent.volume}</td>
                      <td className="py-4 text-[12px] text-center">{agent.surveys}</td>
                      <td className="py-4 text-[12px] text-center">{typeof agent.nps === 'number' ? Math.round(agent.nps) : agent.nps}</td>
                      {currentView === 'supervisor' && (
                        <td className="py-4 text-[12px] text-center">{typeof agent.nps === 'number' ? Math.min(98, Math.max(50, Math.round(agent.nps + 20))) : agent.nps}%</td>
                      )}
                      {currentView !== 'supervisor' && (
                        <>
                          {activeTab !== 'agents' && (
                            <td className="py-4 text-[12px] text-center">{typeof agent.nps === 'number' ? Math.min(98, Math.max(50, Math.round(agent.nps + 15))) : agent.nps}%</td>
                          )}
                          <td className="py-4 text-[12px] text-center">{typeof agent.nps === 'number' ? Math.min(98, Math.max(50, Math.round(agent.nps + 20))) : agent.nps}%</td>
                          <td className="py-4 text-[12px] text-center">{agent.status}</td>
                          {activeTab === 'agents' && (
                            <td className="py-4 text-[12px] text-center">{agent.status}</td>
                          )}
                        </>
                      )}
                      {currentView === 'supervisor' && (
                        <td className="py-4 text-[12px] text-center">{agent.status}</td>
                      )}
                      <td className={`py-4 text-[12px] text-center ${agent.name === 'ronnie.magno' ? 'text-red-500' : ''}`}>{agent.participation}%</td>
                      <td className="py-4 text-[12px] text-center">{Math.round(parseFloat(agent.accuracy))}%</td>
                      {currentView === 'supervisor' && (
                        <td className="py-4 text-[12px] text-center">{Math.round(parseFloat(agent.accuracy) + 5)}%</td>
                      )}
                      {currentView !== 'supervisor' && activeTab === 'agents' && (
                        <td className="py-4 text-[12px] text-center">{Math.round(parseFloat(agent.accuracy) + 5)}%</td>
                      )}
                      <td className="py-4 text-[12px] text-center">{agent.sessions}</td>
                    </tr>
                  ))}
                  {/* Empty rows to maintain table height */}
                  {Array.from({ length: Math.max(0, rowsPerPage - currentAgents.length) }).map((_, index) => (
                    <tr key={`empty-agent-${index}`} className="border-b border-gray-200">
                      <td className="py-4 text-[12px] w-[200px]">&nbsp;</td>
                      {currentView !== 'supervisor' && <td className="py-4 text-[12px]">&nbsp;</td>}
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      {currentView === 'supervisor' && <td className="py-4 text-[12px]">&nbsp;</td>}
                      {currentView !== 'supervisor' && (
                        <>
                          {activeTab !== 'agents' && <td className="py-4 text-[12px]">&nbsp;</td>}
                          <td className="py-4 text-[12px]">&nbsp;</td>
                          <td className="py-4 text-[12px]">&nbsp;</td>
                          {activeTab === 'agents' && <td className="py-4 text-[12px]">&nbsp;</td>}
                        </>
                      )}
                      {currentView === 'supervisor' && <td className="py-4 text-[12px]">&nbsp;</td>}
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      <td className="py-4 text-[12px]">&nbsp;</td>
                      {currentView === 'supervisor' && <td className="py-4 text-[12px]">&nbsp;</td>}
                      {currentView !== 'supervisor' && activeTab === 'agents' && <td className="py-4 text-[12px]">&nbsp;</td>}
                      <td className="py-4 text-[12px]">&nbsp;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Pagination */}
          <div className="px-7 py-6">
            <div className="flex items-center justify-between">
              <div className="text-[13px] text-gray-600">
                Page {currentView === 'supervisor' || activeTab === 'agents' ? agentsCurrentPage : teamsCurrentPage} of {currentView === 'supervisor' || activeTab === 'agents' ? totalPages : totalPagesTeams}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    if (currentView === 'supervisor' || activeTab === 'agents') {
                      setAgentsCurrentPage(prev => Math.max(1, prev - 1));
                    } else {
                      setTeamsCurrentPage(prev => Math.max(1, prev - 1));
                    }
                  }}
                  disabled={currentView === 'supervisor' || activeTab === 'agents' ? agentsCurrentPage === 1 : teamsCurrentPage === 1}
                  className="px-3 py-1 border border-gray-300 rounded text-[12px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => {
                    if (currentView === 'supervisor' || activeTab === 'agents') {
                      setAgentsCurrentPage(prev => Math.min(totalPages, prev + 1));
                    } else {
                      setTeamsCurrentPage(prev => Math.min(totalPagesTeams, prev + 1));
                    }
                  }}
                  disabled={currentView === 'supervisor' || activeTab === 'agents' ? agentsCurrentPage === totalPages : teamsCurrentPage === totalPagesTeams}
                  className="px-3 py-1 border border-gray-300 rounded text-[12px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
        </div>
      )}

      {/* QA Audit Modal - Slide Out */}
      <QAAuditModal
        showQAAuditModal={showQAAuditModal}
        setShowQAAuditModal={setShowQAAuditModal}
        showViewAllAudits={showViewAllAudits}
        showAllInteractions={showAllInteractions}
        showCoachingForm={showCoachingForm}
        isViewingCompletedAudit={isViewingCompletedAudit}
        setIsViewingCompletedAudit={setIsViewingCompletedAudit}
        selectedAuditForm={selectedAuditForm}
        setSelectedAuditForm={setSelectedAuditForm}
        currentAuditAgent={currentAuditAgent}
        showExitConfirmation={showExitConfirmation}
        setShowExitConfirmation={setShowExitConfirmation}
        auditAnswers={auditAnswers}
        criticalErrors={criticalErrors}
        jibeSession={jibeSession}
        setJibeSession={setJibeSession}
        selectedSubCategory={selectedSubCategory}
        setSelectedSubCategory={setSelectedSubCategory}
        hasCriticalError={hasCriticalError}
        calculatePointsEarned={calculatePointsEarned}
        calculateSectionPoints={calculateSectionPoints}
        handleAuditAnswerClick={handleAuditAnswerClick}
        handleCriticalErrorClick={handleCriticalErrorClick}
        handleSubmitAudit={handleSubmitAudit}
        resetAuditForm={resetAuditForm}
      />
      
      {/* Coaching Form Modal - Slide Out */}
      {showCoachingForm && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 z-[200] transition-opacity duration-300"
            onClick={() => {
              if (viewingCompletedCoaching) {
                // Just close without confirmation for completed coaching
                setShowCoachingForm(false);
                setViewingCompletedCoaching(null);
                setCoachingFormNotes('');
                setCoachingFormInteractionId('');
                setCoachingFormQaScore('');
              } else {
                // Show confirmation for new coaching form
                setShowCoachingExitConfirmation(true);
              }
            }}
          />
          
          {/* Slide-out Panel */}
          <div 
            className="fixed top-0 right-0 h-full w-[75%] bg-white shadow-2xl z-[201] transform transition-transform duration-300 ease-out flex"
            style={{
              animation: 'slideInRight 0.3s ease-out'
            }}
          >
            {/* Tab on left edge */}
            <div 
              className="w-12 flex-shrink-0 bg-[#0076CE] hover:bg-[#005fa3] flex items-center justify-center z-[201] cursor-pointer"
              onClick={() => {
                if (viewingCompletedCoaching) {
                  // Just close without confirmation for completed coaching
                  setShowCoachingForm(false);
                  setViewingCompletedCoaching(null);
                  setCoachingFormNotes('');
                  setCoachingFormInteractionId('');
                  setCoachingFormQaScore('');
                } else {
                  // Show confirmation for new coaching form
                  setShowCoachingExitConfirmation(true);
                }
              }}
            >
              <div className="text-white text-xs font-semibold whitespace-nowrap transform -rotate-90 origin-center" style={{ width: '120px' }}>
                Coaching Form
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full overflow-hidden">
              {/* Header */}
              <div className="flex-shrink-0 border-b border-gray-200 px-8 py-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">Coaching Form</h2>
                  <button 
                    onClick={() => {
                      if (viewingCompletedCoaching) {
                        // Just close without confirmation for completed coaching
                        setShowCoachingForm(false);
                        setViewingCompletedCoaching(null);
                        setCoachingFormNotes('');
                        setCoachingFormInteractionId('');
                        setCoachingFormQaScore('');
                      } else {
                        // Show confirmation for new coaching form
                        setShowCoachingExitConfirmation(true);
                      }
                    }}
                    className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-8 py-4">
                <div className="space-y-4">
                  {/* Agent Information - Read Only Fields */}
                  <div className="grid grid-cols-5 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Agent Name</label>
                      <div className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                        {currentAuditAgent?.agent || 'Samantha Goodson'}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Agent Supervisor</label>
                      <div className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                        Jake Raska
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Reason for Contact</label>
                      <div className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                        {currentAuditAgent?.reason || 'Auto Renewal'}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Date of Call</label>
                      <div className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                        Jan 5, 2026 • 2:34 PM
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">AHT</label>
                      <div className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                        {currentAuditAgent?.aht || '24:12'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Interaction ID</label>
                      <div className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                        INT-2026-0105-8472
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Channel</label>
                      <div className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                        Phone
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">NPS</label>
                      <div className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                        {getNPSCategoryLabel(currentAuditAgent?.rfcNps || viewingCompletedCoaching?.nps || 22)}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Audit Form</label>
                      <div className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900">
                        {selectedAuditForm || 'Phone'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-5 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Score</label>
                      <div className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs text-gray-900 font-semibold">
                        {hasCriticalError() ? (
                          <span className="text-red-600">Critical Fail</span>
                        ) : (
                          <span>{coachingFormQaScore}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Coaching Notes - Free Form Text Area */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Coaching Notes</label>
                    <textarea
                      value={coachingFormNotes}
                      onChange={(e) => setCoachingFormNotes(e.target.value)}
                      readOnly={viewingCompletedCoaching !== null}
                      className={`w-full px-3 py-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-[#4F7FDB] focus:border-transparent text-xs ${
                        viewingCompletedCoaching ? 'bg-gray-50 cursor-not-allowed' : ''
                      }`}
                      rows={16}
                      placeholder="Enter coaching notes here..."
                    />
                  </div>
                </div>
              </div>

              {/* Footer with Submit Button */}
              <div className="flex-shrink-0 border-t border-gray-200 px-8 py-4">
                <div className="flex justify-end">
                  <button 
                    onClick={handleCoachingFormSubmit}
                    disabled={viewingCompletedCoaching !== null}
                    className={`px-6 py-2 rounded text-[13px] ${
                      viewingCompletedCoaching 
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                        : 'bg-[#4F7FDB] text-white hover:bg-[#3D6BC6]'
                    }`}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Coaching Form Exit Confirmation Dialog */}
          {showCoachingExitConfirmation && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[250]">
              <div className="bg-white rounded-lg shadow-xl p-6 max-w-md mx-4">
                <h3 className="text-[16px] font-semibold mb-3">Exit Without Submitting?</h3>
                <p className="text-[13px] text-gray-600 mb-6">
                  Are you sure you want to exit this screen? You have not submitted your coaching form and all progress will be lost.
                </p>
                <div className="flex gap-3 justify-end">
                  <button
                    onClick={() => setShowCoachingExitConfirmation(false)}
                    className="px-4 py-2 border border-gray-400 rounded text-[13px] bg-white hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setCoachingFormNotes('');
                      setCoachingFormInteractionId('');
                      setCoachingFormQaScore('');
                      setShowCoachingExitConfirmation(false);
                      setShowCoachingForm(false);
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
      )}
      
      {/* View All Audits Modal - Slide Out */}
      <ViewAllAuditsModal
        showViewAllAudits={showViewAllAudits}
        setShowViewAllAudits={setShowViewAllAudits}
        showQAAuditModal={showQAAuditModal}
        setShowQAAuditModal={setShowQAAuditModal}
        viewAllAuditsSearch={viewAllAuditsSearch}
        setViewAllAuditsSearch={setViewAllAuditsSearch}
        viewAllAuditsDateRange={viewAllAuditsDateRange}
        setViewAllAuditsDateRange={setViewAllAuditsDateRange}
        viewAllAuditsSortColumn={viewAllAuditsSortColumn}
        setViewAllAuditsSortColumn={setViewAllAuditsSortColumn}
        viewAllAuditsSortDirection={viewAllAuditsSortDirection}
        setViewAllAuditsSortDirection={setViewAllAuditsSortDirection}
        viewAllAuditsPage={viewAllAuditsPage}
        setViewAllAuditsPage={setViewAllAuditsPage}
        generateAllAuditedInteractions={generateAllAuditedInteractions}
        setCurrentAuditAgent={setCurrentAuditAgent}
        setIsViewingCompletedAudit={setIsViewingCompletedAudit}
        setAuditAnswers={setAuditAnswers}
        setCriticalErrors={setCriticalErrors}
        setJibeSession={setJibeSession}
        setSelectedAuditForm={setSelectedAuditForm}
      />
      
      {/* All Interactions Modal - Slide Out */}
      <AllInteractionsModal
        showAllInteractions={showAllInteractions}
        setShowAllInteractions={setShowAllInteractions}
        showQAAuditModal={showQAAuditModal}
        setShowQAAuditModal={setShowQAAuditModal}
        allInteractionsSearch={allInteractionsSearch}
        setAllInteractionsSearch={setAllInteractionsSearch}
        allInteractionsPage={allInteractionsPage}
        setAllInteractionsPage={setAllInteractionsPage}
        allInteractionsDateRange={allInteractionsDateRange}
        setAllInteractionsDateRange={setAllInteractionsDateRange}
        allInteractionsSortColumn={allInteractionsSortColumn}
        setAllInteractionsSortColumn={setAllInteractionsSortColumn}
        allInteractionsSortDirection={allInteractionsSortDirection}
        setAllInteractionsSortDirection={setAllInteractionsSortDirection}
        allInteractionsSelectedAgent={allInteractionsSelectedAgent}
        setAllInteractionsSelectedAgent={setAllInteractionsSelectedAgent}
        allInteractionsSelectedReason={allInteractionsSelectedReason}
        setAllInteractionsSelectedReason={setAllInteractionsSelectedReason}
        allInteractionsSelectedChannel={allInteractionsSelectedChannel}
        setAllInteractionsSelectedChannel={setAllInteractionsSelectedChannel}
        allInteractionsSearched={allInteractionsSearched}
        setAllInteractionsSearched={setAllInteractionsSearched}
        generateAllInteractions={generateAllInteractions}
        setCurrentAuditAgent={setCurrentAuditAgent}
        setIsViewingCompletedAudit={setIsViewingCompletedAudit}
        setAuditAnswers={setAuditAnswers}
        setCriticalErrors={setCriticalErrors}
        setJibeSession={setJibeSession}
        setSelectedAuditForm={setSelectedAuditForm}
      />
      
      {/* View All Coaching Completed Modal - Slide Out */}
      <ViewAllCoachingModal
        showViewAllCoaching={showViewAllCoaching}
        setShowViewAllCoaching={setShowViewAllCoaching}
        viewAllCoachingSearch={viewAllCoachingSearch}
        setViewAllCoachingSearch={setViewAllCoachingSearch}
        generateAllCompletedCoaching={generateAllCompletedCoaching}
      />
      
      {/* Profile Photo Modal */}
      <ProfilePhotoModal
        isOpen={profilePhotoModalOpen}
        onClose={() => setProfilePhotoModalOpen(false)}
        currentPhoto={customProfilePhoto}
        onPhotoSelect={(photo) => {
          setCustomProfilePhoto(photo);
          setProfilePhotoModalOpen(false);
        }}
      />
      
      {/* Chart Fullscreen Modal */}
      {isChartFullscreen && (
        <div className="fixed inset-0 bg-black/90 z-[200] flex items-center justify-center p-8">
          <div className="w-full h-full max-w-[1600px] max-h-[900px] bg-white rounded-lg shadow-2xl flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-[#0076CE]" />
                <h2 className="text-[18px] font-semibold text-[#0076CE]">
                  {showingNPS ? 'Customer Survey NPS Performance' : 'Customer Resolution Performance'}
                </h2>
                <div className="flex items-center gap-1 ml-2 bg-gray-100 rounded-md p-0.5">
                  <button
                    onClick={() => setShowingNPS(true)}
                    className={`px-3 py-1 text-[12px] rounded transition-colors ${
                      showingNPS ? 'bg-white text-[#0076CE] font-semibold shadow-sm' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    NPS
                  </button>
                  <button
                    onClick={() => setShowingNPS(false)}
                    className={`px-3 py-1 text-[12px] rounded transition-colors ${
                      !showingNPS ? 'bg-white text-[#0076CE] font-semibold shadow-sm' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Resolution
                  </button>
                </div>
              </div>
              <button
                onClick={() => setIsChartFullscreen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                title="Exit fullscreen"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            {/* Chart */}
            <div className="flex-1 p-6" style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={showingNPS ? chartData : resolutionData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                  <defs>
                    <linearGradient id="barGradient3" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22c55e" />
                      <stop offset="100%" stopColor="#22c55e" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="0" stroke="#d1d5db" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 14, fill: '#9ca3af' }}
                  />
                  <YAxis 
                    yAxisId="left"
                    domain={[0, 40]}
                    ticks={[0, 10, 20, 30, 40]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 14, fill: showCount ? '#9ca3af' : 'transparent' }}
                    orientation="left"
                  />
                  <YAxis 
                    yAxisId="right"
                    domain={[-25, 100]}
                    ticks={[100, 75, 50, 25, 0, -25]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 14, fill: '#9ca3af' }}
                    orientation="right"
                  />
                  <Tooltip 
                    contentStyle={{ fontSize: '14px' }}
                    formatter={(value: any, name: string) => {
                      if (name === 'count') return [value, 'Survey Count'];
                      if (name === 'score') return [`${value}%`, showingNPS ? 'NPS Score' : 'Resolution %'];
                      return [value, name];
                    }}
                  />
                  {showCount && (
                    <Bar
                      yAxisId="left"
                      dataKey="count"
                      name="chart3-count"
                      fill="url(#barGradient3)"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={40}
                    />
                  )}
                  {showScore && (
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="score"
                      name="chart3-score"
                      stroke="#0076CE"
                      strokeWidth={3}
                      dot={{ fill: '#0076CE', r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                  )}
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

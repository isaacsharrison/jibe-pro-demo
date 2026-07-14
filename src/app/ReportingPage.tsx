import { useState, useRef, useEffect } from 'react';
import { Download, ChevronDown, X, Menu, Info, ArrowUpDown, ArrowUp, ArrowDown, Plus, TrendingUp, Clock, Activity } from 'lucide-react';
import * as XLSX from 'xlsx';
import { DateRangePicker } from './components/DateRangePicker';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, ComposedChart } from 'recharts';
import { jsPDF } from 'jspdf';
import { FiltersPanel } from './components/FiltersPanel';

type ReportingData = {
  name: string;
  interactionVolume: number;
  customerSurveys: number;
  customerNPS: number;
  customerRes: number;
  aht: string;
  surveyParticipation: number;
};

type ReportingPageProps = {
  currentView: 'executive' | 'manager' | 'supervisor' | 'agent' | 'survey' | 'admin';
  loggedInUser: 'Jake' | 'Tim' | '';
  teamsData?: any[];
  agentsData?: any[];
  setShowQAAuditModal?: (show: boolean) => void;
  setCurrentAuditAgent?: (agent: any) => void;
  setSelectedAuditForm?: (form: 'Phone' | 'Email' | 'Form' | 'SMS' | '') => void;
  dateRange?: { from: Date; to: Date };
  setDateRange?: (range: { from: Date; to: Date }) => void;
};

export default function ReportingPage({ 
  currentView, 
  loggedInUser, 
  teamsData = [], 
  agentsData = [], 
  setShowQAAuditModal, 
  setCurrentAuditAgent, 
  setSelectedAuditForm,
  dateRange: propDateRange,
  setDateRange: propSetDateRange
}: ReportingPageProps) {
  const [activeTab, setActiveTab] = useState<'rfc' | 'supervisor' | 'manager'>('rfc');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Sorting state
  const [sortColumn, setSortColumn] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Search state
  const [tableSearch, setTableSearch] = useState('');

  // Helper function to format numbers with commas
  const formatNumber = (num: number): string => {
    return num.toLocaleString('en-US');
  };

  // Filter state
  const [rfcDropdownOpen, setRfcDropdownOpen] = useState(false);
  const [bpoDropdownOpen, setBpoDropdownOpen] = useState(false);
  const [siteDropdownOpen, setSiteDropdownOpen] = useState(false);
  const [managerDropdownOpen, setManagerDropdownOpen] = useState(false);
  const [supervisorDropdownOpen, setSupervisorDropdownOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<{type: string, value: string}[]>([]);
  const [hasPendingChanges, setHasPendingChanges] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<{type: string, value: string}[]>([]);
  const [filtersPanelOpen, setFiltersPanelOpen] = useState(false);

  // Calculate default date range (last 28 days)
  const getDefaultDateRange = () => {
    const to = new Date(); // Today
    const from = new Date();
    from.setDate(to.getDate() - 27); // 28 days ago (today minus 27 days = 28 total days)
    return { from, to };
  };

  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>(propDateRange || getDefaultDateRange());
  const [appliedDateRange, setAppliedDateRange] = useState(getDefaultDateRange());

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

  // Refs for dropdown menus
  const rfcDropdownRef = useRef<HTMLDivElement>(null);
  const bpoDropdownRef = useRef<HTMLDivElement>(null);
  const siteDropdownRef = useRef<HTMLDivElement>(null);
  const managerDropdownRef = useRef<HTMLDivElement>(null);
  const supervisorDropdownRef = useRef<HTMLDivElement>(null);
  const npsDropdownRef = useRef<HTMLDivElement>(null);
  const responsesDropdownRef = useRef<HTMLDivElement>(null);
  const filtersPanelRef = useRef<HTMLDivElement>(null);
  
  // NPS type selection state
  const [npsType, setNpsType] = useState<'customer' | 'hybrid'>('customer');
  const [npsDropdownOpen, setNpsDropdownOpen] = useState(false);
  
  // Responses display type selection state
  const [responsesDisplayType, setResponsesDisplayType] = useState<'number' | 'percentage'>('number');
  const [responsesDropdownOpen, setResponsesDropdownOpen] = useState(false);
  
  // Customer Responses display type in hybrid NPS box
  const [customerResponsesDisplayType, setCustomerResponsesDisplayType] = useState<'number' | 'percentage'>('number');
  const [customerResponsesDropdownOpen, setCustomerResponsesDropdownOpen] = useState(false);
  const customerResponsesDropdownRef = useRef<HTMLDivElement>(null);

  // Chart display state - both can be true at the same time
  const [showScore, setShowScore] = useState(true);
  const [showCount, setShowCount] = useState(true);
  
  // Chart metric type toggle (NPS or Resolution)
  const [chartMetricType, setChartMetricType] = useState<'nps' | 'resolution'>('nps');
  
  // Chart menu state
  const [chartMenuOpen, setChartMenuOpen] = useState(false);
  const chartMenuRef = useRef<HTMLDivElement>(null);
  
  // Interactions modal state
  const [showInteractionsModal, setShowInteractionsModal] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<{
    name: string;
    rfc: string;
    interactions: number;
    aht: string;
    score: number;
  } | null>(null);
  
  // Transcript modal state
  const [showTranscriptModal, setShowTranscriptModal] = useState(false);
  const [selectedTranscript, setSelectedTranscript] = useState<{
    customerId: string;
    timestamp: string;
    agentName: string;
    transcriptId: number;
  } | null>(null);
  
  // PDF preview modal state
  const [showPDFModal, setShowPDFModal] = useState(false);
  
  // Store interaction data to prevent regeneration on re-render
  const [interactionData, setInteractionData] = useState<Array<{
    customerId: string;
    timestamp: string;
    duration: string;
    rfc: string;
    contactCount: number;
    summary: string;
  }>>([]);
  
  // Best practices notification state
  const [showBestPractices, setShowBestPractices] = useState(true);
  
  // Best practices modal state
  const [showBestPracticesModal, setShowBestPracticesModal] = useState(false);
  const [expandedPractices, setExpandedPractices] = useState<number[]>([]);
  
  // Improvement opportunity notification state
  const [showImprovementOpportunity, setShowImprovementOpportunity] = useState(true);
  
  // Improvement opportunity modal state
  const [showImprovementModal, setShowImprovementModal] = useState(false);
  const [expandedImprovements, setExpandedImprovements] = useState<number[]>([]);
  
  // Total Interactions tooltip state
  const [showInteractionsTooltip, setShowInteractionsTooltip] = useState(false);

  // Helper function to generate random number within range
  const randomInRange = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  // Helper function to generate random time string
  const randomTime = () => {
    const minutes = randomInRange(4, 18);
    const seconds = randomInRange(0, 59);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };
  
  // Helper function to highlight positive and negative words
  const highlightText = (text: string) => {
    const positiveWords = ['excellent', 'great', 'thank', 'thanks', 'appreciate', 'helpful', 'perfect', 'amazing', 'wonderful', 'happy', 'satisfied', 'resolved', 'understood', 'absolutely', 'definitely', 'fantastic'];
    const negativeWords = ['frustrated', 'angry', 'disappointed', 'issue', 'problem', 'terrible', 'awful', 'worst', 'horrible', 'upset', 'confusion', 'confused', 'unacceptable', 'never', 'cant', "can't"];
    
    const words = text.split(/(\s+)/);
    return words.map((word, index) => {
      const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
      if (positiveWords.includes(cleanWord)) {
        return <span key={index} className="bg-green-200 text-green-900">{word}</span>;
      } else if (negativeWords.includes(cleanWord)) {
        return <span key={index} className="bg-red-200 text-red-900">{word}</span>;
      }
      return <span key={index}>{word}</span>;
    });
  };
  
  // Helper function to generate agent best practice summary
  const getAgentBestPracticeSummary = (agentName: string): string => {
    const summaries: { [key: string]: string } = {
      'Ava Miller': 'This agent consistently demonstrates exceptional empathy and proactive problem-solving across all promoter interactions. Common patterns include: **Immediate acknowledgment of customer concerns** with phrases like "I absolutely understand" followed by concrete action steps; **Anticipatory service** by offering solutions before customers ask (e.g., discounts, expedited processing); **Clear communication** that explains not just what happened but why, building trust through transparency; **Personal accountability** by providing direct contact information and ensuring seamless follow-through. The agent transforms standard issue resolution into relationship-building moments by going beyond expectations while maintaining efficient handle times.',
      'Noah Davis': 'Analysis reveals this agent excels at creating **memorable positive experiences** through a combination of technical expertise and emotional intelligence. Key differentiators: Uses **validation phrases** early in conversations ("That must be frustrating", "I can see why you\'re concerned"); Employs **solution-first language** that immediately addresses the core issue while gathering details; Demonstrates **ownership mentality** by personally ensuring resolution rather than transferring or creating uncertainty; Incorporates **proactive education** about features or processes that prevent future issues; Maintains **conversational authenticity** that builds rapport without sacrificing professionalism. Their interactions show consistent ability to turn potentially negative situations into advocacy-building moments.',
      'Emma Rodriguez': 'This agent demonstrates mastery in **consultative problem-solving and relationship building**. Distinctive patterns include: **Active listening signals** throughout calls ("Let me make sure I understand...", "Just to confirm...") that make customers feel heard; **Contextualized solutions** that consider the customer\'s specific situation rather than generic responses; **Strategic generosity** with compensation (discounts, credits) that feels earned rather than routine; **Seamless service expansion** by identifying upgrade or additional service opportunities during resolution conversations; **Follow-through architecture** by documenting detailed notes and providing multiple contact pathways. The agent creates a premium service experience that drives both satisfaction and retention.',
    };
    
    // Return agent-specific summary or default
    return summaries[agentName] || 'This agent consistently delivers exceptional customer experiences through a combination of **empathetic communication**, **proactive problem-solving**, and **clear follow-through**. Key patterns observed: Immediately validates customer concerns while demonstrating urgency in resolution; Provides transparent explanations that build trust; Offers solutions that exceed baseline expectations without being prompted; Ensures comprehensive documentation for seamless future interactions; Maintains professional yet personable tone that creates authentic connection. These practices result in consistently high NPS scores and efficient call resolution times.';
  };

  // Helper function to get transcript data
  const getTranscriptData = (transcriptId: number) => {
    const transcripts: { [key: number]: any } = {
      1: {
        summary: { 
          sentiment: 'Promoter', 
          sentimentColor: 'text-green-700', 
          topics: 'Order Delay, Shipping', 
          callSummary: 'Customer called about a delayed order. Agent demonstrated exceptional service by immediately acknowledging frustration, providing clear explanation of weather-related delay, confirming same-day delivery, proactively offering a 15% discount without being asked, and providing direct contact information for follow-up. The agent\'s empathy, transparency, and going above and beyond with the discount and personal follow-up number transformed a potentially negative experience into a highly positive one that exceeded expectations.'
        },
        exchanges: [
          { speaker: 'Agent', text: 'Hello! Thank you for contacting our support team. My name is {agent}, how can I help you today?' },
          { speaker: 'Customer', text: 'Hi {agent}, I\'m calling because I\'ve been having an issue with my recent order. It was supposed to arrive yesterday but I still haven\'t received it. I\'ve been tracking it online and the status hasn\'t updated in three days, which is really concerning.' },
          { speaker: 'Agent', text: 'I absolutely understand your frustration and I apologize for the delay. Let me look into this for you right away. Can you please provide me with your order number so I can pull up your account and see what\'s happening with your shipment?' },
          { speaker: 'Customer', text: 'Sure, it\'s ORD-2024-8675. I ordered it last week on Tuesday, and it said delivery by Friday, but here we are on Monday and still nothing.' },
          { speaker: 'Agent', text: 'Thank you for that order number. I\'m pulling up your account now... Okay, I can see your order here and I understand why you\'re concerned. I can see that your package was delayed due to a severe weather issue at our distribution center in Memphis. There were significant storms that caused transportation delays across the entire region.' },
          { speaker: 'Customer', text: 'Oh, I see. That makes sense I guess. So when can I expect it to arrive? I really need these items for a project I\'m working on.' },
          { speaker: 'Agent', text: 'I can definitely see why you need this urgently. Looking at the tracking information, your package cleared the Memphis facility this morning and is currently on a truck out for delivery in your area. It should arrive by end of day today, no later than 8 PM. I\'ve also gone ahead and applied a 15% discount to your account as an apology for the inconvenience and delay.' },
          { speaker: 'Customer', text: 'Oh wow, that\'s great! I really appreciate you looking into this so quickly. That discount is very helpful too. Will I get an email confirmation about the discount and the updated delivery time?' },
          { speaker: 'Agent', text: 'Yes, absolutely! You\'ll receive a tracking update via email within the next hour with the delivery window, and the discount has already been applied to your account - you\'ll see it reflected on your next purchase. I\'m also adding a note to your account about this situation so if you have any other questions, any agent you speak with will have the full context.' },
          { speaker: 'Customer', text: 'That\'s perfect. I really appreciate how thorough you\'ve been. Just to confirm - it will definitely arrive today? I can plan my evening around being home to receive it.' },
          { speaker: 'Agent', text: 'Yes, I can confirm it\'s on the truck for delivery today. The tracking shows it left the local facility at 7:15 AM this morning, so you should see it before 8 PM. If for any reason there\'s an issue, you have my direct line - it\'s 1-800-555-0123 extension 4892. Feel free to call me directly if you don\'t receive it by this evening.' },
          { speaker: 'Customer', text: 'Excellent, I\'ll make a note of that number. Is there anything else I should know about my order or account?' },
          { speaker: 'Agent', text: 'Everything else looks good on your account. Your payment processed correctly, and all the items you ordered are in the package. You ordered three items - the wireless keyboard, the USB-C hub, and the laptop stand. All three are confirmed to be in this shipment. Is there anything else I can help you with today?' },
          { speaker: 'Customer', text: 'No, that\'s everything. Thank you so much for your excellent service! You\'ve been so helpful and thorough. I really appreciate you taking the time to explain everything and following up with the discount. That really shows good customer service.' },
          { speaker: 'Agent', text: 'It was my pleasure! I\'m so glad I could help resolve this for you and get everything sorted out. Thanks for being such a wonderful and understanding customer. You have a fantastic day, and enjoy your new tech products when they arrive!' },
          { speaker: 'Customer', text: 'You too, bye!' }
        ]
      },
      2: {
        summary: { 
          sentiment: 'Promoter', 
          sentimentColor: 'text-green-700', 
          topics: 'Billing Error, Refund', 
          callSummary: 'Customer experienced a double billing issue. Agent excelled by immediately apologizing, clearly explaining the technical glitch, processing the refund promptly, and proactively adding a $10 account credit without being asked. When customer inquired about upgrading, agent provided clear information and seamlessly processed the upgrade. The combination of quick problem resolution, generous compensation, and consultative upselling approach created an exceptional experience.'
        },
        exchanges: [
          { speaker: 'Agent', text: 'Good afternoon! Thank you for calling customer support. This is {agent}, how may I assist you today?' },
          { speaker: 'Customer', text: 'Hi {agent}, I need help with my account. I was charged twice for the same subscription this month and I\'m really confused about why that happened.' },
          { speaker: 'Agent', text: 'I\'m so sorry to hear about that billing issue! That must be frustrating. I completely understand your concern and I\'m here to help get this sorted out for you right away. Can you please provide me with your account email or customer ID?' },
          { speaker: 'Customer', text: 'Sure, my email is sarah.mitchell@email.com. I noticed the double charge when I checked my credit card statement this morning.' },
          { speaker: 'Agent', text: 'Thank you, Sarah. Let me pull up your account... Okay, I can see what happened here. It looks like there was a technical glitch in our billing system on January 3rd that affected a small number of accounts, and unfortunately yours was one of them. I can see two charges of $49.99 each posted on January 3rd.' },
          { speaker: 'Customer', text: 'Yes, that\'s exactly what I saw. Can you refund one of those charges? And will this happen again next month?' },
          { speaker: 'Agent', text: 'Absolutely, I\'m processing that refund for you right now. The $49.99 will be credited back to your card within 3-5 business days. And to answer your second question - no, this won\'t happen again. Our technical team identified and fixed the bug that caused this, so you\'ll only see the correct single charge going forward.' },
          { speaker: 'Customer', text: 'That\'s a relief. Will I get any confirmation about this refund?' },
          { speaker: 'Agent', text: 'Yes, you\'ll receive an email confirmation within the next 30 minutes with all the refund details, including the reference number and expected processing timeline. I\'ve also added a credit of $10 to your account as an apology for the inconvenience. You\'ll see that credit applied to your next billing cycle.' },
          { speaker: 'Customer', text: 'Oh wow, that\'s really generous. Thank you so much! I wasn\'t expecting that at all.' },
          { speaker: 'Agent', text: 'You\'re very welcome! We really value your business and want to make sure you have a great experience with us. Is there anything else about your subscription or account that I can help clarify?' },
          { speaker: 'Customer', text: 'Actually, yes. I\'ve been thinking about upgrading to the premium plan. Can you tell me what the difference is?' },
          { speaker: 'Agent', text: 'I\'d be happy to explain! The premium plan gives you access to advanced features including priority customer support, unlimited storage instead of the 50GB limit, advanced analytics, and early access to new features. It\'s $79.99 per month instead of the $49.99 standard plan. With the $10 credit I just added, your first premium month would only be $69.99.' },
          { speaker: 'Customer', text: 'That actually sounds perfect for what I need. Can I upgrade now?' },
          { speaker: 'Agent', text: 'Absolutely! I can process that upgrade for you right now. The change will take effect immediately, and you\'ll be billed the prorated amount for the remainder of this billing cycle. Your next full charge will be on February 3rd. Should I go ahead and process that?' },
          { speaker: 'Customer', text: 'Yes, please do! This has been such a helpful call. Thank you for turning a frustrating situation into something positive.' },
          { speaker: 'Agent', text: 'Done! You\'re all upgraded to premium. You should see all the new features available in your account within the next few minutes. Thank you so much for being such a wonderful customer, and please don\'t hesitate to reach out if you need anything else!' }
        ]
      },
      3: {
        summary: { 
          sentiment: 'Promoter', 
          sentimentColor: 'text-green-700', 
          topics: 'Technical Issue, Account Access', 
          callSummary: 'Customer unable to access account before an important presentation. Agent showed excellent problem-solving by diagnosing the security lock issue, being transparent about limitations, escalating with urgent priority, and proactively providing a guest access workaround to ensure customer could access files immediately. The agent\'s honesty about the escalation timeline combined with creative temporary solution prevented crisis and demonstrated true customer advocacy.'
        },
        exchanges: [
          { speaker: 'Agent', text: 'Hello, thank you for calling support. My name is {agent}, how can I help you today?' },
          { speaker: 'Customer', text: 'Hi {agent}, I\'m having a really frustrating problem. I can\'t log into my account at all. I keep getting an error message that says "invalid credentials" even though I know I\'m using the correct password.' },
          { speaker: 'Agent', text: 'I\'m sorry you\'re experiencing that issue with logging in. I know how frustrating that can be. Let me help you get back into your account. Can you tell me what email address is associated with your account?' },
          { speaker: 'Customer', text: 'It\'s michael.chen@techcorp.com. I\'ve tried resetting my password three times already, but I\'m still getting the same error.' },
          { speaker: 'Agent', text: 'Thank you, Michael. Let me check your account status... Hmm, I\'m seeing something interesting here. It looks like your account might have been flagged by our security system. This sometimes happens if there are multiple failed login attempts from different locations.' },
          { speaker: 'Customer', text: 'Well, I did try logging in from my phone, my laptop, and my work computer. Could that be why?' },
          { speaker: 'Agent', text: 'That could definitely be part of it. When our system detects login attempts from multiple devices in a short period, especially with failed password attempts, it can temporarily lock the account as a security precaution. Let me try to unlock it for you right now.' },
          { speaker: 'Customer', text: 'Okay, I appreciate that. This is really important because I have a presentation in two hours and I need to access my files.' },
          { speaker: 'Agent', text: 'I completely understand the urgency. Let me work on this... I\'m attempting to remove the security flag now, but I\'m getting an error on my end as well. This appears to be a more complex technical issue than I initially thought.' },
          { speaker: 'Customer', text: 'Oh no, really? What does that mean? Can you fix it?' },
          { speaker: 'Agent', text: 'I want to be completely transparent with you - this requires access to our backend systems that I don\'t have permission to modify directly. However, I can escalate this to our technical team right now, and they can resolve this type of issue usually within 30-45 minutes.' },
          { speaker: 'Customer', text: 'I really need this faster than that if possible. Is there any way to expedite this?' },
          { speaker: 'Agent', text: 'Let me see what I can do. I\'m going to mark this as an urgent escalation and I\'ll personally follow up with the tech team to explain your time-sensitive situation. Can you provide me with the best phone number to reach you at? I\'ll call you back as soon as this is resolved.' },
          { speaker: 'Customer', text: 'Yes, my number is 555-0198. I really appreciate you helping with this.' },
          { speaker: 'Agent', text: 'I have that noted. I\'m also going to send you an email with a temporary workaround - you should be able to access your files through our web portal using a guest link while we fix the account access issue. I\'ll send that to michael.chen@techcorp.com in the next five minutes.' },
          { speaker: 'Customer', text: 'That would be amazing, thank you so much! That should at least let me get to my presentation files.' },
          { speaker: 'Agent', text: 'Perfect! I\'m creating that ticket now with high priority. You\'ll receive the email with the guest access link shortly, and I\'ll personally call you back within the hour with an update on your account status. Is there anything else I can help you with right now?' },
          { speaker: 'Customer', text: 'No, that sounds great. Thank you for being so helpful and understanding about the urgency.' }
        ]
      }
    };

    // Add transcripts 4-7 in the next part
    transcripts[4] = {
      summary: { 
        sentiment: 'Promoter', 
        sentimentColor: 'text-green-700', 
        topics: 'Product Return, Exchange', 
        callSummary: 'Customer wanted to return headphones that didn\'t fit properly. Agent demonstrated excellence by showing empathy for the fit and sound concerns, making the exchange process effortless with expedited shipping at no charge, processing a $30 refund for the price difference, and providing a prepaid return label. The agent\'s understanding of customer needs and streamlined process turned a return into a positive experience.'
      },
      exchanges: [
        { speaker: 'Agent', text: 'Good morning! Thank you for contacting us. This is {agent}, how can I help you today?' },
        { speaker: 'Customer', text: 'Hi {agent}, I need to return a product I ordered. It\'s not quite what I expected and I\'d like to exchange it for a different model.' },
        { speaker: 'Agent', text: 'I\'d be happy to help you with that return and exchange! Can you tell me a bit more about what product you ordered and what wasn\'t quite right about it?' },
        { speaker: 'Customer', text: 'I ordered the wireless headphones, model WH-500, but they\'re a bit too large for my head and the sound quality isn\'t what I was hoping for based on the reviews.' },
        { speaker: 'Agent', text: 'I understand completely. Fit and sound quality are so personal, especially with headphones. We definitely want to make sure you get something that works perfectly for you. Do you have the order number handy?' },
        { speaker: 'Customer', text: 'Yes, it\'s ORD-2025-4421. I ordered them about two weeks ago.' },
        { speaker: 'Agent', text: 'Perfect, thank you. Let me pull that up... Yes, I see your order here. The good news is you\'re well within our 30-day return window. Now, you mentioned you wanted to exchange for a different model - did you have a specific model in mind?' },
        { speaker: 'Customer', text: 'I\'ve been looking at the WH-300 model. They seem to have better reviews for people with smaller head sizes, and several reviews mentioned clearer sound quality.' },
        { speaker: 'Agent', text: 'Excellent choice! The WH-300 is actually one of our most popular models, and yes, they\'re designed with a more adjustable fit. They also have our newest audio drivers which many customers prefer. The WH-300 is actually $30 less expensive than the WH-500 you originally ordered.' },
        { speaker: 'Customer', text: 'Oh, really? So would I get a refund for the difference?' },
        { speaker: 'Agent', text: 'Absolutely! Here\'s what I can do for you: I\'ll process the exchange right now and send you the WH-300 with expedited shipping at no charge. Once you receive the new headphones, you can return the WH-500 in the same box using the prepaid return label I\'ll email you. The $30 difference will be refunded to your original payment method.' },
        { speaker: 'Customer', text: 'That sounds perfect! How long will the new ones take to arrive?' },
        { speaker: 'Agent', text: 'With expedited shipping, you should receive them within 2-3 business days. I\'m processing this order right now... Done! You\'ll receive a confirmation email within the next 10 minutes with your new order number and tracking information, plus the return label for the WH-500.' },
        { speaker: 'Customer', text: 'This has been so easy! I was worried it would be a complicated process.' },
        { speaker: 'Agent', text: 'We want to make returns and exchanges as simple as possible! Just make sure the WH-500 headphones are in their original packaging with all the accessories when you send them back. Do you still have everything that came in the box?' },
        { speaker: 'Customer', text: 'Yes, I kept everything. The box, the cable, the carrying case - it\'s all here.' },
        { speaker: 'Agent', text: 'Perfect! Then you\'re all set. Is there anything else I can help you with today?' },
        { speaker: 'Customer', text: 'No, that\'s everything. Thank you so much for making this so smooth and easy!' },
        { speaker: 'Agent', text: 'You\'re very welcome! Enjoy your new headphones, and please don\'t hesitate to reach out if you have any questions. Have a wonderful day!' }
      ]
    };

    transcripts[5] = {
      summary: { 
        sentiment: 'Promoter', 
        sentimentColor: 'text-green-700', 
        topics: 'Account Settings, Privacy', 
        callSummary: 'Customer wanted to update email and privacy settings. Agent provided excellent service by clearly explaining all options, making immediate adjustments to email preferences, thoroughly answering privacy questions, and disabling tracking per customer request. The agent\'s patience in explaining technical privacy concepts and immediate action on all requests demonstrated strong customer advocacy and technical knowledge.'
      },
      exchanges: [
        { speaker: 'Agent', text: 'Hello! Thanks for calling. This is {agent} speaking, how can I assist you?' },
        { speaker: 'Customer', text: 'Hi {agent}, I have some questions about my account privacy settings. I\'m getting a lot of marketing emails and I want to update my preferences.' },
        { speaker: 'Agent', text: 'I can definitely help you with that! Privacy and communication preferences are important. Let me pull up your account. Can you provide your email address?' },
        { speaker: 'Customer', text: 'It\'s jennifer.williams@email.com. I\'m getting emails almost every day and it\'s becoming overwhelming.' },
        { speaker: 'Agent', text: 'I completely understand - that can definitely be frustrating. Let me look at your current email preferences... I can see you\'re currently subscribed to several of our mailing lists: product updates, promotional offers, newsletter, and partner offers.' },
        { speaker: 'Customer', text: 'Yeah, I think I accidentally signed up for all of those when I created my account. I really only want to receive important account notifications.' },
        { speaker: 'Agent', text: 'No problem at all! I can adjust those settings for you right now. So you want to keep account notifications - those would be things like password resets, order confirmations, and billing updates - but unsubscribe from everything else?' },
        { speaker: 'Customer', text: 'Yes, exactly. Just the essential stuff, nothing promotional.' },
        { speaker: 'Agent', text: 'Perfect. I\'m updating that now... All done! You\'re now only subscribed to essential account notifications. You should see a significant decrease in the emails you receive from us.' },
        { speaker: 'Customer', text: 'Great, thank you! While I have you on the phone, can I also ask about data privacy? What information do you collect about me?' },
        { speaker: 'Agent', text: 'That\'s a great question. We collect your basic account information like name, email, and billing details. We also track your purchase history and browsing activity on our site to improve your experience and make relevant recommendations. All of this is outlined in our privacy policy.' },
        { speaker: 'Customer', text: 'Is there a way to limit the tracking? I\'m not comfortable with all my browsing being monitored.' },
        { speaker: 'Agent', text: 'Absolutely! You can opt out of personalized tracking in your account settings. Would you like me to disable that for you now, or would you prefer to do it yourself through the privacy settings page?' },
        { speaker: 'Customer', text: 'Can you do it now? That would be easier.' },
        { speaker: 'Agent', text: 'Of course! I\'m accessing your privacy settings now... I\'ve disabled personalized tracking and behavioral analytics. You\'ll still be able to use all features of our site, but we won\'t track your browsing patterns for marketing purposes.' },
        { speaker: 'Customer', text: 'Perfect. Will this affect my ability to see my order history?' },
        { speaker: 'Agent', text: 'Not at all! Your order history, saved addresses, payment methods, and all other account features will work exactly the same. The only difference is we won\'t use your browsing data for personalized product recommendations.' },
        { speaker: 'Customer', text: 'That\'s fine with me. I appreciate you taking the time to explain all of this.' },
        { speaker: 'Agent', text: 'You\'re very welcome! Privacy is important and we want you to feel comfortable with how we handle your information. Is there anything else I can help you with regarding your account settings?' },
        { speaker: 'Customer', text: 'No, I think that covers everything. Thanks for your help!' },
        { speaker: 'Agent', text: 'My pleasure! Have a great day!' }
      ]
    };

    transcripts[6] = {
      summary: { 
        sentiment: 'Promoter', 
        sentimentColor: 'text-green-700', 
        topics: 'Product Inquiry, Upgrade', 
        callSummary: 'Customer inquired about upgrading from basic to premium plan. Agent excelled through consultative approach by asking about usage needs, clearly explaining premium features and benefits, offering a special upgrade discount ($20/month savings for 3 months), emphasizing no-contract flexibility, and including helpful tutorial resources. The agent\'s product knowledge, customer-centric sales approach, and value-added discount created a win-win upgrade experience.'
      },
      exchanges: [
        { speaker: 'Agent', text: 'Good afternoon! Thank you for calling. My name is {agent}, how may I help you today?' },
        { speaker: 'Customer', text: 'Hi {agent}! I\'m interested in learning more about your premium subscription tier. I\'ve been using the basic plan for about six months and I\'m wondering if upgrading would be worth it for my needs.' },
        { speaker: 'Agent', text: 'That\'s wonderful that you\'ve been with us for six months! I\'d be happy to explain the differences between the plans and help you decide if premium is right for you. Can you tell me a bit about how you\'re currently using our service?' },
        { speaker: 'Customer', text: 'Sure! I mainly use it for project management at my small business. We have about 8 team members and we\'re starting to hit the storage limits on the basic plan pretty regularly.' },
        { speaker: 'Agent', text: 'Perfect, that context is really helpful. The premium plan would definitely address that storage concern - you\'d go from 50GB to unlimited storage. You\'d also get advanced collaboration features like real-time editing, video conferencing integration, and custom workflows.' },
        { speaker: 'Customer', text: 'The unlimited storage sounds great. What about the collaboration features? We currently have to use separate tools for video calls.' },
        { speaker: 'Agent', text: 'You\'d be able to consolidate everything! The premium plan includes integrated video conferencing for up to 50 participants, screen sharing, and recording capabilities. You can start a video call directly from any project or task without switching to another platform.' },
        { speaker: 'Customer', text: 'That would save us so much time! What\'s the price difference?' },
        { speaker: 'Agent', text: 'The basic plan is $29 per month, and premium is $79 per month. However, since you\'ve been a customer for six months, I can offer you a special upgrade discount - your first three months of premium would be $59 per month, which is a $20 monthly savings.' },
        { speaker: 'Customer', text: 'Oh wow, that\'s a really good deal! Is there a contract or can I cancel anytime?' },
        { speaker: 'Agent', text: 'No contract at all! It\'s month-to-month just like your current plan, and you can downgrade or cancel anytime. Plus, if you do decide to downgrade in the future, you\'ll keep all your data - you just won\'t have access to the premium features anymore.' },
        { speaker: 'Customer', text: 'That\'s perfect. I think I\'d like to upgrade! Can we do that now?' },
        { speaker: 'Agent', text: 'Absolutely! I can process that upgrade immediately. Your premium features will be active within the next 5 minutes, and you\'ll see the $59 charge on your next billing date, which would be... let me check... February 8th.' },
        { speaker: 'Customer', text: 'Sounds great! Will my team members need to do anything to access the new features?' },
        { speaker: 'Agent', text: 'Nope, it all happens automatically! Once I complete the upgrade, all 8 of your team members will immediately have access to all premium features. I do recommend watching our quick 5-minute video tutorial on the new collaboration tools - I can send you a link to that.' },
        { speaker: 'Customer', text: 'That would be helpful, thank you! This has been such an easy process.' },
        { speaker: 'Agent', text: 'Wonderful! I\'m processing your upgrade now... All set! You\'re now on the premium plan. You\'ll receive a confirmation email with all the details, plus that tutorial link I mentioned, and a complete guide to all your new features.' },
        { speaker: 'Customer', text: 'Excellent! Thank you so much for all your help, {agent}. You\'ve been fantastic!' },
        { speaker: 'Agent', text: 'You\'re so welcome! Thank you for being such a wonderful customer. If you have any questions as you explore the premium features, don\'t hesitate to reach out. Enjoy all the new tools!' },
        { speaker: 'Customer', text: 'I definitely will. Thanks again!' }
      ]
    };

    transcripts[7] = {
      summary: { 
        sentiment: 'Promoter', 
        sentimentColor: 'text-green-700', 
        topics: 'Service Cancellation, Retention', 
        callSummary: 'Customer called to cancel due to low usage. Agent demonstrated outstanding retention skills by actively listening to understand usage patterns, presenting the flex plan as a better alternative ($15 vs $49/month), and proactively crediting the account $68 for past overpayments. The agent\'s genuine interest in finding the right solution rather than just preventing cancellation, combined with generous retroactive credit, transformed a cancellation into a loyal, satisfied customer.'
      },
      exchanges: [
        { speaker: 'Agent', text: 'Hello, thank you for contacting us. This is {agent}, how can I help you today?' },
        { speaker: 'Customer', text: 'Hi {agent}, I\'m calling because I need to cancel my subscription. I\'m not using the service enough to justify the cost anymore.' },
        { speaker: 'Agent', text: 'I understand, and I appreciate you letting us know. Before we process that cancellation, would you mind if I asked a few questions to see if there might be a better solution for your needs?' },
        { speaker: 'Customer', text: 'Sure, I guess that\'s fine. But I\'m pretty sure I want to cancel.' },
        { speaker: 'Agent', text: 'That\'s completely understandable. Can you tell me a bit about why you\'re not using the service as much? Was there something specific that changed, or features you were hoping for that we don\'t offer?' },
        { speaker: 'Customer', text: 'Well, I signed up thinking I\'d use it every day, but it turns out I really only need it a few times a month. I\'m paying $49 monthly for something I use maybe 4-5 times total.' },
        { speaker: 'Agent', text: 'That makes total sense - you want your money to match your usage. Have you seen our flex plan option? It might be a better fit for your needs.' },
        { speaker: 'Customer', text: 'No, I didn\'t know there was another option. What\'s the flex plan?' },
        { speaker: 'Agent', text: 'The flex plan is $15 per month and includes 10 uses per month. If you\'re using the service 4-5 times monthly, that would cover you with room to spare, and you\'d save $34 every month compared to your current plan.' },
        { speaker: 'Customer', text: 'Wait, really? I had no idea that was an option. Why wasn\'t I told about this when I signed up?' },
        { speaker: 'Agent', text: 'That\'s a great question, and I apologize if it wasn\'t presented clearly during signup. The flex plan is a newer offering we introduced about four months ago specifically for customers who need occasional access rather than daily use.' },
        { speaker: 'Customer', text: 'Hmm, $15 a month for 10 uses would actually be perfect for what I need. Can I switch to that instead of canceling?' },
        { speaker: 'Agent', text: 'Absolutely! I can make that change for you right now. Since this is partially our fault for not making the plan options clearer, I\'m also going to credit your account for the difference between what you\'ve paid and what you would have paid on the flex plan for the last two months. That\'s a $68 credit.' },
        { speaker: 'Customer', text: 'Oh wow, I wasn\'t expecting that at all! That\'s really generous.' },
        { speaker: 'Agent', text: 'We want to make sure our customers are on the right plan for their needs. I\'m switching you to the flex plan now, and that $68 credit means your next 4+ months are essentially free. Your new monthly charge of $15 will start in May.' },
        { speaker: 'Customer', text: 'This is incredible! I came in ready to cancel and now I\'m actually excited to keep using your service. Thank you so much!' },
        { speaker: 'Agent', text: 'That\'s wonderful to hear! Is there anything else about the flex plan or your account that I can explain?' },
        { speaker: 'Customer', text: 'Just one thing - what happens if I go over 10 uses in a month?' },
        { speaker: 'Agent', text: 'Great question! If you go over 10 uses, you can either pay $2.50 per additional use, or you can temporarily upgrade to the unlimited plan for that month. You have full control and can adjust your plan anytime through your account dashboard.' },
        { speaker: 'Customer', text: 'Perfect! That\'s really flexible. Thank you for taking the time to explain all of this instead of just canceling my account!' },
        { speaker: 'Agent', text: 'You\'re so welcome! We\'re happy to have you staying with us. Thank you for giving us the chance to find a better solution. Have a great day!' }
      ]
    };

    return transcripts[transcriptId] || transcripts[1];
  };

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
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
      if (npsDropdownRef.current && !npsDropdownRef.current.contains(event.target as Node)) {
        setNpsDropdownOpen(false);
      }
      if (responsesDropdownRef.current && !responsesDropdownRef.current.contains(event.target as Node)) {
        setResponsesDropdownOpen(false);
      }
      if (customerResponsesDropdownRef.current && !customerResponsesDropdownRef.current.contains(event.target as Node)) {
        setCustomerResponsesDropdownOpen(false);
      }
      if (chartMenuRef.current && !chartMenuRef.current.contains(event.target as Node)) {
        setChartMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Disable background scroll when any modal is open
  useEffect(() => {
    const mainContent = document.querySelector('.flex-1.ml-\\[198px\\]');
    if (showBestPracticesModal || showImprovementModal || showInteractionsModal || showTranscriptModal) {
      if (mainContent) {
        mainContent.classList.add('overflow-hidden');
      }
    } else {
      if (mainContent) {
        mainContent.classList.remove('overflow-hidden');
      }
    }
  }, [showBestPracticesModal, showImprovementModal, showInteractionsModal, showTranscriptModal]);

  // Generate interaction data when modal opens
  useEffect(() => {
    if (showInteractionsModal && selectedAgent) {
      // Summary templates based on RFC type
      const summaryTemplates: { [key: string]: string[] } = {
        'No Connectivity': [
          'Customer reported internet outage. Agent troubleshot modem connection, performed remote reboot, and confirmed service restored. Customer expressed satisfaction with quick resolution.',
          'Customer unable to access internet for 2 hours. Agent identified network outage in area, provided estimated restoration time, and offered service credit. Customer appreciated transparency.',
          'Customer experienced intermittent connectivity. Agent diagnosed signal issue, scheduled technician visit, and confirmed appointment details. Customer thanked agent for efficient service.'
        ],
        'Slow Speeds': [
          'Customer complained about slow internet speeds. Agent ran diagnostics, optimized router settings, and confirmed improved performance. Customer very satisfied with technical support.',
          'Customer reported download speeds below plan tier. Agent identified bandwidth congestion, upgraded to higher tier, and verified improved speeds. Customer pleased with outcome.',
          'Customer experiencing lag during streaming. Agent checked line quality, replaced outdated equipment remotely, and confirmed resolution. Customer grateful for quick fix.'
        ],
        'Billing': [
          'Customer questioned unexpected charges on bill. Agent reviewed account history, identified billing error, processed refund, and confirmed correction. Customer appreciated thorough explanation.',
          'Customer requested payment arrangement. Agent reviewed options, set up payment plan, and sent confirmation email. Customer relieved and satisfied with flexibility.',
          'Customer disputed late fee. Agent verified payment timing, removed fee as courtesy, and explained future payment process. Customer thankful for understanding.'
        ],
        'No Picture/Signal': [
          'Customer reported no signal on cable box. Agent guided through troubleshooting steps, reset equipment remotely, and confirmed picture restored. Customer happy with fast resolution.',
          'Customer experiencing pixelated picture quality. Agent diagnosed signal strength issue, adjusted settings, and scheduled tech visit if needed. Customer satisfied with proactive approach.',
          'Customer reported complete loss of TV service. Agent identified equipment failure, expedited replacement delivery, and provided temporary streaming solution. Customer impressed with alternatives.'
        ],
        'Appointment': [
          'Customer needed to reschedule installation appointment. Agent offered multiple time slots, confirmed new appointment, and sent reminder. Customer pleased with flexibility.',
          'Customer inquired about technician arrival time. Agent provided real-time tracking info, confirmed appointment window, and offered callback option. Customer appreciated communication.',
          'Customer requested same-day service appointment. Agent checked availability, secured urgent slot, and confirmed details. Customer very grateful for accommodation.'
        ],
        'Install': [
          'Customer experienced issues during self-installation. Agent walked through setup process step-by-step, verified all connections, and confirmed successful activation. Customer relieved and appreciative.',
          'Customer inquired about installation timeline. Agent reviewed schedule, confirmed appointment details, and explained what to expect. Customer satisfied with clear communication.',
          'Customer reported incomplete installation by technician. Agent reviewed work order, scheduled follow-up visit, and ensured all services would be completed. Customer thankful for resolution.'
        ],
        'Equipment issues': [
          'Customer reported malfunctioning modem. Agent ran diagnostics, confirmed hardware failure, and expedited replacement shipment. Customer satisfied with quick response.',
          'Customer experiencing router problems. Agent troubleshot remotely, identified firmware issue, performed update, and verified functionality. Customer pleased with technical expertise.',
          'Customer needed equipment upgrade. Agent explained options, recommended suitable model, and processed order with discount. Customer happy with personalized recommendation.'
        ]
      };

      // Default summaries for any RFC not in templates
      const defaultSummaries = [
        'Customer contacted regarding service inquiry. Agent provided comprehensive information, addressed all concerns, and ensured customer satisfaction with resolution.',
        'Customer reported technical issue. Agent performed thorough troubleshooting, identified root cause, and implemented effective solution. Customer expressed gratitude.',
        'Customer requested account assistance. Agent reviewed account details, made necessary updates, and confirmed all changes. Customer satisfied with service.'
      ];

      // Different number of interactions per agent (4-10), Bruno Mars gets exactly 5
      const numInteractions = selectedAgent.name === 'Bruno Mars' ? 5 : Math.floor(Math.random() * 7) + 4; // 4-10 for others
      const interactions = Array.from({ length: numInteractions }, (_, index) => {
        const isJanuary = index < 2; // First 2 are January, rest are December
        
        // Get appropriate summary based on RFC type
        const rfcType = selectedAgent.rfc;
        const summaries = summaryTemplates[rfcType] || defaultSummaries;
        const summary = summaries[index % summaries.length];
        
        return {
          customerId: `#C-${Math.floor(Math.random() * 9000) + 1000}`,
          timestamp: isJanuary 
            ? `Jan ${Math.floor(Math.random() * 5) + 1}, 2026 • ${Math.floor(Math.random() * 12) + 8}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')} AM`
            : `Dec ${Math.floor(Math.random() * 10) + 20}, 2025 • ${Math.floor(Math.random() * 12) + 8}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')} AM`,
          duration: `${Math.floor(Math.random() * 4) + 3}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
          rfc: selectedAgent.rfc,
          contactCount: Math.floor(Math.random() * 8) + 1, // 1-8 contacts
          summary: summary
        };
      });
      setInteractionData(interactions);
    }
  }, [showInteractionsModal, selectedAgent]);

  // Filter options
  const rfcOptions = ['No Connectivity', 'Slow Speeds', 'Billing', 'No Picture/Signal', 'Appointment', 'Install', 'Equipment issues'];
  
  // BPO dropdown options - filtered for manager view (Alex Carter has both BPOs)
  const allBpoOptions = ['Teleperformance', 'Intouch'];
  const bpoOptions = currentView === 'manager' ? ['Teleperformance', 'Intouch'] : allBpoOptions;
  
  // Site dropdown options - filtered for manager view
  const allSites = ['Phoenix', 'Dallas', 'Austin', 'Miami', 'Denver', 'Seattle'];
  const siteOptions = currentView === 'manager' ? ['Egypt', 'Manila'] : allSites;
  
  const managerOptions = ['Lena Moore', 'Alex Carter', 'Maya Stone', 'Evan Cole'];
  
  // Supervisor dropdown options - filtered for manager view
  const allSupervisorOptions = ['Sara Ali', 'Ali Said', 'Hassan Ahmed', 'Maya Samir', 'Karim Adel', 'Nadia Fathi', 'Tarek Nabil', 'Lina Yasin', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas', 'Ibrahim Saleh', 'Maryam Rashid', 'Khalid Zahra', 'Samira Noor', 'Rashid Majid', 'Layla Aziz', 'Hamza Bakr', 'Asma Qasim', 'Tariq Farah', 'Huda Jamil'];
  const supervisorOptions = currentView === 'manager' ? ['Sara Ali', 'Nadia Fathi', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas'] : allSupervisorOptions;

  // Agent options - empty for Analytics Hub
  const agentOptions: string[] = [];

  // Channel dropdown options
  const channelOptions = ['Phone', 'Chat', 'Email', 'Social Media'];
  
  // Category dropdown options
  const categoryOptions = ['Technical Support', 'Billing', 'Sales', 'General Inquiry'];
  
  // Sub-Category dropdown options
  const subcategoryOptions = ['Password Reset', 'Account Setup', 'Payment Issues', 'Upgrade Request', 'Cancellation', 'Troubleshooting'];
  
  // Type dropdown options
  const typeOptions = ['Inbound', 'Outbound'];

  // Filter functions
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

  const removeFilter = (type: string, value: string) => {
    setActiveFilters(prev => {
      const newFilters = prev.filter(f => !(f.type === type && f.value === value));
      
      // Check if filters have changed from applied state
      const filtersChanged = JSON.stringify(newFilters.sort()) !== JSON.stringify(appliedFilters.sort());
      setHasPendingChanges(filtersChanged || JSON.stringify(dateRange) !== JSON.stringify(appliedDateRange));
      
      return newFilters;
    });
  };

  const isFilterSelected = (type: string, value: string) => {
    return activeFilters.some(f => f.type === type && f.value === value);
  };

  // Close filters panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filtersPanelOpen && filtersPanelRef.current && !filtersPanelRef.current.contains(event.target as Node)) {
        setFiltersPanelOpen(false);
      }
    };

    if (filtersPanelOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [filtersPanelOpen]);

  // Function to calculate metrics from table data
  const calculateMetricsFromData = (data: any[]) => {
    if (data.length === 0) {
      return defaultMetrics;
    }

    // Check if this is agents data (has status field) or teams data
    const hasStatus = data.length > 0 && 'status' in data[0];
    
    // Calculate totals
    const totalVolume = data.reduce((sum, item) => sum + item.volume, 0);
    const totalSurveys = data.reduce((sum, item) => sum + item.surveys, 0);
    
    // Calculate weighted average NPS (overall)
    const weightedNPS = data.reduce((sum, item) => sum + (item.nps * item.surveys), 0) / totalSurveys;
    
    // Calculate Jibed and Un-Jibed NPS separately if status field exists
    let jibedNPS = 84; // default
    let unJibedNPS = 42; // default
    let jibedAHT = '05:23'; // default
    let unJibedAHT = '06:18'; // default
    
    if (hasStatus) {
      const jibedData = data.filter(item => item.status === 'Jibed');
      const unJibedData = data.filter(item => item.status === 'Un-Jibed');
      
      if (jibedData.length > 0) {
        const jibedSurveys = jibedData.reduce((sum, item) => sum + item.surveys, 0);
        jibedNPS = Math.round(jibedData.reduce((sum, item) => sum + (item.nps * item.surveys), 0) / jibedSurveys);
        
        // Calculate Jibed AHT
        const jibedVolume = jibedData.reduce((sum, item) => sum + item.volume, 0);
        const jibedAHTSeconds = jibedData.reduce((sum, item) => {
          const [min, sec] = item.aht.split(':').map(Number);
          return sum + (min * 60 + sec) * item.volume;
        }, 0);
        const avgJibedAHTSeconds = jibedAHTSeconds / jibedVolume;
        const jibedMin = Math.floor(avgJibedAHTSeconds / 60);
        const jibedSec = Math.floor(avgJibedAHTSeconds % 60);
        jibedAHT = `${String(jibedMin).padStart(2, '0')}:${String(jibedSec).padStart(2, '0')}`;
      }
      
      if (unJibedData.length > 0) {
        const unJibedSurveys = unJibedData.reduce((sum, item) => sum + item.surveys, 0);
        unJibedNPS = Math.round(unJibedData.reduce((sum, item) => sum + (item.nps * item.surveys), 0) / unJibedSurveys);
        
        // Calculate Un-Jibed AHT
        const unJibedVolume = unJibedData.reduce((sum, item) => sum + item.volume, 0);
        const unJibedAHTSeconds = unJibedData.reduce((sum, item) => {
          const [min, sec] = item.aht.split(':').map(Number);
          return sum + (min * 60 + sec) * item.volume;
        }, 0);
        const avgUnJibedAHTSeconds = unJibedAHTSeconds / unJibedVolume;
        const unJibedMin = Math.floor(avgUnJibedAHTSeconds / 60);
        const unJibedSec = Math.floor(avgUnJibedAHTSeconds % 60);
        unJibedAHT = `${String(unJibedMin).padStart(2, '0')}:${String(unJibedSec).padStart(2, '0')}`;
      }
    }
    
    // Calculate overall average AHT in seconds
    const totalAHTSeconds = data.reduce((sum, item) => {
      const [min, sec] = item.aht.split(':').map(Number);
      return sum + (min * 60 + sec) * item.volume;
    }, 0);
    const avgAHTSeconds = totalAHTSeconds / totalVolume;
    const avgAHTMin = Math.floor(avgAHTSeconds / 60);
    const avgAHTSec = Math.floor(avgAHTSeconds % 60);
    const overallAHT = '06:15';

    return {
      customerNPS: {
        overall: Math.round(weightedNPS),
        jibed: jibedNPS,
        unJibed: unJibedNPS
      },
      hybridNPS: {
        overall: 71,
        jibedPredictions: 7815,
        customerResponses: totalSurveys
      },
      customerResolution: {
        overall: 82,
        jibed: 89,
        unJibed: 71
      },
      overallAHT: {
        overall: overallAHT,
        jibed: jibedAHT,
        unJibed: unJibedAHT
      },
      totalInteractions: {
        overall: totalVolume,
        agentPredictions: totalVolume + Math.floor(totalVolume * 0.15),
        responses: totalSurveys
      }
    };
  };

  // Default metrics
  const defaultMetrics = {
    customerNPS: {
      overall: 68,
      jibed: 84,
      unJibed: 42
    },
    hybridNPS: {
      overall: 71,
      jibedPredictions: 7815,
      customerResponses: 432
    },
    customerResolution: {
      overall: 82,
      jibed: 89,
      unJibed: 71
    },
    overallAHT: {
      overall: '06:46',
      jibed: '05:23',
      unJibed: '06:18'
    },
    totalInteractions: {
      overall: 4666,
      agentPredictions: 7892,
      responses: 432
    }
  };

  // State for filtered data
  const [filteredMetrics, setFilteredMetrics] = useState(defaultMetrics);

  // Calculate metrics when data changes
  useEffect(() => {
    // For Manager view, use special calculation like home page
    if (currentView === 'manager') {
      // Get Alex Carter's 7 supervisors from teamsData
      const alexCarterTeams = ['Sara Ali', 'Nadia Fathi', 'Omar Hassan', 'Zainab Khalil', 'Amina Mansour', 'Yusuf Rahman', 'Leila Abbas'];
      const alexCarterSupervisors = teamsData.filter(team => alexCarterTeams.includes(team.name));
      
      if (alexCarterSupervisors.length === 0 || agentsData.length === 0) {
        return;
      }
      
      // Calculate overall NPS from supervisor-level data (team averages)
      const totalSupervisorNPS = alexCarterSupervisors.reduce((sum, team) => sum + team.nps, 0);
      const overallNPS = Math.round(totalSupervisorNPS / alexCarterSupervisors.length);
      
      // Get all agents under Alex Carter's supervisors
      const alexCarterAgents = agentsData.filter(agent => alexCarterTeams.includes(agent.team));
      const jibedAgents = alexCarterAgents.filter(a => a.status === 'Jibed');
      const unJibedAgents = alexCarterAgents.filter(a => a.status === 'Un-Jibed');
      
      // Calculate Jibed NPS from agent data
      const jibedNPS = jibedAgents.length > 0
        ? Math.round(jibedAgents.reduce((sum, a) => sum + a.nps, 0) / jibedAgents.length)
        : 0;
      
      // Calculate Un-Jibed NPS from agent data  
      const unJibedNPS = unJibedAgents.length > 0
        ? Math.round(unJibedAgents.reduce((sum, a) => sum + a.nps, 0) / unJibedAgents.length)
        : 0;
      
      // Calculate Jibed AHT
      let jibedAHT = '05:23';
      if (jibedAgents.length > 0) {
        const jibedVolume = jibedAgents.reduce((sum, item) => sum + item.volume, 0);
        const jibedAHTSeconds = jibedAgents.reduce((sum, item) => {
          const [min, sec] = item.aht.split(':').map(Number);
          return sum + (min * 60 + sec) * item.volume;
        }, 0);
        const avgJibedAHTSeconds = jibedAHTSeconds / jibedVolume;
        const jibedMin = Math.floor(avgJibedAHTSeconds / 60);
        const jibedSec = Math.floor(avgJibedAHTSeconds % 60);
        jibedAHT = `${String(jibedMin).padStart(2, '0')}:${String(jibedSec).padStart(2, '0')}`;
      }
      
      // Calculate Un-Jibed AHT
      let unJibedAHT = '06:18';
      if (unJibedAgents.length > 0) {
        const unJibedVolume = unJibedAgents.reduce((sum, item) => sum + item.volume, 0);
        const unJibedAHTSeconds = unJibedAgents.reduce((sum, item) => {
          const [min, sec] = item.aht.split(':').map(Number);
          return sum + (min * 60 + sec) * item.volume;
        }, 0);
        const avgUnJibedAHTSeconds = unJibedAHTSeconds / unJibedVolume;
        const unJibedMin = Math.floor(avgUnJibedAHTSeconds / 60);
        const unJibedSec = Math.floor(avgUnJibedAHTSeconds % 60);
        unJibedAHT = `${String(unJibedMin).padStart(2, '0')}:${String(unJibedSec).padStart(2, '0')}`;
      }
      
      // Calculate overall AHT from all Alex Carter agents
      const totalVolume = alexCarterSupervisors.reduce((sum, team) => sum + team.volume, 0);
      const totalAHTSeconds = alexCarterAgents.reduce((sum, agent) => {
        const [min, sec] = agent.aht.split(':').map(Number);
        return sum + (min * 60 + sec) * agent.volume;
      }, 0);
      const avgAHTSeconds = totalAHTSeconds / totalVolume;
      const avgAHTMin = Math.floor(avgAHTSeconds / 60);
      const avgAHTSec = Math.floor(avgAHTSeconds % 60);
      const overallAHT = '06:15';
      
      // Get total surveys and volume from supervisors
      const totalSurveys = alexCarterSupervisors.reduce((sum, team) => sum + team.surveys, 0);
      
      // Calculate participation percentage to match home page
      const avgParticipation = alexCarterSupervisors.reduce((sum, team) => sum + team.participation, 0) / alexCarterSupervisors.length;
      const participationPercent = Math.round(avgParticipation);
      
      setFilteredMetrics({
        customerNPS: {
          overall: overallNPS,
          jibed: jibedNPS,
          unJibed: unJibedNPS
        },
        hybridNPS: {
          overall: 71,
          jibedPredictions: 7815,
          customerResponses: totalSurveys
        },
        customerResolution: {
          overall: 82,
          jibed: 89,
          unJibed: 71
        },
        overallAHT: {
          overall: overallAHT,
          jibed: jibedAHT,
          unJibed: unJibedAHT
        },
        totalInteractions: {
          overall: totalVolume,
          agentPredictions: Math.floor(totalVolume * participationPercent / 100),
          responses: totalSurveys
        }
      });
    } else {
      // For non-manager views, use agentsData directly
      if (agentsData && agentsData.length > 0) {
        const calculatedMetrics = calculateMetricsFromData(agentsData);
        setFilteredMetrics(calculatedMetrics);
      }
    }
  }, [agentsData, teamsData, currentView]);

  // Generate metrics for the boxes
  const metrics = {
    ...defaultMetrics,
    ...filteredMetrics
  };

  // Get current NPS data based on selection
  const currentNPS = npsType === 'customer' ? metrics.customerNPS : metrics.hybridNPS;
  
  // Calculate customer responses percentage for hybrid NPS
  const customerResponsesPercentage = ((metrics.hybridNPS.customerResponses / metrics.hybridNPS.jibedPredictions) * 100).toFixed(2);
  
  // Get current customer responses display for hybrid NPS box
  const customerResponsesDisplay = customerResponsesDisplayType === 'number'
    ? formatNumber(metrics.hybridNPS.customerResponses)
    : `${customerResponsesPercentage}%`;
  
  // Calculate responses percentage
  const responsesPercentage = ((metrics.totalInteractions.responses / metrics.totalInteractions.overall) * 100).toFixed(2);
  
  // Get current responses display
  const responsesDisplay = responsesDisplayType === 'number' 
    ? formatNumber(metrics.totalInteractions.responses)
    : `${responsesPercentage}%`;

  // Function to generate chart data for a date range
  const generateChartDataForDateRange = (fromDate: Date, toDate: Date) => {
    const data = [];
    const currentDate = new Date(fromDate);
    
    while (currentDate <= toDate) {
      const month = currentDate.getMonth() + 1;
      const day = currentDate.getDate();
      const dateStr = `${month}/${day}`;
      
      data.push({
        date: dateStr,
        score: Math.floor(Math.random() * 30) + 50, // 50-79
        count: Math.floor(Math.random() * 15) + 2, // 2-16
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return data;
  };

  // Default chart data based on local appliedDateRange (last 28 days)
  const getDefaultChartData = () => {
    const to = new Date(); // Today
    const from = new Date();
    from.setDate(to.getDate() - 27); // 28 days ago
    return generateChartDataForDateRange(from, to);
  };

  // State for chart data
  const [filteredChartData, setFilteredChartData] = useState(getDefaultChartData());
  
  // Update chart data when applied date range changes
  useEffect(() => {
    const newChartData = generateChartDataForDateRange(appliedDateRange.from, appliedDateRange.to);
    setFilteredChartData(newChartData);
  }, [appliedDateRange]);
  
  // Chart data for Survey Response Performance
  const chartData = filteredChartData;

  // RFC data
  const rfcData: ReportingData[] = [
    { name: 'No Connectivity', interactionVolume: 284, customerSurveys: 15, customerNPS: 45, customerRes: 85, aht: '08:23', surveyParticipation: 100 },
    { name: 'Slow Speeds', interactionVolume: 198, customerSurveys: 12, customerNPS: 32, customerRes: 78, aht: '06:47', surveyParticipation: 100 },
    { name: 'Billing', interactionVolume: 445, customerSurveys: 28, customerNPS: -12, customerRes: 72, aht: '11:34', surveyParticipation: 100 },
    { name: 'No Picture/Signal', interactionVolume: 167, customerSurveys: 9, customerNPS: 52, customerRes: 88, aht: '07:15', surveyParticipation: 100 },
    { name: 'Appointment', interactionVolume: 312, customerSurveys: 21, customerNPS: 68, customerRes: 92, aht: '09:42', surveyParticipation: 100 },
    { name: 'Install', interactionVolume: 229, customerSurveys: 16, customerNPS: 74, customerRes: 94, aht: '13:28', surveyParticipation: 100 },
    { name: 'Account - sign up not available', interactionVolume: 131, customerSurveys: 1, customerNPS: 100, customerRes: 98, aht: '04:12', surveyParticipation: 100 },
    { name: 'Account Closure: Declined Trans...', interactionVolume: 22, customerSurveys: 0, customerNPS: 0, customerRes: 65, aht: '09:17', surveyParticipation: 100 },
    { name: 'Account Closure: Features/Funct...', interactionVolume: 57, customerSurveys: 3, customerNPS: -100, customerRes: 58, aht: '08:04', surveyParticipation: 100 },
    { name: 'Account Closure: Forced Close A...', interactionVolume: 41, customerSurveys: 0, customerNPS: 0, customerRes: 70, aht: '09:36', surveyParticipation: 100 },
    { name: 'Account Closure: No Longer Usin...', interactionVolume: 78, customerSurveys: 6, customerNPS: 0, customerRes: 75, aht: '06:02', surveyParticipation: 100 },
    { name: 'Account Closure: Perks Concerns', interactionVolume: 5, customerSurveys: 0, customerNPS: 0, customerRes: 68, aht: '07:23', surveyParticipation: 100 },
    { name: 'Account Closure: Switched to An...', interactionVolume: 23, customerSurveys: 2, customerNPS: 100, customerRes: 95, aht: '07:42', surveyParticipation: 100 },
    { name: 'Account Verification', interactionVolume: 64, customerSurveys: 2, customerNPS: 0, customerRes: 82, aht: '07:45', surveyParticipation: 100 },
    { name: 'Account: Compromised Account', interactionVolume: 2, customerSurveys: 0, customerNPS: 0, customerRes: 88, aht: '17:35', surveyParticipation: 100 },
    { name: 'Account: Deceased Account Hol...', interactionVolume: 3, customerSurveys: 0, customerNPS: 0, customerRes: 90, aht: '19:32', surveyParticipation: 100 },
  ];

  // Supervisor data
  const supervisorData: ReportingData[] = [
    { name: 'Ali Said', interactionVolume: 1842, customerSurveys: 142, customerNPS: 68, customerRes: 89, aht: '08:34', surveyParticipation: 95 },
    { name: 'Sara Ali', interactionVolume: 1756, customerSurveys: 138, customerNPS: 72, customerRes: 91, aht: '08:12', surveyParticipation: 97 },
    { name: 'Hassan Ahmed', interactionVolume: 1689, customerSurveys: 125, customerNPS: 65, customerRes: 86, aht: '09:01', surveyParticipation: 93 },
    { name: 'Maya Samir', interactionVolume: 1923, customerSurveys: 156, customerNPS: 71, customerRes: 90, aht: '08:45', surveyParticipation: 96 },
    { name: 'Karim Adel', interactionVolume: 1534, customerSurveys: 118, customerNPS: 63, customerRes: 84, aht: '08:58', surveyParticipation: 92 },
    { name: 'Nadia Fathi', interactionVolume: 1812, customerSurveys: 145, customerNPS: 69, customerRes: 88, aht: '08:28', surveyParticipation: 94 },
    { name: 'Tarek Nabil', interactionVolume: 1678, customerSurveys: 132, customerNPS: 74, customerRes: 93, aht: '08:15', surveyParticipation: 98 },
    { name: 'Lina Yasin', interactionVolume: 1891, customerSurveys: 149, customerNPS: 67, customerRes: 87, aht: '08:52', surveyParticipation: 95 },
  ];

  // Manager data
  const managerData: ReportingData[] = [
    { name: 'Lena Moore', interactionVolume: 5410, customerSurveys: 425, customerNPS: 70, customerRes: 89, aht: '08:25', surveyParticipation: 95 },
    { name: 'Alex Carter', interactionVolume: 4901, customerSurveys: 375, customerNPS: 67, customerRes: 87, aht: '08:51', surveyParticipation: 94 },
    { name: 'Maya Stone', interactionVolume: 5123, customerSurveys: 405, customerNPS: 69, customerRes: 88, aht: '08:38', surveyParticipation: 96 },
    { name: 'Evan Cole', interactionVolume: 5234, customerSurveys: 412, customerNPS: 71, customerRes: 90, aht: '08:31', surveyParticipation: 97 },
  ];

  // State for filtered table data
  const [filteredRfcData, setFilteredRfcData] = useState(rfcData);
  const [filteredSupervisorData, setFilteredSupervisorData] = useState(supervisorData);
  const [filteredManagerData, setFilteredManagerData] = useState(managerData);

  // Function to randomize data based on filters
  const randomizeData = () => {
    // Randomize metrics
    const newMetrics = {
      customerNPS: {
        overall: randomInRange(50, 85),
        jibed: randomInRange(70, 95),
        unJibed: randomInRange(20, 60)
      },
      hybridNPS: {
        overall: randomInRange(55, 88),
        jibedPredictions: randomInRange(6500, 8500),
        customerResponses: randomInRange(350, 550)
      },
      overallAHT: {
        overall: randomTime(),
        jibed: randomTime(),
        unJibed: randomTime()
      },
      totalInteractions: {
        overall: randomInRange(4000, 5500),
        agentPredictions: randomInRange(7000, 9000),
        responses: randomInRange(350, 550)
      }
    };
    setFilteredMetrics(newMetrics);

    // Randomize chart data - regenerate based on current date range
    const currentFrom = appliedDateRange.from;
    const currentTo = appliedDateRange.to;
    const newChartData = generateChartDataForDateRange(currentFrom, currentTo);
    setFilteredChartData(newChartData);

    // Randomize table data
    const newRfcData: ReportingData[] = rfcData.map(row => ({
      ...row,
      interactionVolume: randomInRange(100, 600),
      customerSurveys: randomInRange(0, 35),
      customerNPS: randomInRange(-100, 100),
      aht: randomTime(),
      surveyParticipation: 100
    }));
    setFilteredRfcData(newRfcData);

    const newSupervisorData: ReportingData[] = supervisorData.map(row => ({
      ...row,
      interactionVolume: randomInRange(1400, 2100),
      customerSurveys: randomInRange(110, 170),
      customerNPS: randomInRange(55, 80),
      aht: randomTime(),
      surveyParticipation: randomInRange(88, 99)
    }));
    setFilteredSupervisorData(newSupervisorData);

    const newManagerData: ReportingData[] = managerData.map(row => ({
      ...row,
      interactionVolume: randomInRange(4500, 5800),
      customerSurveys: randomInRange(350, 450),
      customerNPS: randomInRange(62, 76),
      aht: randomTime(),
      surveyParticipation: randomInRange(92, 98)
    }));
    setFilteredManagerData(newManagerData);
  };

  // Get current data based on active tab
  const getCurrentData = () => {
    switch (activeTab) {
      case 'rfc':
        return filteredRfcData;
      case 'supervisor':
        return filteredSupervisorData;
      case 'manager':
        return filteredManagerData;
      default:
        return filteredRfcData;
    }
  };

  // Handle column sorting
  const handleSort = (column: string) => {
    if (sortColumn === column) {
      // Toggle direction if clicking same column
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // Set new column and default to ascending
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  // Convert time string (mm:ss) to seconds for comparison
  const timeToSeconds = (time: string): number => {
    const [minutes, seconds] = time.split(':').map(Number);
    return minutes * 60 + seconds;
  };

  // Sort the data
  const getSortedData = () => {
    const data = getCurrentData();
    if (!sortColumn) return data;

    return [...data].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortColumn) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'interactionVolume':
          aValue = a.interactionVolume;
          bValue = b.interactionVolume;
          break;
        case 'customerSurveys':
          aValue = a.customerSurveys;
          bValue = b.customerSurveys;
          break;
        case 'customerNPS':
          aValue = a.customerNPS;
          bValue = b.customerNPS;
          break;
        case 'customerRes':
          aValue = a.customerRes;
          bValue = b.customerRes;
          break;
        case 'aht':
          aValue = timeToSeconds(a.aht);
          bValue = timeToSeconds(b.aht);
          break;
        case 'surveyParticipation':
          aValue = a.surveyParticipation;
          bValue = b.surveyParticipation;
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const currentData = getSortedData();
  
  // Apply search filter
  const filteredData = tableSearch ? currentData.filter(row => {
    const searchLower = tableSearch.toLowerCase();
    return row.name.toLowerCase().includes(searchLower);
  }) : currentData;
  
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  const handleTabChange = (tab: 'rfc' | 'supervisor' | 'manager') => {
    setActiveTab(tab);
    setCurrentPage(1);
    setSortColumn('');  // Reset sorting when changing tabs
    setSortDirection('asc');
    setTableSearch('');  // Reset search when changing tabs
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(currentData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, 'reporting_data.xlsx');
  };

  const exportToPDF = () => {
    if (!selectedAgent) return;
    
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let yPosition = margin;
    
    // Title with red background header
    doc.setFillColor(220, 38, 38); // Red-600
    doc.rect(0, 0, pageWidth, 35, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Agent Performance Report', margin, 15);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(254, 226, 226); // Red-100
    doc.text('PDF has been downloaded to your device', margin, 25);
    
    // Reset text color
    doc.setTextColor(0, 0, 0);
    yPosition = 50;
    
    // Agent Info
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(`Agent: ${selectedAgent.name}`, margin, yPosition);
    yPosition += 8;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(75, 85, 99); // Gray-600
    doc.text(`RFC: ${selectedAgent.rfc}`, margin, yPosition);
    yPosition += 6;
    doc.setFontSize(9);
    doc.setTextColor(107, 114, 128); // Gray-500
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, margin, yPosition);
    yPosition += 12;
    
    // Divider line
    doc.setTextColor(0, 0, 0);
    doc.setLineWidth(1);
    doc.setDrawColor(209, 213, 219); // Gray-300
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 12;
    
    // Performance Metrics Section with colored boxes
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    // Blue accent bar
    doc.setFillColor(37, 99, 235); // Blue-600
    doc.rect(margin, yPosition - 4, 2, 8, 'F');
    doc.text('Performance Metrics', margin + 5, yPosition);
    yPosition += 10;
    
    // Three metric cards in a row
    const cardWidth = (pageWidth - 2 * margin - 10) / 3;
    const cardHeight = 25;
    const cardSpacing = 5;
    
    // Card 1 - Promoter Interactions (Blue)
    doc.setFillColor(239, 246, 255); // Blue-50
    doc.setDrawColor(191, 219, 254); // Blue-200
    doc.setLineWidth(0.5);
    doc.roundedRect(margin, yPosition, cardWidth, cardHeight, 2, 2, 'FD');
    doc.setFontSize(9);
    doc.setTextColor(75, 85, 99); // Gray-600
    doc.text('Promoter Interactions', margin + 3, yPosition + 6);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(29, 78, 216); // Blue-700
    doc.text(String(interactionData.length), margin + 3, yPosition + 16);
    
    // Card 2 - AHT (Green)
    doc.setFillColor(240, 253, 244); // Green-50
    doc.setDrawColor(187, 247, 208); // Green-200
    doc.roundedRect(margin + cardWidth + cardSpacing, yPosition, cardWidth, cardHeight, 2, 2, 'FD');
    doc.setFontSize(9);
    doc.setTextColor(75, 85, 99);
    doc.text('Average Handle Time', margin + cardWidth + cardSpacing + 3, yPosition + 6);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(21, 128, 61); // Green-700
    doc.text(selectedAgent.aht, margin + cardWidth + cardSpacing + 3, yPosition + 16);
    
    // Card 3 - NPS Score (Purple)
    doc.setFillColor(250, 245, 255); // Purple-50
    doc.setDrawColor(233, 213, 255); // Purple-200
    doc.roundedRect(margin + 2 * (cardWidth + cardSpacing), yPosition, cardWidth, cardHeight, 2, 2, 'FD');
    doc.setFontSize(9);
    doc.setTextColor(75, 85, 99);
    doc.text('Average NPS Score', margin + 2 * (cardWidth + cardSpacing) + 3, yPosition + 6);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(126, 34, 206); // Purple-700
    doc.text(selectedAgent.score.toFixed(1), margin + 2 * (cardWidth + cardSpacing) + 3, yPosition + 16);
    
    yPosition += cardHeight + 15;
    doc.setTextColor(0, 0, 0);
    
    // AI Analysis Section
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    // Indigo accent bar
    doc.setFillColor(79, 70, 229); // Indigo-600
    doc.rect(margin, yPosition - 4, 2, 8, 'F');
    doc.text('AI Performance Analysis', margin + 5, yPosition);
    yPosition += 10;
    
    // Get the summary text and remove HTML tags
    const summaryText = getAgentBestPracticeSummary(selectedAgent.name)
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/\*\*(.*?)\*\*/g, '$1'); // Remove markdown bold
    
    // Check if we need a new page
    if (yPosition + 40 > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
    }
    
    // Blue gradient box for analysis
    doc.setFillColor(239, 246, 255); // Blue-50
    doc.setDrawColor(147, 197, 253); // Blue-300
    doc.setLineWidth(1);
    
    // Calculate box height based on text
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const textLines = doc.splitTextToSize(summaryText, pageWidth - 2 * margin - 12);
    const boxHeight = Math.max(30, textLines.length * 5 + 12);
    
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, boxHeight, 3, 3, 'FD');
    
    // Add text inside the box
    doc.setTextColor(31, 41, 55); // Gray-800
    let textY = yPosition + 8;
    textLines.forEach((line: string) => {
      doc.text(line, margin + 6, textY);
      textY += 5;
    });
    
    yPosition += boxHeight + 15;
    doc.setTextColor(0, 0, 0);
    
    // LMS Recommendations Section
    if (yPosition > pageHeight - 80) {
      doc.addPage();
      yPosition = margin;
    }
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    // Green accent bar
    doc.setFillColor(22, 163, 74); // Green-600
    doc.rect(margin, yPosition - 4, 2, 8, 'F');
    doc.text('Recommended LMS Training Modules', margin + 5, yPosition);
    yPosition += 10;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    
    // Generate recommendations based on agent performance
    const lmsRecommendations = [
      {
        title: 'Advanced Customer Empathy Techniques',
        description: 'Learn how to connect with customers on an emotional level and build rapport quickly.',
        duration: '45 minutes',
        priority: 'High'
      },
      {
        title: 'Efficient Problem Resolution Strategies',
        description: 'Master techniques to resolve customer issues faster while maintaining quality.',
        duration: '30 minutes',
        priority: 'Medium'
      },
      {
        title: 'NPS Score Improvement Best Practices',
        description: 'Understand what drives customer satisfaction and how to exceed expectations.',
        duration: '60 minutes',
        priority: 'High'
      },
      {
        title: 'Communication Excellence for Support Agents',
        description: 'Enhance verbal and written communication skills for better customer interactions.',
        duration: '40 minutes',
        priority: 'Medium'
      },
      {
        title: 'Time Management for Customer Service',
        description: 'Learn to balance speed and quality to optimize AHT without sacrificing satisfaction.',
        duration: '35 minutes',
        priority: 'Low'
      }
    ];
    
    lmsRecommendations.forEach((module, index) => {
      if (yPosition > pageHeight - 40) {
        doc.addPage();
        yPosition = margin;
      }
      
      // Module box
      doc.setFillColor(255, 255, 255); // White
      doc.setDrawColor(229, 231, 235); // Gray-200
      doc.setLineWidth(0.5);
      
      // Calculate module box height
      const descLines = doc.splitTextToSize(module.description, pageWidth - 2 * margin - 12);
      const moduleBoxHeight = 20 + descLines.length * 4;
      
      doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, moduleBoxHeight, 2, 2, 'FD');
      
      // Module number and title
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(17, 24, 39); // Gray-900
      doc.text(`${index + 1}. ${module.title}`, margin + 4, yPosition + 7);
      
      // Description
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(55, 65, 81); // Gray-700
      let descY = yPosition + 12;
      descLines.forEach((line: string) => {
        doc.text(line, margin + 4, descY);
        descY += 4;
      });
      
      // Duration and Priority with color coding
      doc.setFontSize(8);
      doc.setTextColor(75, 85, 99); // Gray-600
      doc.text(`Duration: ${module.duration}`, margin + 4, yPosition + moduleBoxHeight - 4);
      
      // Priority badge
      const priorityX = margin + 65;
      let priorityBgColor, priorityTextColor;
      if (module.priority === 'High') {
        priorityBgColor = [254, 226, 226]; // Red-100
        priorityTextColor = [185, 28, 28]; // Red-700
      } else if (module.priority === 'Medium') {
        priorityBgColor = [254, 249, 195]; // Yellow-100
        priorityTextColor = [161, 98, 7]; // Yellow-700
      } else {
        priorityBgColor = [243, 244, 246]; // Gray-100
        priorityTextColor = [55, 65, 81]; // Gray-700
      }
      
      doc.setFillColor(priorityBgColor[0], priorityBgColor[1], priorityBgColor[2]);
      doc.roundedRect(priorityX, yPosition + moduleBoxHeight - 7, 22, 5, 1, 1, 'F');
      doc.setTextColor(priorityTextColor[0], priorityTextColor[1], priorityTextColor[2]);
      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.text(`${module.priority} Priority`, priorityX + 1, yPosition + moduleBoxHeight - 3.5);
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      yPosition += moduleBoxHeight + 4;
    });
    
    // Footer on all pages
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(
        `Page ${i} of ${totalPages} | Generated: ${new Date().toLocaleDateString()}`,
        pageWidth / 2,
        pageHeight - 10,
        { align: 'center' }
      );
      doc.setTextColor(0, 0, 0);
    }
    
    // Save the PDF
    doc.save(`${selectedAgent.name.replace(/\s+/g, '_')}_Performance_Report.pdf`);
    
    // Also open the PDF preview modal
    setShowPDFModal(true);
  };

  return (
    <>
      <div className="flex-1 ml-0 lg:ml-[198px] min-h-screen max-h-screen transition-all duration-300">
        {/* Best Practices Notification Bar */}
        {showBestPractices && (
        <div className="bg-[#0066CC] text-white py-3 px-8 flex items-center justify-between gap-3 relative">
          <div className="flex items-center gap-3">
            <Info className="w-5 h-5 shrink-0" />
            <span className="text-[14px]">
              {['executive', 'admin', 'manager', 'supervisor'].includes(currentView) 
                ? 'One Potential Best Practice Identified' 
                : 'Seven potential best practices identified'}
            </span>
            <button 
              className="px-4 py-1.5 border-2 border-white rounded-full text-[13px] font-medium hover:bg-white hover:text-[#0066CC] transition-colors"
              style={{
                animation: 'shimmer 2s ease-in-out infinite',
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
                backgroundSize: '200% 100%'
              }}
              onClick={() => setShowBestPracticesModal(true)}
            >
              Learn More
            </button>
          </div>
          <button 
            onClick={() => setShowBestPractices(false)}
            className="hover:bg-white/20 rounded-full p-1 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Improvement Opportunity Notification Bar */}
      {showImprovementOpportunity && (
        <div className="bg-[#D8282B] text-white py-3 px-8 flex items-center justify-between gap-3 relative">
          <div className="flex items-center gap-3">
            <Info className="w-5 h-5 shrink-0" />
            <span className="text-[14px]">
              {['executive', 'admin', 'manager', 'supervisor'].includes(currentView) 
                ? 'One Improvement Opportunity Identified' 
                : 'Two improvement opportunities identified'}
            </span>
            <button 
              className="px-4 py-1.5 border-2 border-white rounded-full text-[13px] font-medium hover:bg-white hover:text-[#D8282B] transition-colors"
              style={{
                animation: 'shimmer 2s ease-in-out infinite',
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
                backgroundSize: '200% 100%'
              }}
              onClick={() => setShowImprovementModal(true)}
            >
              Learn More
            </button>
          </div>
          <button 
            onClick={() => setShowImprovementOpportunity(false)}
            className="hover:bg-white/20 rounded-full p-1 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
      
      {/* Header Section */}
      <div className="bg-[#f5f5f5] py-4 sticky top-0 z-10">
        <div className="max-w-[1400px] px-8">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h1 className="text-[30px] font-normal mb-1">
                {currentView === 'supervisor' ? 'Hello, Sara!' : currentView === 'manager' ? 'Hello, Alex!' : loggedInUser === 'Tim' ? 'Hello, Tim!' : loggedInUser === 'Archer' ? 'Hello, Archer!' : 'Hello, Jake!'}
              </h1>
              <p className="text-[13px] text-[#0076CE]">Here's what's happening today</p>
            </div>
            
            <div className="flex items-center gap-3">
              <DateRangePicker 
                defaultRange={dateRange}
                onRangeSelect={(range) => {
                  setDateRange(range);
                  if (propSetDateRange) {
                    propSetDateRange(range);
                  }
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
                  randomizeData();
                }}
                className="px-4 py-2 bg-white border border-gray-400 rounded-lg shadow-sm text-[13px] text-[#0076CE] hover:bg-gray-50 shrink-0"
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

      {/* Main Content Wrapper with Grey Background */}
      <div className="bg-[#f5f5f5] min-h-screen">
        {/* Metrics Section */}
        <div className="max-w-[1400px] mt-2 px-8">
          <div className="grid grid-cols-3 gap-2">
          {/* Customer/Hybrid NPS */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className="bg-white px-3 py-3 rounded-lg flex flex-col flex-1">
              <div className="relative mb-2" ref={npsDropdownRef}>
                <button 
                  onClick={() => setNpsDropdownOpen(!npsDropdownOpen)}
                  className="flex items-center gap-1"
                >
                  <TrendingUp className="w-4 h-4 text-[#0076CE]" />
                  <h2 className="text-[13px] font-semibold text-[#0076CE]">
                    {npsType === 'customer' ? 'Customer NPS' : 'Hybrid NPS'}
                  </h2>
                  <ChevronDown className="w-4 h-4 text-[#0076CE]" />
                </button>
                {npsDropdownOpen && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 min-w-[150px]">
                    <button
                      onClick={() => {
                        setNpsType('customer');
                        setNpsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-[13px] hover:bg-gray-100 flex items-center justify-between ${
                        npsType === 'customer' ? 'bg-blue-50' : ''
                      }`}
                    >
                      <span>Customer NPS</span>
                      {npsType === 'customer' && <span className="text-blue-600">✓</span>}
                    </button>
                    <button
                      onClick={() => {
                        setNpsType('hybrid');
                        setNpsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-[13px] hover:bg-gray-100 flex items-center justify-between ${
                        npsType === 'hybrid' ? 'bg-blue-50' : ''
                      }`}
                    >
                      <span>Hybrid NPS</span>
                      {npsType === 'hybrid' && <span className="text-blue-600">✓</span>}
                    </button>
                  </div>
                )}
              </div>
              
              <div className="mb-2">
                <div className="text-[32px] font-bold leading-none mb-1">{currentNPS.overall}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wide">Overall</div>
              </div>
              
              <div className="flex gap-3 items-center mt-auto">
                <div>
                  <div className={`text-[14px] font-semibold leading-none mb-1 ${npsType === 'customer' ? 'text-[#008000]' : ''}`}>
                    {npsType === 'hybrid' ? formatNumber(currentNPS.jibedPredictions) : currentNPS.jibed}
                  </div>
                  <div className={`text-[9px] uppercase tracking-wide ${npsType === 'customer' ? 'text-gray-500' : 'text-gray-500'}`}>
                    {npsType === 'hybrid' ? 'Jibed Predictions' : 'Jibed'}
                  </div>
                </div>
                <div className="h-[24px] border-l border-gray-300"></div>
                <div className="relative" ref={customerResponsesDropdownRef}>
                  <div className={`text-[14px] font-semibold leading-none mb-1 ${npsType === 'customer' ? 'text-[#D8282B]' : ''}`}>
                    {npsType === 'hybrid' ? formatNumber(currentNPS.customerResponses) : currentNPS.unJibed}
                  </div>
                  {npsType === 'hybrid' ? (
                    <div className="text-[9px] text-gray-500 uppercase tracking-wide">
                      Customer Responses
                    </div>
                  ) : (
                    <div className="text-[9px] text-gray-500 uppercase tracking-wide">
                      Un-Jibed
                    </div>
                  )}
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
                <div className="text-[32px] font-bold leading-none mb-1 text-[#008000]">{metrics.customerResolution.overall}%</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wide">Overall</div>
              </div>
              
              <div className="flex gap-3 items-center mt-auto">
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1 text-[#008000]">{metrics.customerResolution.jibed}%</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Jibed</div>
                </div>
                <div className="h-[24px] border-l border-gray-300"></div>
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1 text-[#D8282B]">{metrics.customerResolution.unJibed}%</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Un-Jibed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Total Interactions */}
          <div className="bg-white shadow-md rounded-lg relative flex border-l-4 border-l-[#0076CE]">
            <div className="bg-white px-3 py-3 rounded-lg flex flex-col flex-1">
              <div className="flex items-center gap-1 mb-2">
                <Activity className="w-4 h-4 text-[#0076CE]" />
                <h2 className="text-[13px] font-semibold text-[#0076CE]">Total Interactions</h2>
                <div className="relative inline-block">
                  <button
                    onMouseEnter={() => setShowInteractionsTooltip(true)}
                    onMouseLeave={() => setShowInteractionsTooltip(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                  </button>
                  {showInteractionsTooltip && (
                    <div className="absolute left-1/2 transform -translate-x-1/2 bottom-full mb-2 w-64 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 z-50">
                      <div className="text-left">
                        Total Interactions is the total number of interactions handled by your organization. Agent Predictions is the number of predictions agents made while handling those interactions. Responses is the number of surveys returned by customers.
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                        <div className="border-4 border-transparent border-t-gray-900"></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mb-2">
                <div className="text-[32px] font-bold leading-none mb-1">{formatNumber(metrics.totalInteractions.overall)}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wide">Overall</div>
              </div>
              
              <div className="flex gap-3 items-center mt-auto">
                <div>
                  <div className="text-[14px] font-semibold leading-none mb-1">{formatNumber(metrics.totalInteractions.agentPredictions)}</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wide">Agent Predictions</div>
                </div>
                <div className="h-[24px] border-l border-gray-300"></div>
                <div className="relative" ref={responsesDropdownRef}>
                  <div className="text-[14px] font-semibold leading-none mb-1">{responsesDisplay}</div>
                  <button 
                    onClick={() => setResponsesDropdownOpen(!responsesDropdownOpen)}
                    className="text-[9px] text-gray-500 uppercase tracking-wide flex items-center gap-1 hover:text-gray-800"
                  >
                    Responses
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  {responsesDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 min-w-[180px]">
                      <button
                        onClick={() => {
                          setResponsesDisplayType('number');
                          setResponsesDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-[13px] hover:bg-gray-100 flex items-center justify-between ${
                          responsesDisplayType === 'number' ? 'bg-blue-50' : ''
                        }`}
                      >
                        <span>Number</span>
                        {responsesDisplayType === 'number' && <span className="text-blue-600">✓</span>}
                      </button>
                      <button
                        onClick={() => {
                          setResponsesDisplayType('percentage');
                          setResponsesDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-[13px] hover:bg-gray-100 flex items-center justify-between ${
                          responsesDisplayType === 'percentage' ? 'bg-blue-50' : ''
                        }`}
                      >
                        <span>Percent</span>
                        {responsesDisplayType === 'percentage' && <span className="text-blue-600">✓</span>}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Survey Response Performance Chart */}
      <div className="max-w-[1400px] mt-2 px-8">
        <div className="bg-white shadow-md border border-gray-300 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#0076CE]" />
              <h2 className="text-[15px] font-semibold text-[#0076CE]">Customer Survey NPS Performance</h2>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowScore(!showScore)}
                className={`text-[11px] flex items-center gap-1 ${showScore ? 'font-semibold' : 'text-gray-300'}`}
              >
                <span className="inline-block w-3 h-0.5 bg-[#2563eb]"></span>
                Score
              </button>
              <button 
                onClick={() => setShowCount(!showCount)}
                className={`text-[11px] flex items-center gap-1 ${showCount ? 'font-semibold' : 'text-gray-300'}`}
              >
                <span className="inline-block w-2 h-2 rounded-full bg-[#22c55e]"></span>
                Count
              </button>
              <div className="flex items-center gap-1 ml-3 bg-gray-100 rounded-md p-0.5">
                <button
                  onClick={() => setChartMetricType('nps')}
                  className={`px-2 py-0.5 text-[11px] rounded transition-colors ${
                    chartMetricType === 'nps' ? 'bg-white text-[#0076CE] font-semibold shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  NPS
                </button>
                <button
                  onClick={() => setChartMetricType('resolution')}
                  className={`px-2 py-0.5 text-[11px] rounded transition-colors ${
                    chartMetricType === 'resolution' ? 'bg-white text-[#0076CE] font-semibold shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Resolution
                </button>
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
                        // Full screen functionality would go here
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      View in full screen
                    </button>
                    <button
                      onClick={() => {
                        window.print();
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      Print chart
                    </button>
                    <button
                      onClick={() => {
                        // Download PNG functionality would go here
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      Download PNG image
                    </button>
                    <button
                      onClick={() => {
                        // Download JPEG functionality would go here
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      Download JPEG image
                    </button>
                    <button
                      onClick={() => {
                        // Download PDF functionality would go here
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1 text-[11px] hover:bg-gray-50"
                    >
                      Download PDF document
                    </button>
                    <button
                      onClick={() => {
                        // Download SVG functionality would go here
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
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 11 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis 
                yAxisId="left"
                tick={{ fontSize: 11 }}
                domain={[0, 24]}
                ticks={[0, 6, 12, 18, 24]}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                tick={{ fontSize: 11 }}
                domain={[-25, 100]}
                ticks={[-25, 0, 25, 50, 75, 100]}
              />
              <Tooltip 
                contentStyle={{ fontSize: '12px' }}
                formatter={(value: number, name: string) => {
                  if (name === 'score') {
                    return [`${value} NPS`, 'Score'];
                  }
                  return [value, name];
                }}
              />
              {showCount && (
                <Bar 
                  key="count-bar"
                  yAxisId="left"
                  dataKey="count" 
                  fill="#22c55e" 
                />
              )}
              {showScore && (
                <Line 
                  key="score-line"
                  yAxisId="right"
                  type="monotone" 
                  dataKey="score" 
                  stroke="#2563eb" 
                  strokeWidth={2}
                  dot={false}
                />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabs and Table Section */}
      <div className="max-w-[1400px] mt-2 px-8 pb-16">
        <div className="shadow-md rounded-lg relative bg-white">
          {/* Tabs and Search */}
          <div className="px-7 pt-6 pb-4">
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                <button
                  className={`px-3 py-1 ${activeTab === 'rfc' ? 'bg-[#0076CE] text-white' : 'bg-white border border-gray-400 text-gray-700'} rounded-full text-[10px]`}
                  onClick={() => handleTabChange('rfc')}
                >
                  RFC
                </button>
                {/* Hide Supervisor tab from Supervisor view */}
                {currentView !== 'supervisor' && (
                  <button
                    className={`px-3 py-1 ${activeTab === 'supervisor' ? 'bg-[#0076CE] text-white' : 'bg-white border border-gray-400 text-gray-700'} rounded-full text-[10px]`}
                    onClick={() => handleTabChange('supervisor')}
                  >
                    Supervisor
                  </button>
                )}
                {/* Hide Manager tab from Manager and Supervisor views */}
                {currentView !== 'manager' && currentView !== 'supervisor' && (
                  <button
                    className={`px-3 py-1 ${activeTab === 'manager' ? 'bg-[#0076CE] text-white' : 'bg-white border border-gray-400 text-gray-700'} rounded-full text-[10px]`}
                    onClick={() => handleTabChange('manager')}
                  >
                    Manager
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder={`Search ${activeTab === 'rfc' ? 'RFCs' : activeTab === 'supervisor' ? 'supervisors' : 'managers'}...`}
                value={tableSearch}
                onChange={(e) => {
                  setTableSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-64 px-3 py-1.5 border border-gray-300 rounded text-[12px] focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Data Table */}
          <div className="px-7">
            <table className="w-full">
              <thead>
                <tr className="border-t-2 border-b-2 border-black">
                  <th 
                    className="text-left py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('name')}
                  >
                    {activeTab === 'rfc' ? 'RFC Name' : activeTab === 'supervisor' ? 'Supervisor' : 'Manager'} {sortColumn === 'name' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </th>
                  <th 
                    className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('interactionVolume')}
                  >
                    Volume {sortColumn === 'interactionVolume' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </th>
                  <th 
                    className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('customerSurveys')}
                  >
                    CX Surveys {sortColumn === 'customerSurveys' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </th>
                  <th 
                    className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('customerNPS')}
                  >
                    CX NPS {sortColumn === 'customerNPS' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </th>
                  <th 
                    className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('customerRes')}
                  >
                    CX Res {sortColumn === 'customerRes' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </th>
                  <th 
                    className="text-center py-4 text-[12px] font-semibold text-[#0076CE] cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSort('surveyParticipation')}
                  >
                    Survey Participation {sortColumn === 'surveyParticipation' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((row, index) => (
                  <tr
                    key={row.name}
                    className={index < paginatedData.length - 1 ? "border-b border-gray-200" : ""}
                  >
                    <td className="py-4 text-[12px]">{row.name}</td>
                    <td className="py-4 text-[12px] text-center">{formatNumber(row.interactionVolume)}</td>
                    <td className="py-4 text-[12px] text-center">{row.customerSurveys}</td>
                    <td className="py-4 text-[12px] text-center">{row.customerNPS}</td>
                    <td className="py-4 text-[12px] text-center">{row.customerRes}%</td>
                    <td className="py-4 text-[12px] text-center">{row.surveyParticipation}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-7 py-6">
            <div className="flex items-center justify-between bg-[#e5e7eb] px-6 py-3 rounded-lg shadow-sm">
              <button
                className="text-[10px] px-2 py-1 border border-gray-400 rounded"
                style={{ color: currentPage === 1 ? '#9ca3af' : '#374151' }}
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-gray-700">Page</span>
                <input
                  type="text"
                  value={currentPage}
                  className="w-11 px-2 py-1 text-center border border-gray-300 rounded text-[12px]"
                  readOnly
                />
                <span className="text-[12px] text-gray-700">of {totalPages}</span>
              </div>
              
              <select
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-3 py-1 border border-gray-300 rounded text-[12px] bg-white"
              >
                <option value="10">10 rows</option>
                <option value="20">20 rows</option>
                <option value="50">50 rows</option>
              </select>

              <button
                className="text-[10px] px-2 py-1 border border-gray-400 rounded"
                style={{ color: currentPage === totalPages ? '#9ca3af' : '#374151' }}
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reports Section */}
      <div className="max-w-[1400px] mt-2 px-8 pb-16">
        <div className="bg-white shadow-md border border-gray-300 rounded-lg p-3">
          <h2 className="text-center text-[16px] font-normal mb-2">Reports</h2>
          <div className="flex items-center justify-center gap-6">
            <button className="px-8 py-2 text-[13px] border border-black rounded bg-white hover:bg-gray-50 min-w-[195px]">
              Agent KPI
            </button>
            <button className="px-8 py-2 text-[13px] border border-black rounded bg-white hover:bg-gray-50 min-w-[195px]">
              Detailed Breakdown Report
            </button>
            <button className="px-8 py-2 text-[13px] border border-black rounded bg-white hover:bg-gray-50 min-w-[195px]">
              Predictions and Outcomes
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>

    {/* Best Practices Modal - Slide Out */}
    {showBestPracticesModal && (
      <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 z-[199] transition-opacity duration-300"
            onClick={() => {
              if (!showInteractionsModal && !showTranscriptModal) {
                setShowBestPracticesModal(false);
              }
            }}
          />
          
          {/* Slide-out Panel */}
          <div 
            className="fixed top-0 right-0 h-full w-[82%] bg-white shadow-2xl z-[200] transform transition-transform duration-300 ease-out flex"
            style={{
              animation: 'slideInRight 0.3s ease-out'
            }}
          >
            {/* Tab on left edge */}
            <div 
              className={`w-12 flex-shrink-0 flex items-center justify-center z-[200] cursor-pointer transition-colors duration-700 ease-in-out ${
                !showInteractionsModal && !showTranscriptModal 
                  ? 'bg-[#0076CE] hover:bg-[#005fa3]' 
                  : 'bg-[#3d3d3d] hover:bg-[#4d4d4d]'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setShowInteractionsModal(false);
                setShowTranscriptModal(false);
              }}
            >
              <div className="transform -rotate-90 whitespace-nowrap text-white text-xs font-semibold tracking-wider">
                AGENTS
              </div>
            </div>
            
            {/* Main Content */}
            <div className={`flex-1 overflow-y-auto transition-all duration-300 ${showInteractionsModal || showTranscriptModal ? 'blur-[2px]' : ''}`}>
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-[16px] font-semibold">Potential Best Practice Agents Identified</h2>
              <button 
                onClick={() => setShowBestPracticesModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto h-[calc(100vh-64px)]">
              {/* Practice Item 1 - Activation - Assistance */}
              <div className="border-b border-gray-100">
                <div className="px-6 py-4">
                  <table className="w-full">
                    <tbody>
                      <tr>
                        <td className="align-top" style={{width: '25%'}}>
                          <h3 className="text-[14px] font-semibold mb-1">Billing Issues</h3>
                          <div className="text-[12px] text-gray-600">
                            5 Best Practice Agents:{' '}
                            <button 
                              onClick={() => setExpandedPractices(prev => 
                                prev.includes(0) ? prev.filter(p => p !== 0) : [...prev, 0]
                              )}
                              className="text-[12px] text-blue-600 hover:underline"
                            >
                              {expandedPractices.includes(0) ? 'hide' : 'show'}
                            </button>
                          </div>
                        </td>
                        <td className="align-top text-center" style={{width: '35%'}}>
                          <div className="text-[10px] text-gray-500 mb-1">Volume</div>
                          <div className="text-[13px] bg-gray-100 px-3 py-1 rounded inline-block">28.3%</div>
                        </td>
                        <td className="align-top text-center" style={{width: '15%'}}>
                          <div className="text-[10px] text-gray-500 mb-1">AHT</div>
                          <div className="text-[13px] bg-gray-100 px-3 py-1 rounded inline-block">18:42</div>
                        </td>
                        <td className="align-top text-center" style={{width: '15%'}}>
                          <div className="text-[10px] text-gray-500 mb-1">NPS</div>
                          <div className="text-[13px] bg-gray-100 px-3 py-1 rounded inline-block">24.8</div>
                        </td>
                        <td style={{width: '10%'}}></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                 {/* Expanded Agent Table */}
                {expandedPractices.includes(0) && (
                  <div className="px-6 pb-4">
                    <table className="w-full text-[12px]">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '25%'}}>Name</th>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '35%'}}>Interactions Handled (RFC)</th>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '15%'}}>AHT</th>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '15%'}}>NPS</th>
                          <th className="text-center py-2 px-3" style={{width: '10%'}}></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Maria Santos</td>
                          <td className="py-2 px-3 text-center">315</td>
                          <td className="py-2 px-3 text-center">11:01</td>
                          <td className="py-2 px-3 text-center">86.0</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Maria Santos', rfc: 'Billing Issues', interactions: 315, aht: '11:01', score: 86.0 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Michelle Panganiban</td>
                          <td className="py-2 px-3 text-center">84</td>
                          <td className="py-2 px-3 text-center">13:25</td>
                          <td className="py-2 px-3 text-center">88.0</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Michelle Panganiban', rfc: 'Billing Issues', interactions: 84, aht: '13:25', score: 88.0 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Rochelle Espinoza</td>
                          <td className="py-2 px-3 text-center">91</td>
                          <td className="py-2 px-3 text-center">14:22</td>
                          <td className="py-2 px-3 text-center">87.0</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Rochelle Espinoza', rfc: 'Billing Issues', interactions: 91, aht: '14:22', score: 87.0 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Liza Bautista</td>
                          <td className="py-2 px-3 text-center">68</td>
                          <td className="py-2 px-3 text-center">15:12</td>
                          <td className="py-2 px-3 text-center">84.0</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Liza Bautista', rfc: 'Billing Issues', interactions: 68, aht: '15:12', score: 84.0 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Rowena Alonzo</td>
                          <td className="py-2 px-3 text-center">79</td>
                          <td className="py-2 px-3 text-center">16:08</td>
                          <td className="py-2 px-3 text-center">82.0</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Rowena Alonzo', rfc: 'Billing Issues', interactions: 79, aht: '16:08', score: 82.0 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
            </div>
          </div>
        </>
      )}

      {/* Improvement Opportunity Modal - Slide Out */}
      {showImprovementModal && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 z-[199] transition-opacity duration-300"
            onClick={() => {
              if (!showInteractionsModal && !showTranscriptModal) {
                setShowImprovementModal(false);
              }
            }}
          />
          
          {/* Slide-out Panel */}
          <div 
            className="fixed top-0 right-0 h-full w-[82%] bg-white shadow-2xl z-[200] transform transition-transform duration-300 ease-out flex"
            style={{
              animation: 'slideInRight 0.3s ease-out'
            }}
          >
            {/* Tab on left edge */}
            <div 
              className={`w-12 flex-shrink-0 flex items-center justify-center z-[200] cursor-pointer transition-colors duration-700 ease-in-out ${
                !showInteractionsModal && !showTranscriptModal 
                  ? 'bg-[#D8282B] hover:bg-[#b01f23]' 
                  : 'bg-[#3d3d3d] hover:bg-[#4d4d4d]'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setShowInteractionsModal(false);
                setShowTranscriptModal(false);
              }}
            >
              <div className="transform -rotate-90 whitespace-nowrap text-white text-xs font-semibold tracking-wider">
                AGENTS
              </div>
            </div>
            
            {/* Main Content */}
            <div className={`flex-1 overflow-y-auto transition-all duration-300 ${showInteractionsModal || showTranscriptModal ? 'blur-[2px]' : ''}`}>
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-[16px] font-semibold">Improvement Opportunity Areas Identified</h2>
              <button 
                onClick={() => setShowImprovementModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto h-[calc(100vh-64px)]">
              {/* Improvement Item 1 - Technical Support Issues */}
              <div className="border-b border-gray-100">
                <div className="px-6 py-4">
                  <table className="w-full">
                    <tbody>
                      <tr>
                        <td className="align-top" style={{width: '25%'}}>
                          <h3 className="text-[14px] font-semibold mb-1">Technical Support Issues</h3>
                          <div className="text-[12px] text-gray-600">
                            18 Struggling Agents:{' '}
                            <button 
                              onClick={() => setExpandedImprovements(prev => 
                                prev.includes(0) ? prev.filter(p => p !== 0) : [...prev, 0]
                              )}
                              className="text-[12px] text-blue-600 hover:underline"
                            >
                              {expandedImprovements.includes(0) ? 'hide' : 'show'}
                            </button>
                          </div>
                        </td>
                        <td className="align-top text-center" style={{width: '35%'}}>
                          <div className="text-[10px] text-gray-500 mb-1">Volume</div>
                          <div className="text-[13px] bg-gray-100 px-3 py-1 rounded inline-block">18.2%</div>
                        </td>
                        <td className="align-top text-center" style={{width: '15%'}}>
                          <div className="text-[10px] text-gray-500 mb-1">AHT</div>
                          <div className="text-[13px] bg-gray-100 px-3 py-1 rounded inline-block">24:18</div>
                        </td>
                        <td className="align-top text-center" style={{width: '15%'}}>
                          <div className="text-[10px] text-gray-500 mb-1">NPS</div>
                          <div className="text-[13px] bg-gray-100 px-3 py-1 rounded inline-block">42.1</div>
                        </td>
                        <td style={{width: '10%'}}></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                {/* Expanded Agent Table */}
                {expandedImprovements.includes(0) && (
                  <div className="px-6 pb-4">
                    <table className="w-full text-[12px]">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '25%'}}>Name</th>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '35%'}}>Interactions Handled (RFC)</th>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '15%'}}>AHT</th>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '15%'}}>NPS</th>
                          <th className="text-center py-2 px-3" style={{width: '10%'}}></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Kevin Anderson</td>
                          <td className="py-2 px-3 text-center">142</td>
                          <td className="py-2 px-3 text-center">26:14</td>
                          <td className="py-2 px-3 text-center">38.2</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Kevin Anderson', rfc: 'Technical Support Issues', interactions: 142, aht: '26:14', score: 38.2 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Sarah Mitchell</td>
                          <td className="py-2 px-3 text-center">128</td>
                          <td className="py-2 px-3 text-center">25:42</td>
                          <td className="py-2 px-3 text-center">41.5</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Sarah Mitchell', rfc: 'Technical Support Issues', interactions: 128, aht: '25:42', score: 41.5 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">David Chen</td>
                          <td className="py-2 px-3 text-center">156</td>
                          <td className="py-2 px-3 text-center">23:58</td>
                          <td className="py-2 px-3 text-center">44.8</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'David Chen', rfc: 'Technical Support Issues', interactions: 156, aht: '23:58', score: 44.8 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Jennifer Lee</td>
                          <td className="py-2 px-3 text-center">118</td>
                          <td className="py-2 px-3 text-center">27:06</td>
                          <td className="py-2 px-3 text-center">39.6</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Jennifer Lee', rfc: 'Technical Support Issues', interactions: 118, aht: '27:06', score: 39.6 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Michael Torres</td>
                          <td className="py-2 px-3 text-center">134</td>
                          <td className="py-2 px-3 text-center">24:32</td>
                          <td className="py-2 px-3 text-center">43.2</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Michael Torres', rfc: 'Technical Support Issues', interactions: 134, aht: '24:32', score: 43.2 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Amanda White</td>
                          <td className="py-2 px-3 text-center">108</td>
                          <td className="py-2 px-3 text-center">22:48</td>
                          <td className="py-2 px-3 text-center">46.1</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Amanda White', rfc: 'Technical Support Issues', interactions: 108, aht: '22:48', score: 46.1 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Brandon Hall</td>
                          <td className="py-2 px-3 text-center">124</td>
                          <td className="py-2 px-3 text-center">25:18</td>
                          <td className="py-2 px-3 text-center">40.8</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Brandon Hall', rfc: 'Technical Support Issues', interactions: 124, aht: '25:18', score: 40.8 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Christine Parker</td>
                          <td className="py-2 px-3 text-center">136</td>
                          <td className="py-2 px-3 text-center">26:42</td>
                          <td className="py-2 px-3 text-center">37.4</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Christine Parker', rfc: 'Technical Support Issues', interactions: 136, aht: '26:42', score: 37.4 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Derek Foster</td>
                          <td className="py-2 px-3 text-center">148</td>
                          <td className="py-2 px-3 text-center">24:56</td>
                          <td className="py-2 px-3 text-center">42.6</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Derek Foster', rfc: 'Technical Support Issues', interactions: 148, aht: '24:56', score: 42.6 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Elizabeth Morgan</td>
                          <td className="py-2 px-3 text-center">114</td>
                          <td className="py-2 px-3 text-center">27:24</td>
                          <td className="py-2 px-3 text-center">36.2</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Elizabeth Morgan', rfc: 'Technical Support Issues', interactions: 114, aht: '27:24', score: 36.2 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Frank Coleman</td>
                          <td className="py-2 px-3 text-center">132</td>
                          <td className="py-2 px-3 text-center">23:36</td>
                          <td className="py-2 px-3 text-center">45.4</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Frank Coleman', rfc: 'Technical Support Issues', interactions: 132, aht: '23:36', score: 45.4 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Grace Bennett</td>
                          <td className="py-2 px-3 text-center">122</td>
                          <td className="py-2 px-3 text-center">26:08</td>
                          <td className="py-2 px-3 text-center">39.8</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Grace Bennett', rfc: 'Technical Support Issues', interactions: 122, aht: '26:08', score: 39.8 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Henry Russell</td>
                          <td className="py-2 px-3 text-center">138</td>
                          <td className="py-2 px-3 text-center">25:52</td>
                          <td className="py-2 px-3 text-center">41.2</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Henry Russell', rfc: 'Technical Support Issues', interactions: 138, aht: '25:52', score: 41.2 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Isabella Grant</td>
                          <td className="py-2 px-3 text-center">110</td>
                          <td className="py-2 px-3 text-center">27:48</td>
                          <td className="py-2 px-3 text-center">35.6</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Isabella Grant', rfc: 'Technical Support Issues', interactions: 110, aht: '27:48', score: 35.6 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Jacob Perry</td>
                          <td className="py-2 px-3 text-center">146</td>
                          <td className="py-2 px-3 text-center">24:24</td>
                          <td className="py-2 px-3 text-center">43.8</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Jacob Perry', rfc: 'Technical Support Issues', interactions: 146, aht: '24:24', score: 43.8 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Karen Powell</td>
                          <td className="py-2 px-3 text-center">126</td>
                          <td className="py-2 px-3 text-center">26:36</td>
                          <td className="py-2 px-3 text-center">38.4</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Karen Powell', rfc: 'Technical Support Issues', interactions: 126, aht: '26:36', score: 38.4 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Leonard Hayes</td>
                          <td className="py-2 px-3 text-center">140</td>
                          <td className="py-2 px-3 text-center">23:12</td>
                          <td className="py-2 px-3 text-center">46.8</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Leonard Hayes', rfc: 'Technical Support Issues', interactions: 140, aht: '23:12', score: 46.8 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Improvement Item 2 - Account Management */}
              <div className="border-b border-gray-100">
                <div className="px-6 py-4">
                  <table className="w-full">
                    <tbody>
                      <tr>
                        <td className="align-top" style={{width: '25%'}}>
                          <h3 className="text-[14px] font-semibold mb-1">Account Management</h3>
                          <div className="text-[12px] text-gray-600">
                            17 Struggling Agents:{' '}
                            <button 
                              onClick={() => setExpandedImprovements(prev => 
                                prev.includes(1) ? prev.filter(p => p !== 1) : [...prev, 1]
                              )}
                              className="text-[12px] text-blue-600 hover:underline"
                            >
                              {expandedImprovements.includes(1) ? 'hide' : 'show'}
                            </button>
                          </div>
                        </td>
                        <td className="align-top text-center" style={{width: '35%'}}>
                          <div className="text-[10px] text-gray-500 mb-1">Volume</div>
                          <div className="text-[13px] bg-gray-100 px-3 py-1 rounded inline-block">12.8%</div>
                        </td>
                        <td className="align-top text-center" style={{width: '15%'}}>
                          <div className="text-[10px] text-gray-500 mb-1">AHT</div>
                          <div className="text-[13px] bg-gray-100 px-3 py-1 rounded inline-block">21:54</div>
                        </td>
                        <td className="align-top text-center" style={{width: '15%'}}>
                          <div className="text-[10px] text-gray-500 mb-1">NPS</div>
                          <div className="text-[13px] bg-gray-100 px-3 py-1 rounded inline-block">48.6</div>
                        </td>
                        <td style={{width: '10%'}}></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                {/* Expanded Agent Table */}
                {expandedImprovements.includes(1) && (
                  <div className="px-6 pb-4">
                    <table className="w-full text-[12px]">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '25%'}}>Name</th>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '35%'}}>Interactions Handled (RFC)</th>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '15%'}}>AHT</th>
                          <th className="text-center py-2 px-3 font-normal text-gray-600" style={{width: '15%'}}>NPS</th>
                          <th className="text-center py-2 px-3" style={{width: '10%'}}></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Robert Martinez</td>
                          <td className="py-2 px-3 text-center">98</td>
                          <td className="py-2 px-3 text-center">23:12</td>
                          <td className="py-2 px-3 text-center">45.8</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Robert Martinez', rfc: 'Account Management', interactions: 98, aht: '23:12', score: 45.8 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Lisa Johnson</td>
                          <td className="py-2 px-3 text-center">112</td>
                          <td className="py-2 px-3 text-center">22:36</td>
                          <td className="py-2 px-3 text-center">47.2</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Lisa Johnson', rfc: 'Account Management', interactions: 112, aht: '22:36', score: 47.2 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Carlos Rivera</td>
                          <td className="py-2 px-3 text-center">86</td>
                          <td className="py-2 px-3 text-center">21:18</td>
                          <td className="py-2 px-3 text-center">51.4</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Carlos Rivera', rfc: 'Account Management', interactions: 86, aht: '21:18', score: 51.4 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Patricia Brown</td>
                          <td className="py-2 px-3 text-center">104</td>
                          <td className="py-2 px-3 text-center">20:42</td>
                          <td className="py-2 px-3 text-center">49.8</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Patricia Brown', rfc: 'Account Management', interactions: 104, aht: '20:42', score: 49.8 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Thomas Wilson</td>
                          <td className="py-2 px-3 text-center">92</td>
                          <td className="py-2 px-3 text-center">19:54</td>
                          <td className="py-2 px-3 text-center">52.6</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Thomas Wilson', rfc: 'Account Management', interactions: 92, aht: '19:54', score: 52.6 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Nancy Phillips</td>
                          <td className="py-2 px-3 text-center">84</td>
                          <td className="py-2 px-3 text-center">22:18</td>
                          <td className="py-2 px-3 text-center">48.2</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Nancy Phillips', rfc: 'Account Management', interactions: 84, aht: '22:18', score: 48.2 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Oscar Turner</td>
                          <td className="py-2 px-3 text-center">96</td>
                          <td className="py-2 px-3 text-center">21:42</td>
                          <td className="py-2 px-3 text-center">50.4</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Oscar Turner', rfc: 'Account Management', interactions: 96, aht: '21:42', score: 50.4 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Paula Stewart</td>
                          <td className="py-2 px-3 text-center">88</td>
                          <td className="py-2 px-3 text-center">23:06</td>
                          <td className="py-2 px-3 text-center">46.8</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Paula Stewart', rfc: 'Account Management', interactions: 88, aht: '23:06', score: 46.8 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Quincy Morris</td>
                          <td className="py-2 px-3 text-center">102</td>
                          <td className="py-2 px-3 text-center">20:24</td>
                          <td className="py-2 px-3 text-center">53.2</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Quincy Morris', rfc: 'Account Management', interactions: 102, aht: '20:24', score: 53.2 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Rachel Cooper</td>
                          <td className="py-2 px-3 text-center">94</td>
                          <td className="py-2 px-3 text-center">22:48</td>
                          <td className="py-2 px-3 text-center">47.6</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Rachel Cooper', rfc: 'Account Management', interactions: 94, aht: '22:48', score: 47.6 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Samuel Reed</td>
                          <td className="py-2 px-3 text-center">90</td>
                          <td className="py-2 px-3 text-center">21:06</td>
                          <td className="py-2 px-3 text-center">51.8</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Samuel Reed', rfc: 'Account Management', interactions: 90, aht: '21:06', score: 51.8 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Teresa Bailey</td>
                          <td className="py-2 px-3 text-center">106</td>
                          <td className="py-2 px-3 text-center">19:36</td>
                          <td className="py-2 px-3 text-center">54.4</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Teresa Bailey', rfc: 'Account Management', interactions: 106, aht: '19:36', score: 54.4 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Victor Hughes</td>
                          <td className="py-2 px-3 text-center">82</td>
                          <td className="py-2 px-3 text-center">23:42</td>
                          <td className="py-2 px-3 text-center">45.2</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Victor Hughes', rfc: 'Account Management', interactions: 82, aht: '23:42', score: 45.2 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Wendy Price</td>
                          <td className="py-2 px-3 text-center">100</td>
                          <td className="py-2 px-3 text-center">20:12</td>
                          <td className="py-2 px-3 text-center">52.8</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Wendy Price', rfc: 'Account Management', interactions: 100, aht: '20:12', score: 52.8 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Xavier Brooks</td>
                          <td className="py-2 px-3 text-center">78</td>
                          <td className="py-2 px-3 text-center">24:18</td>
                          <td className="py-2 px-3 text-center">44.6</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Xavier Brooks', rfc: 'Account Management', interactions: 78, aht: '24:18', score: 44.6 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                        <tr className="border-t border-gray-100">
                          <td className="py-2 px-3 text-center">Yvonne Sanders</td>
                          <td className="py-2 px-3 text-center">108</td>
                          <td className="py-2 px-3 text-center">19:18</td>
                          <td className="py-2 px-3 text-center">55.2</td>
                          <td className="py-2 px-3 text-center"><button className="text-[12px] text-blue-600 hover:underline" onClick={() => {
                            setSelectedAgent({ name: 'Yvonne Sanders', rfc: 'Account Management', interactions: 108, aht: '19:18', score: 55.2 });
                            setShowInteractionsModal(true);
                          }}>Interactions</button></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
            </div>
          </div>
        </>
      )}

      {/* Interactions Modal */}
      {showInteractionsModal && selectedAgent && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 z-[200] transition-opacity duration-300"
            onClick={() => {
              if (!showTranscriptModal) {
                setShowInteractionsModal(false);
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
              className={`w-12 flex-shrink-0 flex items-center justify-center z-[201] cursor-pointer transition-colors duration-700 ease-in-out ${
                !showTranscriptModal 
                  ? 'bg-[#0076CE] hover:bg-[#005fa3]' 
                  : 'bg-[#3d3d3d] hover:bg-[#4d4d4d]'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setShowTranscriptModal(false);
              }}
            >
              <div className="transform -rotate-90 whitespace-nowrap text-white text-xs font-semibold tracking-wider">
                INTERACTIONS
              </div>
            </div>
            
            {/* Main Content */}
            <div className={`flex-1 overflow-y-auto transition-all duration-300 ${showTranscriptModal ? 'blur-[2px]' : ''}`}>
            {/* Header */}
            <div className="border-b border-gray-200 p-6 flex justify-between items-start sticky top-0 bg-white z-10">
              <div>
                <h2 className="text-[18px] font-semibold text-gray-900">{selectedAgent.name}</h2>
                <p className="text-[13px] text-gray-600 mt-1">{selectedAgent.rfc}</p>
              </div>
              <button 
                onClick={() => setShowInteractionsModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stats Cards */}
            <div className="p-6 grid grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-[11px] text-gray-600 mb-1">Promoter Interactions</div>
                <div className="text-[20px] font-semibold text-gray-900">{interactionData.length}</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-[11px] text-gray-600 mb-1">AHT</div>
                <div className="text-[20px] font-semibold text-gray-900">{selectedAgent.aht}</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-[11px] text-gray-600 mb-1">AVG NPS</div>
                <div className="text-[20px] font-semibold text-gray-900">{selectedAgent.score.toFixed(1)}</div>
              </div>
            </div>

            {/* Best Practices Summary */}
            <div className="px-6 pb-4">
              <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 rounded-lg p-5 border-2 border-blue-300 shadow-md">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-700" />
                    <h3 className="text-[14px] font-semibold text-blue-900">Performance Analysis Summary</h3>
                  </div>
                  <button 
                    onClick={exportToPDF}
                    className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white text-[11px] font-semibold rounded hover:bg-red-700 transition-colors shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    PDF Export
                  </button>
                </div>
                <div 
                  className="text-[13px] text-gray-800 leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: getAgentBestPracticeSummary(selectedAgent.name).replace(/\*\*(.*?)\*\*/g, '<strong class="text-blue-900 font-semibold">$1</strong>')
                  }}
                />
              </div>
            </div>

            {/* Interactions List */}
            <div className="px-6 pb-6">
              <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Recent Interactions</h3>
              <div className="space-y-3">
                {interactionData.map((interaction, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors shadow-sm">
                    <div className="flex gap-4">
                      {/* Left side - Main content */}
                      <div className="flex-1">
                        <div className="mb-3">
                          <div className="text-[13px] font-medium text-gray-900">Ticket ID: {interaction.customerId}</div>
                          <div className="text-[12px] text-gray-500">{interaction.timestamp}</div>
                        </div>
                        
                        {/* Transcript Summary */}
                        <div className="mb-3 p-3 bg-blue-50/50 rounded-md border border-blue-100">
                          <div className="flex items-center justify-between mb-2">
                            <div className="text-[11px] font-semibold text-blue-900 uppercase tracking-wide">Transcript Summary</div>
                          </div>
                          <p className="text-[12px] text-gray-700 leading-relaxed">{interaction.summary}</p>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="text-[12px] text-gray-700">AHT: {interaction.duration}</div>
                          <div className="text-[12px] text-gray-700">RFC: {interaction.rfc}</div>
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-[11px] rounded">Promoter</span>
                        </div>
                      </div>
                      
                      {/* Right side - Action buttons */}
                      <div className="flex flex-col gap-2">
                        <button 
                          onClick={() => {
                            setSelectedTranscript({ 
                              customerId: interaction.customerId, 
                              timestamp: interaction.timestamp, 
                              agentName: selectedAgent.name, 
                              transcriptId: index + 1 
                            });
                            setShowTranscriptModal(true);
                          }}
                          className="px-3 py-1.5 bg-blue-600 text-white text-[11px] rounded hover:bg-blue-700 transition-colors whitespace-nowrap"
                        >
                          View Transcript
                        </button>
                        <button className="px-3 py-1.5 bg-gray-600 text-white text-[11px] rounded hover:bg-gray-700 transition-colors whitespace-nowrap">Listen to Call</button>
                        <button 
                          onClick={() => {
                            if (setShowQAAuditModal && setCurrentAuditAgent && setSelectedAuditForm) {
                              // Set the current agent data for the audit
                              setCurrentAuditAgent({
                                agent: selectedAgent.name,
                                reason: interaction.rfc,
                                aht: interaction.duration,
                                csat: 'Satisfied',
                                resolution: 'Yes'
                              });
                              // Reset the audit form
                              setSelectedAuditForm('');
                              // Open the modal
                              setShowQAAuditModal(true);
                            }
                          }}
                          className="px-3 py-1.5 bg-purple-600 text-white text-[11px] rounded hover:bg-purple-700 transition-colors whitespace-nowrap"
                        >
                          Audit Interaction
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

              </div>
            </div>
            </div>
          </div>
        </>
      )}
      
      {/* Transcript Modal */}
      {showTranscriptModal && selectedTranscript && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 z-[201] transition-opacity duration-300"
            onClick={() => {
              setShowTranscriptModal(false);
            }}
          />
          
          {/* Slide-out Panel */}
          <div 
            className="fixed top-0 right-0 h-full w-[68%] bg-white shadow-2xl z-[202] transform transition-transform duration-300 ease-out flex"
            style={{
              animation: 'slideInRight 0.3s ease-out'
            }}
          >
            {/* Tab on left edge */}
            <div className="w-12 bg-gradient-to-b from-[#0076CE] to-[#005fa3] flex-shrink-0 flex items-center justify-center z-[202] cursor-pointer hover:from-[#005fa3] hover:to-[#0076CE] transition-colors">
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
                <p className="text-[13px] text-gray-600 mt-1">{selectedTranscript.customerId} • {selectedTranscript.timestamp}</p>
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
                    {/* Potential Best Practice Summary */}
                    <div className="mb-6 p-5 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg shadow-sm">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="text-[18px] font-bold text-black">Potential Best Practice Summary</div>
                          <div className="text-[13px] text-gray-600 mt-1">What the agent does differently/Key behaviors driving success</div>
                        </div>
                      </div>
                      <div className="text-[14px] text-gray-700 leading-relaxed max-w-[720px]">{transcriptData.summary.callSummary}</div>
                    </div>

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

      {/* PDF Preview Modal */}
      {showPDFModal && selectedAgent && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/30 z-[250] transition-opacity duration-300"
            onClick={() => setShowPDFModal(false)}
          />
          
          {/* Slide-out Panel */}
          <div 
            className="fixed top-0 right-0 h-full w-[65%] bg-white shadow-2xl z-[251] transform transition-transform duration-300 ease-out overflow-y-auto"
            style={{
              animation: 'slideInRight 0.3s ease-out'
            }}
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-red-600 to-red-700 text-white p-6 flex justify-between items-center shadow-lg z-10">
              <div>
                <h2 className="text-[20px] font-bold">Agent Performance Report</h2>
                <p className="text-[13px] text-red-100 mt-1">PDF has been downloaded to your device</p>
              </div>
              <button 
                onClick={() => setShowPDFModal(false)}
                className="text-white hover:text-red-100 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Report Content */}
            <div className="p-8 max-w-4xl mx-auto">
              {/* Agent Info Section */}
              <div className="mb-8">
                <h3 className="text-[24px] font-bold text-gray-900 mb-2">Agent: {selectedAgent.name}</h3>
                <p className="text-[14px] text-gray-600">RFC: {selectedAgent.rfc}</p>
                <p className="text-[12px] text-gray-500 mt-2">Generated: {new Date().toLocaleDateString()}</p>
              </div>

              <div className="border-t-2 border-gray-300 mb-8"></div>

              {/* Performance Metrics Section */}
              <div className="mb-8">
                <h4 className="text-[18px] font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-1 h-6 bg-blue-600"></div>
                  Performance Metrics
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <div className="text-[12px] text-gray-600 mb-1">Promoter Interactions</div>
                    <div className="text-[24px] font-bold text-blue-700">{interactionData.length}</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <div className="text-[12px] text-gray-600 mb-1">Average Handle Time</div>
                    <div className="text-[24px] font-bold text-green-700">{selectedAgent.aht}</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                    <div className="text-[12px] text-gray-600 mb-1">Average NPS Score</div>
                    <div className="text-[24px] font-bold text-purple-700">{selectedAgent.score.toFixed(1)}</div>
                  </div>
                </div>
              </div>

              {/* AI Analysis Section */}
              <div className="mb-8">
                <h4 className="text-[18px] font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-1 h-6 bg-indigo-600"></div>
                  AI Performance Analysis
                </h4>
                <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 rounded-lg p-6 border-2 border-blue-300">
                  <div 
                    className="text-[14px] text-gray-800 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: getAgentBestPracticeSummary(selectedAgent.name).replace(/\*\*(.*?)\*\*/g, '<strong class="text-blue-900 font-semibold">$1</strong>')
                    }}
                  />
                </div>
              </div>

              {/* LMS Recommendations Section */}
              <div className="mb-8">
                <h4 className="text-[18px] font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-1 h-6 bg-green-600"></div>
                  Recommended LMS Training Modules
                </h4>
                <div className="space-y-4">
                  {[
                    {
                      title: 'Advanced Customer Empathy Techniques',
                      description: 'Learn how to connect with customers on an emotional level and build rapport quickly.',
                      duration: '45 minutes',
                      priority: 'High'
                    },
                    {
                      title: 'Efficient Problem Resolution Strategies',
                      description: 'Master techniques to resolve customer issues faster while maintaining quality.',
                      duration: '30 minutes',
                      priority: 'Medium'
                    },
                    {
                      title: 'NPS Score Improvement Best Practices',
                      description: 'Understand what drives customer satisfaction and how to exceed expectations.',
                      duration: '60 minutes',
                      priority: 'High'
                    },
                    {
                      title: 'Communication Excellence for Support Agents',
                      description: 'Enhance verbal and written communication skills for better customer interactions.',
                      duration: '40 minutes',
                      priority: 'Medium'
                    },
                    {
                      title: 'Time Management for Customer Service',
                      description: 'Learn to balance speed and quality to optimize AHT without sacrificing satisfaction.',
                      duration: '35 minutes',
                      priority: 'Low'
                    }
                  ].map((module, index) => (
                    <div key={index} className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-[16px] font-bold text-gray-900">{index + 1}.</span>
                            <h5 className="text-[16px] font-semibold text-gray-900">{module.title}</h5>
                          </div>
                          <p className="text-[13px] text-gray-700 leading-relaxed mb-3">{module.description}</p>
                          <div className="flex items-center gap-4 text-[12px]">
                            <span className="text-gray-600">
                              <span className="font-medium">Duration:</span> {module.duration}
                            </span>
                            <span className={`px-2 py-1 rounded-full font-medium ${
                              module.priority === 'High' ? 'bg-red-100 text-red-700' :
                              module.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {module.priority} Priority
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Note */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-[12px] text-gray-500 text-center">
                  This report has been automatically downloaded as a PDF to your device.
                  <br />
                  You can close this preview at any time.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

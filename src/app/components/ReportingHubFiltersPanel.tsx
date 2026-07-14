import { Filter, ChevronDown, Search } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface ReportingHubFiltersPanelProps {
  filtersPanelOpen: boolean;
  setFiltersPanelOpen: (open: boolean) => void;
  filtersPanelRef: React.RefObject<HTMLDivElement>;
  selectedView: string;
  setSelectedView: (view: any) => void;
  selectedTeam: string;
  setSelectedTeam: (team: any) => void;
  selectedTicketFormat: string;
  setSelectedTicketFormat: (format: any) => void;
  selectedBPO: string;
  setSelectedBPO: (bpo: string) => void;
  viewTypeLabels: Record<string, string>;
  teamTypeLabels: Record<string, string>;
  ticketFormatTypeLabels: Record<string, string>;
  bpoOptions: string[];
}

export function ReportingHubFiltersPanel(props: ReportingHubFiltersPanelProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [searchTerms, setSearchTerms] = useState<{ [key: string]: string }>({});

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
    if (openDropdown === name) {
      setSearchTerms(prev => ({ ...prev, [name]: '' }));
    }
  };

  const filterOptions = (options: string[], name: string) => {
    const term = searchTerms[name] || '';
    return term ? options.filter(o => o.toLowerCase().includes(term.toLowerCase())) : options;
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (openDropdown) {
        const el = dropdownRefs.current[openDropdown];
        if (el && !el.contains(event.target as Node)) setOpenDropdown(null);
      }
    };
    if (openDropdown) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openDropdown]);

  const renderDropdown = (name: string, label: string, options: string[], currentValue: string, onSelect: (v: string) => void) => (
    <div className="relative">
      <button
        onClick={() => toggleDropdown(name)}
        className="w-full px-3 py-2 bg-white border border-gray-400 rounded-lg text-[13px] flex items-center justify-between hover:bg-gray-50"
      >
        <span className="font-semibold" style={{ color: currentValue !== options[0] ? '#0076CE' : '#374151' }}>
          {label}: {currentValue}
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === name ? 'rotate-180' : ''}`} />
      </button>
      {openDropdown === name && (
        <div
          className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-[250px] overflow-hidden flex flex-col"
          ref={el => dropdownRefs.current[name] = el}
        >
          <input
            type="text"
            placeholder="Search..."
            value={searchTerms[name] || ''}
            onChange={e => setSearchTerms(prev => ({ ...prev, [name]: e.target.value }))}
            className="w-full px-3 py-2 bg-gray-100 border-b border-gray-300 text-[12px] focus:outline-none focus:border-[#0076CE] sticky top-0 z-10"
            onClick={e => e.stopPropagation()}
          />
          <div className="overflow-y-auto max-h-[200px]">
            {filterOptions(options, name).map(option => (
              <button
                key={option}
                onClick={() => { onSelect(option); setOpenDropdown(null); }}
                className={`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 flex items-center justify-between ${
                  currentValue === option ? 'bg-blue-50 border-l-2 border-[#0076CE]' : ''
                }`}
              >
                <span>{option}</span>
                {currentValue === option && <span className="text-[#0076CE] font-bold">✓</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const activeCount = [
    props.selectedView !== Object.keys(props.viewTypeLabels)[0],
    props.selectedTeam !== Object.keys(props.teamTypeLabels)[0],
    props.selectedTicketFormat !== Object.keys(props.ticketFormatTypeLabels)[0],
    props.selectedBPO !== 'All',
  ].filter(Boolean).length;

  return (
    <div className="relative" ref={props.filtersPanelRef}>
      <button
        onClick={() => props.setFiltersPanelOpen(!props.filtersPanelOpen)}
        className="px-4 py-2 bg-white border border-gray-400 rounded-lg shadow-md text-[13px] flex items-center gap-2 hover:bg-gray-50"
      >
        <Filter className="w-4 h-4" />
        Filters
        {activeCount > 0 && (
          <span className="ml-1 px-2 py-0.5 bg-[#0076CE] text-white rounded-full text-[11px] font-medium">
            {activeCount}
          </span>
        )}
      </button>

      {props.filtersPanelOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-2xl z-50 w-[700px]">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
              <h3 className="text-[16px] font-semibold text-gray-900">Filter Options</h3>
              {activeCount > 0 && (
                <button
                  onClick={() => {
                    props.setSelectedView(Object.keys(props.viewTypeLabels)[0]);
                    props.setSelectedTeam(Object.keys(props.teamTypeLabels)[0]);
                    props.setSelectedTicketFormat(Object.keys(props.ticketFormatTypeLabels)[0]);
                    props.setSelectedBPO('All');
                  }}
                  className="text-[12px] text-[#0076CE] hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              {renderDropdown('viewtype', 'View Type', Object.keys(props.viewTypeLabels).map(k => props.viewTypeLabels[k]), props.viewTypeLabels[props.selectedView], (label) => {
                const key = Object.keys(props.viewTypeLabels).find(k => props.viewTypeLabels[k] === label);
                if (key) props.setSelectedView(key);
              })}
              {renderDropdown('team', 'Team', Object.keys(props.teamTypeLabels).map(k => props.teamTypeLabels[k]), props.teamTypeLabels[props.selectedTeam], (label) => {
                const key = Object.keys(props.teamTypeLabels).find(k => props.teamTypeLabels[k] === label);
                if (key) props.setSelectedTeam(key);
              })}
              {renderDropdown('ticketformat', 'Ticket Format', Object.keys(props.ticketFormatTypeLabels).map(k => props.ticketFormatTypeLabels[k]), props.ticketFormatTypeLabels[props.selectedTicketFormat], (label) => {
                const key = Object.keys(props.ticketFormatTypeLabels).find(k => props.ticketFormatTypeLabels[k] === label);
                if (key) props.setSelectedTicketFormat(key);
              })}
              {renderDropdown('bpo', 'BPO', props.bpoOptions, props.selectedBPO, props.setSelectedBPO)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

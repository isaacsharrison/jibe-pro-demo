import { Filter, ChevronDown, Search } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface FiltersPanelProps {
  filtersPanelOpen: boolean;
  setFiltersPanelOpen: (open: boolean) => void;
  filtersPanelRef: React.RefObject<HTMLDivElement>;
  activeFilters: {type: string, value: string}[];
  setActiveFilters: (filters: {type: string, value: string}[] | ((prev: {type: string, value: string}[]) => {type: string, value: string}[])) => void;
  appliedFilters: {type: string, value: string}[];
  dateRange: { from: Date; to: Date } | null;
  appliedDateRange: { from: Date; to: Date } | null;
  setHasPendingChanges: (pending: boolean) => void;
  toggleFilter: (type: string, value: string) => void;
  isFilterSelected: (type: string, value: string) => boolean;
  currentView: string;
  rfcOptions: string[];
  bpoOptions: string[];
  siteOptions: string[];
  managerOptions: string[];
  supervisorOptions: string[];
  agentOptions: string[];
  channelOptions: string[];
  categoryOptions: string[];
  subcategoryOptions: string[];
  typeOptions: string[];
}

export function FiltersPanel(props: FiltersPanelProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [searchTerms, setSearchTerms] = useState<{ [key: string]: string }>({});
  
  const toggleDropdown = (dropdownName: string) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
    // Clear search term when closing dropdown
    if (openDropdown === dropdownName) {
      setSearchTerms(prev => ({ ...prev, [dropdownName]: '' }));
    }
  };

  const handleSearchChange = (dropdownName: string, value: string) => {
    setSearchTerms(prev => ({ ...prev, [dropdownName]: value }));
  };

  const filterOptions = (options: string[], dropdownName: string) => {
    const searchTerm = searchTerms[dropdownName] || '';
    if (!searchTerm) return options;
    return options.filter(option => 
      option.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (openDropdown) {
        const dropdownElement = dropdownRefs.current[openDropdown];
        if (dropdownElement && !dropdownElement.contains(event.target as Node)) {
          setOpenDropdown(null);
        }
      }
    };

    if (openDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown]);

  // Helper function to render a filter dropdown
  const renderFilterDropdown = (
    name: string,
    label: string,
    options: string[],
    filterType: string
  ) => (
    <div className="relative">
      <button
        onClick={() => toggleDropdown(name)}
        className="w-full px-3 py-2 bg-white border border-gray-400 rounded-lg text-[13px] flex items-center justify-between hover:bg-gray-50"
      >
        <span className="font-semibold text-gray-700">{label}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === name ? 'rotate-180' : ''}`} />
      </button>
      {openDropdown === name && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-[250px] overflow-hidden flex flex-col" ref={el => dropdownRefs.current[name] = el}>
          <input
            type="text"
            placeholder="Search..."
            value={searchTerms[name] || ''}
            onChange={(e) => handleSearchChange(name, e.target.value)}
            className="w-full px-3 py-2 bg-gray-100 border-b border-gray-300 text-[12px] focus:outline-none focus:border-[#0076CE] sticky top-0 z-10"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="overflow-y-auto max-h-[200px]">
            {filterOptions(options, name).map((option) => (
              <button
                key={option}
                onClick={() => props.toggleFilter(filterType, option)}
                className={`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 flex items-center justify-between ${
                  props.isFilterSelected(filterType, option) ? 'bg-blue-50 border-l-2 border-[#0076CE]' : ''
                }`}
              >
                <span>{option}</span>
                {props.isFilterSelected(filterType, option) && <span className="text-[#0076CE] font-bold">✓</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="relative" ref={props.filtersPanelRef}>
      <button 
        onClick={() => props.setFiltersPanelOpen(!props.filtersPanelOpen)}
        className="px-4 py-2 bg-white border border-gray-400 rounded-lg shadow-md text-[13px] flex items-center gap-2 hover:bg-gray-50"
      >
        <Filter className="w-4 h-4" />
        Filters
        {props.activeFilters.length > 0 && (
          <span className="ml-1 px-2 py-0.5 bg-[#0076CE] text-white rounded-full text-[11px] font-medium">
            {props.activeFilters.length}
          </span>
        )}
      </button>
      
      {props.filtersPanelOpen && (
        <div className="fixed inset-x-3 top-16 bottom-3 sm:absolute sm:inset-x-auto sm:top-full sm:bottom-auto sm:right-0 sm:mt-2 bg-white border border-gray-300 rounded-lg shadow-2xl z-50 sm:w-[min(900px,calc(100vw-2rem))] sm:h-[500px] overflow-y-auto">
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
              <h3 className="text-[16px] font-semibold text-gray-900">Filter Options</h3>
              {props.activeFilters.length > 0 && (
                <button 
                  onClick={() => {
                    props.setActiveFilters([]);
                    const filtersChanged = JSON.stringify([].sort()) !== JSON.stringify(props.appliedFilters.sort());
                    props.setHasPendingChanges(filtersChanged || JSON.stringify(props.dateRange) !== JSON.stringify(props.appliedDateRange));
                  }}
                  className="text-[12px] text-[#0076CE] hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* RFC Filter */}
              {renderFilterDropdown('rfc', 'RFC', props.rfcOptions, 'RFC')}
              
              {/* BPO Filter */}
              {props.currentView !== 'supervisor' && props.currentView !== 'manager' && 
                renderFilterDropdown('bpo', 'BPO', props.bpoOptions, 'BPO')
              }
              
              {/* Site Filter */}
              {props.currentView !== 'supervisor' && 
                renderFilterDropdown('site', 'Site', props.siteOptions, 'Site')
              }
              
              {/* Manager Filter */}
              {props.currentView !== 'manager' && props.currentView !== 'supervisor' && 
                renderFilterDropdown('manager', 'Manager', props.managerOptions, 'Manager')
              }
              
              {/* Supervisor Filter */}
              {props.currentView !== 'supervisor' && 
                renderFilterDropdown('supervisor', 'Supervisor', props.supervisorOptions, 'Supervisor')
              }
              
              {/* Agent Filter */}
              {props.currentView === 'supervisor' && 
                renderFilterDropdown('agent', 'Agent', props.agentOptions, 'Agent')
              }
              
              {/* Channel Filter */}
              {renderFilterDropdown('channel', 'Channel', props.channelOptions, 'Channel')}
              
              {/* Category Filter */}
              {renderFilterDropdown('category', 'Category', props.categoryOptions, 'Category')}
              
              {/* Sub-Category Filter */}
              {renderFilterDropdown('subcategory', 'Sub-Category', props.subcategoryOptions, 'Sub-Category')}
              
              {/* Type Filter */}
              {renderFilterDropdown('type', 'Type', props.typeOptions, 'Type')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

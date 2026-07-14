import { useState, useRef, useEffect } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, subDays, startOfMonth, endOfMonth, subMonths, differenceInDays } from 'date-fns';
import 'react-day-picker/dist/style.css';

interface DateRangePickerProps {
  onRangeSelect?: (range: { from: Date; to: Date }) => void;
  defaultRange?: { from: Date; to: Date };
  maxDays?: number; // Maximum number of days allowed in the range
}

export function DateRangePicker({ onRangeSelect, defaultRange, maxDays }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const getDefaultRange = () => {
    const to = new Date(); // Today
    const from = new Date();
    from.setDate(to.getDate() - 27); // 28 days ago
    return { from, to };
  };
  const initialRange = defaultRange || getDefaultRange();
  const [range, setRange] = useState<{ from: Date; to: Date }>(initialRange);
  const [tempRange, setTempRange] = useState(initialRange);
  const [selectingEndDate, setSelectingEndDate] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Update internal state when defaultRange prop changes
  useEffect(() => {
    if (defaultRange) {
      setRange(defaultRange);
      setTempRange(defaultRange);
    }
  }, [defaultRange]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSelectingEndDate(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleQuickSelect = (days: number | 'thisMonth' | 'lastMonth') => {
    const today = new Date();
    let newRange: { from: Date; to: Date };

    if (days === 'thisMonth') {
      newRange = { from: startOfMonth(today), to: endOfMonth(today) };
    } else if (days === 'lastMonth') {
      const lastMonth = subMonths(today, 1);
      newRange = { from: startOfMonth(lastMonth), to: endOfMonth(lastMonth) };
    } else if (days === 0) {
      newRange = { from: today, to: today };
    } else {
      newRange = { from: subDays(today, days - 1), to: today };
    }

    setTempRange(newRange);
    setSelectingEndDate(false);
  };

  const handleDone = () => {
    // Validate maxDays if specified
    if (maxDays) {
      const daysDiff = differenceInDays(tempRange.to, tempRange.from);
      if (daysDiff > maxDays) {
        setErrorMessage(`Range cannot exceed ${maxDays} days`);
        return;
      }
    }
    
    setRange(tempRange);
    if (onRangeSelect) {
      onRangeSelect(tempRange);
    }
    setIsOpen(false);
    setErrorMessage('');
  };

  const handleCancel = () => {
    setTempRange(range);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full sm:w-auto" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full sm:w-[220px] px-3 py-2 text-[12px] text-left bg-white border border-gray-400 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <span className="text-[#333333] font-medium">{format(range.from, 'MMM d, yyyy')} - {format(range.to, 'MMM d, yyyy')}</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg border border-gray-300 z-50 flex scale-[0.78] sm:scale-90 origin-top-left">
          {/* Left Sidebar */}
          <div className="border-r border-gray-200 py-2 w-[110px]">
            <button
              onClick={() => handleQuickSelect(0)}
              className="w-full text-left px-3 py-1.5 text-[11px] hover:bg-gray-100"
            >
              Today
            </button>
            <button
              onClick={() => handleQuickSelect(1)}
              className="w-full text-left px-3 py-1.5 text-[11px] hover:bg-gray-100"
            >
              Yesterday
            </button>
            <button
              onClick={() => handleQuickSelect(7)}
              className="w-full text-left px-3 py-1.5 text-[11px] hover:bg-gray-100"
            >
              Last 7 Days
            </button>
            <button
              onClick={() => handleQuickSelect(30)}
              className="w-full text-left px-3 py-1.5 text-[11px] hover:bg-gray-100"
            >
              Last 30 Days
            </button>
            <button
              onClick={() => handleQuickSelect('thisMonth')}
              className="w-full text-left px-3 py-1.5 text-[11px] hover:bg-gray-100"
            >
              This Month
            </button>
            <button
              onClick={() => handleQuickSelect('lastMonth')}
              className="w-full text-left px-3 py-1.5 text-[11px] hover:bg-gray-100"
            >
              Last Month
            </button>
          </div>

          {/* Calendar Section */}
          <div className="p-3">
            {/* Date Input Fields */}
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={format(tempRange.from, 'MMM d, yyyy')}
                readOnly
                className="px-2 py-1.5 border border-blue-500 rounded text-[11px] w-[100px] bg-blue-50"
              />
              <input
                type="text"
                value={format(tempRange.to, 'MMM d, yyyy')}
                readOnly
                className="px-2 py-1.5 border border-gray-300 rounded text-[11px] w-[100px]"
              />
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mb-3 px-3 py-2 bg-red-50 border border-red-300 rounded text-[11px] text-red-700">
                {errorMessage}
              </div>
            )}

            {/* Calendar */}
            <DayPicker
              mode="default"
              onDayClick={(day) => {
                setErrorMessage(''); // Clear error when user makes a new selection
                if (!selectingEndDate) {
                  // First click: set start date
                  setTempRange({ from: day, to: day });
                  setSelectingEndDate(true);
                } else {
                  // Second click: set end date
                  if (day >= tempRange.from) {
                    setTempRange({ from: tempRange.from, to: day });
                  } else {
                    setTempRange({ from: day, to: tempRange.from });
                  }
                  setSelectingEndDate(false);
                }
              }}
              numberOfMonths={1}
              className="custom-day-picker"
              modifiers={{
                range_start: tempRange.from,
                range_end: tempRange.to,
                range_middle: (day) => {
                  return day > tempRange.from && day < tempRange.to;
                },
                selected: (day) => {
                  return day >= tempRange.from && day <= tempRange.to;
                }
              }}
              modifiersStyles={{
                range_start: { backgroundColor: '#2196F3', color: 'white', borderRadius: '4px 0 0 4px' },
                range_end: { backgroundColor: '#2196F3', color: 'white', borderRadius: '0 4px 4px 0' },
                range_middle: { backgroundColor: '#E3F2FD' },
                selected: { backgroundColor: '#2196F3', color: 'white' }
              }}
            />

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={handleCancel}
                className="px-3 py-1.5 bg-gray-200 text-gray-800 rounded text-[11px] hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleDone}
                className="px-3 py-1.5 bg-[#2196F3] text-white rounded text-[11px] hover:bg-[#1976D2]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

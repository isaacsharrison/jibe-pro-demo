import { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { X, ArrowLeft, Smile, ThumbsUp, BarChart3, Users, AlertTriangle, Clock } from 'lucide-react';

interface Report {
  id: string;
  name: string;
}

interface Widget {
  id: string;
  reportId: string;
  reportName: string;
  x: number; // grid column (0-5)
  y: number; // grid row (0-infinity)
  width: number; // number of columns
  height: number; // number of rows
}

const AVAILABLE_REPORTS: Report[] = [
  { id: '1', name: 'Overall NPS' },
  { id: '2', name: 'BPO NPS' },
  { id: '3', name: 'Overall Resolution' },
  { id: '4', name: 'BPO Resolution' },
  { id: '5', name: 'Overall CSAT' },
  { id: '6', name: 'BPO CSAT' },
  { id: '7', name: 'Overall AHT' },
  { id: '8', name: 'BPO AHT' },
  { id: '9', name: 'Overall Survey Participation' },
  { id: '10', name: 'BPO Survey Participation' },
  { id: '11', name: 'Overall Lowest performing RFC' },
  { id: '12', name: 'BPO Lowest performing RFC' },
  { id: '13', name: 'Overall Lowest performing teams' },
  { id: '14', name: 'BPO Lowest performing teams' },
];

const GRID_COLS = 6;
const BOX_SIZE = 280; // pixels per grid box
const GAP = 20; // gap between boxes

// Report content renderer
const ReportContent = ({ reportName }: { reportName: string }) => {
  const renderMetrics = (metrics: Array<{ label: string; value: string; valueColor?: string }>) => (
    <div className="grid grid-cols-3 gap-3">
      {metrics.map((metric, idx) => (
        <div key={idx} className="bg-white rounded-lg border border-gray-200 shadow-sm p-3 hover:shadow-md transition-all">
          <div className="text-[10px] font-semibold text-[#666666] uppercase tracking-wide mb-2 leading-tight">{metric.label}</div>
          <div className="text-[20px] font-bold leading-none" style={{ color: metric.valueColor || '#333333' }}>{metric.value}</div>
        </div>
      ))}
    </div>
  );

  const renderHeader = (Icon: React.ComponentType<{ className?: string }>, title: string) => (
    <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-gray-200">
      <Icon className="w-5 h-5 text-[#0076CE]" />
      <h3 className="text-[13px] font-bold text-[#0076CE]">{title}</h3>
    </div>
  );

  switch (reportName) {
    case 'Overall NPS':
      return (
        <>
          {renderHeader(Smile, 'Overall NPS')}
          {renderMetrics([
            { label: 'NPS Overall Score', value: '66', valueColor: '#008000' },
            { label: 'Jibed Agents Score', value: '72', valueColor: '#008000' },
            { label: 'Un-Jibed Agents Score', value: '58', valueColor: '#D8282B' }
          ])}
        </>
      );
    
    case 'BPO NPS':
      return (
        <>
          {renderHeader(Smile, 'BPO NPS')}
          {renderMetrics([
            { label: 'BPO NPS Score', value: '64', valueColor: '#008000' },
            { label: 'Jibed Agents', value: '70', valueColor: '#008000' },
            { label: 'Un-Jibed Agents', value: '56', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'Overall Resolution':
      return (
        <>
          {renderHeader(ThumbsUp, 'Overall Resolution')}
          {renderMetrics([
            { label: 'RES Overall Score', value: '83%', valueColor: '#008000' },
            { label: 'Jibed Agents Score', value: '89%', valueColor: '#008000' },
            { label: 'Un-Jibed Agents Score', value: '75%', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'BPO Resolution':
      return (
        <>
          {renderHeader(ThumbsUp, 'BPO Resolution')}
          {renderMetrics([
            { label: 'BPO RES Score', value: '81%', valueColor: '#008000' },
            { label: 'Jibed Agents', value: '87%', valueColor: '#008000' },
            { label: 'Un-Jibed Agents', value: '73%', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'Overall CSAT':
      return (
        <>
          {renderHeader(Smile, 'Overall CSAT')}
          {renderMetrics([
            { label: 'CSAT Overall Score', value: '4.2', valueColor: '#008000' },
            { label: 'Jibed Agents Score', value: '4.5', valueColor: '#008000' },
            { label: 'Un-Jibed Agents Score', value: '3.8', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'BPO CSAT':
      return (
        <>
          {renderHeader(Smile, 'BPO CSAT')}
          {renderMetrics([
            { label: 'BPO CSAT Score', value: '4.1', valueColor: '#008000' },
            { label: 'Jibed Agents', value: '4.4', valueColor: '#008000' },
            { label: 'Un-Jibed Agents', value: '3.7', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'Overall AHT':
      return (
        <>
          {renderHeader(Clock, 'Overall AHT')}
          {renderMetrics([
            { label: 'AHT Overall', value: '12:34', valueColor: '#008000' },
            { label: 'Jibed Agents AHT', value: '11:42', valueColor: '#008000' },
            { label: 'Un-Jibed Agents AHT', value: '14:28', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'BPO AHT':
      return (
        <>
          {renderHeader(Clock, 'BPO AHT')}
          {renderMetrics([
            { label: 'BPO AHT', value: '13:15', valueColor: '#008000' },
            { label: 'Jibed Agents', value: '12:20', valueColor: '#008000' },
            { label: 'Un-Jibed Agents', value: '15:10', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'Overall Survey Participation':
      return (
        <>
          {renderHeader(BarChart3, 'Overall Survey Participation')}
          {renderMetrics([
            { label: 'Handled Overall', value: '12,450' },
            { label: 'Overall Predictions', value: '9,462' },
            { label: 'Survey Participation', value: '76%', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'BPO Survey Participation':
      return (
        <>
          {renderHeader(BarChart3, 'BPO Survey Participation')}
          {renderMetrics([
            { label: 'BPO Handled', value: '8,230' },
            { label: 'BPO Predictions', value: '6,145' },
            { label: 'BPO Participation', value: '75%', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'Overall Lowest performing RFC':
      return (
        <>
          {renderHeader(AlertTriangle, 'Overall Lowest performing RFC')}
          {renderMetrics([
            { label: 'Billing Dispute', value: '42', valueColor: '#D8282B' },
            { label: 'Service Complaint', value: '48', valueColor: '#D8282B' },
            { label: 'Technical Issue', value: '51', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'BPO Lowest performing RFC':
      return (
        <>
          {renderHeader(AlertTriangle, 'BPO Lowest performing RFC')}
          {renderMetrics([
            { label: 'Account Access', value: '65%', valueColor: '#D8282B' },
            { label: 'Cancellation Request', value: '68%', valueColor: '#D8282B' },
            { label: 'Product Defect', value: '72%', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'Overall Lowest performing teams':
      return (
        <>
          {renderHeader(Users, 'Overall Lowest performing teams')}
          {renderMetrics([
            { label: 'Team Maya Samir', value: '41', valueColor: '#D8282B' },
            { label: 'Team Omar Hassan', value: '43', valueColor: '#D8282B' },
            { label: 'Team Amina Mansour', value: '53', valueColor: '#D8282B' }
          ])}
        </>
      );

    case 'BPO Lowest performing teams':
      return (
        <>
          {renderHeader(Users, 'BPO Lowest performing teams')}
          {renderMetrics([
            { label: 'Team Maya Samir', value: '61%', valueColor: '#D8282B' },
            { label: 'Team Omar Hassan', value: '63%', valueColor: '#D8282B' },
            { label: 'Team Amina Mansour', value: '73%', valueColor: '#D8282B' }
          ])}
        </>
      );

    default:
      return (
        <div className="text-center text-xs text-gray-400 p-4">
          <div className="mb-2">📊</div>
          <div>There is no data to show in this time frame.</div>
          <div>Try changing the date range.</div>
        </div>
      );
  }
};

const WidgetBox = ({
  widget,
  onResize,
  onRemove,
}: {
  widget: Widget;
  onResize: (id: string, newWidth: number, newHeight: number) => void;
  onRemove: (id: string) => void;
}) => {
  const [isResizing, setIsResizing] = useState(false);

  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);

    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = widget.width;
    const startHeight = widget.height;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      // Calculate how many boxes we've moved
      const boxesDeltaX = Math.round(deltaX / (BOX_SIZE + GAP));
      const boxesDeltaY = Math.round(deltaY / (BOX_SIZE + GAP));

      let newWidth = Math.max(1, startWidth + boxesDeltaX);
      let newHeight = Math.max(1, startHeight + boxesDeltaY);

      // Ensure we don't exceed grid boundaries
      newWidth = Math.min(newWidth, GRID_COLS - widget.x);

      if (newWidth !== widget.width || newHeight !== widget.height) {
        onResize(widget.id, newWidth, newHeight);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const widthPx = widget.width * BOX_SIZE + (widget.width - 1) * GAP;
  const heightPx = widget.height * BOX_SIZE + (widget.height - 1) * GAP;
  const leftPx = widget.x * (BOX_SIZE + GAP);
  const topPx = widget.y * (BOX_SIZE + GAP);

  return (
    <div
      className="absolute bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl shadow-md group hover:shadow-lg transition-all border-l-4 border-l-[#0076CE]"
      style={{
        left: leftPx,
        top: topPx,
        width: widthPx,
        height: heightPx,
      }}
    >
      <div className="p-5 h-full flex flex-col">
        <div className="flex items-start justify-between mb-1">
          <div className="invisible">&nbsp;</div>
          <button
            onClick={() => onRemove(widget.id)}
            className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-600 transition-opacity shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 flex flex-col justify-center overflow-auto">
          <ReportContent reportName={widget.reportName} />
        </div>
      </div>

      {/* Resize handle - bottom right corner */}
      <div
        onMouseDown={handleResizeStart}
        className="absolute bottom-0 right-0 w-6 h-6 cursor-nwse-resize opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ touchAction: 'none' }}
      >
        <div className="absolute bottom-1 right-1 w-4 h-4">
          <svg width="16" height="16" viewBox="0 0 16 16" className="text-gray-400">
            <path
              d="M14 10l-4 4M14 6l-8 8M14 2l-12 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

const GridBackground = ({ rows }: { rows: number }) => {
  const boxes = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      boxes.push(
        <div
          key={`${row}-${col}`}
          className="absolute bg-gray-300 rounded"
          style={{
            left: col * (BOX_SIZE + GAP),
            top: row * (BOX_SIZE + GAP),
            width: BOX_SIZE,
            height: BOX_SIZE,
          }}
        />
      );
    }
  }
  return <>{boxes}</>;
};

export const DashboardDesigner = ({ onClose }: { onClose: () => void }) => {
  return (
    <DndProvider backend={HTML5Backend}>
      <DashboardDesignerContent onClose={onClose} />
    </DndProvider>
  );
};

const DashboardDesignerContent = ({ onClose }: { onClose: () => void }) => {
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [nextWidgetId, setNextWidgetId] = useState(1);

  // Find the first available position in the grid
  const findFirstAvailablePosition = (width: number, height: number): { x: number; y: number } | null => {
    // Calculate how many rows we need to check
    const maxRow = Math.max(2, ...widgets.map(w => w.y + w.height));
    
    // Check each position starting from top-left
    for (let y = 0; y <= maxRow + 2; y++) {
      for (let x = 0; x <= GRID_COLS - width; x++) {
        // Check if this position is available
        const isAvailable = !widgets.some(w => {
          // Check if there's overlap
          const overlapX = x < w.x + w.width && x + width > w.x;
          const overlapY = y < w.y + w.height && y + height > w.y;
          return overlapX && overlapY;
        });

        if (isAvailable) {
          return { x, y };
        }
      }
    }

    return null;
  };

  const handleAddReport = (report: Report) => {
    const defaultWidth = 2;
    const defaultHeight = 2;
    const position = findFirstAvailablePosition(defaultWidth, defaultHeight);

    if (position) {
      const newWidget: Widget = {
        id: `widget-${nextWidgetId}`,
        reportId: report.id,
        reportName: report.name,
        x: position.x,
        y: position.y,
        width: defaultWidth,
        height: defaultHeight,
      };

      setWidgets([...widgets, newWidget]);
      setNextWidgetId(nextWidgetId + 1);
    }
  };

  const handleResize = (id: string, newWidth: number, newHeight: number) => {
    setWidgets(widgets.map(w => (w.id === id ? { ...w, width: newWidth, height: newHeight } : w)));
  };

  const handleRemove = (id: string) => {
    setWidgets(widgets.filter(w => w.id !== id));
  };

  const handleSave = () => {
    // TODO: Implement save functionality
    console.log('Saving dashboard:', widgets);
    onClose();
  };

  // Calculate the number of rows needed for the grid background
  const gridRows = Math.max(2, ...widgets.map(w => w.y + w.height));
  const canvasHeight = gridRows * (BOX_SIZE + GAP);

  return (
    <div className="flex-1 ml-0 lg:ml-[198px] min-h-screen bg-white flex flex-col">
      {/* Top bar */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose} 
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>
          <h1 className="text-lg font-semibold text-[#333333]">Dashboard Designer</h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white bg-[#0076CE] rounded hover:bg-[#005ba1] transition-colors"
          >
            Save
          </button>
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 flex overflow-hidden">
        {/* Main canvas area - 82% to make room for narrower sidebar */}
        <div className="flex-[0_0_82%] overflow-auto bg-[#f5f8fa] p-8">
          <div
            className="relative mx-auto"
            style={{
              width: GRID_COLS * BOX_SIZE + (GRID_COLS - 1) * GAP,
              height: canvasHeight,
            }}
          >
            {/* Grid background */}
            <GridBackground rows={gridRows} />

            {/* Widgets */}
            {widgets.map(widget => (
              <WidgetBox
                key={widget.id}
                widget={widget}
                onResize={handleResize}
                onRemove={handleRemove}
              />
            ))}
          </div>
        </div>

        {/* Right Sidebar - 18% narrower to show all blocks */}
        <div className="flex-[0_0_18%] flex flex-col bg-white border-l border-gray-200">
          <div className="px-4 py-3 border-b border-gray-200">
            <h2 className="text-sm font-semibold text-[#333333]">Add reports</h2>
          </div>

          <div className="flex-1 overflow-auto p-3">
            <div className="space-y-2">
              {AVAILABLE_REPORTS.map(report => (
                <div
                  key={report.id}
                  className="p-2 border border-gray-200 rounded hover:border-[#0076CE] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs text-[#0076CE] flex-1">{report.name}</div>
                    <button
                      onClick={() => handleAddReport(report)}
                      className="px-2 py-0.5 bg-[#0076CE] text-white text-[10px] rounded hover:bg-[#005ba1] transition-colors shrink-0"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

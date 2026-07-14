import domtoimage from 'dom-to-image-more';
import jsPDF from 'jspdf';

export const downloadChartAsImage = async (
  chartContainerRef: HTMLElement,
  format: 'png' | 'jpeg',
  filename: string
) => {
  try {
    const dataUrl = await domtoimage.toPng(chartContainerRef, {
      quality: 1.0,
      bgcolor: '#ffffff',
      style: {
        transform: 'scale(2)',
        transformOrigin: 'top left',
        width: `${chartContainerRef.offsetWidth}px`,
        height: `${chartContainerRef.offsetHeight}px`
      },
      width: chartContainerRef.offsetWidth * 2,
      height: chartContainerRef.offsetHeight * 2
    });
    
    const link = document.createElement('a');
    link.download = `${filename}.${format}`;
    
    if (format === 'jpeg') {
      // Convert PNG to JPEG
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          link.href = canvas.toDataURL('image/jpeg', 1.0);
          link.click();
        }
      };
      img.src = dataUrl;
    } else {
      link.href = dataUrl;
      link.click();
    }
  } catch (error) {
    console.error('Error downloading chart:', error);
    alert('Error downloading chart. Please try again.');
  }
};

export const downloadChartAsPDF = async (
  chartContainerRef: HTMLElement,
  filename: string
) => {
  try {
    const dataUrl = await domtoimage.toPng(chartContainerRef, {
      quality: 1.0,
      bgcolor: '#ffffff',
      style: {
        transform: 'scale(2)',
        transformOrigin: 'top left',
        width: `${chartContainerRef.offsetWidth}px`,
        height: `${chartContainerRef.offsetHeight}px`
      },
      width: chartContainerRef.offsetWidth * 2,
      height: chartContainerRef.offsetHeight * 2
    });
    
    const img = new Image();
    img.onload = () => {
      const pdf = new jsPDF({
        orientation: img.width > img.height ? 'landscape' : 'portrait',
        unit: 'px',
        format: [img.width, img.height]
      });
      
      pdf.addImage(dataUrl, 'PNG', 0, 0, img.width, img.height);
      pdf.save(`${filename}.pdf`);
    };
    img.src = dataUrl;
  } catch (error) {
    console.error('Error downloading PDF:', error);
    alert('Error downloading PDF. Please try again.');
  }
};

export const downloadChartAsSVG = async (
  chartContainerRef: HTMLElement,
  filename: string
) => {
  try {
    const svgDataUrl = await domtoimage.toSvg(chartContainerRef, {
      quality: 1.0,
      bgcolor: '#ffffff'
    });
    
    const link = document.createElement('a');
    link.download = `${filename}.svg`;
    link.href = svgDataUrl;
    link.click();
  } catch (error) {
    console.error('Error downloading SVG:', error);
    alert('Error downloading SVG. Please try again.');
  }
};

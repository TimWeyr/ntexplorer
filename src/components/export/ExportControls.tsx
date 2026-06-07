'use client';

import { useAtlas } from '@/context/AtlasContext';
import { Button } from '@/components/ui/button';
import { Download, FileImage } from 'lucide-react';
import { useRef, useCallback } from 'react';

interface ExportControlsProps {
  targetRef?: React.RefObject<HTMLElement | null>;
}

export function ExportControls({ targetRef }: ExportControlsProps) {
  const { state } = useAtlas();

  const handleExportPNG = useCallback(async () => {
    try {
      // Dynamic import to avoid SSR issues
      const { toPng } = await import('html-to-image');
      const target = targetRef?.current ?? document.getElementById('atlas-export-target');
      if (!target) {
        console.warn('Export target not found');
        return;
      }
      const dataUrl = await toPng(target as HTMLElement, {
        quality: 0.95,
        backgroundColor: '#0f172a',
      });
      const link = document.createElement('a');
      link.download = `neurotransmitter-atlas-${state.activeNeurotransmitterId ?? 'dopamin'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('PNG export failed:', err);
    }
  }, [targetRef, state.activeNeurotransmitterId]);

  const handleExportPDF = useCallback(async () => {
    try {
      const { toPng } = await import('html-to-image');
      const { default: jsPDF } = await import('jspdf');

      const target = targetRef?.current ?? document.getElementById('atlas-export-target');
      if (!target) {
        console.warn('Export target not found');
        return;
      }

      const dataUrl = await toPng(target as HTMLElement, {
        quality: 0.95,
        backgroundColor: '#0f172a',
      });

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const imgProps = pdf.getImageProperties(dataUrl);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`neurotransmitter-atlas-${state.activeNeurotransmitterId ?? 'dopamin'}.pdf`);
    } catch (err) {
      console.error('PDF export failed:', err);
    }
  }, [targetRef, state.activeNeurotransmitterId]);

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={handleExportPNG}
        className="border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-slate-100 text-xs"
        aria-label="Als PNG exportieren"
        id="export-png-button"
      >
        <FileImage className="w-3.5 h-3.5 mr-1.5" />
        PNG
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={handleExportPDF}
        className="border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-slate-100 text-xs"
        aria-label="Als PDF exportieren"
        id="export-pdf-button"
      >
        <Download className="w-3.5 h-3.5 mr-1.5" />
        PDF
      </Button>
    </div>
  );
}

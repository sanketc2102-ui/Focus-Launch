/**
 * exportPdf
 *
 * Renders the summary card to a PDF using jsPDF + html2canvas.
 * Falls back to a text-based PDF if no DOM element is provided.
 */

import jsPDF from 'jspdf';

/**
 * @param {Object} answers  - { 0: string, 1: string, ... }
 * @param {Array}  steps    - STEPS array from FocusContext
 * @param {string} themeName - display name of current theme
 */
export async function exportPdf(answers, steps, themeName = '') {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });

  const PAGE_W  = doc.internal.pageSize.getWidth();
  const MARGIN  = 56;
  const CONTENT = PAGE_W - MARGIN * 2;
  let y         = MARGIN;

  // ── Header ──────────────────────────────────────────────────────────────
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(26, 23, 16);
  doc.text('Focus Launch', MARGIN, y);
  y += 28;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(140, 128, 112);
  doc.text(
    `90-second pre-session ritual  ·  ${new Date().toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    })}`,
    MARGIN,
    y
  );
  y += 10;

  // Divider
  doc.setDrawColor(200, 192, 174);
  doc.setLineWidth(0.5);
  doc.line(MARGIN, y, PAGE_W - MARGIN, y);
  y += 24;

  // ── Steps ────────────────────────────────────────────────────────────────
  steps.forEach((step, i) => {
    const answer = (answers[step.id] || '').trim() || '—';

    // Step label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(140, 128, 112);
    doc.text(step.label.toUpperCase(), MARGIN, y);
    y += 14;

    // Answer text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(26, 23, 16);
    const lines = doc.splitTextToSize(answer, CONTENT);
    doc.text(lines, MARGIN, y);
    y += lines.length * 17 + 6;

    // Why tag
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(140, 128, 112);
    const whyLines = doc.splitTextToSize(step.why, CONTENT);
    doc.text(whyLines, MARGIN, y);
    y += whyLines.length * 13 + 20;

    // Light separator between steps (not after last)
    if (i < steps.length - 1) {
      doc.setDrawColor(222, 216, 204);
      doc.setLineWidth(0.3);
      doc.line(MARGIN, y - 10, PAGE_W - MARGIN, y - 10);
    }

    // Page break guard
    if (y > doc.internal.pageSize.getHeight() - 80) {
      doc.addPage();
      y = MARGIN;
    }
  });

  // ── Footer ───────────────────────────────────────────────────────────────
  const PAGE_H = doc.internal.pageSize.getHeight();
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(180, 170, 155);
  doc.text('Focus Launch · Built on WOOP & Implementation Intentions', MARGIN, PAGE_H - 28);
  doc.text(`Theme: ${themeName}`, PAGE_W - MARGIN, PAGE_H - 28, { align: 'right' });

  doc.save('focus-launch-session.pdf');
}

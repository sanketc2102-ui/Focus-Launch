/**
 * exportDocx
 *
 * Generates a well-formatted .docx file from the completed ritual answers.
 * Uses the `docx` npm package (browser-compatible via its ESM build).
 * Follows the SKILL.md rules: explicit US-Letter page size, DXA widths,
 * no unicode bullets, ShadingType.CLEAR for table cells.
 */

import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  WidthType,
  ShadingType,
  LevelFormat,
} from 'docx';
import { saveAs } from 'file-saver';

const CELL_BORDER = { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' };
const ALL_BORDERS = {
  top: CELL_BORDER, bottom: CELL_BORDER,
  left: CELL_BORDER, right: CELL_BORDER,
};
const CONTENT_WIDTH = 9360; // US Letter - 1" margins each side (DXA)

function heading(text, level = HeadingLevel.HEADING_2) {
  return new Paragraph({
    heading: level,
    spacing: { before: 240, after: 100 },
    children: [new TextRun({ text, bold: true, size: level === HeadingLevel.HEADING_1 ? 32 : 24 })],
  });
}

function body(text, options = {}) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text, size: 22, ...options })],
  });
}

function italic(text) {
  return new Paragraph({
    spacing: { before: 0, after: 120 },
    children: [new TextRun({ text, italics: true, size: 18, color: '888888' })],
  });
}

function answerTable(value) {
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [CONTENT_WIDTH],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: ALL_BORDERS,
            width: { size: CONTENT_WIDTH, type: WidthType.DXA },
            shading: { fill: 'F8F6F1', type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 160, right: 160 },
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: value && value.trim() ? value.trim() : ' ',
                    size: 22,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function divider() {
  return new Paragraph({
    spacing: { before: 160, after: 160 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 3, color: 'DEDACE', space: 1 },
    },
    children: [],
  });
}

/**
 * @param {Object} answers   - { 0: string, 1: string, ... }
 * @param {Array}  steps     - STEPS array from FocusContext
 * @param {string} themeName - display label of active theme
 */
export async function exportDocx(answers, steps, themeName = '') {
  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const children = [
    // Title
    heading('Focus Launch', HeadingLevel.HEADING_1),
    body(`90-second pre-session ritual  ·  ${date}`, { color: '8C8070', size: 18 }),
    body(`Theme: ${themeName}`, { color: '8C8070', size: 16, italics: true }),
    new Paragraph({ spacing: { before: 40, after: 160 }, children: [] }),
    divider(),

    // Built-on blurb
    body(
      'Built on mental contrasting (Oettingen\'s WOOP) and implementation intentions (Gollwitzer) — deciding the outcome and the first action in advance makes follow-through far more likely.',
      { italics: true, size: 18, color: '5C5648' }
    ),
    new Paragraph({ spacing: { before: 0, after: 200 }, children: [] }),
  ];

  // One section per step
  steps.forEach((step, i) => {
    children.push(heading(`${i + 1}. ${step.label}`));
    children.push(body(step.question, { color: '5C5648', italics: true }));
    children.push(new Paragraph({ spacing: { before: 80, after: 80 }, children: [] }));
    children.push(answerTable(answers[step.id] || ''));
    children.push(new Paragraph({ spacing: { before: 80, after: 0 }, children: [] }));
    children.push(italic(`Why: ${step.why}`));
    if (i < steps.length - 1) children.push(divider());
  });

  // Footer note
  children.push(new Paragraph({ spacing: { before: 200 }, children: [] }));
  children.push(
    body('Now go do the first move.', { bold: true, size: 24, color: '1A1710' })
  );

  const doc = new Document({
    styles: {
      default: {
        document: { run: { font: 'Arial', size: 22 } },
      },
      paragraphStyles: [
        {
          id: 'Heading1', name: 'Heading 1',
          basedOn: 'Normal', next: 'Normal', quickFormat: true,
          run: { size: 36, bold: true, font: 'Arial', color: '1A1710' },
          paragraph: { spacing: { before: 0, after: 120 }, outlineLevel: 0 },
        },
        {
          id: 'Heading2', name: 'Heading 2',
          basedOn: 'Normal', next: 'Normal', quickFormat: true,
          run: { size: 26, bold: true, font: 'Arial', color: '1A1710' },
          paragraph: { spacing: { before: 280, after: 80 }, outlineLevel: 1 },
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 12240, height: 15840 }, // US Letter
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        children,
      },
    ],
  });

  const buffer = await Packer.toBlob(doc);
  saveAs(buffer, 'focus-launch-session.docx');
}

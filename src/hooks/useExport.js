/**
 * useExport
 *
 * Thin hook that reads ritual state from FocusContext and theme label
 * from ThemeContext, then calls the export utilities.
 * Manages a loading flag so UI can show feedback.
 */

import { useState, useCallback } from 'react';
import { useFocus } from '../contexts/FocusContext';
import { useTheme } from '../contexts/ThemeContext';
import { exportPdf } from '../utils/exportPdf';
import { exportDocx } from '../utils/exportDocx';

export function useExport() {
  const { answers, steps } = useFocus();
  const { themeId, themes } = useTheme();
  const [loading, setLoading] = useState(null); // 'pdf' | 'docx' | null

  const themeName = themes[themeId]?.label ?? themeId;

  const handlePdf = useCallback(async () => {
    setLoading('pdf');
    try {
      await exportPdf(answers, steps, themeName);
    } finally {
      setLoading(null);
    }
  }, [answers, steps, themeName]);

  const handleDocx = useCallback(async () => {
    setLoading('docx');
    try {
      await exportDocx(answers, steps, themeName);
    } finally {
      setLoading(null);
    }
  }, [answers, steps, themeName]);

  return { handlePdf, handleDocx, loading };
}

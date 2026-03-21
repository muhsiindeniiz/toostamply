import type { SignatureData } from '@/types/signature';

const addOutlookStyles = (html: string, data: SignatureData): string => {
  // Add MSO-specific styles for Outlook compatibility
  const fontFamily = data.fontFamily || 'Arial';
  return html
    .replace(/font-family:[^;"]+/g, (match) => `${match}; mso-font-family: ${fontFamily}`)
    .replace(/<table /g, '<table border="0" ')
    .replace(/<img /g, '<img border="0" ');
};

const fallbackCopy = (html: string) => {
  const el = document.createElement('div');
  el.innerHTML = html;
  el.style.position = 'fixed';
  el.style.opacity = '0';
  document.body.appendChild(el);
  const range = document.createRange();
  range.selectNodeContents(el);
  const sel = window.getSelection();
  sel?.removeAllRanges();
  sel?.addRange(range);
  document.execCommand('copy');
  document.body.removeChild(el);
};

export const copyForGmail = async (html: string): Promise<void> => {
  try {
    const blob = new Blob([html], { type: 'text/html' });
    const textBlob = new Blob([html], { type: 'text/plain' });
    const item = new ClipboardItem({
      'text/html': blob,
      'text/plain': textBlob,
    });
    await navigator.clipboard.write([item]);
  } catch {
    fallbackCopy(html);
  }
};

export const copyForOutlook = async (html: string, data: SignatureData): Promise<void> => {
  const outlookHtml = addOutlookStyles(html, data);
  try {
    const blob = new Blob([outlookHtml], { type: 'text/html' });
    const textBlob = new Blob([outlookHtml], { type: 'text/plain' });
    const item = new ClipboardItem({
      'text/html': blob,
      'text/plain': textBlob,
    });
    await navigator.clipboard.write([item]);
  } catch {
    fallbackCopy(outlookHtml);
  }
};

export const copyHtml = async (html: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(html);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = html;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
};

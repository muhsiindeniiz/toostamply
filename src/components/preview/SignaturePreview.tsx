import { renderSignature } from '@/templates/index';
import { EmailClientFrame } from './EmailClientFrame';
import { CopyButtons } from './CopyButtons';
import { InstructionsAccordion } from './InstructionsAccordion';
import type { SignatureData } from '@/types/signature';

interface SignaturePreviewProps {
  data: SignatureData;
}

export function SignaturePreview({ data }: SignaturePreviewProps) {
  const html = renderSignature(data);
  const isEmpty = !data.fullName.trim();

  return (
    <div className="space-y-6">
      <EmailClientFrame html={html} isEmpty={isEmpty} fontFamily={data.fontFamily} />

      {!isEmpty && <CopyButtons html={html} data={data} />}

      <InstructionsAccordion />
    </div>
  );
}

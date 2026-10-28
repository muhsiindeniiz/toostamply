import type { SignatureData, SocialPlatform } from '@/types/signature';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { PersonalSection } from './PersonalSection';
import { LogoSection } from './LogoSection';
import { ContactSection } from './ContactSection';
import { SocialSection } from './SocialSection';
import { DesignSection } from './DesignSection';

interface SignatureFormProps {
  data: SignatureData;
  onUpdate: (updates: Partial<SignatureData>) => void;
  onUpdateSocial: (platform: SocialPlatform, value: string) => void;
}

const SECTIONS = ['personal', 'logo', 'contact', 'social', 'design'];

export function SignatureForm({ data, onUpdate, onUpdateSocial }: SignatureFormProps) {
  return (
    <Accordion defaultValue={SECTIONS} className="w-full">
      <AccordionItem value="personal">
        <AccordionTrigger>Personal Info</AccordionTrigger>
        <AccordionContent>
          <PersonalSection data={data} onUpdate={onUpdate} />
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="logo">
        <AccordionTrigger>Logo</AccordionTrigger>
        <AccordionContent>
          <LogoSection data={data} onUpdate={onUpdate} />
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="contact">
        <AccordionTrigger>Contact Details</AccordionTrigger>
        <AccordionContent>
          <ContactSection data={data} onUpdate={onUpdate} />
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="social">
        <AccordionTrigger>Social Media</AccordionTrigger>
        <AccordionContent>
          <SocialSection data={data} onUpdateSocial={onUpdateSocial} />
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="design">
        <AccordionTrigger>Design</AccordionTrigger>
        <AccordionContent>
          <DesignSection data={data} onUpdate={onUpdate} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

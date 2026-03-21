import type { SignatureData } from '@/types/signature';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface PersonalSectionProps {
  data: SignatureData;
  onUpdate: (updates: Partial<SignatureData>) => void;
}

export function PersonalSection({ data, onUpdate }: PersonalSectionProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="fullName">
          Full Name <span className="text-destructive">*</span>
        </Label>
        <Input
          id="fullName"
          placeholder="John Doe"
          value={data.fullName}
          onChange={(e) => onUpdate({ fullName: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="jobTitle">Job Title</Label>
        <Input
          id="jobTitle"
          placeholder="Senior Developer"
          value={data.jobTitle}
          onChange={(e) => onUpdate({ jobTitle: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="company">Company</Label>
        <Input
          id="company"
          placeholder="Acme Inc."
          value={data.company}
          onChange={(e) => onUpdate({ company: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="department">Department</Label>
        <Input
          id="department"
          placeholder="Engineering"
          value={data.department}
          onChange={(e) => onUpdate({ department: e.target.value })}
        />
      </div>
    </div>
  );
}

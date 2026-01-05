import { ResumeData, ResumeSettings } from '@/types/resume';
import { ModernTemplate } from './templates/ModernTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { CreativeTemplate } from './templates/CreativeTemplate';
import { ProfessionalTemplate } from './templates/ProfessionalTemplate';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface ResumePreviewProps {
  data: ResumeData;
  settings: ResumeSettings;
  scale?: number;
}

export const ResumePreview = forwardRef<HTMLDivElement, ResumePreviewProps>(
  ({ data, settings, scale = 1 }, ref) => {
    const renderTemplate = () => {
      switch (settings.template) {
        case 'minimal':
          return <MinimalTemplate data={data} settings={settings} />;
        case 'creative':
          return <CreativeTemplate data={data} settings={settings} />;
        case 'professional':
          return <ProfessionalTemplate data={data} settings={settings} />;
        case 'classic':
          return <ClassicTemplate data={data} settings={settings} />;
        case 'modern':
        default:
          return <ModernTemplate data={data} settings={settings} />;
      }
    };

    return (
      <div
        ref={ref}
        data-resume-preview="true"
        className={cn(
          "w-[210mm] min-h-[297mm] bg-white shadow-elegant overflow-hidden",
          "origin-top-left print:shadow-none print:scale-100"
        )}
        style={{
          transform: `scale(${scale})`,
        }}
      >
        {renderTemplate()}
      </div>
    );
  }
);

ResumePreview.displayName = 'ResumePreview';

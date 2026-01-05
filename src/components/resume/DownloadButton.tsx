import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ResumeData, ResumeSettings } from '@/types/resume';
import { Download, FileText, FileType, Loader2, ChevronDown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface DownloadButtonProps {
  resumeRef: React.RefObject<HTMLDivElement>;
  data: ResumeData;
  settings: ResumeSettings;
}

export function DownloadButton({ resumeRef, data, settings }: DownloadButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  const downloadPDF = () => {
    // Determine the page title for the PDF filename logic (browser handles this usually)
    const oldTitle = document.title;
    if (data.personal.fullName) {
      document.title = `${data.personal.fullName} - Resume`;
    }

    // Trigger browser print
    window.print();

    // Restore title
    setTimeout(() => {
      document.title = oldTitle;
    }, 100);
  };

  const downloadTXT = () => {
    const { personal, experience, education, skills, projects } = data;

    let text = `${personal.fullName}\n`;
    text += `${personal.email} | ${personal.phone} | ${personal.location}\n\n`;

    if (personal.summary) {
      text += `SUMMARY\n${personal.summary}\n\n`;
    }

    if (experience.length > 0) {
      text += `EXPERIENCE\n`;
      experience.forEach(exp => {
        text += `${exp.position} at ${exp.company}\n`;
        text += `${exp.location} | ${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}\n`;
        if (exp.description) text += `${exp.description}\n`;
        text += '\n';
      });
    }

    if (education.length > 0) {
      text += `EDUCATION\n`;
      education.forEach(edu => {
        text += `${edu.degree} in ${edu.field}\n`;
        text += `${edu.institution} | ${edu.endDate}\n`;
        if (edu.gpa) text += `GPA: ${edu.gpa}\n`;
        text += '\n';
      });
    }

    if (skills.length > 0) {
      text += `SKILLS\n`;
      text += skills.map(s => s.name).filter(Boolean).join(', ') + '\n\n';
    }

    if (projects.length > 0) {
      text += `PROJECTS\n`;
      projects.forEach(proj => {
        text += `${proj.name}\n`;
        if (proj.description) text += `${proj.description}\n`;
        if (proj.technologies) text += `Technologies: ${proj.technologies}\n`;
        text += '\n';
      });
    }

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${personal.fullName || 'resume'}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: 'Downloaded!',
      description: 'Your resume has been saved as TXT.',
    });
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="gap-2" disabled={isDownloading}>
            {isDownloading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            Download
            <ChevronDown className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={downloadPDF}>
            <FileText className="w-4 h-4 mr-2" />
            PDF / Print
          </DropdownMenuItem>
          <DropdownMenuItem onClick={downloadTXT}>
            <FileType className="w-4 h-4 mr-2" />
            Plain Text (TXT)
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

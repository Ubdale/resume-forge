import { ResumeData, ResumeSettings } from '@/types/resume';
import { cn } from '@/lib/utils';
import { Mail, Phone, MapPin, Linkedin, Globe, Calendar } from 'lucide-react';

interface ModernTemplateProps {
  data: ResumeData;
  settings: ResumeSettings;
}

const accentColors: Record<ResumeSettings['accentColor'], string> = {
  teal: 'bg-resume-teal',
  blue: 'bg-resume-blue',
  purple: 'bg-resume-purple',
  orange: 'bg-resume-orange',
  green: 'bg-resume-green',
  red: 'bg-resume-red',
};

const accentTextColors: Record<ResumeSettings['accentColor'], string> = {
  teal: 'text-resume-teal',
  blue: 'text-resume-blue',
  purple: 'text-resume-purple',
  orange: 'text-resume-orange',
  green: 'text-resume-green',
  red: 'text-resume-red',
};

const formatDate = (date: string) => {
  if (!date) return '';
  const [year, month] = date.split('-');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${monthNames[parseInt(month) - 1]} ${year}`;
};

export function ModernTemplate({ data, settings }: ModernTemplateProps) {
  const { personal, experience, education, skills, projects } = data;
  const fontClass = settings.fontStyle === 'serif' ? 'font-resume-serif' : 'font-resume-sans';
  const isTwoColumn = settings.layout === 'two-column';

  return (
    <div className={cn("bg-white text-gray-800 min-h-full print:p-0", fontClass)}>
      {/* Header */}
      <header className={cn("p-6 print:p-8", accentColors[settings.accentColor])}>
        <h1 className="text-2xl font-bold text-white mb-1">
          {personal.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-white/90 text-xs">
          {personal.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3" />
              {personal.email}
            </span>
          )}
          {personal.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" />
              {personal.phone}
            </span>
          )}
          {personal.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {personal.location}
            </span>
          )}
          {personal.linkedin && (
            <span className="flex items-center gap-1">
              <Linkedin className="w-3 h-3" />
              {personal.linkedin}
            </span>
          )}
          {personal.website && (
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3" />
              {personal.website}
            </span>
          )}
        </div>
      </header>

      <div className={cn("p-6 print:p-8", isTwoColumn && "grid grid-cols-3 gap-6")}>
        {/* Main Content */}
        <div className={isTwoColumn ? "col-span-2" : ""}>
          {/* Summary */}
          {personal.summary && (
            <section className="mb-6">
              <h2 className={cn("text-sm font-bold uppercase tracking-wider mb-2 pb-1 border-b-2", accentTextColors[settings.accentColor], "border-current")}>
                Professional Summary
              </h2>
              <p className="text-sm leading-relaxed text-gray-600">{personal.summary}</p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section className="mb-6">
              <h2 className={cn("text-sm font-bold uppercase tracking-wider mb-2 pb-1 border-b-2", accentTextColors[settings.accentColor], "border-current")}>
                Work Experience
              </h2>
              <div className="space-y-3">
                {experience.map(exp => (
                  <div key={exp.id} className="p-3 bg-gray-50 rounded-lg break-inside-avoid">
                    <div className="flex justify-between items-start">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm truncate">{exp.position || 'Position'}</h3>
                        <p className={cn("text-xs truncate", accentTextColors[settings.accentColor])}>{exp.company || 'Company'}</p>
                      </div>
                      <div className="text-right text-xs text-gray-500 flex-shrink-0 ml-2">
                        <p className="truncate">{exp.location}</p>
                        <p className="flex items-center gap-1 justify-end">
                          <Calendar className="w-3 h-3" />
                          {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                        </p>
                      </div>
                    </div>
                    {exp.description && (
                      <p className="text-sm text-gray-600 mt-2 leading-relaxed">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section className="mb-6">
              <h2 className={cn("text-sm font-bold uppercase tracking-wider mb-2 pb-1 border-b-2", accentTextColors[settings.accentColor], "border-current")}>
                Projects
              </h2>
              <div className="space-y-3">
                {projects.map(proj => (
                  <div key={proj.id} className="p-3 bg-gray-50 rounded-lg break-inside-avoid">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-sm truncate">{proj.name || 'Project Name'}</h3>
                      <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                        {formatDate(proj.startDate)} - {formatDate(proj.endDate)}
                      </span>
                    </div>
                    {proj.description && (
                      <p className="text-sm text-gray-600 mt-2">{proj.description}</p>
                    )}
                    {proj.technologies && (
                      <p className={cn("text-sm mt-1", accentTextColors[settings.accentColor])}>
                        Technologies: {proj.technologies}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className={isTwoColumn ? "" : "mt-4"}>
          {/* Education */}
          {education.length > 0 && (
            <section className="mb-6">
              <h2 className={cn("text-sm font-bold uppercase tracking-wider mb-2 pb-1 border-b-2", accentTextColors[settings.accentColor], "border-current")}>
                Education
              </h2>
              <div className="space-y-3">
                {education.map(edu => (
                  <div key={edu.id} className="p-3 bg-gray-50 rounded-lg break-inside-avoid">
                    <h3 className="font-semibold text-sm truncate">{edu.degree || 'Degree'}</h3>
                    <p className={cn("text-xs truncate", accentTextColors[settings.accentColor])}>{edu.institution || 'Institution'}</p>
                    <p className="text-xs text-gray-500 truncate">{edu.field}</p>
                    <p className="text-xs text-gray-500">
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </p>
                    {edu.gpa && <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <section className="mb-6">
              <h2 className={cn("text-sm font-bold uppercase tracking-wider mb-2 pb-1 border-b-2", accentTextColors[settings.accentColor], "border-current")}>
                Skills
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.filter(skill => skill.name && skill.name.trim() !== '').map(skill => (
                  <span
                    key={skill.id}
                    className={cn(
                      "text-xs px-2 py-1 rounded",
                      accentColors[settings.accentColor],
                      "text-white"
                    )}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

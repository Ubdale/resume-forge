import { ResumeData, ResumeSettings } from '@/types/resume';
import { cn } from '@/lib/utils';
import { Mail, Phone, MapPin, Linkedin, Globe, Calendar, Briefcase, GraduationCap, FolderKanban } from 'lucide-react';

interface ProfessionalTemplateProps {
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

export function ProfessionalTemplate({ data, settings }: ProfessionalTemplateProps) {
  const { personal, experience, education, skills, projects } = data;
  const fontClass = settings.fontStyle === 'serif' ? 'font-resume-serif' : 'font-resume-sans';

  return (
    <div className={cn("bg-white text-gray-800 min-h-full p-8", fontClass)}>
      {/* Header */}
      <header className="border-b border-gray-300 pb-6 mb-6">
        <h1 className="text-2xl font-bold text-center mb-2">
          {personal.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-gray-600">
          {personal.email && (
            <span className="flex items-center gap-1 truncate max-w-48">
              <Mail className="w-3 h-3" />
              {personal.email}
            </span>
          )}
          {personal.phone && (
            <span className="flex items-center gap-1 truncate max-w-32">
              <Phone className="w-3 h-3" />
              {personal.phone}
            </span>
          )}
          {personal.location && (
            <span className="flex items-center gap-1 truncate max-w-36">
              <MapPin className="w-3 h-3" />
              {personal.location}
            </span>
          )}
          {personal.linkedin && (
            <span className="flex items-center gap-1 truncate max-w-40">
              <Linkedin className="w-3 h-3" />
              {personal.linkedin}
            </span>
          )}
          {personal.website && (
            <span className="flex items-center gap-1 truncate max-w-40">
              <Globe className="w-3 h-3" />
              {personal.website}
            </span>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2">
          {/* Summary */}
          {personal.summary && (
            <section className="mb-6">
              <h2 className={cn("text-xs font-bold uppercase tracking-wider mb-2 pb-1 border-b", accentTextColors[settings.accentColor])}>
                Professional Summary
              </h2>
              <p className="text-sm leading-relaxed text-gray-700">{personal.summary}</p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section className="mb-6">
              <h2 className={cn("text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2", accentTextColors[settings.accentColor])}>
                <Briefcase className="w-3 h-3" />
                Work Experience
              </h2>
              <div className="space-y-4">
                {experience.map(exp => (
                  <div key={exp.id} className="p-3 bg-gray-50 rounded-lg break-inside-avoid">
                    <div className="flex justify-between items-start">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm truncate">{exp.position || 'Position'}</h3>
                        <p className={cn("text-sm truncate", accentTextColors[settings.accentColor])}>{exp.company || 'Company'}</p>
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
              <h2 className={cn("text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2", accentTextColors[settings.accentColor])}>
                <FolderKanban className="w-3 h-3" />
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
                      <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
                    )}
                    {proj.technologies && (
                      <p className={cn("text-xs mt-1", accentTextColors[settings.accentColor])}>
                        Technologies: {proj.technologies}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column */}
        <div>
          {/* Education */}
          {education.length > 0 && (
            <section className="mb-6">
              <h2 className={cn("text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2", accentTextColors[settings.accentColor])}>
                <GraduationCap className="w-3 h-3" />
                Education
              </h2>
              <div className="space-y-3">
                {education.map(edu => (
                  <div key={edu.id} className="p-3 bg-gray-50 rounded-lg break-inside-avoid">
                    <h3 className="font-semibold text-sm truncate">{edu.degree || 'Degree'}</h3>
                    <p className={cn("text-sm truncate", accentTextColors[settings.accentColor])}>{edu.institution || 'Institution'}</p>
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
              <h2 className={cn("text-xs font-bold uppercase tracking-wider mb-3", accentTextColors[settings.accentColor])}>
                Skills
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.filter(skill => skill.name && skill.name.trim() !== '').map(skill => (
                  <span
                    key={skill.id}
                    className={cn(
                      "text-xs px-2 py-1 rounded-full border truncate max-w-[120px]",
                      accentColors[settings.accentColor],
                      "border-current text-current"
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
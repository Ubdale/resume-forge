import { ResumeData, ResumeSettings } from '@/types/resume';
import { cn } from '@/lib/utils';
import { Mail, Phone, MapPin, Linkedin, Globe, Briefcase, GraduationCap, Zap, FolderKanban } from 'lucide-react';

interface CreativeTemplateProps {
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

const skillLevelWidth: Record<string, string> = {
  beginner: 'w-1/4',
  intermediate: 'w-2/4',
  advanced: 'w-3/4',
  expert: 'w-full',
};

export function CreativeTemplate({ data, settings }: CreativeTemplateProps) {
  const { personal, experience, education, skills, projects } = data;
  const fontClass = settings.fontStyle === 'serif' ? 'font-resume-serif' : 'font-resume-sans';

  return (
    <div className={cn("bg-white text-gray-800 min-h-full grid grid-cols-3", fontClass)}>
      {/* Sidebar */}
      <aside className={cn("p-6", accentColors[settings.accentColor], "text-white")}>
        {/* Profile */}
        <div className="mb-6">
          <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold mb-3 mx-auto">
            {personal.fullName ? personal.fullName.split(' ').map(n => n[0]).join('').slice(0, 2) : 'YN'}
          </div>
          <h1 className="text-xl font-bold text-center">{personal.fullName || 'Your Name'}</h1>
        </div>

        {/* Contact */}
        <div className="mb-6 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider opacity-70 mb-2 text-center">Contact</h2>
          {personal.email && (
            <p className="flex items-center gap-2 text-sm truncate">
              <Mail className="w-4 h-4" />
              {personal.email}
            </p>
          )}
          {personal.phone && (
            <p className="flex items-center gap-2 text-sm truncate">
              <Phone className="w-4 h-4" />
              {personal.phone}
            </p>
          )}
          {personal.location && (
            <p className="flex items-center gap-2 text-sm truncate">
              <MapPin className="w-4 h-4" />
              {personal.location}
            </p>
          )}
          {personal.linkedin && (
            <p className="flex items-center gap-2 text-sm truncate">
              <Linkedin className="w-4 h-4" />
              {personal.linkedin}
            </p>
          )}
          {personal.website && (
            <p className="flex items-center gap-2 text-sm truncate">
              <Globe className="w-4 h-4" />
              {personal.website}
            </p>
          )}
        </div>

        {/* Skills */}
        {skills.filter(skill => skill.name && skill.name.trim() !== '').length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider opacity-70 mb-3 flex items-center gap-2 justify-center">
              <Zap className="w-4 h-4" />
              Skills
            </h2>
            <div className="space-y-3">
              {skills.filter(skill => skill.name && skill.name.trim() !== '').map(skill => (
                <div key={skill.id}>
                  <p className="text-sm mb-1 truncate">{skill.name}</p>
                  <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                    <div className={cn("h-full bg-white rounded-full", skillLevelWidth[skill.level])} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider opacity-70 mb-3 flex items-center gap-2 justify-center">
              <GraduationCap className="w-4 h-4" />
              Education
            </h2>
            <div className="space-y-3">
              {education.map(edu => (
                <div key={edu.id} className="p-2 bg-white/10 rounded-lg break-inside-avoid">
                  <h3 className="font-semibold text-sm truncate">{edu.degree}</h3>
                  <p className="text-sm opacity-90 truncate">{edu.institution}</p>
                  <p className="text-xs opacity-70">{formatDate(edu.endDate)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="col-span-2 p-6">
        {/* Summary */}
        {personal.summary && (
          <section className="mb-6">
            <h2 className={cn("text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2", accentTextColors[settings.accentColor])}>
              <Zap className="w-4 h-4" />
              Summary
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {personal.summary}
            </p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className={cn("text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2", accentTextColors[settings.accentColor])}>
              <Briefcase className="w-4 h-4" />
              Work Experience
            </h2>
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id} className="p-4 bg-gray-50 rounded-lg break-inside-avoid">
                  <div className="flex justify-between items-start mb-2">
                    <div className="min-w-0">
                      <h3 className="font-bold text-base truncate">{exp.position}</h3>
                      <p className={cn("text-sm truncate", accentTextColors[settings.accentColor])}>{exp.company}</p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-2">
                      <p className="text-sm text-gray-600 truncate">{exp.location}</p>
                      <p className="text-sm text-gray-500">
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </p>
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <h2 className={cn("text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2", accentTextColors[settings.accentColor])}>
              <FolderKanban className="w-4 h-4" />
              Projects
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {projects.map(proj => (
                <div key={proj.id} className="p-4 bg-gray-50 rounded-lg break-inside-avoid">
                  <h3 className="font-semibold text-base mb-2 truncate">{proj.name}</h3>
                  {proj.description && (
                    <p className="text-sm text-gray-600 mb-2">{proj.description}</p>
                  )}
                  {proj.technologies && (
                    <div className="flex flex-wrap gap-1">
                      {proj.technologies.split(',').map((tech, i) => (
                        <span key={i} className={cn("text-xs px-2 py-1 rounded", accentColors[settings.accentColor], "text-white")}>
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

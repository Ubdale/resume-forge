import { ResumeData, ResumeSettings } from '@/types/resume';
import { cn } from '@/lib/utils';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface MinimalTemplateProps {
  data: ResumeData;
  settings: ResumeSettings;
}

const formatDate = (date: string) => {
  if (!date) return '';
  const [year, month] = date.split('-');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${monthNames[parseInt(month) - 1]} ${year}`;
};

export function MinimalTemplate({ data, settings }: MinimalTemplateProps) {
  const { personal, experience, education, skills, projects } = data;
  const fontClass = settings.fontStyle === 'serif' ? 'font-resume-serif' : 'font-resume-sans';

  return (
    <div className={cn("bg-white text-gray-800 min-h-full p-8", fontClass)}>
      {/* Header */}
      <header className="text-center mb-8 pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {personal.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-600">
          {personal.email && (
            <span className="flex items-center gap-1 truncate max-w-48">
              <Mail className="w-4 h-4" />
              {personal.email}
            </span>
          )}
          {personal.phone && (
            <span className="flex items-center gap-1 truncate max-w-32">
              <Phone className="w-4 h-4" />
              {personal.phone}
            </span>
          )}
          {personal.location && (
            <span className="flex items-center gap-1 truncate max-w-36">
              <MapPin className="w-4 h-4" />
              {personal.location}
            </span>
          )}
          {personal.linkedin && (
            <span className="flex items-center gap-1 truncate max-w-40">
              <Linkedin className="w-4 h-4" />
              {personal.linkedin}
            </span>
          )}
          {personal.website && (
            <span className="flex items-center gap-1 truncate max-w-40">
              <Globe className="w-4 h-4" />
              {personal.website}
            </span>
          )}
        </div>
      </header>

      {/* Summary */}
      {personal.summary && (
        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 text-center">
            Professional Summary
          </h2>
          <p className="text-sm text-gray-600 text-center leading-relaxed max-w-xl mx-auto">
            {personal.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 text-center">
            Experience
          </h2>
          <div className="space-y-6">
            {experience.map(exp => (
              <div key={exp.id} className="p-4 border border-gray-200 rounded-lg break-inside-avoid">
                <div className="flex justify-between items-start mb-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-base text-gray-900 truncate">{exp.position || 'Position'}</h3>
                    <p className="text-sm text-gray-600 truncate">{exp.company} • {exp.location}</p>
                  </div>
                  <span className="text-sm text-gray-500 flex-shrink-0 ml-2">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.description && (
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
            Education
          </h2>
          <div className="space-y-3">
            {education.map(edu => (
              <div key={edu.id} className="border-l-2 border-gray-200 pl-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-sm text-gray-900">{edu.degree} in {edu.field}</h3>
                    <p className="text-xs text-gray-600">{edu.institution}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {formatDate(edu.endDate)}
                  </span>
                </div>
                {edu.gpa && <p className="text-xs text-gray-500 mt-1">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 text-center">
            Skills
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {skills.filter(skill => skill.name && skill.name.trim() !== '').map(s => (
              <span key={s.id} className="text-sm px-3 py-1 bg-gray-100 rounded-full truncate max-w-[120px]">
                {s.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 text-center">
            Projects
          </h2>
          <div className="space-y-4">
            {projects.map(proj => (
              <div key={proj.id} className="p-4 border border-gray-200 rounded-lg break-inside-avoid">
                <h3 className="font-semibold text-base text-gray-900 mb-2 truncate">{proj.name}</h3>
                {proj.description && (
                  <p className="text-sm text-gray-600 mb-2">{proj.description}</p>
                )}
                {proj.technologies && (
                  <p className="text-sm text-gray-500">{proj.technologies}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import { User, Briefcase, GraduationCap, Wrench, FolderKanban } from 'lucide-react';

export const formSteps = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
] as const;

export type FormStepId = typeof formSteps[number]['id'];

export interface Project {
  name: string;
  path: string;
  hasAios: boolean;
  hasClaudeMd: boolean;
  lastOpened?: string;
  storiesCount?: number;
}


export interface WorkflowConfig {
  cfoEmail: string;
  itEmail: string;
  hrEmail: string;
  sheetName: string;
  scriptUrl: string;
  companyName: string;
}

export interface DeptMapping {
  department: string;
  buhName: string;
  buhEmail: string;
}

export enum AppTab {
  Portal = 'portal',
  Dashboard = 'dashboard',
  Workflow = 'workflow',
  Generator = 'generator',
  Setup = 'setup',
  Guide = 'guide'
}

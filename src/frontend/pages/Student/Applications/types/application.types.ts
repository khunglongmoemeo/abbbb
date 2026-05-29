export interface University {
  id: number;
  name: string;
}

export interface Major {
  id: number;
  name: string;
}

export interface Combination {
  id: number;
  code: string;
}

export interface ApplicationItem {
  id?: number;

  universityId: number;
  majorId: number;
  combinationId: number;

  priorityOrder: number;

  universityName?: string;
  majorName?: string;
  combinationCode?: string;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  type: 'Vollzeit' | 'Teilzeit' | 'Praktikum';
}

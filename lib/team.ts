/** Edit only this file when real team names, roles and portraits are ready. */
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: string;
};

/** These are visible placeholders — no real team members are claimed. */
export const teamMembers: TeamMember[] = [
  { id: '01', name: 'Team Member 01', role: 'Position / Role', image: '/team/member-01.svg' },
  { id: '02', name: 'Team Member 02', role: 'Position / Role', image: '/team/member-02.svg' },
  { id: '03', name: 'Team Member 03', role: 'Position / Role', image: '/team/member-03.svg' },
  { id: '04', name: 'Team Member 04', role: 'Position / Role', image: '/team/member-04.svg' },
  { id: '05', name: 'Team Member 05', role: 'Position / Role', image: '/team/member-05.svg' },
  { id: '06', name: 'Team Member 06', role: 'Position / Role', image: '/team/member-06.svg' },
];

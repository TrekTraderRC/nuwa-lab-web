/** Edit only this file when real team names, roles and portraits are ready. */
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: string;
};

/** These are visible placeholders — no real team members are claimed. */
export const teamMembers: TeamMember[] = [
  { id: '01', name: 'Team Member 01', role: 'Position / Role', image: '/team/01-owl.webp' },
  { id: '02', name: 'Team Member 02', role: 'Position / Role', image: '/team/02-brown-bear.webp' },
  { id: '03', name: 'Team Member 03', role: 'Position / Role', image: '/team/03-lion.webp' },
  { id: '04', name: 'Team Member 04', role: 'Position / Role', image: '/team/04-panda.webp' },
  { id: '05', name: 'Team Member 05', role: 'Position / Role', image: '/team/05-cheetah.webp' },
  { id: '06', name: 'Team Member 06', role: 'Position / Role', image: '/team/06-reindeer.webp' },
  { id: '07', name: 'Team Member 07', role: 'Position / Role', image: '/team/07-marten.webp'}
];

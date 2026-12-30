import type { Metadata } from 'next';
import { Reveal } from '@/components/reveal';
import { TeamCard } from '@/components/team-card';
import { teamMembers } from '@/lib/team';

export const metadata: Metadata = {
  title: 'Meet Our Team',
  description: 'Meet the people behind the research, engineering and venture development at NUWA Lab.',
};

export default function TeamPage() {
  return (
    <>
      <section className="team-page-intro">
        <div className="container team-page-heading">
          <span className="eyebrow">The People Behind NUWA Lab</span>
          <h1>Meet <span className="accent-text">Our Team.</span></h1>
          <p>Bringing research, engineering and commercial thinking together.</p>
        </div>
      </section>
      <section className="team-page-members" aria-label="Team members">
        <div className="container">
          <div className="team-members-grid">
            {teamMembers.map((member, index) => (
              <Reveal key={member.id} delay={Math.min(index, 5) * 0.06}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

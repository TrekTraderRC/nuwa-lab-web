import Image from 'next/image';
import type { TeamMember } from '@/lib/team';

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="team-member-card">
      <div className="team-member-portrait">
        <Image
          src={member.image}
          alt={`Portrait placeholder for ${member.name}`}
          width={440}
          height={440}
          unoptimized
          sizes="(max-width: 640px) 86vw, (max-width: 960px) 43vw, 28vw"
          className="team-member-image"
        />
      </div>
      <div className="team-member-details">
        <h2>{member.name}</h2>
        <p>{member.role}</p>
      </div>
    </article>
  );
}

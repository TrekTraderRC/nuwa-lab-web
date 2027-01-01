import Image from 'next/image';
import type { TeamMember } from '@/lib/team';

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="team-member-card">

      {/* Rounded avatar shell */}
      <div className="team-member-portrait team-avatar-shell">
        <Image
          src={member.image}
          alt={`${member.name} — team avatar`}
          width={800}
          height={800}
          sizes="(max-width: 620px) 90vw, (max-width: 960px) 45vw, 30vw"
          className="team-member-image"
        />
      </div>

      {/* Member information */}
      <div className="team-member-details">
        <h2>{member.name}</h2>
        <p>{member.role}</p>
      </div>

    </article>
  );
}

import React from 'react';
import RoleCardList from './RoleCardList';

/**
 * Dedicated Leadership & Volunteer Experience section showcasing campus design leadership roles.
 */
export default function LeadershipVolunteer({ data }) {
  const leadership = data?.leadershipExperience || [];

  if (leadership.length === 0) return null;

  return (
    <section id="leadership">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">06 / leadership &amp; volunteer</div>
            <h2>Leadership &amp;<br />Volunteer Experience.</h2>
          </div>
          <p>
            Campus design leadership, peer mentorship design systems, and UX community initiatives at Humber Polytechnic.
          </p>
        </div>

        <div className="reveal">
          <RoleCardList items={leadership} badgeLabel="Design Leadership" />
        </div>
      </div>
    </section>
  );
}

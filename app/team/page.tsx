import { fetchTeamList } from "@/lib/teamApi";
import { teamMembers as staticTeamMembers, isLegacyTeamData } from "@/data/teamData";
import TeamPageClient from "./TeamPageClient";

/**
 * Team page: data is loaded on the server (same pattern as home hero + services).
 * fetchTeamList() runs at request time with next: { revalidate: 60 } (ISR).
 * Fallback to static team data when API returns empty.
 */
export default async function TeamPage() {
  const team = await fetchTeamList();
  const initialTeam =
    team.length > 0 && !isLegacyTeamData(team) ? team : staticTeamMembers;
  return <TeamPageClient initialTeam={initialTeam} />;
}

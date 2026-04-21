"use server";

import { fetchFormationsList, mapApiFormationToFormationDetail, fetchServiceBySlug } from "@/lib/servicesApi";
import { formationDetails } from "@/data/companyFormationData";

export async function fetchFormationsWithDetailsAction() {
  const apiList = await fetchFormationsList();
  if (!apiList || apiList.length === 0) {
    return Object.values(formationDetails);
  }
  
  // Fetch full details for each formation
  const formations = await Promise.all(
    apiList.map(async (f) => {
      const detail = await fetchServiceBySlug(f.slug);
      if (!detail) return null;
      return mapApiFormationToFormationDetail(detail);
    })
  );
  
  return formations.filter((f) => f !== null);
}

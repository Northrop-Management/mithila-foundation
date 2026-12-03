import { programmes } from "@/src/data/programmes";

export const programmeFrameworkStats = {
  programmeAreas: programmes.length,
  objectives: programmes.reduce(
    (total, programme) => total + programme.objectives.length,
    0,
  ),
  proposedActivities: programmes.reduce(
    (total, programme) => total + programme.proposedActivities.length,
    0,
  ),
};

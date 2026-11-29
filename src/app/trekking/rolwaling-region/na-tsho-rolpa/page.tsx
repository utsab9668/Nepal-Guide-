import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { naTshoRolpa } from "@/lib/rolwaling-treks";

export const metadata = {
  title: "Na & Tsho Rolpa Trek | Nepal Treks",
  description: "Na & Tsho Rolpa Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...naTshoRolpa} />;
}


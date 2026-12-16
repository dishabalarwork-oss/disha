import CampaignDesign from "@/components/CampaignDesign";
import ProjectCloseButton from "@/components/ProjectCloseButton";
import { campaignFontVars } from "./fonts";

export const metadata = {
  title: "Campaign Design - Disha Balar",
  description: "Meghalaya, Where Adventure grows: a destination identity and campaign by Disha Balar.",
};

export default function CampaignDesignPage() {
  return (
    <div className={campaignFontVars}>
      <ProjectCloseButton />
      <CampaignDesign />
    </div>
  );
}

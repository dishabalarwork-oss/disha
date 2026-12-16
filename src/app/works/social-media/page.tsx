import SocialDashboard from "@/components/SocialDashboard";
import ProjectCloseButton from "@/components/ProjectCloseButton";

export const metadata = {
  title: "Social Media - Disha Balar",
  description: "Social media content, reels and design by Disha Balar.",
};

export default function SocialMediaPage() {
  return (
    <>
      <ProjectCloseButton />
      <SocialDashboard />
    </>
  );
}

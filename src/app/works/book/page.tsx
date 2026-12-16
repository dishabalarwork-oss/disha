import Wirewood from "@/components/Wirewood";
import ProjectNavigation from "@/components/ProjectNavigation";
import ProjectCloseButton from "@/components/ProjectCloseButton";

export const metadata = {
  title: "Book Project - Disha Balar",
  description: "A publication design project by Disha Balar.",
};

export default function BookProjectPage() {
  return (
    <>
      <ProjectCloseButton />
      <Wirewood />
      <ProjectNavigation 
        nextProject={{ title: "CAMPAIGN DESIGN", route: "/works/campaign-design" }}
      />
    </>
  );
}

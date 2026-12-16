import StylingBook from "@/components/StylingBook";
import ProjectCloseButton from "@/components/ProjectCloseButton";
import { stylingFontVars } from "./fonts";

export const metadata = {
  title: "Styling - Disha Balar",
  description: "Styling and creative direction by Disha Balar: concept boards, process and final editorial images.",
};

export default function StylingPage() {
  return (
    <div className={stylingFontVars}>
      <ProjectCloseButton />
      <StylingBook />
    </div>
  );
}

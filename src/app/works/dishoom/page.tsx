import DishoomShowcase from "@/components/DishoomShowcase";
import ProjectCloseButton from "@/components/ProjectCloseButton";
import { dishoomFontVars } from "./fonts";

export const metadata = {
  title: "Dishoom, from page to plate - Disha Balar",
  description: "A cookbook rebuilt as an interactive publication: walk the city, sit in the café, order and cook. By Disha Balar and Punarva Rajpurohit.",
};

export default function DishoomPage() {
  return (
    <div className={dishoomFontVars}>
      <ProjectCloseButton />
      <DishoomShowcase />
    </div>
  );
}

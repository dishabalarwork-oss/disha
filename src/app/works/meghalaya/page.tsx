import { permanentRedirect } from "next/navigation";

// The Meghalaya project now lives under Campaign Design
export default function MeghalayaRedirect() {
  permanentRedirect("/works/campaign-design");
}

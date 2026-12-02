import { permanentRedirect } from "next/navigation";

export default function PrivacyRedirectPage() {
  permanentRedirect("/kebijakan-privasi");
}

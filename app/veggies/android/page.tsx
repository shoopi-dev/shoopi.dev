import { veggies, veggiesDoc } from "@/data/veggies";
import { AndroidWaitlist, waitlistMetadata } from "@/components/waitlist";

export const metadata = waitlistMetadata(veggies);

export default function VeggiesAndroidPage() {
  return <AndroidWaitlist app={veggies} links={veggiesDoc.links} />;
}

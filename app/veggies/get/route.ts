import { veggies } from "@/data/veggies";
import { storeRedirect } from "@/lib/store-link";

/**
 * veggies.shoopi.dev/get: the one link for posts, bios and QR codes (lib/store-link.ts). An iPhone lands on the App
 * Store; until Google Play opens the game to everyone, an Android phone lands on its waitlist (/android).
 */
export function GET(request: Request) {
  return storeRedirect(request, veggies.store, veggies.url);
}

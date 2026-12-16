import { getMenuItems, getSiteRegulars, getSocialGroup } from "@/lib/data";
import { contact } from "@/config/site";
import NavbarClient from "./NavbarClient";
import MobileStickyMenu from "./MobileStickyMenu";

export default async function Navbar() {
  const menuItems = await getMenuItems(1);
  const siteRegulars = await getSiteRegulars();
  const social = await getSocialGroup(1);
  const logoUrl = siteRegulars?.logo_upload || "";

  // The CMS fields can hold comma-separated lists; the top bar shows the first of each.
  const first = (v?: string) => v?.split(",")[0].trim();
  const phone = first(siteRegulars?.contact_info) || contact.phone;
  const email = first(siteRegulars?.email_address) || contact.email;

  return (
    <NavbarClient menu={menuItems} logoUrl={logoUrl} phone={phone} email={email} social={social?.items}>
      <MobileStickyMenu />
    </NavbarClient>
  );
}

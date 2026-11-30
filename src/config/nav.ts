/**
 * Site navigation, shared by the Navbar and Footer so links stay in sync with
 * the routes in App.tsx. `to` may carry a query (e.g. ?enquiry=wholesale opens
 * that form on the Contact page) or a #hash (scrolled to by ScrollToTop).
 */
export interface NavItem {
  label: string;
  to: string;
}

export const MAIN_NAV: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Coffee", to: "/shop" },
  { label: "Our Story", to: "/story" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_NAV: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Coffee Collection", to: "/shop" },
  { label: "Our Story", to: "/story" },
  { label: "Journal", to: "/journal" },
  { label: "Wholesale & Custom Roasting", to: "/contact?enquiry=wholesale" },
  { label: "Green Beans", to: "/contact?enquiry=green" },
  { label: "Contact", to: "/contact" },
];

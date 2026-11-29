export type NavItem = { id: string; label: string };

/** Primary navigation, in page order. Work comes first. */
export const navItems: NavItem[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const sectionHref = (id: string) => `/#${id}`;

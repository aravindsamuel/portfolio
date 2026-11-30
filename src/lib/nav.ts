export type NavItem = { id: string; label: string; href: string; page?: boolean };

/** Primary navigation, in page order. Projects is its own page. */
export const navItems: NavItem[] = [
  { id: "about", label: "About", href: "/#about" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/projects", page: true },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const sectionHref = (id: string) => `/#${id}`;

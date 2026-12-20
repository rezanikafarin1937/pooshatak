export type NavigationItem = {
  id: string;
  title: string;
  href: string;
};

export type NavigationGroup = {
  id: string;
  title: string;
  href: string;
  children?: NavigationItem[];
};
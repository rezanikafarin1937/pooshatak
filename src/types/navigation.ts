
export type NavigationItem = {
  id: string;
  title: string;
  href: string;
  children?: NavigationItem[];
};

export type NavigationGroup = NavigationItem[];
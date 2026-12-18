
import type { NavigationGroup } from "@/types/navigation";

export const navigationItems: NavigationGroup[] = [
  {
    id: "women",
    title: "زنانه",
    href: "/category/women",
    children: [
      { id: "women-clothing", title: "لباس زنانه", href: "/category/women/clothing" },
      { id: "women-shoes", title: "کفش زنانه", href: "/category/women/shoes" },
      { id: "women-bags", title: "کیف زنانه", href: "/category/women/bags" },
      { id: "women-accessories", title: "اکسسوری زنانه", href: "/category/women/accessories" },
    ],
  },
  {
    id: "men",
    title: "مردانه",
    href: "/category/men",
    children: [
      { id: "men-clothing", title: "لباس مردانه", href: "/category/men/clothing" },
      { id: "men-shoes", title: "کفش مردانه", href: "/category/men/shoes" },
      { id: "men-bags", title: "کیف مردانه", href: "/category/men/bags" },
      { id: "men-accessories", title: "اکسسوری مردانه", href: "/category/men/accessories" },
    ],
  },
  {
    id: "kids",
    title: "بچگانه",
    href: "/category/kids",
    children: [
      { id: "boys", title: "پسرانه", href: "/category/kids/boys" },
      { id: "girls", title: "دخترانه", href: "/category/kids/girls" },
      { id: "kids-shoes", title: "کفش بچگانه", href: "/category/kids/shoes" },
    ],
  },
  {
    id: "shoes",
    title: "کفش",
    href: "/category/shoes",
  },
  {
    id: "bags",
    title: "کیف",
    href: "/category/bags",
  },
  {
    id: "accessories",
    title: "اکسسوری",
    href: "/category/accessories",
    children: [
      { id: "watches", title: "ساعت", href: "/category/accessories/watches" },
      { id: "scarves", title: "شال و روسری", href: "/category/accessories/scarves" },
      { id: "belts", title: "کمربند", href: "/category/accessories/belts" },
      { id: "sunglasses", title: "عینک آفتابی", href: "/category/accessories/sunglasses" },
      { id: "perfumes", title: "عطر و ادکلن", href: "/category/accessories/perfumes" },
    ],
  },
  {
    id: "traditional",
    title: "لباس‌های محلی",
    href: "/category/traditional",
  },
];

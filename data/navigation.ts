import { NavItem, TrustBadge } from '@/types'

export const mainNavigation: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'All Products', href: '/products' },
      { label: 'Laptops', href: '/products?category=laptop' },
      { label: 'Desktops', href: '/products?category=desktop' },
      { label: 'Monitors', href: '/products?category=monitor' },
      { label: 'Storage (SSD/HDD)', href: '/products?category=ssd' },
      { label: 'Graphics Cards', href: '/products?category=gpu' },
      { label: 'Networking', href: '/products?category=networking-switch' },
      { label: 'Pre-Owned Products', href: '/pre-owned' },
    ],
  },
  { label: 'Pre-Owned', href: '/pre-owned' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'All Services', href: '/services' },
      { label: 'Laptop Service', href: '/services/laptop-service-upgrade' },
      { label: 'Desktop Service', href: '/services/desktop-service-upgrade' },
      { label: 'Custom PC Build', href: '/custom-pc-build' },
      { label: 'CCTV & Security', href: '/cctv-networking' },
      { label: 'Networking', href: '/services/networking-solution' },
      { label: 'Software Development', href: '/software-solutions' },
      { label: 'Book a Service', href: '/service-booking' },
    ],
  },
  { label: 'Custom PC', href: '/custom-pc-build' },
  { label: 'CCTV & Network', href: '/cctv-networking' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const footerNavigation = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/about#careers' },
  ],
  products: [
    { label: 'New Products', href: '/products' },
    { label: 'Pre-Owned Products', href: '/pre-owned' },
    { label: 'Laptops', href: '/products?category=laptop' },
    { label: 'Desktops', href: '/products?category=desktop' },
    { label: 'CCTV & Security', href: '/products?category=ip-camera' },
  ],
  services: [
    { label: 'All Services', href: '/services' },
    { label: 'Custom PC Build', href: '/custom-pc-build' },
    { label: 'Software Solutions', href: '/software-solutions' },
    { label: 'CCTV & Networking', href: '/cctv-networking' },
    { label: 'Book a Service', href: '/service-booking' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Warranty Policy', href: '/about#warranty' },
    { label: 'Return Policy', href: '/about#returns' },
  ],
}

export const adminNavigation: NavItem[] = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: 'LayoutDashboard' },
  { label: 'Products', href: '/admin/dashboard', icon: 'Package' },
  { label: 'Categories', href: '/admin/dashboard', icon: 'FolderTree' },
  { label: 'Services', href: '/admin/dashboard', icon: 'Wrench' },
  { label: 'Orders', href: '/admin/dashboard', icon: 'ShoppingCart' },
  { label: 'Bookings', href: '/admin/dashboard', icon: 'CalendarCheck' },
  { label: 'Blog', href: '/admin/dashboard', icon: 'FileText' },
  { label: 'Settings', href: '/admin/dashboard', icon: 'Settings' },
]

export const trustBadges: TrustBadge[] = [
  { id: 'tb-1', icon: 'ShieldCheck', title: 'Genuine Products', description: 'Authorized & original products' },
  { id: 'tb-2', icon: 'CheckCircle', title: 'Tested Pre-Owned', description: 'Expert-tested & certified' },
  { id: 'tb-3', icon: 'Award', title: 'Warranty Available', description: 'Warranty on all products' },
  { id: 'tb-4', icon: 'Users', title: 'Expert Technicians', description: 'Certified IT professionals' },
  { id: 'tb-5', icon: 'Truck', title: 'Bangladesh Delivery', description: 'Nationwide shipping' },
  { id: 'tb-6', icon: 'Building2', title: 'Business IT Solution', description: 'End-to-end IT services' },
]

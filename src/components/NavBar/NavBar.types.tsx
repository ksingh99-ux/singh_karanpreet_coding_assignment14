export interface NavLinkItem {
  to: string;
  label: string;
}

export interface NavBarProps {
  brand?: string;
  links?: NavLinkItem[];
}

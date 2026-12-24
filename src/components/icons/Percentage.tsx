import { Icon, type IconProps } from "./Icon";

export const PercentageIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="5" cy="5" r="2.25" />
    <circle cx="13" cy="13" r="2.25" />
    <line x1="4.75" y1="15.25" x2="13.25" y2="2.75" />
  </Icon>
);

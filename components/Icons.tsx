import type { SVGProps } from "react";

import arrowBackFilled from "@/assets/icons/icon-arrow-back--filled.svg";
import badgePercentFilled from "@/assets/icons/icon-badge-percent--filled.svg";
import bankFilled from "@/assets/icons/icon-bank--filled.svg";
import briefcaseFilled from "@/assets/icons/icon-briefcase--filled.svg";
import calendarFilled from "@/assets/icons/icon-calendar--filled.svg";
import chartBarFilled from "@/assets/icons/icon-chart-bar--filled.svg";
import chevronRightFilled from "@/assets/icons/icon-chevron-right--filled.svg";
import chevronLeftFilled from "@/assets/icons/icon-chevron-left--filled.svg";
import chevronDownFilled from "@/assets/icons/icon-chevron-down--filled.svg";
import clipboardFilled from "@/assets/icons/icon-clipboard--filled.svg";
import coinsFilled from "@/assets/icons/icon-coins--filled.svg";
import dropdown from "@/assets/icons/icon-dropdown.svg";
import filterResults from "@/assets/icons/icon-filter-results--filled.svg";
import galaxyFilled from "@/assets/icons/icon-galaxy--filled.svg";
import handshakeFilled from "@/assets/icons/icon-handshake--filled.svg";
import homeFilled from "@/assets/icons/icon-home--filled.svg";
import loanDashboard from "@/assets/icons/icon-loan--dashboard-users-page.svg";
import moneyDashboard from "@/assets/icons/icon-money--dashboard-users-page.svg";
import moneyHandFilled from "@/assets/icons/icon-money-hand---filled.svg";
import moneybagFilled from "@/assets/icons/icon-moneybag---filled.svg";
import notificationBell from "@/assets/icons/icon-notification-bell.svg";
import optionMore from "@/assets/icons/icon-options--filled.svg";
import optionDeleteUser from "@/assets/icons/icon-option-delete-user--filled.svg";
import optionEyeView from "@/assets/icons/icon-option-eyeview--filled.svg";
import optionUserCheck from "@/assets/icons/icon-option-user-check--filled.svg";
import piggyBankFilled from "@/assets/icons/icon-piggy-bank--filled.svg";
import scrollFilled from "@/assets/icons/icon-scroll--filled.svg";
import searchSolid from "@/assets/icons/icon-search--solid.svg";
import starSolid from "@/assets/icons/icon-star--solid.svg";
import starOutline from "@/assets/icons/icon-star--outline.svg";
import transactionFilled from "@/assets/icons/icon-transaction--filled.svg";
import twoUsersDashboard from "@/assets/icons/icon-two-users--dashboard-users-page.svg";
import userCheckFilled from "@/assets/icons/icon-user-check--filled.svg";
import userCogFilled from "@/assets/icons/icon-user-cog--filled.svg";
import userFriendsFilled from "@/assets/icons/icon-user-friends--filled.svg";
import userTimesFilled from "@/assets/icons/icon-user-times--filled.svg";
import userProfileFilled from "@/assets/icons/icon-user-profile--filled.svg";
import usersDashboard from "@/assets/icons/icon-users--dashboard-users-page.svg";
import usersFilled from "@/assets/icons/icon-users--filled.svg";
import slidersFilled from "@/assets/icons/icons-sliders--filled.svg";
import lendsqrLogo from "@/assets/icons/lendsqr-logo.svg";
import pabloAuthIllustration from "@/assets/illustrations/pablo-auth-illustration.svg";

export const Icons = {
  ArrowBack: arrowBackFilled,
  BadgePercent: badgePercentFilled,
  Bank: bankFilled,
  Briefcase: briefcaseFilled,
  Calendar: calendarFilled,
  ChartBar: chartBarFilled,
  ChevronRight: chevronRightFilled,
  ChevronLeft: chevronLeftFilled,
  ChevronDown: chevronDownFilled,
  Clipboard: clipboardFilled,
  Coins: coinsFilled,
  Dropdown: dropdown,
  FilterResults: filterResults,
  Galaxy: galaxyFilled,
  Handshake: handshakeFilled,
  Home: homeFilled,
  LoanDashboard: loanDashboard,
  MoneyDashboard: moneyDashboard,
  MoneyHand: moneyHandFilled,
  Moneybag: moneybagFilled,
  NotificationBell: notificationBell,
  OptionMore: optionMore,
  OptionDeleteUser: optionDeleteUser,
  OptionEyeView: optionEyeView,
  OptionUserCheck: optionUserCheck,
  PiggyBank: piggyBankFilled,
  Scroll: scrollFilled,
  Search: searchSolid,
  StarSolid: starSolid,
  StarOutline: starOutline,
  Transaction: transactionFilled,
  TwoUsersDashboard: twoUsersDashboard,
  UserCheck: userCheckFilled,
  UserProfile: userProfileFilled,
  UserCog: userCogFilled,
  UserFriends: userFriendsFilled,
  UserTimes: userTimesFilled,
  UsersDashboard: usersDashboard,
  Users: usersFilled,
  Sliders: slidersFilled,
  Logo: lendsqrLogo,
  AuthIllustration: pabloAuthIllustration,
};

type IconName = keyof typeof Icons;

interface IconProps extends SVGProps<HTMLImageElement> {
  name: IconName;
  className?: string;
  alt?: string;
}

export function Icon({ name, className, alt, ...props }: IconProps) {
  const iconAsset = Icons[name] as any;
  const iconSrc = typeof iconAsset === 'string' ? iconAsset : iconAsset?.src;

  return (
    <img src={iconSrc} alt={alt || name} className={className} {...props} />
  );
}

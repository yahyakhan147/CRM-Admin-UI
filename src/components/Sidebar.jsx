import { NavLink, useLocation } from "react-router-dom";
import {
  BookOpen,
  BarChart3,
  CalendarCheck,
  ChevronDown,
  ClipboardList,
  ContactRound,
  GraduationCap,
  LogOut,
  Presentation,
  Building2,
  Package,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import ParticipantsAdmin from "../pages/ParticipantsAdmin";

function DashboardIcon(props) {
  const { size = 24, ...rest } = props;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
      <path d="M4 13H10C10.55 13 11 12.55 11 12V4C11 3.45 10.55 3 10 3H4C3.45 3 3 3.45 3 4V12C3 12.55 3.45 13 4 13ZM4 21H10C10.55 21 11 20.55 11 20V16C11 15.45 10.55 15 10 15H4C3.45 15 3 15.45 3 16V20C3 20.55 3.45 21 4 21ZM14 21H20C20.55 21 21 20.55 21 20V12C21 11.45 20.55 11 20 11H14C13.45 11 13 11.45 13 12V20C13 20.55 13.45 21 14 21ZM13 4V8C13 8.55 13.45 9 14 9H20C20.55 9 21 8.55 21 8V4C21 3.45 20.55 3 20 3H14C13.45 3 13 3.45 13 4Z" fill="currentColor"/>
    </svg>
  );
}

function CustomerIcon(props) {
  const { size = 24, ...rest } = props;
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M17 11C19.0871 11 20.9253 12.0656 22.0002 13.6825L21.9993 17H14L13.999 18.952L14.0215 20H2V19C2 15.6863 4.68629 13 8 13C9.37834 13 10.6509 13.4657 11.6662 14.2518C12.662 12.3204 14.6768 11 17 11ZM8 15C6.26204 15 4.78296 16.1084 4.23109 17.6569L4.16936 17.8447L4.126 18H11.873L11.8362 17.8625C11.3827 16.3295 10.0355 15.1846 8.4051 15.0203L8.19987 15.0049L8 15ZM17 13C15.6048 13 14.3764 13.7144 13.6606 14.7973L13.535 15H20.464L20.3707 14.845C19.6927 13.7872 18.5304 13.0708 17.2007 13.005L17 13ZM8 4C10.2091 4 12 5.79086 12 8C12 10.2091 10.2091 12 8 12C5.79086 12 4 10.2091 4 8C4 5.79086 5.79086 4 8 4ZM17 4C18.6569 4 20 5.34315 20 7C20 8.65685 18.6569 10 17 10C15.3431 10 14 8.65685 14 7C14 5.34315 15.3431 4 17 4ZM8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10C9.10457 10 10 9.10457 10 8C10 6.89543 9.10457 6 8 6ZM17 6C16.7239 6 16 6 16 6C16 6 16 6.72386 16 7C16 7.27614 16 8 16 8C16 8 16.7239 8 17 8C17.2761 8 18 8 18 8C18 8 18 7.27614 18 7C18 6.86441 18 6 18 6C18 6 17.1356 6 17 6Z" fill="currentColor"/>
</svg>
  );
}
function CertificateIcon(props) {
  const { size = 26, ...rest } = props;
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13 3.25L15.4917 4.65833L18.3084 4.44167L19.5 7.04167L21.8834 8.55833L21.2334 11.375L21.8834 14.1917L19.5 15.7083L18.3084 18.3083L15.4917 18.0917L13 19.5L10.5084 18.0917L7.6917 18.3083L6.50003 15.7083L4.1167 14.1917L4.7667 11.375L4.1167 8.55833L6.50003 7.04167L7.6917 4.44167L10.5084 4.65833L13 3.25Z" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" />
<path d="M9.75 19.4999V22.7499L13 20.7999L16.25 22.7499V19.4999M10.2917 11.3749L12.1333 13.2166L15.925 9.20825" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>
  );
}
function FundingIcon(props) {
  const { size = 26, ...rest } = props;
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.66683 10.0833H18.3335M3.66683 10.0833C2.65431 10.0833 1.8335 9.26244 1.8335 8.24992V7.33325C1.8335 6.32073 2.65431 5.49992 3.66683 5.49992H18.3335C19.346 5.49992 20.1668 6.32073 20.1668 7.33325V8.24992C20.1668 9.26244 19.346 10.0833 18.3335 10.0833M3.66683 10.0833L3.66683 18.3333C3.66683 19.3458 4.48764 20.1666 5.50016 20.1666H16.5002C17.5127 20.1666 18.3335 19.3458 18.3335 18.3333V10.0833M11.0002 5.49992H14.6668C15.6794 5.49992 16.5002 4.67911 16.5002 3.66659C16.5002 2.65406 15.6794 1.83325 14.6668 1.83325C12.6418 1.83325 11.0002 3.47487 11.0002 5.49992ZM11.0002 5.49992H7.3335C6.32097 5.49992 5.50016 4.67911 5.50016 3.66659C5.50016 2.65406 6.32097 1.83325 7.3335 1.83325C9.35854 1.83325 11.0002 3.47487 11.0002 5.49992ZM11.0002 5.49992V20.1666" stroke-width="1.5" stroke-linecap="round" stroke="currentColor"/>
</svg>
  );
}

function TargetIcon(props) {
  const { size = 18, ...rest } = props;
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_336_25)">
<path d="M12 9C14.21 9 16 7.21 16 5C16 2.79 14.21 1 12 1C9.79 1 8 2.79 8 5C8 7.21 9.79 9 12 9ZM12 3C13.1 3 14 3.9 14 5C14 6.1 13.1 7 12 7C10.9 7 10 6.1 10 5C10 3.9 10.9 3 12 3ZM12 11.55C9.64 9.35 6.48 8 3 8V19C6.48 19 9.64 20.35 12 22.55C14.36 20.36 17.52 19 21 19V8C17.52 8 14.36 9.35 12 11.55ZM19 17.13C16.47 17.47 14.07 18.43 12 19.95C9.94 18.43 7.53 17.46 5 17.12V10.17C7.1 10.55 9.05 11.52 10.64 13L12 14.28L13.36 13.01C14.95 11.53 16.9 10.56 19 10.18V17.13Z" fill="currentColor"/>
</g>
<defs>
<clipPath id="clip0_336_25">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>
</svg>
  );
}

function UsersIcon(props) {
  const { size = 18, ...rest } = props;
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M12.393 3.08026C12.6263 3.17944 12.8122 3.36304 12.9126 3.59335L14.9554 8.27719L20.098 8.74815C20.6445 8.79819 21.0464 9.27618 20.9957 9.81576C20.9722 10.0654 20.8529 10.2968 20.6621 10.4623L16.782 13.828L17.9175 18.8029C18.0382 19.3316 17.702 19.8567 17.1666 19.9758C16.9189 20.031 16.6591 19.9904 16.4408 19.8623L12 17.2586L7.55917 19.8623C7.08728 20.139 6.4776 19.9856 6.19741 19.5196C6.06775 19.304 6.02662 19.0476 6.08245 18.8029L7.21798 13.828L3.33788 10.4623C2.92558 10.1046 2.88497 9.48469 3.24717 9.07757C3.41477 8.88918 3.64907 8.77131 3.90194 8.74815L9.04454 8.27719L11.0873 3.59335C11.3044 3.09565 11.889 2.86593 12.393 3.08026ZM13.5968 10.1236L12 6.46162L10.4031 10.1236L6.38164 10.4914L9.41619 13.1228L8.52801 17.0114L12 14.9764L15.4709 17.0114L14.5838 13.1228L17.6173 10.4914L13.5968 10.1236Z" fill="currentColor"/>
</svg>

  );
}
function ContactBoxIcon(props) {
  const { size = 18, ...rest } = props;
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="12" cy="17" r="1" transform="rotate(-180 12 17)" fill="currentColor"/>
<path d="M12 14L12 7M5.33248 4.71069L10.3708 2.36419C11.4134 1.8786 12.6036 1.8786 13.6462 2.36419L18.6646 4.70139C20.1321 5.38485 21.0953 6.92095 20.9925 8.60032C20.5981 15.0419 18.8406 17.9539 14.0899 21.3322C12.8361 22.2238 11.1823 22.2216 9.92759 21.3315C5.1914 17.9715 3.36871 15.1001 3.00617 8.57773C2.91343 6.90939 3.87515 5.38942 5.33248 4.71069Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}

function CalendarIcon(props) {
  const { size = 18, ...rest } = props;
  return (
    <svg width="24" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_36_298)">
<path d="M20 3H19V1H17V3H7V1H5V3H4C2.9 3 2 3.9 2 5V21C2 22.1 2.9 23 4 23H20C21.1 23 22 22.1 22 21V5C22 3.9 21.1 3 20 3ZM20 21H4V10H20V21ZM20 8H4V5H20V8Z" fill="currentColor"/>
</g>
<defs>
<clipPath id="clip0_36_298">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>
</svg>
  );
}
function ChatIcon(props) {
  const { size = 24, ...rest } = props;
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.2L4 17.2V4H20V16ZM17 11H15V9H17V11ZM13 11H11V9H13V11ZM9 11H7V9H9" fill="currentColor"/>
</svg>
  );
}
function DutyRosterIcon(props) {
  const { size = 24, ...rest } = props;
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11 5.54895V18.6106M4.58337 7.56678C5.74367 7.74648 7.038 8.04522 8.25004 8.51392M4.58337 11.2334C5.16957 11.3242 5.78998 11.4454 6.41671 11.6035M3.66151 2.76036C5.69502 2.99015 8.42708 3.60832 10.3738 4.97244C10.7479 5.23461 11.2521 5.23461 11.6263 4.97244C13.573 3.60832 16.3051 2.99015 18.3386 2.76036C19.345 2.64664 20.1667 3.48705 20.1667 4.52395V14.85C20.1667 15.8869 19.345 16.7276 18.3386 16.8413C16.3051 17.0711 13.573 17.6893 11.6263 19.0534C11.2521 19.3156 10.7479 19.3156 10.3738 19.0534C8.42708 17.6893 5.69502 17.0711 3.66151 16.8413C2.6551 16.7276 1.83337 15.8869 1.83337 14.85V4.52395C1.83337 3.48705 2.6551 2.64664 3.66151 2.76036Z" stroke-width="1.5" stroke-linecap="round" stroke="currentColor"/>
</svg>
  );
}
function ClassIcon(props) {
  const { size = 24, ...rest } = props;
  return (
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.75 18.75H2.75C2.21957 18.75 1.71086 18.5393 1.33579 18.1642C0.960714 17.7891 0.75 17.2804 0.75 16.75V4.75C0.75 4.21957 0.960714 3.71086 1.33579 3.33579C1.71086 2.96071 2.21957 2.75 2.75 2.75H14.75C15.2804 2.75 15.7891 2.96071 16.1642 3.33579C16.5393 3.71086 16.75 4.21957 16.75 4.75V9.25" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M12.75 0.75V4.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M4.75 0.75V4.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M0.75 8.75H16.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M13.75 14.75C13.75 15.2804 13.9607 15.7891 14.3358 16.1642C14.7109 16.5393 15.2196 16.75 15.75 16.75C16.2804 16.75 16.7891 16.5393 17.1642 16.1642C17.5393 15.7891 17.75 15.2804 17.75 14.75C17.75 14.2196 17.5393 13.7109 17.1642 13.3358C16.7891 12.9607 16.2804 12.75 15.75 12.75C15.2196 12.75 14.7109 12.9607 14.3358 13.3358C13.9607 13.7109 13.75 14.2196 13.75 14.75Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M18.75 19.75C18.75 19.2196 18.5393 18.7109 18.1642 18.3358C17.7891 17.9607 17.2804 17.75 16.75 17.75H14.75C14.2196 17.75 13.7109 17.9607 13.3358 18.3358C12.9607 18.7109 12.75 19.2196 12.75 19.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}
function TeacherReportsIcon(props) {
  const { size = 24, ...rest } = props;
  return (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.75 14.75C10.75 15.8109 11.1714 16.8283 11.9216 17.5784C12.6717 18.3286 13.6891 18.75 14.75 18.75C15.8109 18.75 16.8283 18.3286 17.5784 17.5784C18.3286 16.8283 18.75 15.8109 18.75 14.75C18.75 13.6891 18.3286 12.6717 17.5784 11.9216C16.8283 11.1714 15.8109 10.75 14.75 10.75C13.6891 10.75 12.6717 11.1714 11.9216 11.9216C11.1714 12.6717 10.75 13.6891 10.75 14.75Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M14.75 10.75V14.75H18.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M9.75 0.75V4.75C9.75 5.01522 9.85536 5.26957 10.0429 5.45711C10.2304 5.64464 10.4848 5.75 10.75 5.75H14.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M9.25 18.75H2.75C2.21957 18.75 1.71086 18.5393 1.33579 18.1642C0.960714 17.7891 0.75 17.2804 0.75 16.75V2.75C0.75 2.21957 0.960714 1.71086 1.33579 1.33579C1.71086 0.960714 2.21957 0.75 2.75 0.75H9.75L14.75 5.75V7.75M14.75 10.75V14.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}
function CoursesIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 1.75024C0.75 1.48503 0.855357 1.23067 1.04289 1.04314C1.23043 0.855601 1.48478 0.750244 1.75 0.750244H3.75C4.01522 0.750244 4.26957 0.855601 4.45711 1.04314C4.64464 1.23067 4.75 1.48503 4.75 1.75024V15.7502C4.75 16.0155 4.64464 16.2698 4.45711 16.4574C4.26957 16.6449 4.01522 16.7502 3.75 16.7502H1.75C1.48478 16.7502 1.23043 16.6449 1.04289 16.4574C0.855357 16.2698 0.75 16.0155 0.75 15.7502V1.75024Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M4.75 1.75024C4.75 1.48503 4.85536 1.23067 5.04289 1.04314C5.23043 0.855601 5.48478 0.750244 5.75 0.750244H7.75C8.01522 0.750244 8.26957 0.855601 8.45711 1.04314C8.64464 1.23067 8.75 1.48503 8.75 1.75024V15.7502C8.75 16.0155 8.64464 16.2698 8.45711 16.4574C8.26957 16.6449 8.01522 16.7502 7.75 16.7502H5.75C5.48478 16.7502 5.23043 16.6449 5.04289 16.4574C4.85536 16.2698 4.75 16.0155 4.75 15.7502V1.75024Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M0.75 4.75024H4.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M4.75 12.7502H8.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M9.55295 1.31029L11.737 0.780287C12.299 0.645287 12.87 0.970287 13.019 1.51229L16.714 14.9303C16.7791 15.1759 16.7503 15.4371 16.633 15.6626C16.5157 15.888 16.3185 16.0616 16.08 16.1493L15.947 16.1903L13.763 16.7203C13.201 16.8553 12.63 16.5303 12.481 15.9883L8.78595 2.57029C8.72077 2.32464 8.74964 2.0635 8.86691 1.83802C8.98418 1.61254 9.1814 1.43896 9.41995 1.35129L9.55295 1.31029Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M9.75 5.75024L13.75 4.75024" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M11.75 12.7503L15.673 11.7703" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}
function AttendanceRegisterIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.75 2.75H2.75C2.21957 2.75 1.71086 2.96071 1.33579 3.33579C0.960714 3.71086 0.75 4.21957 0.75 4.75V16.75C0.75 17.2804 0.960714 17.7891 1.33579 18.1642C1.71086 18.5393 2.21957 18.75 2.75 18.75H12.75C13.2804 18.75 13.7891 18.5393 14.1642 18.1642C14.5393 17.7891 14.75 17.2804 14.75 16.75V4.75C14.75 4.21957 14.5393 3.71086 14.1642 3.33579C13.7891 2.96071 13.2804 2.75 12.75 2.75H10.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M4.75 2.75C4.75 2.21957 4.96071 1.71086 5.33579 1.33579C5.71086 0.960714 6.21957 0.75 6.75 0.75H8.75C9.28043 0.75 9.78914 0.960714 10.1642 1.33579C10.5393 1.71086 10.75 2.21957 10.75 2.75C10.75 3.28043 10.5393 3.78914 10.1642 4.16421C9.78914 4.53929 9.28043 4.75 8.75 4.75H6.75C6.21957 4.75 5.71086 4.53929 5.33579 4.16421C4.96071 3.78914 4.75 3.28043 4.75 2.75Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M4.75 11.75H4.76" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M4.75 14.75H4.76" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M7.75 13.75L8.75 14.75L11.75 11.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}

function MeetingReportIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 0.75H18.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M1.75 0.75V10.75C1.75 11.2804 1.96071 11.7891 2.33579 12.1642C2.71086 12.5393 3.21957 12.75 3.75 12.75H15.75C16.2804 12.75 16.7891 12.5393 17.1642 12.1642C17.5393 11.7891 17.75 11.2804 17.75 10.75V0.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M9.75 12.75V16.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M6.75 16.75H12.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M5.75 8.75L8.75 5.75L10.75 7.75L13.75 4.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}
function ExamsIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 18.25V3.25C0.75 2.58696 1.01339 1.95107 1.48223 1.48223C1.95107 1.01339 2.58696 0.75 3.25 0.75H15.75C16.0152 0.75 16.2696 0.855357 16.4571 1.04289C16.6446 1.23043 16.75 1.48478 16.75 1.75V15.75M0.75 18.25C0.75 18.913 1.01339 19.5489 1.48223 20.0178C1.95107 20.4866 2.58696 20.75 3.25 20.75H15.75C16.0152 20.75 16.2696 20.6446 16.4571 20.4571C16.6446 20.2696 16.75 20.0152 16.75 19.75V15.75M0.75 18.25C0.75 17.587 1.01339 16.9511 1.48223 16.4822C1.95107 16.0134 2.58696 15.75 3.25 15.75H16.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M5.75 8.25L7.75 10.25L11.75 6.25" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}
function HomeWorksIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.4 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V12.6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M2 6H6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M2 10H6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M2 14H6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M2 18H6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M21.378 5.62615C21.7763 5.22779 22.0001 4.68751 22.0001 4.12415C22.0001 3.56079 21.7763 3.0205 21.378 2.62215C20.9796 2.22379 20.4393 2 19.876 2C19.3126 2 18.7723 2.22379 18.374 2.62215L13.364 7.63415C13.1262 7.87177 12.9522 8.16548 12.858 8.48815L12.021 11.3581C11.9959 11.4442 11.9944 11.5354 12.0166 11.6222C12.0389 11.7091 12.084 11.7883 12.1474 11.8517C12.2108 11.9151 12.2901 11.9603 12.3769 11.9825C12.4637 12.0048 12.5549 12.0032 12.641 11.9781L15.511 11.1411C15.8336 11.0469 16.1274 10.8729 16.365 10.6351L21.378 5.62615Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}
function TicketsIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="22" height="16" viewBox="0 0 22 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 4.75C1.54565 4.75 2.30871 5.06607 2.87132 5.62868C3.43393 6.19129 3.75 6.95435 3.75 7.75C3.75 8.54565 3.43393 9.30871 2.87132 9.87132C2.30871 10.4339 1.54565 10.75 0.75 10.75V12.75C0.75 13.2804 0.960714 13.7891 1.33579 14.1642C1.71086 14.5393 2.21957 14.75 2.75 14.75H18.75C19.2804 14.75 19.7891 14.5393 20.1642 14.1642C20.5393 13.7891 20.75 13.2804 20.75 12.75V10.75C19.9544 10.75 19.1913 10.4339 18.6287 9.87132C18.0661 9.30871 17.75 8.54565 17.75 7.75C17.75 6.95435 18.0661 6.19129 18.6287 5.62868C19.1913 5.06607 19.9544 4.75 20.75 4.75V2.75C20.75 2.21957 20.5393 1.71086 20.1642 1.33579C19.7891 0.960714 19.2804 0.75 18.75 0.75H2.75C2.21957 0.75 1.71086 0.960714 1.33579 1.33579C0.960714 1.71086 0.75 2.21957 0.75 2.75V4.75Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M7.75 4.75H7.76" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M13.75 4.75L7.75 10.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M13.75 10.75H13.76" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}
function QuestionsIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.9426 1.25H12.0574C14.3658 1.24999 16.1748 1.24998 17.5863 1.43975C19.031 1.63399 20.1711 2.03933 21.0659 2.93414C21.9607 3.82895 22.366 4.96897 22.5603 6.41371C22.75 7.82519 22.75 9.63423 22.75 11.9426V12.0574C22.75 14.3658 22.75 16.1748 22.5603 17.5863C22.366 19.031 21.9607 20.1711 21.0659 21.0659C20.1711 21.9607 19.031 22.366 17.5863 22.5603C16.1748 22.75 14.3658 22.75 12.0574 22.75H11.9426C9.63423 22.75 7.82519 22.75 6.41371 22.5603C4.96897 22.366 3.82895 21.9607 2.93414 21.0659C2.03933 20.1711 1.63399 19.031 1.43975 17.5863C1.24998 16.1748 1.24999 14.3658 1.25 12.0574V11.9426C1.24999 9.63423 1.24998 7.82519 1.43975 6.41371C1.63399 4.96897 2.03933 3.82895 2.93414 2.93414C3.82895 2.03933 4.96897 1.63399 6.41371 1.43975C7.82519 1.24998 9.63423 1.24999 11.9426 1.25ZM6.61358 2.92637C5.33517 3.09825 4.56445 3.42514 3.9948 3.9948C3.42514 4.56445 3.09825 5.33517 2.92637 6.61358C2.75159 7.91356 2.75 9.62177 2.75 12C2.75 14.3782 2.75159 16.0864 2.92637 17.3864C3.09825 18.6648 3.42514 19.4355 3.9948 20.0052C4.56445 20.5749 5.33517 20.9018 6.61358 21.0736C7.91356 21.2484 9.62177 21.25 12 21.25C14.3782 21.25 16.0864 21.2484 17.3864 21.0736C18.6648 20.9018 19.4355 20.5749 20.0052 20.0052C20.5749 19.4355 20.9018 18.6648 21.0736 17.3864C21.2484 16.0864 21.25 14.3782 21.25 12C21.25 9.62177 21.2484 7.91356 21.0736 6.61358C20.9018 5.33517 20.5749 4.56445 20.0052 3.9948C19.4355 3.42514 18.6648 3.09825 17.3864 2.92637C16.0864 2.75159 14.3782 2.75 12 2.75C9.62177 2.75 7.91356 2.75159 6.61358 2.92637ZM10.5172 6.4569C10.8172 6.74256 10.8288 7.21729 10.5431 7.51724L7.68596 10.5172C7.5444 10.6659 7.34812 10.75 7.14286 10.75C6.9376 10.75 6.74131 10.6659 6.59975 10.5172L5.4569 9.31724C5.17123 9.01729 5.18281 8.54256 5.48276 8.2569C5.78271 7.97123 6.25744 7.98281 6.5431 8.28276L7.14286 8.9125L9.4569 6.48276C9.74256 6.18281 10.2173 6.17123 10.5172 6.4569ZM12.25 9C12.25 8.58579 12.5858 8.25 13 8.25H18C18.4142 8.25 18.75 8.58579 18.75 9C18.75 9.41421 18.4142 9.75 18 9.75H13C12.5858 9.75 12.25 9.41421 12.25 9ZM10.5172 13.4569C10.8172 13.7426 10.8288 14.2173 10.5431 14.5172L7.68596 17.5172C7.5444 17.6659 7.34812 17.75 7.14286 17.75C6.9376 17.75 6.74131 17.6659 6.59975 17.5172L5.4569 16.3172C5.17123 16.0173 5.18281 15.5426 5.48276 15.2569C5.78271 14.9712 6.25744 14.9828 6.5431 15.2828L7.14286 15.9125L9.4569 13.4828C9.74256 13.1828 10.2173 13.1712 10.5172 13.4569ZM12.25 16C12.25 15.5858 12.5858 15.25 13 15.25H18C18.4142 15.25 18.75 15.5858 18.75 16C18.75 16.4142 18.4142 16.75 18 16.75H13C12.5858 16.75 12.25 16.4142 12.25 16Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>
</svg>


  );
}
function ComplaintsIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="12" cy="17" r="1" fill="currentColor"/>
<path d="M12 14L12 7M5.33248 4.71069L10.3708 2.36419C11.4134 1.8786 12.6036 1.8786 13.6462 2.36419L18.6646 4.70139C20.1321 5.38485 21.0953 6.92095 20.9925 8.60032C20.5981 15.0419 18.8406 17.9539 14.0899 21.3322C12.8361 22.2238 11.1823 22.2216 9.92759 21.3315C5.1914 17.9715 3.36871 15.1001 3.00617 8.57773C2.91343 6.90939 3.87515 5.38942 5.33248 4.71069Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}
function ClassRoomIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.75 18.75H2.75C2.21957 18.75 1.71086 18.5393 1.33579 18.1642C0.960714 17.7891 0.75 17.2804 0.75 16.75V4.75C0.75 4.21957 0.960714 3.71086 1.33579 3.33579C1.71086 2.96071 2.21957 2.75 2.75 2.75H14.75C15.2804 2.75 15.7891 2.96071 16.1642 3.33579C16.5393 3.71086 16.75 4.21957 16.75 4.75V9.25" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M12.75 0.75V4.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M4.75 0.75V4.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M0.75 8.75H16.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M13.75 14.75C13.75 15.2804 13.9607 15.7891 14.3358 16.1642C14.7109 16.5393 15.2196 16.75 15.75 16.75C16.2804 16.75 16.7891 16.5393 17.1642 16.1642C17.5393 15.7891 17.75 15.2804 17.75 14.75C17.75 14.2196 17.5393 13.7109 17.1642 13.3358C16.7891 12.9607 16.2804 12.75 15.75 12.75C15.2196 12.75 14.7109 12.9607 14.3358 13.3358C13.9607 13.7109 13.75 14.2196 13.75 14.75Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M18.75 19.75C18.75 19.2196 18.5393 18.7109 18.1642 18.3358C17.7891 17.9607 17.2804 17.75 16.75 17.75H14.75C14.2196 17.75 13.7109 17.9607 13.3358 18.3358C12.9607 18.7109 12.75 19.2196 12.75 19.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>


  );
}
function ParticipantsAdminIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 8C11.21 8 13 6.21 13 4C13 1.79 11.21 0 9 0C6.79 0 5 1.79 5 4C5 6.21 6.79 8 9 8ZM9 2C10.1 2 11 2.9 11 4C11 5.1 10.1 6 9 6C7.9 6 7 5.1 7 4C7 2.9 7.9 2 9 2ZM9 10.55C6.64 8.35 3.48 7 0 7V18C3.48 18 6.64 19.35 9 21.55C11.36 19.36 14.52 18 18 18V7C14.52 7 11.36 8.35 9 10.55ZM16 16.13C13.47 16.47 11.07 17.43 9 18.95C6.94 17.43 4.53 16.46 2 16.12V9.17C4.1 9.55 6.05 10.52 7.64 12L9 13.28L10.36 12.01C11.95 10.53 13.9 9.56 16 9.18V16.13Z" fill="currentColor"/>
</svg>



  );
}
function AttendanceAdminIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.75 2.75H2.75C2.21957 2.75 1.71086 2.96071 1.33579 3.33579C0.960714 3.71086 0.75 4.21957 0.75 4.75V16.75C0.75 17.2804 0.960714 17.7891 1.33579 18.1642C1.71086 18.5393 2.21957 18.75 2.75 18.75H12.75C13.2804 18.75 13.7891 18.5393 14.1642 18.1642C14.5393 17.7891 14.75 17.2804 14.75 16.75V4.75C14.75 4.21957 14.5393 3.71086 14.1642 3.33579C13.7891 2.96071 13.2804 2.75 12.75 2.75H10.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M4.75 2.75C4.75 2.21957 4.96071 1.71086 5.33579 1.33579C5.71086 0.960714 6.21957 0.75 6.75 0.75H8.75C9.28043 0.75 9.78914 0.960714 10.1642 1.33579C10.5393 1.71086 10.75 2.21957 10.75 2.75C10.75 3.28043 10.5393 3.78914 10.1642 4.16421C9.78914 4.53929 9.28043 4.75 8.75 4.75H6.75C6.21957 4.75 5.71086 4.53929 5.33579 4.16421C4.96071 3.78914 4.75 3.28043 4.75 2.75Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M4.75 11.75H4.76" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M4.75 14.75H4.76" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M7.75 13.75L8.75 14.75L11.75 11.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>

  );
}
function FundingAgenciesIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 18H4C3.46957 18 2.96086 17.7893 2.58579 17.4142C2.21071 17.0391 2 16.5304 2 16V8C2 7.46957 2.21071 6.96086 2.58579 6.58579C2.96086 6.21071 3.46957 6 4 6H20C20.5304 6 21.0391 6.21071 21.4142 6.58579C21.7893 6.96086 22 7.46957 22 8V13" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M18 12H18.01" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M19 22V16" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M22 19L19 16L16 19" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M6 12H6.01" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
<path d="M14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12Z" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>
  );
}
function CoursesAdminIcon(props) {
  const { size = 24, ...rest } = props;
  return (
<svg width="24" height="21" viewBox="0 0 24 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M21.0154 7.85127L19.0154 9.01797V14.8692C19.0154 15.5805 18.6376 16.2384 18.0231 16.5968L12.0231 20.0968C11.4004 20.46 10.6304 20.46 10.0076 20.0968L4.00763 16.5968C3.39319 16.2384 3.01537 15.5805 3.01537 14.8692V9.01797L0.496131 7.54837C-0.165376 7.1625 -0.165377 6.20669 0.496131 5.82081L10.0076 0.272437C10.6304 -0.0908125 11.4004 -0.0908125 12.0231 0.272437L22.5193 6.39519C22.8265 6.5744 23.0154 6.9033 23.0154 7.25896V12.6846C23.0154 13.2369 22.5677 13.6846 22.0154 13.6846C21.4631 13.6846 21.0154 13.2369 21.0154 12.6846V7.85127ZM5.01537 10.1846V14.8692L11.0154 18.3692L17.0154 14.8692V10.1846L12.0231 13.0968C11.4004 13.46 10.6304 13.46 10.0076 13.0968L5.01537 10.1846ZM19.0461 6.68459L11.0154 2L2.98464 6.68459L11.0154 11.3692L19.0461 6.68459Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>
</svg>

  );
}

const defaultLinks = [
  { to: "/admin-dashboard", label: "Dashboard", icon: DashboardIcon, end: true },
  { to: "/classroom", label: "Class Room", icon: ClassRoomIcon, end: true },
  { to: "/participants-admin", label: "Participants", icon: ParticipantsAdminIcon, end: true },
  { to: "/attendance-admin", label: "Attendance", icon: AttendanceAdminIcon, end: true },
  { to: "/funding-agencies", label: "Funding Agencies", icon: FundingAgenciesIcon, end: true },
  { to: "/courses-admin", label: "Courses", icon: CoursesAdminIcon, end: true },
  { to: "/administration", label: "Administration", icon: DashboardIcon, end: true },
  { to: "/", label: "Dashboard", icon: DashboardIcon, end: true },
  { to: "/student-dashboard", label: "Student Dashboard", icon: DashboardIcon, end: true },
  { to: "/teacher-dashboard", label: "Teacher Dashboard", icon: DashboardIcon, end: true },
  { to: "/duty-roster", label: "My Duty Roster", icon: DutyRosterIcon},
  { to: "/class", label: "Class", icon: ClassIcon},
  { to: "/teacher-reports", label: "Teacher Reports", icon: TeacherReportsIcon},
  { to: "/courses", label: "Courses", icon: CoursesIcon},
  { to: "/attendance-register", label: "Attendance Register", icon: AttendanceRegisterIcon},
  { to: "/exams", label: "Exams", icon: ExamsIcon},
  { to: "/homeworks", label: "HomeWorks", icon: HomeWorksIcon},
  { to: "/questions", label: "Questions", icon: QuestionsIcon},
  { to: "/generate-exam", label: "Generate Exam", icon: QuestionsIcon},
  { to: "/tickets", label: "Tickets", icon: TicketsIcon},
  { to: "/complaints", label: "Complaints", icon: ComplaintsIcon},
  { to: "/meeting-report", label: "Student Report", icon: MeetingReportIcon},
  { to: "/Certificates", label: "Certificates", icon: CertificateIcon},
  { to: "/Funding", label: "Funding", icon: FundingIcon},
  { to: "/New Customer", label: "New Customer", icon: CustomerIcon },
  { to: "/Participants", label: "Participants", icon: TargetIcon },
  { to: "/Enrollments", label: "Enrollments", icon: UsersIcon },
  { to: "/calendar", label: "Calendar", icon: CalendarIcon },
  { to: "/chat", label: "Chat", icon: ChatIcon },
  { to: "/ContactBox", label: "Contact Box", icon: ContactBoxIcon },
];

export default function Sidebar({ open, onClose, links = defaultLinks, onLogout }) {
  const [lang, setLang] = useState("en");
  const [adminOpen, setAdminOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [learningOpen, setLearningOpen] = useState(false);
  const location = useLocation();
  const administrationActive =
    location.pathname === "/administration" ||
    location.pathname === "/organization" ||
    location.pathname === "/users" ||
    location.pathname === "/create-user" ||
    location.pathname === "/user-details" ||
    location.pathname === "/user-details" ||
    location.pathname === "/products" ||
    location.pathname === "/add-products" ||
    location.pathname === "/product-details" ||
    location.pathname === "/product-curriculum" ||
    location.pathname === "/add-topic" ||
    location.pathname === "/form-templates";

  useEffect(() => {
    if (
      location.pathname === "/organization" ||
      location.pathname === "/users" ||
      location.pathname === "/create-user" ||
      location.pathname === "/products" ||
      location.pathname === "/add-products" ||
      location.pathname === "/product-details" ||
      location.pathname === "/product-curriculum" ||
      location.pathname === "/add-topic" ||
      location.pathname === "/form-templates"
    ) {
      setAdminOpen(true);
    }
  }, [location.pathname]);

  return (
    <>
      {/* Backdrop — only rendered on mobile when menu is open */}
      {open && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-ink/50 min-[1025px]:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col w-72 shrink-0 rounded-2xl bg-gradient-to-b from-[#002F65] via-[#064385] to-[#0D58A7] text-white/90 px-8 py-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] transform transition-transform duration-200 ease-out dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 min-[1025px]:static min-[1025px]:translate-x-0 min-[1025px]:flex min-[1025px]:min-h-screen ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-center px-2 mb-8">
          <div className="flex items-center gap-2">
            <img src="/assets/images/logo.png" alt="Logo" className="w-32 h-auto" />
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="min-[1025px]:hidden p-1 text-white/60 hover:text-white dark:text-slate-300 dark:hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col gap-4">
          {links.map(({ to, label, icon: Icon, end }) => (
            <Fragment key={to}>
              {to === "/administration" ? (
                <section className="overflow-hidden rounded-md bg-[#0D58A7]">
                  <button
                    type="button"
                    aria-expanded={adminOpen}
                    onClick={() => setAdminOpen((isOpen) => !isOpen)}
                    className={`flex w-full items-center gap-4 px-2 py-3 text-left text-base font-medium transition-colors ${
                      administrationActive
                        ? "bg-[#D1A41A] text-[#012F65]"
                        : "bg-[#00386D] text-white/75 hover:bg-white/5 hover:text-white dark:text-slate-300 dark:hover:bg-slate-700/60 dark:hover:text-white"
                    }`}
                  >
                    <Icon size={21} className="shrink-0" />
                    <span className="flex-1">Administration</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform ${adminOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {adminOpen && (
                    <div className="space-y-3 px-0 py-1.5">
                      <NavLink
                        to="/organization"
                        onClick={onClose}
                        className={() =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            location.pathname === "/organization"
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/75 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <Building2 size={22} className="shrink-0" />
                        Organization
                      </NavLink>
                      <NavLink
                        to="/users"
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            isActive || location.pathname === "/create-user" || location.pathname === "/user-details"
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/75 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <Users size={22} className="shrink-0" />
                        Users
                      </NavLink>
                      <NavLink
                        to="/products"
                        onClick={onClose}
                        className={() =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            location.pathname === "/products" ||
                            location.pathname === "/add-products" ||
                            location.pathname === "/product-details" ||
                            location.pathname === "/product-curriculum" ||
                            location.pathname === "/add-topic"
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/75 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <Package size={22} className="shrink-0" />
                        Products
                      </NavLink>
                      <NavLink
                        to="/form-templates"
                        onClick={onClose}
                        className={() =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            location.pathname === "/form-templates"
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/75 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <ClipboardList size={22} className="shrink-0" />
                        Form Templates
                      </NavLink>
                      <NavLink
                        to="/permissions"
                        onClick={onClose}
                        className={() =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            location.pathname === "/permissions"
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/75 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <ShieldCheck size={22} className="shrink-0" />
                        Permissions
                      </NavLink>
                    </div>
                  )}
                </section>
              ) : (
                <NavLink
                  to={to}
                  end={end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                      isActive || (to === "/funding-agencies" && location.pathname === "/create-agencies") || (to === "/participants-admin" && location.pathname === "/participants-details")
                        ? "bg-[#D1A41A] text-[#012F65] font-semibold dark:bg-yellow-400 dark:text-slate-950"
                        : "text-white/60 hover:bg-white/5 hover:text-white dark:text-slate-300 dark:hover:bg-slate-700/60 dark:hover:text-white"
                    }`
                  }
                >
                  <Icon size={18} className="shrink-0 text-current" />
                  {label}
                </NavLink>
              )}

              {to === "/student-dashboard" && (
                <>
                <section className="overflow-hidden rounded-md bg-[#0D58A7]">
                  <button
                    type="button"
                    aria-expanded={coursesOpen}
                    onClick={() => setCoursesOpen((isOpen) => !isOpen)}
                    className="flex w-full items-center gap-4 bg-[#00386D] px-2 py-3 text-left text-base font-medium text-white/75 transition-colors hover:text-white hover:bg-white/5 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-700/60"
                  >
                    <BookOpen size={21} className="shrink-0" />
                    <span className="flex-1">Courses Area</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform ${coursesOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {coursesOpen && (
                    <div className="space-y-3 px-0 py-1.5">
                      <NavLink
                        to="/my-course"
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/65 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <GraduationCap size={23} className="shrink-0" />
                        My Course
                      </NavLink>
                      <NavLink
                        to="/my-schedule"
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/65 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <CalendarCheck size={22} className="shrink-0" />
                        My Schedule
                      </NavLink>
                      <NavLink
                        to="/Attendance"
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/65 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <ClipboardList size={22} className="shrink-0" />
                        Attendance
                      </NavLink>
                    </div>
                  )}
                </section>
                <section className="overflow-hidden rounded-md bg-[#0D58A7]">
                  <button
                    type="button"
                    aria-expanded={learningOpen}
                    onClick={() => setLearningOpen((isOpen) => !isOpen)}
                    className="flex w-full items-center gap-4 bg-[#00386D] px-2 py-3 text-left text-base font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-white dark:text-slate-300 dark:hover:bg-slate-700/60 dark:hover:text-white"
                  >
                    <BookOpen size={21} className="shrink-0" />
                    <span className="flex-1">Learning Area</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform ${learningOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {learningOpen && (
                    <div className="space-y-3 px-0 py-1.5">
                      <NavLink
                        to="/exam-simulation"
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/65 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <ClipboardList size={22} className="shrink-0" />
                        Exam Simulation
                      </NavLink>
                      <NavLink
                        to="/practice-exercises"
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/65 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <Presentation size={22} className="shrink-0" />
                        Practices Exercises
                      </NavLink>
                      <NavLink
                        to="/my-progress"
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/65 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <BarChart3 size={22} className="shrink-0" />
                        My Progress
                      </NavLink>
                      <NavLink
                        to="/flash-cards"
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? "bg-[#D1A41A] text-[#012F65]"
                              : "text-white/65 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <ContactRound size={22} className="shrink-0" />
                        Flashcards
                      </NavLink>
                    </div>
                  )}
                </section>
                </>
              )}

            </Fragment>
          ))}
        </nav>

        {/* Log out */}
        <div className="mt-auto">
      <div className="pb-4">
              <button
                onClick={onLogout}
                className="flex w-full items-center gap-4 px-3 py-3 rounded-lg text-base font-medium text-red-500 hover:bg-red-500/10 transition-colors dark:text-red-400 dark:hover:bg-red-500/10"
              >
                <LogOut size={22} />
                Log Out
              </button>
            </div>

            {/* Divider */}
            <div className="border-t border-white/90 dark:border-slate-700" />

            {/* Language switcher */}
            <div className="flex items-center gap-4 px-0 pt-6">
              <button
                onClick={() => setLang("de")}
                className={`flex items-center gap-2 text-lg transition-colors ${
                  lang === "de" ? "text-sky-400 dark:text-sky-300" : "text-white/50 hover:text-white/80 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                <img
                  src="https://flagcdn.com/w40/de.png"
                  alt="German"
                  className="w-6 h-6 rounded-full object-cover"
                />
                DE
              </button>
              <button
                onClick={() => setLang("en")}
                className={`flex items-center gap-2 text-lg transition-colors ${
                  lang === "en" ? "text-sky-400 dark:text-sky-300" : "text-white/50 hover:text-white/80 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                <img
                  src="https://flagcdn.com/w40/gb.png"
                  alt="English"
                  className="w-6 h-6 rounded-full object-cover"
                />
                EN
              </button>
            </div>

            {/* Promo card */}
            <div className="p-0 pb-2 mt-6">
              <div className="relative overflow-hidden rounded-xl bg-[#00265a] p-6 dark:bg-slate-900/80 dark:ring-1 dark:ring-slate-700">
                <h3 className="text-lg font-bold text-yellow-500 dark:text-yellow-400">Grow Business</h3>
                <p className="mt-2 max-w-[10rem] text-sm leading-snug text-white dark:text-slate-200">
                  Explore our marketing<br></br> solutions
                </p>
                <button className="mt-4 rounded-lg bg-blue-100 px-6 py-3 text-base font-medium text-[#00265a] transition-colors hover:bg-white dark:bg-sky-500/20 dark:text-sky-200 dark:hover:bg-sky-500/30">
                  Read More
                </button>

                {/* Decorative box illustration (right side) */}
                <div className="pointer-events-none absolute -right-12 bottom-9 h-22 w-22">
                  <div className="absolute -top-14 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-blue-700">
                    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-blue-200">
                      <path d="M12 21s-7-4.35-9.5-9C.9 8.6 2.6 5 6 5c2 0 3.4 1.1 4 2.2C10.6 6.1 12 5 14 5c3.4 0 5.1 3.6 3.5 7-2.5 4.65-5.5 9-5.5 9z" />
                    </svg>
                  </div>
                  <div className="h-14 w-24 rounded-md bg-blue-700" />
                  <div className="absolute -top-3 -left-4 h-3 w-28 -skew-x-[30deg] bg-blue-500" />
                </div>
              </div>
              </div>
        </div>
      

      </aside>
    </>
  );
}

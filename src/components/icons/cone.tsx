import type { SVGProps } from "react";

export function ConeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20.9 18.2c-1.4-2.2-2.7-4.8-3.4-6.9C16.2 7.2 13.8 3 12 3s-4.2 4.2-5.5 8.3c-.7 2-2 4.7-3.4 6.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

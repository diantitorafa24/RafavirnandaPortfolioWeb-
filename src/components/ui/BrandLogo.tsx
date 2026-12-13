interface BrandLogoProps {
  className?: string;
}

/**
 * Custom RV monogram brand logo matching the site favicon and identity.
 */
export function BrandLogo({ className = 'w-8 h-8' }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="180" height="180" rx="40" fill="#111A3A" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24 48H68C83.5 48 93 58 93 73C93 84.5 87 93 77 96.5L96 131H77L57 98H45V131H24V48ZM45 65V83H65C70.5 83 73.5 79.5 73.5 74C73.5 68.5 70.5 65 65 65H45Z"
        fill="#FFFFFF"
      />
      <path d="M130 48H152L111 131H89L130 48Z" fill="#6BE0F2" />
    </svg>
  );
}

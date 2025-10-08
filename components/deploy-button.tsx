import Link from "next/link";

export const DeployButton = () => (
  <Link
    href="https://github.com/hesapradana/hesa-ai"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 ml-2 bg-primary text-primary-foreground text-sm px-3 py-1.5 rounded-md hover:bg-primary/90 transition-colors"
  >
    <svg
      data-testid="geist-icon"
      height={14}
      strokeLinejoin="round"
      viewBox="0 0 16 16"
      width={14}
      style={{ color: "currentcolor" }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C12 1.44772 11.5523 1 11 1H5C4.44772 1 4 1.44772 4 2V14C4 14.5523 4.44772 15 5 15H11C11.5523 15 12 14.5523 12 14V2ZM9.5 13C9.5 13.2761 9.27614 13.5 9 13.5H7C6.72386 13.5 6.5 13.2761 6.5 13C6.5 12.7239 6.72386 12.5 7 12.5H9C9.27614 12.5 9.5 12.7239 9.5 13Z"
        fill="currentColor"
      />
    </svg>
    GitHub
  </Link>
);
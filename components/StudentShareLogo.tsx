import Image from "next/image";

export default function StudentShareLogo({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Image
      src="/studentshare-logo.png"
      alt="StudentShare Logo"
      width={48}
      height={48}
      className={`object-contain ${className}`}
      priority
    />
  );
}

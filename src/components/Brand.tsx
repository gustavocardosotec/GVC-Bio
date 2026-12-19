import Link from 'next/link';
import logoLight from '@assets/logo-light.png';
import logoDark from '@assets/logo-dark.png';

export default function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className="brand" aria-label="GVC Bio, início">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={(onDark ? logoDark : logoLight).src} alt="" width={34} height={34} />
      GVC Bio
    </Link>
  );
}

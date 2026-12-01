
import Link from "next/link";

function Navigation() {
  return (
    <nav>
      <ul className="flex gap-8 items-center">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/cabins">Cabins</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/account">Your account</Link></li>
      </ul>
    </nav>
  );
}

export default Navigation;

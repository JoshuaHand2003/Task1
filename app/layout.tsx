import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <main className="content">{children}</main>

        <nav className="bottomNav">
          <Link href="/">
            <span>🏠</span>
            Home
          </Link>

          <Link href="/products">
            <span>💻</span>
            Products
          </Link>

          <Link href="/addProduct">
  <span>➕</span>
  Add Product
</Link>

<Link href="/editProduct">
  <span>✍️</span>
  Edit Product
</Link>

<Link href="/singleProduct">
  <span>📦</span>
  Single Product
</Link>

<Link href="/listAllProducts">
  <span>➖</span>
  Delete Products
</Link>

          <Link href="/search">
            <span>🔍</span>
            Search
          </Link>

          <Link href="/profile">
            <span>👤</span>
            Profile
          </Link>
        </nav>
      </body>
    </html>
  );
}
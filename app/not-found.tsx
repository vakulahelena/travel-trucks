import Link from "next/link";

const NotFound = () => {
  return (
    <div>
      <h1>404 - Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href="/">Go to home</Link>
    </div>
  );
};

export default NotFound;

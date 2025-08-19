// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-center py-4 mt-8">
      <p>© {new Date().getFullYear()} TaskManager. All rights reserved.</p>
    </footer>
  );
}

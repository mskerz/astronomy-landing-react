function Footer() {
  return (
    <footer className="bg-black text-white py-10 text-center">
      <div className="relative z-10">
        <p className="text-sm mb-2">
          &copy; {new Date().getFullYear()} AstroSite. All rights reserved.
        </p>
        <p className="text-xs text-gray-500">
          Built with React, Tailwind CSS, and stardust ✨
        </p>
      </div>
    </footer>
  );
}
export default Footer;

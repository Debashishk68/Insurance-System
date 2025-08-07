import { Link } from "react-router-dom";

const Navbar = () => {
  const userName = localStorage.getItem("userName") || "User";
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    userName
  )}&background=ebe6e7&color=99a1af`;

  return (
    <header className="w-full bg-slate-50 px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 z-40">
      <nav className="flex gap-6">
        <Link
          to="/"
          className="text-slate-600 hover:text-blue-600 transition duration-200 font-medium"
        >
          Home
        </Link>
        <Link
          to="/policy-details"
          className="text-slate-600 hover:text-blue-600 transition duration-200 font-medium"
        >
          Policies
        </Link>
        <Link
          to="/my-claims"
          className="text-slate-600 hover:text-blue-600 transition duration-200 font-medium"
        >
          Claims
        </Link>
       
      </nav>

      <div className="flex items-center gap-5">
       

        <img
          src={avatarUrl}
          alt="User avatar"
          className="w-9 h-9 rounded-full border border-slate-200"
        />
      </div>
    </header>
  );
};

export default Navbar;

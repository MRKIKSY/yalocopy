export default function Navbar() {
  return (
    <div className="h-16 bg-white border-b flex items-center px-6 justify-between">
      <h1 className="font-semibold text-lg">Welcome back, Samuel ✨</h1>
      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}
        className="text-red-500 text-sm"
      >
        Logout
      </button>
    </div>
  );
}

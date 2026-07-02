export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-slate-900 text-white">

      <h1 className="text-2xl font-bold">
        🩺 Next Surgeon Is You
      </h1>

      <div className="space-x-6">

        <a href="/" className="hover:text-blue-400">
          Inicio
        </a>

        <a href="/courses" className="hover:text-blue-400">
          Cursos
        </a>

        <a href="/library" className="hover:text-blue-400">
          Biblioteca
        </a>

        <a href="/profile" className="hover:text-blue-400">
          Mi Perfil
        </a>

      </div>

    </nav>
  );
}
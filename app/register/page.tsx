export default function Register() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-10">

      <div className="bg-white/10 p-8 rounded-xl w-full max-w-md">

        <h1 className="text-4xl font-bold mb-6 text-center">
          🩺 Crear cuenta
        </h1>


        <input
          className="w-full p-3 mb-4 rounded text-black"
          placeholder="Nombre completo"
        />


        <input
          className="w-full p-3 mb-4 rounded text-black"
          placeholder="Correo electrónico"
          type="email"
        />


        <input
          className="w-full p-3 mb-4 rounded text-black"
          placeholder="Contraseña"
          type="password"
        />


        <button className="w-full bg-blue-600 p-3 rounded-lg">
          Registrarse
        </button>


      </div>

    </main>
  );
}
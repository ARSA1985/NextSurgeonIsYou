import Navbar from "@/components/Navbar";
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
<Navbar />
      <nav className="flex justify-between items-center p-6 border-b border-white/10">

        <h1 className="text-2xl font-bold">
          🩺 Next Surgeon Is You
        </h1>

        <div className="space-x-4">

          <button className="px-4 py-2 bg-blue-600 rounded-lg">
            Ingresar
          </button>

          <button className="px-4 py-2 border rounded-lg">
            Registrarse
          </button>

        </div>

      </nav>


      <section className="text-center p-16">

        <h2 className="text-5xl font-bold">
          La academia digital de cirugía
        </h2>


        <p className="mt-6 text-xl text-gray-300">
          Aprende cirugía general, casos clínicos,
          técnicas quirúrgicas y razonamiento médico.
        </p>


        <div className="grid md:grid-cols-3 gap-6 mt-12">


          <div className="bg-white/10 p-8 rounded-xl">
            <h3 className="text-2xl">
              📚 Biblioteca
            </h3>
            <p>
              Libros y recursos quirúrgicos
            </p>
          </div>


          <div className="bg-white/10 p-8 rounded-xl">
            <h3 className="text-2xl">
              🎓 Cursos
            </h3>
            <p>
              Clases para futuros cirujanos
            </p>
          </div>


          <div className="bg-white/10 p-8 rounded-xl">
            <h3 className="text-2xl">
              👨‍⚕️ Comunidad
            </h3>
            <p>
              Estudiantes y profesionales
            </p>
          </div>


        </div>

      </section>


    </main>
  );
}
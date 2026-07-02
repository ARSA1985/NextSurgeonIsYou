export default function Courses() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        🎓 Cursos de Cirugía
      </h1>


      <div className="grid md:grid-cols-3 gap-6">


        <div className="bg-white/10 p-6 rounded-xl">
          <h2 className="text-2xl font-bold">
            Cirugía General Básica
          </h2>

          <p className="mt-3">
            Fundamentos quirúrgicos para estudiantes.
          </p>

          <button className="mt-5 bg-blue-600 px-5 py-2 rounded-lg">
            Ver curso
          </button>
        </div>



        <div className="bg-white/10 p-6 rounded-xl">

          <h2 className="text-2xl font-bold">
            Urgencias Quirúrgicas
          </h2>

          <p className="mt-3">
            Manejo inicial del paciente quirúrgico.
          </p>

          <button className="mt-5 bg-blue-600 px-5 py-2 rounded-lg">
            Ver curso
          </button>

        </div>



        <div className="bg-white/10 p-6 rounded-xl">

          <h2 className="text-2xl font-bold">
            Técnicas Quirúrgicas
          </h2>

          <p className="mt-3">
            Procedimientos y habilidades esenciales.
          </p>

          <button className="mt-5 bg-blue-600 px-5 py-2 rounded-lg">
            Ver curso
          </button>

        </div>


      </div>

    </main>
  );
}
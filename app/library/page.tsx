export default function Library() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        📚 Biblioteca Quirúrgica
      </h1>


      <div className="grid md:grid-cols-3 gap-6">


        <div className="bg-white/10 p-6 rounded-xl">

          <h2 className="text-2xl font-bold">
            Anatomía Quirúrgica
          </h2>

          <p className="mt-3">
            Material de estudio para comprender la anatomía aplicada.
          </p>

          <button className="mt-5 bg-blue-600 px-5 py-2 rounded-lg">
            Descargar
          </button>

        </div>



        <div className="bg-white/10 p-6 rounded-xl">

          <h2 className="text-2xl font-bold">
            Cirugía General
          </h2>

          <p className="mt-3">
            Guías y conceptos fundamentales de cirugía.
          </p>

          <button className="mt-5 bg-blue-600 px-5 py-2 rounded-lg">
            Descargar
          </button>

        </div>



        <div className="bg-white/10 p-6 rounded-xl">

          <h2 className="text-2xl font-bold">
            Urgencias Quirúrgicas
          </h2>

          <p className="mt-3">
            Manejo inicial de patologías quirúrgicas urgentes.
          </p>

          <button className="mt-5 bg-blue-600 px-5 py-2 rounded-lg">
            Descargar
          </button>

        </div>


      </div>

    </main>
  );
}
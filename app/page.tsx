export default function Home() {
  return (
    <main className="min-h-screen bg-green-900 text-white flex flex-col items-center justify-center text-center px-6">
      
      <h1 className="text-5xl font-bold mb-6">
        Grass Sintético Chessy
      </h1>

      <p className="text-xl mb-8">
        Cancha deportiva y salón de eventos
      </p>

      <div className="flex gap-4">
        <a
          href="https://wa.me/51900908237"
          target="_blank"
          className="bg-yellow-500 text-black px-6 py-3 rounded-xl font-semibold hover:bg-yellow-400 transition"
        >
          Reservar Cancha
        </a>

        <a
          href="https://wa.me/51900908237"
          target="_blank"
          className="bg-white text-green-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
        >
          Cotizar Evento
        </a>
      </div>

    </main>
  );
}
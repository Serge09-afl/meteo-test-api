import Weather from "./components/Weather";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-extrabold">Bienvenue, ici Babake Serge !</h1>
        <p className="text-gray-700">Lycée Technique d Adidogomé</p>
      </div>
      <Weather />
    </main>
  );
}

import Carousel from "./Carousel";

export default function HomeTop(){
  return (
    <main className="flex  flex-col items-center justify-center p-4 md:p-24 bg-red-700">
      <div className="text-center mt-20 md:mt-10 ">
        <h1 className="text-4xl font-bold text-gray-300">Z'Fries Popcorn</h1>
        <p className="text-lg text-gray-100">Because life is sweet</p>
      </div>

      <div className="w-full max-w-5xl">
        <Carousel />
      </div>
    </main>
  );
}
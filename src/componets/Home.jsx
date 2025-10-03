import Carousel from "./Carousel";
import Navbar from "./Header";

export default function HomeTop() {
  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 md:p-24 bg-gradient-to-b from-[#310F0F] to-[#A72A2A]">
      <Navbar />
      <div className="w-full max-w-5xl relative">
        <Carousel />
        <div className="absolute top-1/2 left-1/2 -translate-1/2">
          <h1 className="grey-qo text-[8.4375rem] absolute -top-30 left-27">
            Super
          </h1>
          <h1 className="text-[7.06rem] absolute right-5 -top-25 bungee-hairline">
            DELICIOUS
          </h1>
          <h1 className="inter-main bg-gradient-to-b from-[#FFD400] via-[#FFE148]/54 to-[#CCAA00] bg-clip-text text-[13.125rem] text-transparent pr-3">
            POPCORN
          </h1>
        </div>
      </div>

      <div className="flex w-full">
        <div className="absolute bottom-20 inter-main text-center text-[19px] bg-gradient-to-b from-[#ffffff] to-[#ffffff6a] bg-clip-text text-transparent max-w-[300px]">
          Light, fluffy, and perfectly roasted – popcorn made to brighten your
          moments.
        </div>
        <div className="absolute bottom-20 right-20 text-center inter-main text-[19px] bg-gradient-to-b from-[#ffffff] to-[#ffffff6a] bg-clip-text text-transparent max-w-[300px]">
          From salty classics to cheesy thrills, every pack is a taste
          adventure.
        </div>
      </div>
    </main>
  );
}

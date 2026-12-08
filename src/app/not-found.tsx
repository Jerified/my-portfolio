import { Anton, Alex_Brush } from "next/font/google";
import HeaderStyleButton from "@/components/HeaderStyleButton";

const anton = Anton({ subsets: ["latin"], weight: "400" });
const alexBrush = Alex_Brush({ subsets: ["latin"], weight: "400" });

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <p className={`${alexBrush.className} text-3xl md:text-4xl text-gray-300`}>
        Oops, wrong turn
      </p>

      <h1
        className={`${anton.className} mt-2 text-[9rem] leading-none md:text-[13rem] text-transparent [-webkit-text-stroke:2px_#d4a574] select-none`}
        aria-label="404"
      >
        404
      </h1>

      <p className="mt-4 max-w-md text-sm md:text-base text-gray-400 font-light">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>

      <div className="mt-10">
        <HeaderStyleButton href="/" label="Back home" />
      </div>
    </section>
  );
}

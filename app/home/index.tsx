"use client";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full h-dvh">
      <div className="flex flex-col items-center mt-8 px-0 py-4">
        <h1 className="text-2xl bg-[#00ff00] sm:text-3xl">Hey!</h1>
        <span className="text-white text[18px] mt-4 p-8 bg-black rounded-4xl sm:text-2xl">
          Welcome to my website. Here you find posts talk about technology.
        </span>
      </div>
      <div className="w-full flex items-center justify-center bg-black mt-4 sm:w-[30%] sm:rounded-4xl">
        <img className="w-60 h-60 sm:max-w-lg sm:max-h-lg" src="/images/woman.gif" alt="code woman" />
      </div>
    </div>
  );
}

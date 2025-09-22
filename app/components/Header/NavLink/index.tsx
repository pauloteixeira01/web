// type NavLinksProps = {
//   menu: boolean;
//   children: React.ReactNode;
// };

// export function NavLinks({ menu, children }: NavLinksProps) {
//   return (
//     <nav
//       className={
//         [
//           // desktop (≥561px)
//           "flex gap-5",
//           // mobile (≤560px)
//           "max-[560px]:fixed max-[560px]:top-0 max-[560px]:right-0",
//           "max-[560px]:h-full max-[560px]:w-[60%] max-[560px]:bg-[#161616]",
//           "max-[560px]:flex max-[560px]:flex-col max-[560px]:gap-0",
//           "max-[560px]:transition-all max-[560px]:duration-500",
//           // posição condicional no mobile
//           menu ? "max-[560px]:right-0" : "max-[560px]:-right-full",
//         ].join(" ")
//       }
//     >
//       <div
//         className={[
//           "w-full",
//           // estilos dos links no mobile (equivalente ao nav a { ... } do styled)
//           "max-[560px]:mt-[100px] max-[560px]:flex max-[560px]:items-center max-[560px]:justify-around",
//         ].join(" ")}
//       >
//         {children}
//       </div>
//     </nav>
//   );
// }
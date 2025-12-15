// import "./globals.css";
// import SmoothScroll from "@/components/SmoothScroll";
// import CustomProgressBar from "@/components/CustomProgressBar";
// import CustomCursor from "@/components/CustomCursor";

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body>
//         <CustomProgressBar />
//         <CustomCursor />
//         <SmoothScroll>{children}</SmoothScroll>
//       </body>
//     </html>
//   );
// }

import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomProgressBar from "@/components/CustomProgressBar";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <CustomProgressBar />
        <Header />

        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

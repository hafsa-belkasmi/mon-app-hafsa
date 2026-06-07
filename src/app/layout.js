export const metadata = {
    title: "Mon App Hafsa",
    description: "Application Next.js avec Docker",
  };
  
  export default function RootLayout({ children }) {
    return (
      <html lang="fr">
        <body>{children}</body>
      </html>
    );
  }
import "./globals.css";

export const metadata = {
  title: "Trivia",
  description: "Learning how to apply react in the real world scenario.",
};

const HomeLayout = ({children}) => {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

export default HomeLayout;

import Footer from "@/components/layout/footer/footer";
import Header from "@/components/layout/header/Header";

const routeGroupLayout = ({ children }) => {
  return (
    <>
      <Header />
      <main style={{ marginTop: "140px" }}>{children}</main>
      <Footer/>
    </>
  );
};

export default routeGroupLayout;

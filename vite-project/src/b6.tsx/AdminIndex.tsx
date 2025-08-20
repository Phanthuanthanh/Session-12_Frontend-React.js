import Header from "./Header";
import Menu from "./Menu";
import Main from "./Main";
import Footer from "./Footer";

function AdminIndex() {
  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      height: "690px" }}>
      <Header />
      <div style={{ 
        display: "flex", 
        flex: 1 }}>
        <Menu />
        <div style={{
          flex: 1, 
          padding: "20px", 
          backgroundColor: "#f0f0f0"
        }}>
        <Main /> 
        <Footer />
        </div>
      </div>
    </div>
  );
}

export default AdminIndex;

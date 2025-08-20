import Header from "./Header";
import Navbar from "./Navbar";
import Menu from "./Menu";
import Article from "./Article";
import Main from "./Main";

function UserLayout() {
  return (
    <div style={{ 
        display: "flex", 
        flexDirection: "column", 
        height: "690px" }}>
      <Header />
      <Navbar />
      <div style={{ 
        display: "flex", 
        flex: 1 }}>
        <Menu />
        <Main />
        <Article />
      </div>
    </div>
  );
}

export default UserLayout;

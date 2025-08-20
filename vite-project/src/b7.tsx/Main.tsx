import Cart from "./Cart";

function Main() {
  return (
    <main
      style={{
        backgroundColor: "#fff0f0",
        flex: 3,
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        padding: "20px",
      }}
    >
{Array.from({ length: 12 }).map((_, index) => (
  <Cart key={index} />
))}

    </main>
  );
}

export default Main;

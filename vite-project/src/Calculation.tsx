function Calculation() {
  const cong = (a: number, b: number): number => a + b;
  const tru = (a: number, b: number): number => a - b;
  const nhan = (a: number, b: number): number => a * b;
  const chia = (a: number, b: number): string | number => {
    if (b === 0) {
      return "Không thể chia cho 0";
    }
    return (a / b);
  };

  const a = 10;
  const b = 10;

  return (
    <div>
      <h3>Danh sách kết quả</h3>
      <ul>
        <li>{a} + {b} = {cong(a, b)}</li>
        <li>{a} - {b} = {tru(a, b)}</li>
        <li>{a} * {b} = {nhan(a, b)}</li>
        <li>{a} / {b} = {chia(a, b)}</li>
      </ul>
    </div>
  );
}

export default Calculation;

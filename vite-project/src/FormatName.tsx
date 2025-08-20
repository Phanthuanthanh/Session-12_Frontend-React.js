type User = {
  firstName: string;
  lastName: string;
};

function formatName(user: User): string {
  return `${user.firstName} ${user.lastName}`;
}

function FormatName() {
  const user: User = {
    firstName: "Phan Thuận",
    lastName: "Thành",
  };

  return (
    <div>
      <h2>Họ và tên: {formatName(user)}</h2>
    </div>
  );
}

export default FormatName;

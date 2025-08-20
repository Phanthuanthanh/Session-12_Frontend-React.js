type User = {
  fullName: string;
  gender: string;
  birthDate: string;
  email: string;
  address: string;
};

function UserInfo() {
  const user: User = {
    fullName: "Phan Thuan Thanh",
    gender: "Nam",
    birthDate: "27/06/2006",
    email: "phanthuanthanh270606@gmail.com",
    address: "Dong Hoi, Quang Binh",
  };

  return (
    <div>
      <h2>Thông tin cá nhân</h2>
      <ul>
        <li>
          Họ và tên: <b>{user.fullName}</b>
        </li>
        <li>
          Giới tính: <b>{user.gender}</b>
        </li>
        <li>
          Ngày sinh: <b>{user.birthDate}</b>
        </li>
        <li>
          Email: <b>{user.email}</b>
        </li>
        <li>
          Địa chỉ: <b>{user.address}</b>
        </li>
      </ul>
    </div>
  );
}

export default UserInfo;

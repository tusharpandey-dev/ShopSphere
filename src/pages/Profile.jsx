import { useSelector } from "react-redux";

const Profile = () => {
  const user = useSelector((s) => s.auth.user);
  return <h2>Welcome {user?.username}</h2>;
};

export default Profile;

import { useState } from "react";
import style from "../../CSS/Profile.module.css";
import Address from "./address";
import Orders from "./Orders";
import { useAuth } from "../../Components/useAuthHook";

const ProfileScreen = () => {
  const [activeSection, setActiveSection] = useState<
    "profile" | "orders" | "address"
  >("profile");
  const user = useAuth();
  const renderSection = () => {
    switch (activeSection) {
      case "orders":
        return <Orders />;
      case "address":
        return <Address />;
      default:
        return <> Profile</>;
    }
  };
  function handleSectionChange(section: "profile" | "orders" | "address") {
    setActiveSection(section);
  }

  return (
    <div className={style.profileScreen}>
      <div className={style.ProfileItems}>
        <div className={style.ProfileHeader}>
          <img
            src="https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png"
            alt="Profile Picture"
            width={50}
            height={50}
            className={style.ProfileImage}
          />
          <div className={style.ProfileName}>
            <h5>Hello, </h5>
            <span>{user?.firstName + " " + user?.lastName}</span>
          </div>
        </div>
        <div className={style.ProfileBody}>
          <table>
            <thead>
              {" "}
              <th>Manage Profile</th>
            </thead>
            <tbody>
              <tr onClick={() => handleSectionChange("profile")}>
                <td>Profile</td>
              </tr>
              <tr onClick={() => handleSectionChange("orders")}>
                <td>Orders</td>
              </tr>
              <tr onClick={() => handleSectionChange("address")}>
                <td>Address</td>
              </tr>
              <th>Payment</th>
              <tr>
                <td>Option 1</td>
              </tr>
              <tr>
                <td>Option 2</td>
              </tr>
              {/* <iframe src="https://b.example.com" allow="geolocation"></iframe> */}
            </tbody>
          </table>
        </div>
      </div>

      <div className={style.ProfileDescription}>{renderSection()}</div>
    </div>
  );
};
export default ProfileScreen;

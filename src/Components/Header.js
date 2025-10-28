import React from "react";
import logo from "../Assests/logo1.jpg";

function Header() {
  return (
    <header style={styles.header}>
      <img src={logo} alt="Buritto" style={styles.logo} />
      <h1>Burrito</h1>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: "#fd5411ff",
    padding: "10px",
    textAlign: "center",
    color: "Black",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
  },
  logo: {
    height: "80px",
    borderRadius: "50%",
  },
};

export default Header;


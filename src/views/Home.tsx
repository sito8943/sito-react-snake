import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

// images
import logo from "../logo.svg";

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>{t("Home.Title")}</h1>
        <Link className="App-link" to="/game">
          {t("Home.Start")}
        </Link>
      </header>
    </div>
  );
};

export default Home;

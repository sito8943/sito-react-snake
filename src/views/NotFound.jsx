import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

// sito components
import SitoContainer from "sito-container";

// images
import logo from "../logo.svg";

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <SitoContainer ignoreDefault className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>{t("NotFound.Title")}</h1>
        <p>{t("NotFound.Description")}</p>
        <Link className="App-link" to="/game">
          {t("NotFound.Link")}
        </Link>
      </header>
    </SitoContainer>
  );
};

export default NotFound;

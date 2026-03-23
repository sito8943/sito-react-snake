// sito components
import SitoContainer from "sito-container";

interface LoadingProps {
  visible: boolean;
}

const Loading = ({ visible }: LoadingProps) => {
  return (
    <SitoContainer
      justifyContent="center"
      alignItems="center"
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        transition: "all 500ms ease",
        opacity: visible ? 1 : 0,
        zIndex: visible ? 99 : 0,
        background: "#222333",
        color: "aliceblue",
        fontSize: "35px",
      }}
    >
      <i className="fa fa-refresh rotate" aria-hidden="true"></i>
    </SitoContainer>
  );
};

export default Loading;

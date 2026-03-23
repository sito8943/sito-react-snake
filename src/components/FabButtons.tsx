import { useState } from "react";

// sito components
import SitoContainer from "sito-container";

interface FabButtonsProps {
  onPause: () => void;
  onSidebarOpen: () => void;
}

const FabButtons = ({ onPause, onSidebarOpen }: FabButtonsProps) => {
  const [pause, setPause] = useState(false);

  return (
    <SitoContainer
      flexDirection="column"
      sx={{ position: "fixed", zIndex: 30, bottom: 10, right: 10 }}
    >
      <i
        className="fab-button fa fa-cog"
        aria-hidden="true"
        onClick={onSidebarOpen}
      ></i>
      <i
        className={`small-fab-margin-top fab-button fa ${
          pause ? "fa-play-circle" : "fa-pause-circle"
        }`}
        aria-hidden="true"
        onClick={() => {
          setPause(!pause);
          onPause();
        }}
      ></i>
    </SitoContainer>
  );
};

export default FabButtons;

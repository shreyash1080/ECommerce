import React from "react";
import style from "./Styles/PopUp.module.css";

interface PopUpProps {
  display: boolean;
  children: React.ReactNode;
  onClose: () => void;
}

export const PopUp: React.FC<PopUpProps> = ({ display, children, onClose }) => {
  return (
    <div className={display ? style.popUpContainer : style.popUpContainerHide}>
      <div className={style.popUpBody}>
        <button className={style.closeButton} onClick={onClose}>
          &times;
        </button>

        <div>{children}</div>
      </div>
    </div>
  );
};

import { useContext } from "react";
import closeIcon from "../../assets/img/icons/icon_close.svg";
import { PopupContext } from "../../providers/PopupProvider";

export default function PopupRenderer({ params, children }) {
  // params: {
  //  title,
  //  width,
  //  minWidth,
  //  notDismissable,
  //  hideHeader,
  //  actions: [
  //      {
  //        label,
  //        style: {}
  //        onAction
  //      }
  //    ],
  //  onClose
  // }

  const { popup, setPopup } = useContext(PopupContext);

  const containerStyle = { minWidth: params.minWidth ?? "500px" };
  if (params.width) containerStyle["width"] = params.width;

  return (
    <div
      className="popup-overlay"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <div className="popup-container" style={containerStyle}>
        {!params.hideHeader ? (
          <>
            <div className="popup-header">
              <h2>{params.title ?? "Popup"}</h2>
              {!params.notDismissable ? (
                <button
                  onClick={() => {
                    if (params.onClose) params.onClose();
                    setPopup({});
                  }}
                >
                  <img src={closeIcon} />
                </button>
              ) : null}
            </div>

            <div
              style={{
                width: "100%",
                height: "2px",
                backgroundColor: "var(--primary-col)",
                marginBottom: "0.5rem",
              }}
            ></div>
          </>
        ) : null}

        {children}
      </div>
    </div>
  );
}

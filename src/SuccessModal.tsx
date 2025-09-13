import type { ReactNode } from "react";
import { createPortal } from "react-dom";

type modalProps = {
  isOpen?: boolean;
  onClose?: () => void;
  children?: ReactNode;
};

function SuccessModal({ isOpen, onClose, children }: modalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        top: "0",
        bottom: "0",
        right: "0",
        left: "0",
        flex: "center",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          width: "50%",
          margin: "100px auto",
        }}
      >
        {children}
        <button onClick={onClose}>close</button>
      </div>
    </div>,
    document.body
  );
}

export default SuccessModal;

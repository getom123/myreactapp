import { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

type modalProps = {
  isOpen?: boolean;
  onClose?: () => void;
  children?: ReactNode;
};
function Modal({ isOpen, onClose, children }: modalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}
function Portal() {
  const [isOpen, setOpen] = useState(false);

  return (
    <div>
      <h1>My APp</h1>
      <button onClick={() => setOpen(true)}>open modal</button>

      <Modal isOpen={isOpen} onClose={() => setOpen(false)}>
        <h2>Modal Content</h2>
        <p>This content is rendered outside the App component!</p>
      </Modal>
    </div>
  );
}

export default Portal;

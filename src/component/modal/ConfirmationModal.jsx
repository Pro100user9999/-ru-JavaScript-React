import { useState } from "react";
import { createPortal } from "react-dom";
import ModalContent from "./ModalContent";

export default function ConfirmationModal(props) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button onClick={() => setShowModal(true)}>Delete</button>
      {showModal &&
        createPortal(
          <ModalContent
            onClose={() => setShowModal(false)}
            onConfirm={() => props.onConfirm()}
          />,
          document.body,
        )}
    </>
  );
}

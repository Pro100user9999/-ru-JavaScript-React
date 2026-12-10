function ModalContent({ onClose, onConfirm }) {
  return (
    <div className="fixed top-1/2 left-1/2 z-[999] block w-max max-w-[90vw] -translate-x-1/2 -translate-y-1/2  bg-white px-3 py-2 rounded-lg border-2 border-red-500/75 text-center">
      <div className="text-xl">
        Are you sure you want to delete the article?
      </div>
      <div className="flex items-center gap-5 justify-center">
        <button
          onClick={onClose}
          className="text-[#61BB61] hover:text-green-900 text-lg"
        >
          Close
        </button>
        <button
          onClick={onConfirm}
          className="text-red-600 hover:text-red-900 text-lg"
        >
          Confirm
        </button>
      </div>
    </div>
  );
}

export default ModalContent;

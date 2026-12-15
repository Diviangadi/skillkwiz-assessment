"use client";

export default function ThankYouPopup({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
      <div role="dialog" aria-modal="true" className="bg-white rounded-lg p-8 max-w-sm text-center">
        <h2 className="text-2xl font-bold text-[#00418d] mb-2">Thank you!</h2>
        <p className="text-gray-700 mb-6">Your request has been submitted.</p>
        <button type="button" onClick={onClose} className="bg-[#335f92] text-white px-6 py-2 rounded">
          Close
        </button>
      </div>
    </div>
  );
}

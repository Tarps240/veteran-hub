

import { useEffect, useState } from "react";
import { Camera, IdCard, ShieldAlert } from "lucide-react";

export default function ResidentBadge() {
  const [front, setFront] = useState(null);
  const [back, setBack] = useState(null);
  const [side, setSide] = useState("front");
  const [error, setError] = useState("");
  
  useEffect(() => {
    return () => {
      if (front) URL.revokeObjectURL(front);  
    };
  }, [front]);

  useEffect(() => {
    return () => {
      if (back) URL.revokeObjectURL(back);  
    };
  }, [back]);

  function handleImage(event, selectedSide) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please choose a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;  
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Please chooswe an image smaller than 5MB.");
      event.target.value = "";
      return;  
    }

    const imageUrl = URL.createObjectURL(file);

    if (selectedSide === "front") {
      setFront(imageUrl);  
    } else {
      setBack(imageUrl);  
    }

    setSide(selectedSide);
    event.target.value = "";
  }

  const displayedImage = side === "front" ? front : back;

  return (
    <main className="mx-auto max-w-5xl px-4 py-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">My ID Badge</h1>
        <p className="mt-2 text-gray-600">
          Preview the front and back of a sample resident badge.    
        </p>  
      </header>  

      <div className="mb-6 flex gap-3 rounded-xl bg-amber-50 p-4 text-amber-900">
        <ShieldAlert className="shrink-0" size={24} />
        <p className="text-sm">
          Prototype only. Do not upload real ID badges,
          government identification, or live barcodes.
          Images are not saved to the database.    
        </p>  
      </div> 

      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="mb-5 flex gap-2">
          {["front", "back"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSide(option)}
              className={`flex-1 rounded-lg px-4 py-3 font-medium ${
                side === option
                  ? "bg-navy text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {option === "front" ? "Front" : "Back"}  
            </button>
          ))}  
        </div>

        <div className="flex min-h-56 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
          {displayedImage ? (
            <img
              src={displayedImage}
              alt={`${side} of Badge`}
              className="max-h-96 w-full object-contain"
            />
           ) : (
             <div className="p-8 text-center text-gray-500">
               <IdCard size={48} className="mx-auto mb-3" />
               <p>No {side} image selected</p> 
             </div>
          )}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 font-semibold text-white">
            <Camera size={19} />
            Import {side === "front" ? "Front" : "Back"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => handleImage(e, side)}
              className="sr-only"
            />  
          </label>

          <button
            type="button"
            disabled={!displayedImage}
            onClick={() => {
              if (side === "front") setFront(null);
              else setBack(null);  
            }}
            className="rounded-xl border border-gray-300 px-4 py-3 font-semibold disabled:opacity-40"
          >
            Remove Image
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {error}
          </p>  
        )}
      </section>

      <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold">Future Badge Features</h2>

        <p className="mt-3 text-gray-300">
          After facility authorization, we can add secure badge
          storage, camera capture, barcode compatibility testing,
          and a verified digital credential for approved
          meal, meeting, and CONEX points/check-ins.
        </p>
      </section>
    </main>
  );
}
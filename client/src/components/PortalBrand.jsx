// Portal Brand Logo Component

import usvetsLogo from "../assets/usvets-logo.png"

export default function PortalBrand({ portal = "Resident" }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <img 
        src={usvetsLogo}
        alt="U.S. VETS logo"
        className="h-12 w-auto max-w28 object-contain"
      />

      <div className="min-0 border-1 border-gray-300 pl-3">
        <p className="text-lg font-bold leading-tight">
          Veteran Hub  
        </p>
        <p className="text-xs text-gray-500">
          {portal} Portal  
        </p>
      </div>
    </div>
  );  
}
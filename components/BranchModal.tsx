"use client";

import React from "react";
import { BRANCH_CITIES } from "@/data/menu";
import { CheckIcon, CloseIcon, MapPinIcon } from "./Icons";

interface BranchModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCity: string;
  selectedBranch: string;
  onSelectLocation: (city: string, branch: string) => void;
}

export function BranchModal({
  isOpen,
  onClose,
  selectedCity,
  selectedBranch,
  onSelectLocation,
}: BranchModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-amber-500/30 bg-[#101015] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <MapPinIcon className="h-5 w-5 text-[#E4002B]" />
            <h2 className="font-serif text-xl font-bold text-white">
              Select Your Kitchen Branch
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
            aria-label="Close branch selector"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 max-h-[60vh] space-y-4 overflow-y-auto pr-1">
          {BRANCH_CITIES.map((loc) => (
            <div key={loc.city} className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  {loc.city}
                </h3>
                <span className="text-[11px] text-zinc-400">
                  ETA: {loc.deliveryEta}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {loc.branches.map((branch) => {
                  const active =
                    selectedCity === loc.city && selectedBranch === branch;
                  return (
                    <button
                      key={branch}
                      type="button"
                      onClick={() => {
                        onSelectLocation(loc.city, branch);
                        onClose();
                      }}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                        active
                          ? "border-amber-400 bg-amber-400/15 text-white"
                          : "border-white/10 bg-[#17171f] text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      <span>{branch}</span>
                      {active && <CheckIcon className="h-4 w-4 text-amber-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import ProposalModal from "./ProposalModal";

export default function ModalManager() {
  const [isOpen, setIsOpen] = useState(false);
  const [programSlug, setProgramSlug] = useState("");

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ program?: string }>;
      const program = customEvent.detail?.program || "";
      setProgramSlug(program);
      setIsOpen(true);
    };

    window.addEventListener("open-proposal-modal", handleOpen);
    return () => {
      window.removeEventListener("open-proposal-modal", handleOpen);
    };
  }, []);

  return (
    <ProposalModal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      defaultProgram={programSlug}
    />
  );
}

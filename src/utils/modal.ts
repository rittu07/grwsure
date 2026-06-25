export const openProposalModal = (programSlug: string = "") => {
  if (typeof window !== "undefined") {
    const event = new CustomEvent("open-proposal-modal", {
      detail: { program: programSlug },
    });
    window.dispatchEvent(event);
  }
};

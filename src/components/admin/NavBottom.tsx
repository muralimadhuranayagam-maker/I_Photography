import { ArrowUpRight } from "lucide-react";

export function NavBottom() {
  return (
    <a href="/" target="_blank" rel="noopener noreferrer" className="ip-view-site">
      View website
      <ArrowUpRight aria-hidden size={15} strokeWidth={2.2} />
    </a>
  );
}

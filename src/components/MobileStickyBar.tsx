interface MobileStickyBarProps {
  secondaryLabel: string;
  onSecondaryAction: () => void;
}

export function MobileStickyBar({ secondaryLabel, onSecondaryAction }: MobileStickyBarProps) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-card border-t border-outline-subtle px-gutter-md py-3 shadow-lg">
      <div className="grid grid-cols-2 gap-3">
        <a
          href="tel:01242000000"
          className="inline-flex items-center justify-center gap-1.5 py-3 rounded-[8px] bg-secondary text-on-secondary font-label text-label-lg whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            call
          </span>
          <span>Call Now</span>
        </a>
        <button
          type="button"
          onClick={onSecondaryAction}
          className="inline-flex items-center justify-center py-3 rounded-[8px] bg-accent text-on-accent font-label text-label-lg whitespace-nowrap cursor-pointer"
        >
          {secondaryLabel}
        </button>
      </div>
    </div>
  );
}

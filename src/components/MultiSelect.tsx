import { KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import { Chevron } from './Icons';
import '../styles/components/MultiSelect.css';

export interface MultiSelectOption {
  value: string;
  label: string;
  note?: string;
}

interface Props {
  id: string;
  /** id of the visible label element (used for aria-labelledby). */
  labelId: string;
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  /** Called when the list closes - use it to mark the field as touched. */
  onClose?: () => void;
  placeholder: string;
  doneLabel: string;
  selectedLabel: (count: number) => string;
  invalid?: boolean;
  describedBy?: string;
}

/** Accessible multi-select dropdown (listbox with checkboxes) in the site style. */
export default function MultiSelect({
  id, labelId, options, value, onChange, onClose, placeholder, doneLabel, selectedLabel, invalid, describedBy,
}: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const close = (focusTrigger = true) => {
    setOpen(false);
    onClose?.();
    if (focusTrigger) triggerRef.current?.focus();
  };

  // Adds/removes an option, keeping the selection in the original option order
  const toggle = (v: string) =>
    onChange(value.includes(v) ? value.filter((x) => x !== v) : options.map((o) => o.value).filter((o) => o === v || value.includes(o)));

  // close on outside click
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) close(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // move keyboard focus into the list when it opens
  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);

  const openList = (index = 0) => {
    setActive(index);
    setOpen(true);
  };

  const onTriggerKey = (e: KeyboardEvent) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      openList(e.key === 'ArrowUp' ? options.length - 1 : 0);
    }
  };

  // Keyboard inside the open list: arrows/Home/End move, Space/Enter toggle, Esc/Tab close
  const onListKey = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); setActive((a) => Math.min(a + 1, options.length - 1)); break;
      case 'ArrowUp': e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); break;
      case 'Home': e.preventDefault(); setActive(0); break;
      case 'End': e.preventDefault(); setActive(options.length - 1); break;
      case ' ':
      case 'Enter': e.preventDefault(); toggle(options[active].value); break;
      case 'Escape': e.preventDefault(); close(); break;
      case 'Tab': close(false); break;
      default:
    }
  };

  // keep the active option visible while navigating with the keyboard
  useEffect(() => {
    if (open) listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const selected = options.filter((o) => value.includes(o.value));

  return (
    <div className={`ms ${open ? 'is-open' : ''} ${invalid ? 'is-invalid' : ''}`} ref={rootRef}>
      {/* Trigger: shows the placeholder or chips of the selected options */}
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className="ms__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${id}`}
        data-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? close() : openList(0))}
        onKeyDown={onTriggerKey}
      >
        <span className="ms__value">
          {selected.length === 0 ? (
            <span className="ms__placeholder">{placeholder}</span>
          ) : (
            selected.map((o) => <span key={o.value} className="ms__chip">{o.label}</span>)
          )}
        </span>
        <Chevron className="ms__chevron" />
      </button>

      {/* Dropdown panel: option list + footer with selected count and "Done" */}
      <div className="ms__panel" hidden={!open}>
        <ul
          ref={listRef}
          id={listId}
          className="ms__list"
          role="listbox"
          aria-multiselectable="true"
          aria-labelledby={labelId}
          aria-activedescendant={open ? `${listId}-${active}` : undefined}
          tabIndex={-1}
          onKeyDown={onListKey}
        >
          {options.map((o, i) => {
            const isSel = value.includes(o.value);
            return (
              <li
                key={o.value}
                id={`${listId}-${i}`}
                data-index={i}
                role="option"
                aria-selected={isSel}
                className={`ms__option ${isSel ? 'is-selected' : ''} ${i === active ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => { setActive(i); toggle(o.value); }}
              >
                <span className="ms__check" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
                </span>
                <span className="ms__label">{o.label}</span>
                {o.note && <small className="ms__note">{o.note}</small>}
              </li>
            );
          })}
        </ul>
        <div className="ms__footer">
          <span>{selectedLabel(value.length)}</span>
          <button type="button" className="ms__done" onClick={() => close()}>{doneLabel}</button>
        </div>
      </div>
    </div>
  );
}

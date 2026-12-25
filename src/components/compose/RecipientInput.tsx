import React, { useId } from 'react';
import { useRecipientSuggest } from '../../hooks/useRecipientSuggest';
import type { Candidate } from '../../utils/recipientSuggestions';

interface RecipientInputProps {
  value: string;
  onChange: (value: string) => void;
  candidates: Candidate[];
  /** Gli altri campi destinatari, per non riproporre chi c'è già. */
  otherFields: string[];
  placeholder?: string;
  autoFocus?: boolean;
}

export const RecipientInput: React.FC<RecipientInputProps> = ({
  value,
  onChange,
  candidates,
  otherFields,
  placeholder,
  autoFocus,
}) => {
  const id = useId();
  const menu = useRecipientSuggest(value, onChange, candidates, otherFields);
  const open = menu.items.length > 0;

  return (
    <div className="recipient-input">
      <input
        ref={menu.inputRef}
        value={value}
        onChange={menu.onInput}
        onKeyDown={menu.onKeyDown}
        onBlur={menu.close}
        onMouseDown={menu.close}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        spellCheck={false}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-activedescendant={open ? `${id}-${menu.active}` : undefined}
      />
      {open && (
        <div className="recipient-suggestions" role="listbox" id={id}>
          {menu.items.map((c, i) => (
            <div
              key={c.email}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === menu.active}
              className={`recipient-suggestion ${i === menu.active ? 'active' : ''}`}
              // Il campo non deve perdere il fuoco prima della scelta.
              onMouseDown={(e) => {
                e.preventDefault();
                menu.pick(c);
              }}
              onMouseEnter={() => menu.setActive(i)}
            >
              <span>{c.name || c.email}</span>
              {c.name && <span className="recipient-suggestion-email">{c.email}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

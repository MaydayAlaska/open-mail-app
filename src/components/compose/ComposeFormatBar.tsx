import React from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  ChevronDown,
  Italic,
  List,
  RemoveFormatting,
  Strikethrough,
  Underline,
} from 'lucide-react';
import { MacSelect } from '../MacSelect';

interface ComposeFormatBarProps {
  textStyle: 'p' | 'h1' | 'h2' | 'pre';
  fontFamily: string;
  fontWeight: 'Regular' | 'Medium' | 'Bold';
  fontSize: string;
  textColor: string;
  alignment: 'left' | 'center' | 'right';
  colorOpen: boolean;
  onToggleColorOpen: () => void;
  onChangeTextStyle: (style: 'p' | 'h1' | 'h2' | 'pre') => void;
  onChangeFontFamily: (family: string) => void;
  onChangeFontWeight: (weight: 'Regular' | 'Medium' | 'Bold') => void;
  onChangeFontSize: (size: string) => void;
  onSelectColor: (hex: string) => void;
  onChangeAlignment: (align: 'left' | 'center' | 'right') => void;
  onApplyFormat: (cmd: string) => void;
}

export const ComposeFormatBar: React.FC<ComposeFormatBarProps> = ({
  textStyle,
  fontFamily,
  fontWeight,
  fontSize,
  textColor,
  alignment,
  colorOpen,
  onToggleColorOpen,
  onChangeTextStyle,
  onChangeFontFamily,
  onChangeFontWeight,
  onChangeFontSize,
  onSelectColor,
  onChangeAlignment,
  onApplyFormat,
}) => {
  return (
    <div className="compose-format-bar">
      <MacSelect
        value={textStyle}
        onChange={onChangeTextStyle}
        options={[
          { value: 'p', label: 'Body' },
          { value: 'h1', label: 'Titolo' },
          { value: 'h2', label: 'Sottotitolo' },
          { value: 'pre', label: 'Codice' },
        ]}
      />
      <MacSelect
        value={fontFamily}
        onChange={onChangeFontFamily}
        options={[
          { value: 'Helvetica', label: 'Helvetica' },
          { value: 'SF Pro Text', label: 'SF Pro' },
          { value: 'Inter Variable', label: 'Inter' },
          { value: 'Menlo', label: 'Menlo' },
        ]}
      />
      <MacSelect
        value={fontWeight}
        onChange={onChangeFontWeight}
        options={[
          { value: 'Regular', label: 'Regular' },
          { value: 'Medium', label: 'Medium' },
          { value: 'Bold', label: 'Bold' },
        ]}
      />
      <MacSelect
        value={fontSize}
        onChange={onChangeFontSize}
        options={[
          { value: '10', label: '10' },
          { value: '12', label: '12' },
          { value: '14', label: '14' },
          { value: '16', label: '16' },
          { value: '18', label: '18' },
          { value: '24', label: '24' },
        ]}
      />

      <div className="toolbar-dropdown-wrap">
        <button
          type="button"
          className="compose-color-swatch"
          style={{ backgroundColor: textColor }}
          onClick={onToggleColorOpen}
          title="Colore testo"
        />
        {colorOpen && (
          <div className="mac-select-menu compose-color-pop">
            {['#000000', '#1d1d1f', '#0a84ff', '#ff453a', '#30d158', '#ff9f0a'].map(
              (hex) => (
                <button
                  key={hex}
                  type="button"
                  className="compose-color-swatch"
                  style={{ backgroundColor: hex }}
                  onClick={() => onSelectColor(hex)}
                />
              )
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        className="tb-btn"
        onClick={() => onApplyFormat('removeFormat')}
        title="Cancella formattazione"
      >
        <RemoveFormatting size={13} />
      </button>

      <div className="tb-segmented">
        <button type="button" className="tb-btn" onClick={() => onApplyFormat('bold')} title="Grassetto">
          <Bold size={12} />
        </button>
        <button type="button" className="tb-btn" onClick={() => onApplyFormat('italic')} title="Corsivo">
          <Italic size={12} />
        </button>
        <button type="button" className="tb-btn" onClick={() => onApplyFormat('underline')} title="Sottolineato">
          <Underline size={12} />
        </button>
        <button type="button" className="tb-btn" onClick={() => onApplyFormat('strikeThrough')} title="Barrato">
          <Strikethrough size={12} />
        </button>
      </div>

      <div className="tb-segmented">
        <button
          type="button"
          className={`tb-btn ${alignment === 'left' ? 'active' : ''}`}
          onClick={() => onChangeAlignment('left')}
          title="Allinea a sinistra"
        >
          <AlignLeft size={12} />
        </button>
        <button
          type="button"
          className={`tb-btn ${alignment === 'center' ? 'active' : ''}`}
          onClick={() => onChangeAlignment('center')}
          title="Centra"
        >
          <AlignCenter size={12} />
        </button>
        <button
          type="button"
          className={`tb-btn ${alignment === 'right' ? 'active' : ''}`}
          onClick={() => onChangeAlignment('right')}
          title="Allinea a destra"
        >
          <AlignRight size={12} />
        </button>
      </div>

      <div className="tb-segmented toolbar-dropdown-wrap">
        <button
          type="button"
          className="tb-btn"
          onClick={() => onApplyFormat('insertUnorderedList')}
          title="Elenco puntato"
          style={{ gap: 2 }}
        >
          <List size={12} />
          <ChevronDown size={10} />
        </button>
      </div>
    </div>
  );
};

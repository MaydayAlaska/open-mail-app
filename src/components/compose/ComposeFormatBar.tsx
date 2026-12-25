import React from 'react';
import { AppIcon } from '../AppIcon';
import { MacSelect } from '../MacSelect';
import { t } from '../../i18n';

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
          { value: 'p', label: t('compose.body') },
          { value: 'h1', label: t('compose.title') },
          { value: 'h2', label: t('compose.subtitle') },
          { value: 'pre', label: t('compose.code') },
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
          title={t('compose.textColor')}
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
        title={t('compose.clearFormatting')}
      >
        <AppIcon id="clearFormat" size={13} />
      </button>

      <div className="tb-segmented">
        <button type="button" className="tb-btn" onClick={() => onApplyFormat('bold')} title={t('compose.bold')}>
          <AppIcon id="bold" size={12} />
        </button>
        <button type="button" className="tb-btn" onClick={() => onApplyFormat('italic')} title={t('compose.italic')}>
          <AppIcon id="italic" size={12} />
        </button>
        <button type="button" className="tb-btn" onClick={() => onApplyFormat('underline')} title={t('compose.underline')}>
          <AppIcon id="underline" size={12} />
        </button>
        <button type="button" className="tb-btn" onClick={() => onApplyFormat('strikeThrough')} title={t('compose.strikethrough')}>
          <AppIcon id="strikethrough" size={12} />
        </button>
      </div>

      {/* Sinistra e destra qui sono quelle vere: l'ordine non si specchia. */}
      <div className="tb-segmented" dir="ltr">
        <button
          type="button"
          className={`tb-btn ${alignment === 'left' ? 'active' : ''}`}
          onClick={() => onChangeAlignment('left')}
          title={t('compose.alignLeft')}
        >
          <AppIcon id="alignLeft" size={12} />
        </button>
        <button
          type="button"
          className={`tb-btn ${alignment === 'center' ? 'active' : ''}`}
          onClick={() => onChangeAlignment('center')}
          title={t('compose.center')}
        >
          <AppIcon id="alignCenter" size={12} />
        </button>
        <button
          type="button"
          className={`tb-btn ${alignment === 'right' ? 'active' : ''}`}
          onClick={() => onChangeAlignment('right')}
          title={t('compose.alignRight')}
        >
          <AppIcon id="alignRight" size={12} />
        </button>
      </div>

      <div className="tb-segmented toolbar-dropdown-wrap">
        <button
          type="button"
          className="tb-btn"
          onClick={() => onApplyFormat('insertUnorderedList')}
          title={t('compose.bulletedList')}
          style={{ gap: 2 }}
        >
          <AppIcon id="list" size={12} />
          <AppIcon id="chevronDown" size={10} />
        </button>
      </div>
    </div>
  );
};

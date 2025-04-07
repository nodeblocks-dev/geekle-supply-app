import './styles.css';

import {Icon, IconProps, Typography} from '@basaldev/blocks-frontend-framework';
import {useEffect, useRef, useState} from 'react';

import cx from '../../utils/cx';

export type SelectStatusProps = {
  value?: string;
  options: {label: string; value: string; icon?: IconProps['icon']}[];
  onChange?: (status: string) => void;
  name?: string;
  isDisabled?: boolean;
  prefixText?: string;
  position?: 'top' | 'bottom';
  className?: string;
  style?: React.CSSProperties;
};

export const SelectWithIcons = ({
  value,
  onChange,
  options = [],
  name,
  isDisabled,
  prefixText,
  position = 'bottom',
  className,
  style,
}: SelectStatusProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(option => option.value === value);

  const handleToggleDropdown = () => {
    if (!isDisabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleOptionSelect = (optionValue: string) => {
    onChange?.(optionValue);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={cx('select-with-icons-container', className)} ref={ref} style={style}>
      <div className={cx('select-with-icons-selected', isDisabled && 'disabled')} onClick={handleToggleDropdown}>
        {prefixText && <span className="select-with-icons-prefix-text">{prefixText}</span>}
        <div className="select-with-icons-value">
          {selectedOption?.icon && <Icon icon={selectedOption.icon} />}
          <span>{selectedOption?.label || 'Select an option'}</span>
        </div>
        <Icon icon="keyboard_arrow_down" />
      </div>

      {isOpen && (
        <div className={cx('select-with-icons-dropdown', position)}>
          {options.map((option, index) => (
            <div
              key={index}
              className={cx('select-with-icons-option', option.value === value && 'selected')}
              onClick={() => handleOptionSelect(option.value)}
            >
              {option.icon && <Icon icon={option.icon} />}
              <Typography>{option.label}</Typography>
            </div>
          ))}
        </div>
      )}
      <select
        name={name}
        value={value}
        disabled={isDisabled}
        style={{display: 'none'}}
        onChange={e => onChange?.(e.target.value)}
      >
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export const SelectWithIconsOption = ({
  label,
  icon,
  onClick,
}: {
  label: string;
  icon?: IconProps['icon'];
  onClick: () => void;
}) => {
  return (
    <option className="select-with-icons-option" onClick={onClick}>
      {icon && <Icon icon={icon} />}
      <Typography>{label}</Typography>
    </option>
  );
};

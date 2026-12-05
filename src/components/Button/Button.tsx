import React from 'react';
import styled, { css } from 'styled-components';
import { theme } from '../../theme';

export interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary';
  href?: string;
  disabled?: boolean;
  onClick?: () => void;
}

interface StyleProps {
  $variant: 'primary' | 'secondary';
  $disabled: boolean;
}

const buttonStyles = css<StyleProps>`
  display: inline-block;
  padding: 10px 22px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  border: 2px solid ${({ $disabled }) => ($disabled ? theme.disabledBg : theme.primary)};
  background-color: ${({ $variant, $disabled }) =>
    $disabled
      ? theme.disabledBg
      : $variant === 'primary'
        ? theme.primary
        : 'transparent'};
  color: ${({ $variant, $disabled }) =>
    $disabled ? theme.disabledText : $variant === 'primary' ? '#ffffff' : theme.primary};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${({ $variant, $disabled }) =>
      $disabled
        ? theme.disabledBg
        : $variant === 'primary'
          ? theme.primaryDark
          : '#eff6ff'};
  }
`;

const StyledButton = styled.button<StyleProps>`
  ${buttonStyles}
`;

const StyledLink = styled.a<StyleProps>`
  ${buttonStyles}
`;

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'primary',
  href,
  disabled = false,
  onClick,
}) => {
  if (href && !disabled) {
    return (
      <StyledLink
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        $variant={variant}
        $disabled={false}
      >
        {label}
      </StyledLink>
    );
  }

  return (
    <StyledButton
      type="button"
      onClick={onClick}
      disabled={disabled}
      $variant={variant}
      $disabled={disabled}
    >
      {label}
    </StyledButton>
  );
};

export default Button;

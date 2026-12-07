import styled from 'styled-components';
import { placeholderImage } from '../placeholder';
import { CardProps } from './Card.types';

const StyledCard = styled.div<{ $backgroundColor: string; $disabled: boolean }>`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 320px;
  overflow: hidden;
  border: 1px solid #dddddd;
  border-radius: 8px;
  background-color: ${(props) => (props.$disabled ? '#cccccc' : props.$backgroundColor)};
  color: ${(props) => (props.$disabled ? '#666666' : '#222222')};
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'default')};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: ${(props) => (props.$disabled ? 'none' : 'translateY(-4px)')};
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  }

  img {
    display: block;
    width: 100%;
    opacity: ${(props) => (props.$disabled ? 0.5 : 1)};
    filter: ${(props) => (props.$disabled ? 'grayscale(100%)' : 'none')};
  }

  .card-body {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 16px;
  }

  h3 {
    margin: 0 0 8px 0;
  }

  p {
    margin: 0;
    line-height: 1.5;
  }

  .card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 14px 0 0;
    padding: 0;
    list-style: none;
  }

  .card-tags li {
    padding: 3px 10px;
    border-radius: 999px;
    background-color: ${(props) => (props.$disabled ? '#bbbbbb' : '#e3f2fd')};
    color: ${(props) => (props.$disabled ? '#666666' : '#0d47a1')};
    font-size: 13px;
    font-weight: 600;
  }

  .card-link {
    display: inline-block;
    margin-top: auto;
    padding-top: 16px;
    color: ${(props) => (props.$disabled ? '#666666' : '#1976d2')};
    font-weight: bold;
    text-decoration: none;
  }

  a.card-link:hover {
    text-decoration: underline;
  }

  @media (max-width: 600px) {
    max-width: 100%;
  }
`;

export const Card = ({
  title = 'Card title',
  text = 'This is some card text.',
  imageUrl = placeholderImage,
  backgroundColor = '#ffffff',
  disabled = false,
  link,
  linkText = 'View project',
  tags = [],
}: CardProps) => {
  return (
    <StyledCard
      data-testid="card"
      $backgroundColor={backgroundColor}
      $disabled={disabled}
    >
      <img src={imageUrl} alt={title} />
      <div className="card-body">
        <h3>{title}</h3>
        <p>{text}</p>
        {tags.length > 0 && (
          <ul className="card-tags" aria-label="Tech list">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        {link &&
          (disabled ? (
            <span className="card-link">{linkText}</span>
          ) : (
            <a
              className="card-link"
              href={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {linkText}
            </a>
          ))}
      </div>
    </StyledCard>
  );
};

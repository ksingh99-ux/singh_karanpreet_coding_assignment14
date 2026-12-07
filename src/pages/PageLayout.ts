import styled from 'styled-components';

export const Page = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 20px 56px;
`;

export const PageTitle = styled.h1`
  margin: 0 0 12px;
  color: #0d47a1;
  font-size: 36px;
`;

export const SectionTitle = styled.h2`
  display: inline-block;
  margin: 40px 0 16px;
  padding-bottom: 4px;
  border-bottom: 3px solid #1976d2;
  color: #1a2b49;
  font-size: 26px;
`;

export const Panel = styled.div`
  margin-top: 8px;
  padding: 24px;
  border-radius: 12px;
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
`;

export const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  justify-items: center;
  gap: 24px;
  margin-top: 24px;
`;

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 16px 0;
`;

export const CodeBlock = styled.pre`
  overflow-x: auto;
  margin: 8px 0 0;
  padding: 16px;
  border-radius: 8px;
  background-color: #1e1e1e;
  color: #d4d4d4;
  font-family: 'Cascadia Code', 'Fira Code', Consolas, monospace;
  font-size: 15px;
  line-height: 1.6;
`;

import { Link } from "react-router-dom";
import styled from "styled-components";

import { colors } from "./SusurrusLayout";

const Brand = styled.p`
  font-family: "Georgia", "Times New Roman", serif;
  font-size: 13px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${colors.stamp};
  margin: 0 0 8px;
`;

const Title = styled.h1`
  font-family: "Georgia", "Times New Roman", serif;
  font-weight: 400;
  font-size: 32px;
  line-height: 1.2;
  color: ${colors.ink};
  margin: 0 0 12px;
`;

const Lead = styled.p`
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    sans-serif;
  font-size: 15px;
  line-height: 1.65;
  color: ${colors.inkSecondary};
  margin: 0 0 28px;
`;

const List = styled.ul`
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    sans-serif;
  font-size: 15px;
  line-height: 1.8;
  color: ${colors.inkSecondary};
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid ${colors.border};

  li {
    border-bottom: 1px solid ${colors.border};
    padding: 14px 0;
  }

  a {
    color: ${colors.ink};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  .lang {
    color: ${colors.inkMuted};
    margin: 0 6px;
  }
`;

/** Índice de documentos legales de la app Susurrus. */
const SusurrusIndex = () => (
  <>
    <Brand>Susurrus</Brand>
    <Title>Documentos</Title>
    <Lead>
      Algo que descubrir. Política de privacidad y términos de uso, en español e
      inglés. La URL de privacidad es la que usa Google Play.
    </Lead>
    <List>
      <li>
        <Link to="/susurrus/privacidad">Política de privacidad</Link>
        <span className="lang">·</span>
        <Link to="/susurrus/privacy">Privacy Policy</Link>
      </li>
      <li>
        <Link to="/susurrus/terminos">Términos de uso</Link>
        <span className="lang">·</span>
        <Link to="/susurrus/terms">Terms of Use</Link>
      </li>
    </List>
  </>
);

export default SusurrusIndex;

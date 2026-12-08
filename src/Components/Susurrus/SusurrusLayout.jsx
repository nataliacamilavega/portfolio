import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import styled, { createGlobalStyle } from "styled-components";

/** Paleta cercana a Susurrus (papel / tinta), sin depender del tema del portfolio. */
const colors = {
  background: `#F0F1F2`,
  surface: `#FCFCFD`,
  ink: `#111214`,
  inkSecondary: `#43464B`,
  inkMuted: `#62666D`,
  border: `#D3D6DA`,
  stamp: `#6E1F2C`,
};

const GlobalDoc = createGlobalStyle`
  html {
    background-color: ${colors.background};
  }

  body {
    background-color: ${colors.background};
    color: ${colors.ink};
  }
`;

const Shell = styled.div`
  min-height: 100vh;
  background: ${colors.background};
  color: ${colors.ink};
  padding: 32px 16px 48px;
  box-sizing: border-box;

  @media (max-width: 640px) {
    padding: 0;
  }
`;

const Paper = styled.main`
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 2px;
  box-shadow: 0 1px 0 rgba(17, 18, 20, 0.04);
  padding: 40px 40px 56px;
  box-sizing: border-box;

  @media (max-width: 640px) {
    max-width: none;
    min-height: 100vh;
    border: none;
    border-radius: 0;
    box-shadow: none;
    padding: 32px 20px 48px;
  }
`;

export { colors };

/**
 * Layout solo para documentos legales de las apps (Susurrus, Storlit): sin navbar ni footer del
 * portfolio.
 *
 * @example
 * <SusurrusLayout title="Storlit — Privacidad" />
 *
 * @param {{ title?: string }} props
 */
const SusurrusLayout = ({ title = `Susurrus — Documentos` }) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return (
    <Shell>
      <GlobalDoc />
      <Paper id="main">
        <Outlet />
      </Paper>
    </Shell>
  );
};

export default SusurrusLayout;

import { Link } from "react-router-dom";
import styled from "styled-components";

import { CONTACT_EMAIL, legalDocs } from "./content";
import { colors } from "./SusurrusLayout";

const DocNav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  font-family: "Georgia", "Times New Roman", serif;
  font-size: 14px;
  margin-bottom: 28px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${colors.border};

  a {
    color: ${colors.inkSecondary};
    text-decoration: none;
    border-bottom: 1px solid transparent;

    &:hover {
      color: ${colors.ink};
      border-bottom-color: ${colors.ink};
    }
  }
`;

const Brand = styled.span`
  font-family: "Georgia", "Times New Roman", serif;
  font-size: 13px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${colors.stamp};
  margin-bottom: 8px;
`;

const Title = styled.h1`
  font-family: "Georgia", "Times New Roman", serif;
  font-weight: 400;
  font-size: 28px;
  line-height: 1.25;
  color: ${colors.ink};
  margin: 0 0 8px;
`;

const Updated = styled.p`
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    sans-serif;
  font-size: 13px;
  color: ${colors.inkMuted};
  margin: 0 0 28px;
`;

const H2 = styled.h2`
  font-family: "Georgia", "Times New Roman", serif;
  font-weight: 400;
  font-size: 18px;
  line-height: 1.35;
  color: ${colors.ink};
  margin: 28px 0 10px;
`;

const P = styled.p`
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    sans-serif;
  font-size: 15px;
  line-height: 1.65;
  color: ${colors.inkSecondary};
  margin: 0 0 12px;
`;

const Ul = styled.ul`
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    sans-serif;
  font-size: 15px;
  line-height: 1.65;
  color: ${colors.inkSecondary};
  margin: 0 0 12px;
  padding-left: 1.2em;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const TableWrap = styled.div`
  width: 100%;
  overflow-x: auto;
  margin: 0 0 16px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: ${colors.inkSecondary};

  th,
  td {
    border: 1px solid ${colors.border};
    padding: 10px 12px;
    text-align: left;
    vertical-align: top;
  }

  th {
    font-weight: 500;
    color: ${colors.ink};
    background: ${colors.background};
  }
`;

const Mail = styled.a`
  color: ${colors.ink};
  text-decoration: underline;
  text-underline-offset: 2px;
`;

/** Renders **bold** segments and turns the contact email into a mailto link. */
function RichText({ text }) {
  const parts = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0;
  let match;
  let key = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(...linkifyEmail(text.slice(last, match.index), key));
      key += 10;
    }
    parts.push(
      <strong key={key++} style={{ color: colors.ink, fontWeight: 600 }}>
        {match[1]}
      </strong>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    parts.push(...linkifyEmail(text.slice(last), key));
  }
  return <>{parts}</>;
}

function linkifyEmail(chunk, keyBase) {
  if (!chunk.includes(CONTACT_EMAIL)) {
    return [chunk];
  }
  const [before, after] = chunk.split(CONTACT_EMAIL);
  return [
    before,
    <Mail key={keyBase} href={`mailto:${CONTACT_EMAIL}`}>
      {CONTACT_EMAIL}
    </Mail>,
    after,
  ];
}

function Block({ block }) {
  if (block.type === `h2`) {
    return <H2>{block.text}</H2>;
  }
  if (block.type === `ul`) {
    return (
      <Ul>
        {block.items.map((item) => (
          <li key={item.slice(0, 48)}>
            <RichText text={item} />
          </li>
        ))}
      </Ul>
    );
  }
  if (block.type === `table`) {
    return (
      <TableWrap>
        <Table>
          <thead>
            <tr>
              {block.headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, index) => (
                  <td key={`${row[0]}-${index}`}>
                    <RichText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </TableWrap>
    );
  }
  return (
    <P>
      <RichText text={block.text} />
    </P>
  );
}

/**
 * Página legal de una app (privacidad o términos) para Play Store y lectura pública. Sin más props
 * que `docId`, es la de Susurrus.
 *
 * @example
 * <LegalDoc brand="Storlit" docId="privacy" docs={storlitDocs} homePath={null} />
 *
 * @param {{ docId: string, docs?: typeof legalDocs, brand?: string, homePath?: string | null }} props
 */
const LegalDoc = ({
  brand = `Susurrus`,
  docId,
  docs = legalDocs,
  homePath = `/susurrus`,
}) => {
  const doc = docs[docId];
  if (!doc) return null;

  return (
    <>
      <DocNav aria-label="Document navigation">
        {homePath && <Link to={homePath}>{brand}</Link>}
        <Link to={doc.altLangPath}>{doc.altLangLabel}</Link>
        {doc.otherDocPath && (
          <Link to={doc.otherDocPath}>{doc.otherDocLabel}</Link>
        )}
      </DocNav>
      <Brand>{brand}</Brand>
      <Title>{doc.title}</Title>
      <Updated>{doc.updated}</Updated>
      {doc.blocks.map((block, index) => (
        <Block key={`${block.type}-${index}`} block={block} />
      ))}
    </>
  );
};

export default LegalDoc;

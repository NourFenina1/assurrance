import { models } from 'powerbi-client';
import { PowerBIEmbed } from 'powerbi-client-react';

export function PowerBIEmbedPanel({ title, embedUrl, reportId, accessToken }) {
  if (!embedUrl || !reportId || !accessToken) {
    return (
      <div className="embed-placeholder">
        <h4>{title}</h4>
        <p>Ajoutez les variables d'environnement correspondantes pour activer l'embarquement du rapport Power BI publié.</p>
      </div>
    );
  }

  return (
    <div className="embed-panel">
      <PowerBIEmbed
        embedConfig={{
          type: 'report',
          id: reportId,
          embedUrl,
          accessToken,
          tokenType: models.TokenType.Embed,
          settings: {
            panes: {
              filters: { visible: false },
              pageNavigation: { visible: true }
            },
            background: models.BackgroundType.Transparent
          }
        }}
        cssClassName="powerbi-frame"
      />
    </div>
  );
}

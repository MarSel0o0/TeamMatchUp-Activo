import { RIOT_LEGAL_NOTICE } from '../utils/copy';
import './riotLegalNotice.css';

/**
 * Aviso legal que Riot Games pide a los proyectos que usan su API: el proyecto no está respaldado
 * por Riot Games. Texto fijo en inglés (`RIOT_LEGAL_NOTICE`), tal como lo redacta Riot; el aspecto
 * sale de las clases `note` existentes. Va en el pie de la portada, de la puerta de entrada y de la
 * aplicación, para que se vea en todas las pantallas.
 */
export function RiotLegalNotice({ className }: { className?: string }) {
  const classes = className
    ? `note note--faint riot-legal ${className}`
    : 'note note--faint riot-legal';
  return (
    <p className={classes} lang="en">
      {RIOT_LEGAL_NOTICE}
    </p>
  );
}

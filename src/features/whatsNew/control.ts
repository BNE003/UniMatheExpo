/**
 * Erlaubt Bildschirmen innerhalb der App, „Neu in UniMathe 2.0“ erneut zu öffnen (in iOS aus den
 * Einstellungen). Wird von der App-Wurzel bereitgestellt.
 */
import { createContext, useContext } from 'react';

export const WhatsNewContext = createContext<() => void>(() => {});

export const useOpenWhatsNew = () => useContext(WhatsNewContext);

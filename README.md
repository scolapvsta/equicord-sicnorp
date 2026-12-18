# Sicnorp per Equicord

**Sicnorp** aggiunge un terzo pulsante al popup delle chiamate private di Discord. Premilo per rifiutare la chiamata e inviare `sicnorp` nella chat da cui è partita, anche se hai un’altra conversazione aperta.

[Scarica il plugin (.zip)](https://github.com/scolapvsta/equicord-sicnorp/releases/latest/download/sicnorp.zip) · [Guida ai plugin di Equicord](https://docs.equicord.org/installing/custom-plugin/)

<img src="preview.png" width="320" alt="Anteprima simulata. Declina in alto, Accetta in basso a sinistra e Sicnorp in basso a destra."/>

| Pulsante | Cosa succede |
| --- | --- |
| 🔴 Declina | Rifiuta la chiamata senza inviare messaggi. |
| 🟢 Accetta | Risponde alla chiamata. |
| 🟣 Sicnorp | Rifiuta la chiamata e, dopo la conferma del rifiuto, invia `sicnorp` una sola volta. |

**Nelle chiamate di gruppo il messaggio è visibile a tutto il gruppo.** Il plugin si attiva al clic. Non risponde da solo e non richiede token o servizi esterni.

## Installazione

Serve una [copia di Equicord compilata dai sorgenti](https://docs.equicord.org/installing/). Lo ZIP contiene il plugin da includere nella compilazione. Scegli uno dei due metodi.

### Con lo ZIP

1. Estrai [sicnorp.zip](https://github.com/scolapvsta/equicord-sicnorp/releases/latest/download/sicnorp.zip) nella cartella `src/userplugins` di Equicord. Crea la cartella se manca.
2. Verifica che `index.tsx` e `style.css` siano direttamente in `src/userplugins/sicnorp/`.
3. Dalla radice di Equicord esegui `pnpm build`, poi riavvia il client.

### Con Git

Dalla radice di Equicord, con le dipendenze già installate, esegui questi comandi.

```sh
git clone https://github.com/scolapvsta/equicord-sicnorp.git src/userplugins/sicnorp
pnpm build
```

Riavvia il client. Se usi **Equibop**, seleziona la cartella `dist` della tua compilazione nelle [impostazioni per sviluppatori](https://equibop.org/wiki/linux/dev-build/). Se usi **Equicord Web**, compila con `pnpm buildWeb` e ricarica l’estensione personalizzata nel browser.

## Prova e disattivazione

In **Impostazioni utente → Equicord → Plugin**, cerca **Sicnorp**. È abilitato di default. Quando ricevi una chiamata, tieni aperta una chat diversa da quella del chiamante per vedere il popup. Il pulsante viola invia un messaggio reale.

Puoi disattivarlo dalla stessa schermata e riavviare il client. Per rimuoverlo dalla compilazione, togli la cartella `src/userplugins/sicnorp` e ricompila.

## Compatibilità

Verificato con [Equicord 1.15.22.5](https://github.com/Equicord/Equicord/tree/5e7e680dd4dbfe865069a322565c50440948539d) ed Equibop 3.3.6. I test hanno coperto la compilazione, il popup simulato, i clic ripetuti e gli errori di invio. La consegna in una chiamata reale non è stata verificata.

Il plugin modifica solo il popup interno delle chiamate private, singole o di gruppo. Le notifiche di sistema e le chiamate dei server restano invariate. Gli aggiornamenti di Discord possono cambiare il popup e richiedere un aggiornamento del plugin.

Progetto indipendente. I [termini di Discord](https://discord.com/terms) vietano le modifiche non autorizzate al client. L’uso può comportare restrizioni sull’account.

[Licenza GPL-3.0-or-later](LICENSE)

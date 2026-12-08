import { CONTACT_EMAIL } from "../Susurrus/content";

/** Política de privacidad de Storlit, en español y en inglés. Se renderiza con el LegalDoc de Susurrus. */

/** @type {Record<string, { title: string, updated: string, altLangPath: string, altLangLabel: string, blocks: import("../Susurrus/content").Block[] }>} */
export const storlitDocs = {
  privacidad: {
    title: `Política de privacidad de Storlit`,
    updated: `Última actualización: 8 de diciembre de 2026.`,
    altLangPath: `/storlit/privacy`,
    altLangLabel: `English`,
    blocks: [
      {
        type: `p`,
        text: `Storlit es un reproductor de audiolibros para tus propios archivos. No tiene cuentas, no muestra publicidad, no mide cómo usas la app y no se conecta a ningún servidor de Storlit. Esta política explica qué se guarda en tu teléfono y qué puede salir de él.`,
      },
      {
        type: `p`,
        text: `La app la desarrolla y la opera **Natalia Vega**, persona física, desde Argentina.`,
      },
      {
        type: `p`,
        text: `Si este texto y la versión en inglés no dicen lo mismo, vale el español, salvo que una norma obligatoria de tu país diga otra cosa.`,
      },
      { type: `h2`, text: `Tus audiolibros` },
      {
        type: `p`,
        text: `Storlit reproduce los audiolibros que eliges en tu teléfono: una carpeta o archivos sueltos. Para leer la carpeta, Android te pide que le des acceso a la app, y puedes quitárselo cuando quieras desde los ajustes del teléfono. La app solo copia, mueve o borra archivos cuando tú se lo pides.`,
      },
      {
        type: `p`,
        text: `**Tus archivos no se suben a ningún lado ni se comparten con nadie.**`,
      },
      { type: `h2`, text: `Lo que se guarda en tu teléfono` },
      {
        type: `p`,
        text: `La app guarda en su almacenamiento local:`,
      },
      {
        type: `ul`,
        items: [
          `Tu biblioteca: el título, el autor, la tapa y los capítulos que la app lee de cada archivo, y dónde está cada archivo en el teléfono.`,
          `Por dónde vas en cada libro, qué capítulos terminaste, la velocidad de cada libro y tus marcadores.`,
          `Tus preferencias: idioma, apariencia, orden de la biblioteca, cuánto saltan los botones para adelantar y retroceder, la velocidad por defecto, los minutos del temporizador y si ya viste la guía de inicio.`,
        ],
      },
      {
        type: `p`,
        text: `La primera vez que abres la app, se mira el idioma del teléfono para empezar en español o en inglés. Mientras escuchas, Android muestra una notificación con el título, la tapa y los controles, también en la pantalla de bloqueo. Todo eso pasa dentro del teléfono.`,
      },
      {
        type: `p`,
        text: `Nada de esto se envía a Natalia ni a un servidor de Storlit. **Si borras la app, se borra todo**, menos tus archivos de audio, que quedan donde estaban.`,
      },
      {
        type: `p`,
        text: `Si tienes activada la copia de seguridad de Android, el sistema puede incluir estos datos (no tus archivos de audio) en la copia de tu cuenta de Google, que Google guarda según su propia política. Puedes desactivarla desde los ajustes del teléfono.`,
      },
      { type: `h2`, text: `Lo que sale del teléfono` },
      {
        type: `p`,
        text: `Storlit no envía datos por su cuenta. Solo sale algo cuando tú lo decides:`,
      },
      {
        type: `table`,
        headers: [`Cuándo`, `Qué pasa`],
        rows: [
          [
            `Si tocas «Escríbenos»`,
            `La app abre tu app de correo con un mensaje ya armado que incluye la versión de la app, la versión del sistema y el idioma. El correo lo envías tú, y puedes leerlo y cambiarlo antes. Si lo envías, Natalia lo usa solo para responderte y resolver el problema.`,
          ],
          [
            `Al instalar y actualizar`,
            `Google Play se encarga de la descarga y las actualizaciones de la app, y trata los datos de tu cuenta según sus propias políticas.`,
          ],
        ],
      },
      {
        type: `p`,
        text: `No vendemos datos, no hay publicidad y no hay seguimiento entre apps.`,
      },
      { type: `h2`, text: `Lo que no pedimos` },
      {
        type: `p`,
        text: `No pedimos nombre, email ni teléfono para usar la app.`,
      },
      { type: `h2`, text: `Menores` },
      {
        type: `p`,
        text: `La app no está dirigida a niños, no muestra publicidad y no pide datos personales.`,
      },
      { type: `h2`, text: `Tus derechos` },
      {
        type: `p`,
        text: `Tus datos están solo en tu teléfono, así que los manejas tú: puedes borrar marcadores, eliminar libros de la biblioteca o borrar la app para eliminar todo. Si nos escribiste y quieres que borremos ese correo, pídelo a la misma dirección.`,
      },
      {
        type: `p`,
        text: `Para consultas sobre privacidad: ${CONTACT_EMAIL}.`,
      },
      { type: `h2`, text: `Cambios en esta política` },
      {
        type: `p`,
        text: `Si más adelante la app envía algún dato que hoy no envía (por ejemplo, para detectar errores o guardar una copia en la nube), esta política se actualiza **antes** de activarlo.`,
      },
    ],
  },

  privacy: {
    title: `Storlit Privacy Policy`,
    updated: `Last updated: December 8, 2026.`,
    altLangPath: `/storlit/privacidad`,
    altLangLabel: `Español`,
    blocks: [
      {
        type: `p`,
        text: `Storlit is an audiobook player for your own files. It has no accounts, shows no ads, doesn’t measure how you use the app, and doesn’t connect to any Storlit server. This policy explains what is stored on your phone and what can leave it.`,
      },
      {
        type: `p`,
        text: `The app is built and run by **Natalia Vega**, an individual based in Argentina.`,
      },
      {
        type: `p`,
        text: `If this text and the Spanish version differ, the Spanish version applies, unless a mandatory rule in your country says otherwise.`,
      },
      { type: `h2`, text: `Your audiobooks` },
      {
        type: `p`,
        text: `Storlit plays the audiobooks you choose on your phone: a folder or individual files. To read the folder, Android asks you to give the app access, and you can take it back anytime in your phone’s settings. The app only copies, moves or deletes files when you ask it to.`,
      },
      {
        type: `p`,
        text: `**Your files are never uploaded or shared with anyone.**`,
      },
      { type: `h2`, text: `What is stored on your phone` },
      {
        type: `p`,
        text: `The app keeps this in its local storage:`,
      },
      {
        type: `ul`,
        items: [
          `Your library: the title, author, cover and chapters the app reads from each file, and where each file is on your phone.`,
          `Where you are in each book, which chapters you’ve finished, each book’s speed, and your bookmarks.`,
          `Your preferences: language, appearance, library order, how far the skip buttons jump, your default speed, your sleep timer minutes, and whether you’ve seen the welcome guide.`,
        ],
      },
      {
        type: `p`,
        text: `The first time you open the app, it checks your phone’s language to start in English or Spanish. While you listen, Android shows a notification with the title, cover and controls, on the lock screen too. All of this happens on your phone.`,
      },
      {
        type: `p`,
        text: `None of this is sent to Natalia or to a Storlit server. **If you delete the app, all of it is deleted**, except your audio files, which stay where they were.`,
      },
      {
        type: `p`,
        text: `If you have Android backup turned on, the system may include this data (not your audio files) in your Google account’s backup, which Google keeps under its own policy. You can turn it off in your phone’s settings.`,
      },
      { type: `h2`, text: `What leaves your phone` },
      {
        type: `p`,
        text: `Storlit doesn’t send any data on its own. Something only leaves your phone when you decide:`,
      },
      {
        type: `table`,
        headers: [`When`, `What happens`],
        rows: [
          [
            `If you tap “Write to us”`,
            `The app opens your email app with a ready-made message that includes the app version, the system version and the language. You send the email yourself, and you can read and change it first. If you send it, Natalia uses it only to reply and fix the problem.`,
          ],
          [
            `When you install and update`,
            `Google Play handles downloading and updating the app, and treats your account data under its own policies.`,
          ],
        ],
      },
      {
        type: `p`,
        text: `We don’t sell data, there are no ads, and there’s no tracking across apps.`,
      },
      { type: `h2`, text: `What we don’t ask for` },
      {
        type: `p`,
        text: `We don’t ask for your name, email or phone number to use the app.`,
      },
      { type: `h2`, text: `Children` },
      {
        type: `p`,
        text: `The app isn’t aimed at children, shows no ads and doesn’t ask for personal data.`,
      },
      { type: `h2`, text: `Your rights` },
      {
        type: `p`,
        text: `Your data lives only on your phone, so you’re in control: you can delete bookmarks, remove books from your library, or delete the app to erase everything. If you wrote to us and want that email deleted, ask at the same address.`,
      },
      {
        type: `p`,
        text: `For privacy questions: ${CONTACT_EMAIL}.`,
      },
      { type: `h2`, text: `Changes to this policy` },
      {
        type: `p`,
        text: `If the app ever sends data it doesn’t send today (for example, to detect errors or keep a cloud copy), this policy will be updated **before** that’s turned on.`,
      },
    ],
  },
};

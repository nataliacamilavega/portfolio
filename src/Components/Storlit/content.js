import { CONTACT_EMAIL } from "../Susurrus/content";

/** Política de privacidad y términos de uso de Storlit, en español y en inglés. Se renderizan con el LegalDoc de Susurrus. */

/** @type {Record<string, { title: string, updated: string, altLangPath: string, altLangLabel: string, otherDocPath?: string, otherDocLabel?: string, blocks: import("../Susurrus/content").Block[] }>} */
export const storlitDocs = {
  privacidad: {
    title: `Política de privacidad de Storlit`,
    updated: `Última actualización: 1 de enero de 2027.`,
    altLangPath: `/storlit/privacy`,
    altLangLabel: `English`,
    otherDocPath: `/storlit/terminos`,
    otherDocLabel: `Términos de uso`,
    blocks: [
      {
        type: `p`,
        text: `Storlit es un reproductor de audiolibros para tus propios archivos. No tiene cuentas y no muestra publicidad. Las versiones que incluyen Google Analytics miden cómo se usa la app, solo para mejorarla, y nunca qué libros tienes ni cuáles escuchas. Además de eso, solo se conecta a internet para las compras de Storlit Plus, para las propinas, para descargar el modelo de voz que detecta capítulos y para buscar los datos de un libro, si usas esas funciones. Esta política explica qué se guarda en tu teléfono y qué puede salir de él.`,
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
        text: `**La app no sube tus archivos a ningún lado.** Un audiolibro o un fragmento solo sale del teléfono si tú decides enviarlo.`,
      },
      { type: `h2`, text: `Lo que se guarda en tu teléfono` },
      {
        type: `p`,
        text: `La app guarda en su almacenamiento local:`,
      },
      {
        type: `ul`,
        items: [
          `Tu biblioteca: el título, el autor, la tapa y los capítulos que la app lee de cada archivo, y dónde está cada archivo en el teléfono. También lo que cambias o agregas tú: títulos, tapas, capítulos, sagas y colecciones.`,
          `Por dónde vas en cada libro, qué capítulos terminaste, la velocidad de cada libro y tus marcadores con sus notas.`,
          `Cuánto escuchas cada día de cada libro, para mostrarte tus estadísticas. Se guarda aunque no tengas Storlit Plus, y sigue contando si eliminas el libro de la biblioteca.`,
          `Tus preferencias: idioma, apariencia y colores, cómo se ordena y se ve la biblioteca, cuánto saltan los botones para adelantar y retroceder, la velocidad por defecto, el temporizador, las opciones de audio y si ya viste la guía de inicio.`,
          `Si la app ya te pidió que la califiques, el día y la versión en que lo hizo, para no volver a pedirlo antes de tiempo.`,
          `Si compraste Storlit Plus o dejaste una propina, una copia de ese pago. La de Storlit Plus evita tener que preguntarle a la tienda cada vez que abres la app.`,
        ],
      },
      {
        type: `p`,
        text: `La primera vez que abres la app, se mira el idioma del teléfono para empezar en español o en inglés. Mientras escuchas, Android muestra una notificación con el título, la tapa y los controles, también en la pantalla de bloqueo. Todo eso pasa dentro del teléfono.`,
      },
      {
        type: `p`,
        text: `Si tu versión de la app incluye «Sacudir para seguir escuchando», el sensor de movimiento del teléfono se usa solo cuando el temporizador está por pausar el libro o acaba de pausarlo. Lo que mide no se guarda ni se envía, y puedes apagar esa opción cuando quieras.`,
      },
      {
        type: `p`,
        text: `Nada de esto se envía a Natalia ni a un servidor de Storlit. **Si borras la app, se borra todo**, menos tus archivos de audio y las copias de tu biblioteca que hayas guardado, que quedan donde estaban.`,
      },
      {
        type: `p`,
        text: `Si tienes activada la copia de seguridad de Android, el sistema puede incluir estos datos (no tus archivos de audio) en la copia de tu cuenta de Google, que Google guarda según su propia política. Puedes desactivarla desde los ajustes del teléfono.`,
      },
      { type: `h2`, text: `Lo que sale del teléfono` },
      {
        type: `p`,
        text: `Storlit nunca envía por su cuenta qué libros tienes, cuáles escuchas ni lo que escribes en tus marcadores. Solo sale algo en estos casos:`,
      },
      {
        type: `table`,
        headers: [`Cuándo`, `Qué pasa`],
        rows: [
          [
            `Mientras usas la app`,
            `Si tu versión de la app lo incluye, usa **Google Analytics para Firebase**, un servicio de Google, para saber qué funciona y qué mejorar. Le cuenta qué pantallas se abren, cuánto tiempo se usa la app y algunas acciones: agregar libros (cuántos y si vienen de la carpeta, sueltos o de otra app), empezar a escuchar un libro o llegar al final, compartir (si fue una imagen, un texto, un fragmento o un audiolibro, y de qué tipo), cómo termina una detección de capítulos, una compra o una propina (y, si se completa, qué fue y su precio), y cuándo se te pide calificar la app. También si tienes Storlit Plus, el idioma de la app y cuántos libros tienes, en grupos (por ejemplo, de 6 a 20). **Nunca se envían títulos, autores, archivos, audio ni notas**, así que no se sabe de qué libro se trata. Google recibe eso junto con un identificador de esta instalación que crea Firebase, el modelo, el sistema y el idioma del teléfono, la versión de la app y el país o la región, que deduce de la dirección IP. No se envía el identificador de publicidad. Los datos se usan solo para mejorar la app, nunca para publicidad, se guardan 14 meses y Google los trata según su propia política de privacidad.`,
          ],
          [
            `Para Storlit Plus`,
            `Cuando abres la app, compras o restauras una compra, la app consulta a RevenueCat si tienes Storlit Plus. Ver «Compras de Storlit Plus y propinas», más abajo.`,
          ],
          [
            `Si abres «Apoyar Storlit»`,
            `La app consulta a RevenueCat y a Google Play los montos de las propinas. Si dejas una, el pago se hace con Google Play y RevenueCat lo comprueba. Ver «Compras de Storlit Plus y propinas», más abajo.`,
          ],
          [
            `Si tocas «Escríbenos»`,
            `La app abre tu app de correo con un mensaje ya armado que incluye la versión de la app, la versión del sistema y el idioma. El correo lo envías tú, y puedes leerlo y cambiarlo antes. Si lo envías, Natalia lo usa solo para responderte y resolver el problema.`,
          ],
          [
            `Si detectas capítulos escuchando la voz`,
            `La primera vez en cada idioma, la app descarga un modelo de voz de unos 40 MB desde alphacephei.com, el sitio de Vosk, la herramienta de reconocimiento de voz que usa. Como en cualquier descarga, ese sitio ve tu dirección IP; no recibe nada de tu biblioteca ni de tu audio. El audio se analiza en tu teléfono y no sale de él. Puedes borrar los modelos cuando quieras desde Ajustes → Modelos de voz.`,
          ],
          [
            `Si buscas los datos de un libro en internet`,
            `Si tu versión de la app lo incluye, puedes completar el título, el autor y la tapa de un libro con **Open Library** (openlibrary.org), un catálogo público de Internet Archive. Cuando tocas «Buscar», la app le envía el texto del buscador, que empieza con el título y el autor del libro y puedes cambiar antes, y el idioma de la app. Las tapas de los resultados se descargan de ahí. Ese sitio ve tu dirección IP y la trata según su propia política (archive.org/about/terms). No recibe tu audio ni el resto de tu biblioteca, y **nada se envía si no tocas «Buscar»**.`,
          ],
          [
            `Si compartes algo`,
            `Cuando compartes tus marcadores, un audiolibro, un fragmento de audio o una imagen (de tus estadísticas, de un libro o de un marcador con su nota), la app se lo pasa a la app que elijas (por ejemplo, un chat o el correo). Desde ahí, vale la política de esa app.`,
          ],
          [
            `Si guardas una copia de tu biblioteca`,
            `Desde Ajustes → Copia de seguridad, la app crea un archivo con los datos de tus libros (también los nombres de los archivos), tu avance, capítulos, marcadores con sus notas, sagas, colecciones, tapas que elegiste y estadísticas. No incluye tus audios. **No es una copia en la nube de Storlit**: el archivo se guarda solo donde tú elijas y Natalia no lo recibe. Si eliges un servicio como Google Drive, vale la política de ese servicio. El archivo no está cifrado: quien lo tenga puede leerlo.`,
          ],
          [
            `Si calificas la app`,
            `El cartel para calificar y la ficha de la app son de Google Play. Google recibe tu calificación y la publica según sus propias políticas. La app no recibe lo que respondes.`,
          ],
          [
            `Al instalar y actualizar`,
            `Google Play se encarga de la descarga y las actualizaciones de la app, y trata los datos de tu cuenta según sus propias políticas.`,
          ],
        ],
      },
      {
        type: `p`,
        text: `No vendemos datos y no hay publicidad. No hay seguimiento entre apps: el identificador de Google Analytics es solo de Storlit.`,
      },
      { type: `h2`, text: `Compras de Storlit Plus y propinas` },
      {
        type: `p`,
        text: `Storlit Plus es un pago único y las propinas son pagos voluntarios. Todos se hacen con **Google Play**. Google cobra y maneja tus datos de pago según su propia política: Natalia nunca ve tu tarjeta ni tu nombre.`,
      },
      {
        type: `p`,
        text: `Para comprobar los pagos y devolverte Storlit Plus si reinstalas la app, Storlit usa **RevenueCat**, un servicio que trabaja por encargo de Natalia. RevenueCat recibe:`,
      },
      {
        type: `ul`,
        items: [
          `Un identificador anónimo que se crea en cada instalación. No es tu nombre, tu email ni tu cuenta de Google.`,
          `Tu historial de pagos en Storlit: qué compraste o qué propina dejaste, cuándo y el comprobante de Google Play.`,
          `La versión de la app y del sistema, y el país aproximado según tu conexión.`,
        ],
      },
      {
        type: `p`,
        text: `Se usa solo para saber si tienes Storlit Plus, restaurarlo, confirmar tu propina y que Natalia vea cuántas compras y propinas hubo. Viaja cifrado y RevenueCat lo guarda según su política de privacidad (revenuecat.com/privacy). Los datos de tu biblioteca y de lo que escuchas no se envían.`,
      },
      {
        type: `p`,
        text: `Al instalar la app de nuevo, la primera vez que la abres se le pregunta a Google Play qué compraste con tu cuenta, para devolverte Storlit Plus sin que tengas que hacer nada.`,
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
        text: `Tu biblioteca y tu avance están en tu teléfono y en las copias que tú guardes, así que los manejas tú: puedes borrar marcadores, eliminar libros de la biblioteca o borrar la app para eliminar todo. Las copias que guardaste las borras tú, donde las hayas puesto. Si nos escribiste y quieres que borremos ese correo, o quieres que se borre el registro de tus compras y propinas en RevenueCat o lo que Google Analytics midió en esta instalación, pídelo a la misma dirección. Borrar el registro de RevenueCat no anula los pagos: siguen en tu cuenta de Google Play, y Storlit Plus se puede restaurar.`,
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
    updated: `Last updated: January 1, 2027.`,
    altLangPath: `/storlit/privacidad`,
    altLangLabel: `Español`,
    otherDocPath: `/storlit/terms`,
    otherDocLabel: `Terms of Use`,
    blocks: [
      {
        type: `p`,
        text: `Storlit is an audiobook player for your own files. It has no accounts and shows no ads. Versions that include Google Analytics measure how the app is used, only to improve it, and never which books you have or listen to. Apart from that, it only connects to the internet for Storlit Plus purchases, for tips, to download the voice model that detects chapters, and to look up a book’s details, if you use those features. This policy explains what is stored on your phone and what can leave it.`,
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
        text: `**The app never uploads your files.** An audiobook or a clip only leaves your phone if you choose to send it.`,
      },
      { type: `h2`, text: `What is stored on your phone` },
      {
        type: `p`,
        text: `The app keeps this in its local storage:`,
      },
      {
        type: `ul`,
        items: [
          `Your library: the title, author, cover and chapters the app reads from each file, and where each file is on your phone. Also what you change or add yourself: titles, covers, chapters, series and collections.`,
          `Where you are in each book, which chapters you’ve finished, each book’s speed, and your bookmarks with their notes.`,
          `How long you listen to each book each day, to show you your stats. It’s kept even if you don’t have Storlit Plus, and it still counts if you remove the book from your library.`,
          `Your preferences: language, appearance and colors, how your library is sorted and shown, how far the skip buttons jump, your default speed, your sleep timer, your audio options, and whether you’ve seen the welcome guide.`,
          `If the app has already asked you to rate it, the day and the version when it did, so it doesn’t ask again too soon.`,
          `If you bought Storlit Plus or left a tip, a copy of that payment. The Storlit Plus one means the app doesn’t have to ask the store every time you open it.`,
        ],
      },
      {
        type: `p`,
        text: `The first time you open the app, it checks your phone’s language to start in English or Spanish. While you listen, Android shows a notification with the title, cover and controls, on the lock screen too. All of this happens on your phone.`,
      },
      {
        type: `p`,
        text: `If your version of the app includes “Shake to keep listening”, your phone’s motion sensor is used only when the sleep timer is about to pause the book or has just paused it. What it measures isn’t stored or sent, and you can turn that option off anytime.`,
      },
      {
        type: `p`,
        text: `None of this is sent to Natalia or to a Storlit server. **If you delete the app, all of it is deleted**, except your audio files and any library backups you saved, which stay where they were.`,
      },
      {
        type: `p`,
        text: `If you have Android backup turned on, the system may include this data (not your audio files) in your Google account’s backup, which Google keeps under its own policy. You can turn it off in your phone’s settings.`,
      },
      { type: `h2`, text: `What leaves your phone` },
      {
        type: `p`,
        text: `Storlit never sends on its own which books you have, which ones you listen to, or what you write in your bookmarks. Something only leaves your phone in these cases:`,
      },
      {
        type: `table`,
        headers: [`When`, `What happens`],
        rows: [
          [
            `While you use the app`,
            `If your version of the app includes it, it uses **Google Analytics for Firebase**, a Google service, to learn what works and what to improve. It reports which screens are opened, how long the app is used, and a few actions: adding books (how many, and whether they come from the folder, as single files or from another app), starting a book or reaching the end, sharing (whether it was an image, text, a clip or an audiobook, and what kind), how chapter detection, a purchase or a tip ends (and, if it goes through, what it was and its price), and when you’re asked to rate the app. Also whether you have Storlit Plus, the app’s language, and how many books you have, in ranges (for example, 6 to 20). **Titles, authors, files, audio and notes are never sent**, so there’s no way to tell which book it is. Google receives this along with an identifier for this installation created by Firebase, your phone’s model, system and language, the app version, and the country or region, which it infers from your IP address. The advertising identifier is not sent. The data is used only to improve the app, never for advertising, is kept for 14 months, and Google handles it under its own privacy policy.`,
          ],
          [
            `For Storlit Plus`,
            `When you open the app, buy or restore a purchase, the app checks with RevenueCat whether you have Storlit Plus. See “Storlit Plus purchases and tips” below.`,
          ],
          [
            `If you open “Support Storlit”`,
            `The app asks RevenueCat and Google Play for the tip amounts. If you leave one, you pay through Google Play and RevenueCat checks it. See “Storlit Plus purchases and tips” below.`,
          ],
          [
            `If you tap “Write to us”`,
            `The app opens your email app with a ready-made message that includes the app version, the system version and the language. You send the email yourself, and you can read and change it first. If you send it, Natalia uses it only to reply and fix the problem.`,
          ],
          [
            `If you detect chapters by voice`,
            `The first time in each language, the app downloads a voice model of about 40 MB from alphacephei.com, the site of Vosk, the speech-recognition tool it uses. As with any download, that site sees your IP address; it receives nothing about your library or your audio. The audio is analyzed on your phone and never leaves it. You can delete the models anytime from Settings → Voice models.`,
          ],
          [
            `If you look up a book’s details online`,
            `If your version of the app includes it, you can fill in a book’s title, author and cover with **Open Library** (openlibrary.org), a public catalog from the Internet Archive. When you tap “Search”, the app sends it the text in the search field, which starts with the book’s title and author and you can change first, and the app’s language. The covers in the results are downloaded from there. That site sees your IP address and handles it under its own policy (archive.org/about/terms). It doesn’t receive your audio or the rest of your library, and **nothing is sent unless you tap “Search”**.`,
          ],
          [
            `If you share something`,
            `When you share your bookmarks, an audiobook, an audio clip or an image (of your stats, a book, or a bookmark with its note), the app hands it to the app you choose (for example, a chat or your email). From there, that app’s policy applies.`,
          ],
          [
            `If you save a backup of your library`,
            `From Settings → Backup, the app creates a file with your books’ details (including file names), your progress, chapters, bookmarks with their notes, series, collections, covers you chose and stats. It doesn’t include your audio. **It isn’t a Storlit cloud backup**: the file is saved only where you choose, and Natalia doesn’t receive it. If you choose a service like Google Drive, that service’s policy applies. The file isn’t encrypted: anyone who has it can read it.`,
          ],
          [
            `If you rate the app`,
            `The rating prompt and the app’s store page belong to Google Play. Google receives your rating and publishes it under its own policies. The app doesn’t receive your answer.`,
          ],
          [
            `When you install and update`,
            `Google Play handles downloading and updating the app, and treats your account data under its own policies.`,
          ],
        ],
      },
      {
        type: `p`,
        text: `We don’t sell data and there are no ads. There’s no tracking across apps: the Google Analytics identifier belongs to Storlit only.`,
      },
      { type: `h2`, text: `Storlit Plus purchases and tips` },
      {
        type: `p`,
        text: `Storlit Plus is a one-time payment, and tips are voluntary payments. They’re all made through **Google Play**. Google charges you and handles your payment details under its own policy: Natalia never sees your card or your name.`,
      },
      {
        type: `p`,
        text: `To check payments and give you Storlit Plus back if you reinstall, Storlit uses **RevenueCat**, a service that works on Natalia’s behalf. RevenueCat receives:`,
      },
      {
        type: `ul`,
        items: [
          `An anonymous ID created for each install. It isn’t your name, your email or your Google account.`,
          `Your Storlit payment history: what you bought or which tip you left, when, and the Google Play receipt.`,
          `The app and system versions, and your approximate country based on your connection.`,
        ],
      },
      {
        type: `p`,
        text: `It’s used only to know whether you have Storlit Plus, restore it, confirm your tip, and let Natalia see how many purchases and tips there were. It travels encrypted, and RevenueCat keeps it under its privacy policy (revenuecat.com/privacy). Your library and what you listen to aren’t sent.`,
      },
      {
        type: `p`,
        text: `When you reinstall the app, the first time you open it the app asks Google Play what you bought with your account, so you get Storlit Plus back without doing anything.`,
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
        text: `Your library and progress live on your phone and in any backups you save, so you’re in control: you can delete bookmarks, remove books from your library, or delete the app to erase everything. Backups you saved are yours to delete, wherever you put them. If you wrote to us and want that email deleted, or want the record of your purchases and tips at RevenueCat or what Google Analytics measured for this installation deleted, ask at the same address. Deleting the RevenueCat record doesn’t cancel the payments: they stay in your Google Play account, and Storlit Plus can be restored.`,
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

  terminos: {
    title: `Términos de uso de Storlit`,
    updated: `Última actualización: 1 de enero de 2027.`,
    altLangPath: `/storlit/terms`,
    altLangLabel: `English`,
    otherDocPath: `/storlit/privacidad`,
    otherDocLabel: `Política de privacidad`,
    blocks: [
      {
        type: `p`,
        text: `Storlit («la app») es un reproductor de audiolibros para los archivos que ya tienes en tu teléfono. La desarrolla y la opera **Natalia Vega**, persona física, desde Argentina. Es un proyecto personal: no hay una empresa detrás ni un equipo de soporte.`,
      },
      {
        type: `p`,
        text: `Al instalar o usar la app aceptas estos términos, en la medida en que la ley lo permita. Las leyes de defensa del consumidor de Argentina y de tu país pueden limitar o dejar sin efecto alguna de estas cláusulas; si es así, prevalecen esas leyes. En pagos y reembolsos mandan las reglas de Google Play.`,
      },
      {
        type: `p`,
        text: `Si este texto y la versión en inglés no dicen lo mismo, vale el español, salvo que una norma obligatoria de tu país diga otra cosa.`,
      },
      { type: `h2`, text: `1. Qué es la app` },
      {
        type: `p`,
        text: `Storlit reproduce los audiolibros que eliges: retoma donde quedaste, muestra los capítulos, guarda marcadores y tiene velocidad y temporizador. **No vende ni presta audiolibros**: no trae contenido propio.`,
      },
      { type: `h2`, text: `2. Tus archivos` },
      {
        type: `p`,
        text: `Eres responsable de tener derecho a escuchar los archivos que abres en la app y a compartir los que envías. Storlit no quita protecciones anticopia ni sirve para conseguir audiolibros. Los archivos siguen siendo tuyos y quedan donde estaban: la app solo los copia, mueve o borra cuando tú se lo pides.`,
      },
      { type: `h2`, text: `3. Lo gratis, Storlit Plus y las propinas` },
      {
        type: `p`,
        text: `La app gratis incluye todo lo necesario para escuchar: la biblioteca, retomar donde quedaste, capítulos, marcadores, los atajos de velocidad (1×, 1.5× y 2×) y el temporizador de 15 minutos o al terminar el capítulo.`,
      },
      {
        type: `p`,
        text: `**Storlit Plus** es un pago único, sin suscripción, que se hace con Google Play. Según la versión de la app que tengas, desbloquea:`,
      },
      {
        type: `ul`,
        items: [
          `Cualquier velocidad, de 0.5× a 3×, saltar silencios y el realce de voz.`,
          `El temporizador con la duración que quieras, y que el volumen baje poco a poco antes de pausar.`,
          `Detectar los capítulos de un libro que no los trae, y crear y editar los capítulos.`,
          `Las tapas a tu gusto (el diseño, el color o tu propia imagen), el color de acento y la biblioteca en lista.`,
          `El modo ambiente y los widgets en la pantalla de inicio.`,
          `Las estadísticas de lo que escuchas y los fragmentos de 30 segundos de tus marcadores para compartir.`,
        ],
      },
      {
        type: `p`,
        text: `La lista de tu versión está en la app, en Ajustes → Storlit Plus. Si más adelante se suman funciones, quien ya lo compró las recibe sin pagar de nuevo. Pero la compra no obliga a publicar funciones nuevas ni a hacerlo con un ritmo fijo. La tienda muestra el precio en tu moneda antes de comprar.`,
      },
      {
        type: `p`,
        text: `**Storlit Plus no es «de por vida»**: dura mientras la app siga publicada y funcione en tu teléfono. Si la app deja de publicarse, la compra no da por sí sola derecho a una compensación más allá de lo que exijan la ley o la tienda.`,
      },
      {
        type: `p`,
        text: `Los reembolsos se piden en **Google Play**, que decide según sus reglas y la ley que corresponda. Si ya pasó el plazo de Google Play o te indica que hables con quien hizo la app, escribe a ${CONTACT_EMAIL}: Natalia revisa tu pedido y te responde. Si una compra se reembolsa, Storlit Plus deja de estar activo.`,
      },
      {
        type: `p`,
        text: `La compra queda en tu cuenta de Google. Si reinstalas la app o cambias de teléfono con la misma cuenta, Storlit Plus vuelve solo la primera vez que abres la app, y también puedes tocar «Restaurar compra».`,
      },
      {
        type: `p`,
        text: `**Las propinas son voluntarias.** Si tu versión de la app las incluye, puedes dejar una desde Ajustes → Apoyar Storlit. No desbloquean nada ni dan acceso a Storlit Plus: la app funciona igual con propina o sin ella. Puedes dejar más de una, y cada una es un pago aparte, no una suscripción.`,
      },
      {
        type: `p`,
        text: `Las propinas se pagan con Google Play, que muestra el monto en tu moneda antes de confirmar. Ayudan a mantener Storlit, pero no obligan a publicar funciones nuevas. No son una donación a una organización benéfica, así que no sirven para descontar impuestos.`,
      },
      {
        type: `p`,
        text: `Los reembolsos de las propinas siguen las mismas reglas que los de Storlit Plus. Al reinstalar la app, las propinas no se restauran, porque no hay nada que recuperar.`,
      },
      { type: `h2`, text: `4. Tu biblioteca queda en el teléfono` },
      {
        type: `p`,
        text: `Tu biblioteca, por dónde vas en cada libro, tus marcadores y tus preferencias se guardan **solo en tu teléfono**. Si borras la app, eso **se pierde** (tus archivos de audio no). **Storlit no tiene copia en la nube** ni guarda nada por ti. Para no perderlo o pasarlo a otro teléfono, puedes guardar gratis una copia en un archivo desde Ajustes → Copia de seguridad, si tu versión de la app la incluye. Esa copia no se actualiza sola, no lleva tus archivos de audio ni tus preferencias, y cuidarla depende de ti. Si algún día hay copia en la nube, se explicará aquí y en la política de privacidad antes de activarla.`,
      },
      { type: `h2`, text: `5. Disponibilidad y cambios en la app` },
      {
        type: `p`,
        text: `La app funciona sin conexión, salvo para comprar o restaurar Storlit Plus, para dejar una propina, para buscar los datos de un libro y para descargar, la primera vez, el modelo de voz que detecta capítulos. Depende de tu teléfono, de su sistema y de los formatos que pueda leer; no se garantiza que funcione con todos los archivos ni en todos los teléfonos.`,
      },
      {
        type: `p`,
        text: `Natalia puede cambiar o discontinuar la app o alguna función, con el aviso que exijan la ley y la tienda. Lo que incluye Storlit Plus no se quita a quien ya lo compró mientras la app siga publicada, salvo que lo exijan la ley, la tienda o un cambio del sistema que lo haga imposible.`,
      },
      { type: `h2`, text: `6. Responsabilidad` },
      {
        type: `p`,
        text: `La app se ofrece tal como está. En la medida en que la ley lo permita, Natalia no responde por daños indirectos, por la pérdida de datos guardados en el teléfono ni por ganancias que se dejen de obtener. Este límite no anula los derechos que la ley no permite renunciar, incluidos los de defensa del consumidor.`,
      },
      { type: `h2`, text: `7. Cambios en estos términos` },
      {
        type: `p`,
        text: `Estos términos pueden actualizarse. Si un cambio es importante (por ejemplo, nuevos tipos de compra o datos que salgan del teléfono), el texto nuevo se publica en esta página **antes** de que el cambio entre en vigor. Donde la ley exija un aviso más claro, se da ese aviso.`,
      },
      { type: `h2`, text: `8. Ley aplicable y contacto` },
      {
        type: `p`,
        text: `Estos términos se rigen por las leyes de la **República Argentina**. Para cualquier reclamo es competente el tribunal que corresponda según las normas de defensa del consumidor y el domicilio de la desarrolladora. También pueden aplicarse las normas obligatorias de tu país y las reglas de la tienda.`,
      },
      {
        type: `p`,
        text: `Para consultas: ${CONTACT_EMAIL}.`,
      },
    ],
  },

  terms: {
    title: `Storlit Terms of Use`,
    updated: `Last updated: January 1, 2027.`,
    altLangPath: `/storlit/terminos`,
    altLangLabel: `Español`,
    otherDocPath: `/storlit/privacy`,
    otherDocLabel: `Privacy Policy`,
    blocks: [
      {
        type: `p`,
        text: `Storlit (“the app”) is an audiobook player for the files you already have on your phone. It’s built and run by **Natalia Vega**, an individual based in Argentina. It’s a personal project: there’s no company behind it and no support team.`,
      },
      {
        type: `p`,
        text: `By installing or using the app, you accept these terms to the extent the law allows. Consumer-protection laws in Argentina and in your country may limit or override some of these clauses; where they do, those laws prevail. Payments and refunds follow Google Play’s rules.`,
      },
      {
        type: `p`,
        text: `If this text and the Spanish version differ, the Spanish version applies, unless a mandatory rule in your country says otherwise.`,
      },
      { type: `h2`, text: `1. What the app is` },
      {
        type: `p`,
        text: `Storlit plays the audiobooks you choose: it picks up where you left off, shows chapters, keeps bookmarks, and has speed and a sleep timer. **It doesn’t sell or lend audiobooks**: it comes with no content of its own.`,
      },
      { type: `h2`, text: `2. Your files` },
      {
        type: `p`,
        text: `You’re responsible for having the right to listen to the files you open in the app and to share the ones you send. Storlit doesn’t remove copy protection and isn’t a way to get audiobooks. Your files stay yours and stay where they were: the app only copies, moves or deletes them when you ask it to.`,
      },
      { type: `h2`, text: `3. What’s free, Storlit Plus and tips` },
      {
        type: `p`,
        text: `The free app includes everything you need to listen: your library, picking up where you left off, chapters, bookmarks, the speed shortcuts (1×, 1.5× and 2×), and a sleep timer of 15 minutes or until the end of the chapter.`,
      },
      {
        type: `p`,
        text: `**Storlit Plus** is a one-time payment, with no subscription, made through Google Play. Depending on your version of the app, it unlocks:`,
      },
      {
        type: `ul`,
        items: [
          `Any speed, from 0.5× to 3×, skipping silences and voice boost.`,
          `A sleep timer as long as you like, and the volume fading out before it pauses.`,
          `Detecting chapters in a book that has none, and adding and editing chapters.`,
          `Covers your way (the design, the color or your own image), your accent color and the library as a list.`,
          `Ambient mode and home screen widgets.`,
          `Your listening stats, and 30-second clips from your bookmarks to share.`,
        ],
      },
      {
        type: `p`,
        text: `The list for your version is in the app, in Settings → Storlit Plus. If features are added later, anyone who already bought it gets them without paying again. But the purchase doesn’t require new features to be released, or released on a set schedule. The store shows the price in your currency before you buy.`,
      },
      {
        type: `p`,
        text: `**Storlit Plus isn’t “lifetime”**: it lasts as long as the app is published and works on your phone. If the app stops being published, the purchase alone doesn’t entitle you to compensation beyond what the law or the store requires.`,
      },
      {
        type: `p`,
        text: `You request refunds from **Google Play**, which decides under its rules and the applicable law. If Google Play’s window has passed, or it tells you to contact the developer, write to ${CONTACT_EMAIL}: Natalia will review your request and reply. If a purchase is refunded, Storlit Plus stops being active.`,
      },
      {
        type: `p`,
        text: `The purchase stays in your Google account. If you reinstall the app or switch phones with the same account, Storlit Plus comes back on its own the first time you open the app, and you can also tap “Restore purchase”.`,
      },
      {
        type: `p`,
        text: `**Tips are voluntary.** If your version of the app includes them, you can leave one from Settings → Support Storlit. They don’t unlock anything or give access to Storlit Plus: the app works the same with or without a tip. You can leave more than one, and each is a separate payment, not a subscription.`,
      },
      {
        type: `p`,
        text: `You pay tips through Google Play, which shows the amount in your currency before you confirm. They help keep Storlit going, but they don’t require new features to be released. They aren’t a donation to a charity, so they aren’t tax-deductible.`,
      },
      {
        type: `p`,
        text: `Refunds for tips follow the same rules as refunds for Storlit Plus. If you reinstall the app, tips aren’t restored, because there’s nothing to recover.`,
      },
      { type: `h2`, text: `4. Your library stays on your phone` },
      {
        type: `p`,
        text: `Your library, where you are in each book, your bookmarks and your preferences are stored **only on your phone**. If you delete the app, they’re **lost** (your audio files aren’t). **Storlit has no cloud backup** and doesn’t keep anything for you. To avoid losing them, or to move them to another phone, you can save a free backup to a file from Settings → Backup, if your version of the app includes it. That backup doesn’t update itself, doesn’t include your audio files or your preferences, and is yours to look after. If there’s ever a cloud backup, it’ll be explained here and in the privacy policy before it’s turned on.`,
      },
      { type: `h2`, text: `5. Availability and changes to the app` },
      {
        type: `p`,
        text: `The app works offline, except to buy or restore Storlit Plus, to leave a tip, to look up a book’s details and to download, the first time, the voice model that detects chapters. It depends on your phone, its system and the formats it can read; it isn’t guaranteed to work with every file or on every phone.`,
      },
      {
        type: `p`,
        text: `Natalia may change or discontinue the app or a feature, with the notice the law and the store require. What Storlit Plus includes won’t be taken away from people who bought it while the app is published, unless the law, the store, or a system change that makes it impossible requires it.`,
      },
      { type: `h2`, text: `6. Liability` },
      {
        type: `p`,
        text: `The app is provided as is. To the extent the law allows, Natalia isn’t liable for indirect damages, loss of data stored on the phone, or lost profits. This limit doesn’t override rights the law doesn’t let you waive, including consumer-protection rights.`,
      },
      { type: `h2`, text: `7. Changes to these terms` },
      {
        type: `p`,
        text: `These terms may be updated. If a change is significant (for example, new kinds of purchases, or data leaving the phone), the new text is published on this page **before** the change takes effect. Where the law requires clearer notice, that notice is given.`,
      },
      { type: `h2`, text: `8. Governing law and contact` },
      {
        type: `p`,
        text: `These terms are governed by the laws of the **Argentine Republic**. Any claim goes to the court that has jurisdiction under consumer-protection rules and the developer’s domicile. Mandatory rules of your country and the store’s rules may also apply.`,
      },
      {
        type: `p`,
        text: `For questions: ${CONTACT_EMAIL}.`,
      },
    ],
  },
};

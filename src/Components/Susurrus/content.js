export const CONTACT_EMAIL = `contacto@nataliavega.com.ar`;

/** @typedef {{ type: 'p'|'h2'|'ul'|'table', text?: string, items?: string[], headers?: string[], rows?: string[][] }} Block */

/** @type {Record<string, { title: string, updated: string, altLangPath: string, altLangLabel: string, otherDocPath: string, otherDocLabel: string, blocks: Block[] }>} */
export const legalDocs = {
  privacidad: {
    title: `Política de privacidad de Susurrus`,
    updated: `Última actualización: 30 de diciembre de 2026.`,
    altLangPath: `/susurrus/privacy`,
    altLangLabel: `English`,
    otherDocPath: `/susurrus/terminos`,
    otherDocLabel: `Términos de uso`,
    blocks: [
      {
        type: `p`,
        text: `Susurrus no tiene cuentas de usuario y no muestra publicidad. Tu progreso queda en tu teléfono. La app mide cómo se usa, con Google Analytics, solo para mejorarla. Esta política explica qué se guarda, qué sale del teléfono y por qué.`,
      },
      {
        type: `p`,
        text: `La app la desarrolla y la opera **Natalia Vega**, persona física, desde Argentina.`,
      },
      {
        type: `p`,
        text: `Si este texto y la versión en inglés no dicen lo mismo, vale el español, salvo que una norma obligatoria de tu país diga otra cosa.`,
      },
      { type: `h2`, text: `Lo que se guarda en tu teléfono` },
      {
        type: `p`,
        text: `La app guarda en su almacenamiento local:`,
      },
      {
        type: `ul`,
        items: [
          `Un identificador de esta instalación y el día en que instalaste la app. Lo genera la propia app: no es una cuenta ni un identificador de publicidad.`,
          `El idioma y la apariencia que elegiste.`,
          `Tu orden personal de fichas, las fichas que recibiste y sus fechas, y cuántas usaste del cupo gratis.`,
          `La hora de los avisos, si están en pausa y si ya se pidió el permiso de notificaciones.`,
          `Las colecciones que tienes activas o en pausa, y tu plan semanal.`,
          `Si la app ya te pidió que la califiques, el día y la versión en que lo hizo, para no volver a pedirlo antes de tiempo.`,
          `El último país conocido de tu cuenta de la tienda, por si no se puede consultar al descargar el contenido.`,
          `Una copia del contenido descargado, para poder leerlo sin conexión.`,
        ],
      },
      {
        type: `p`,
        text: `La primera vez que abres la app, se mira el idioma del teléfono para empezar en español o en inglés.`,
      },
      {
        type: `p`,
        text: `Nada de esto se guarda en un servidor de Susurrus. Los datos que sí salen del teléfono están en la sección que sigue. **Si borras la app, se borra todo lo guardado en el teléfono.**`,
      },
      { type: `h2`, text: `Lo que sale del teléfono` },
      {
        type: `table`,
        headers: [`Cuándo`, `Qué pasa`],
        rows: [
          [
            `Al descargar el contenido`,
            `La app pide las fichas a un servicio de base de datos externo, Supabase, que procesa la información en servidores de Estados Unidos. El pedido incluye qué colección y qué versión del contenido necesita la app, y el país de tu cuenta de la tienda, que decide qué frases se pueden mostrar según los derechos de autor de ese país. Si compraste algo, incluye también el identificador anónimo de compras, para que el servicio le pregunte a RevenueCat qué compraste. Como en cualquier conexión a internet, el servicio recibe la dirección IP del teléfono y puede guardarla en sus registros técnicos durante un tiempo limitado, según su propia política de privacidad. No se envía ningún dato de tu progreso.`,
          ],
          [
            `Avisos`,
            `Se programan en el teléfono. No se usa ni se envía un identificador de notificaciones push.`,
          ],
          [
            `Uso de la app`,
            `Para saber qué funciona y qué mejorar, la app usa **Google Analytics para Firebase**, un servicio de Google. Le cuenta qué pantallas se abren y algunas acciones: abrir una ficha o compartirla (y cuál fue), abrir el correo para reportar un problema, tocar un aviso, terminar la presentación, abrir la tienda, cómo termina una compra, cuándo se te pide calificar la app y los cambios en «Contenido diario». También si compraste algo, si tienes los avisos activados y el idioma de la app. Google recibe eso junto con un identificador de esta instalación que crea Firebase, el modelo, el sistema y el idioma del teléfono, la versión de la app y el país o la región, que deduce de la dirección IP. **No se envía el identificador de publicidad**, ni tu nombre, ni tu email, ni lo que escribes. Los datos se usan solo para mejorar la app, nunca para publicidad, se guardan 14 meses y Google los trata según su propia política de privacidad.`,
          ],
          [
            `Compras`,
            `Google Play (y, cuando esté disponible, el App Store) se encarga del cobro y trata los datos de tu cuenta según sus propias políticas. Susurrus nunca ve tu tarjeta, tu nombre ni tu email. Para saber qué compraste, mandarte esas colecciones y poder restaurarlas, la app usa **RevenueCat**, un servicio de gestión de compras con servidores en Estados Unidos. RevenueCat recibe un identificador anónimo de esta instalación, lo que compraste, el país de la tienda, datos técnicos del teléfono y la dirección IP, y los trata según su propia política de privacidad.`,
          ],
        ],
      },
      {
        type: `p`,
        text: `No vendemos datos y no hay publicidad. No hay seguimiento entre apps: el identificador de Google Analytics es solo de Susurrus.`,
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
        text: `Puedes dejar de usar la app y borrarla: eso elimina todos los datos guardados en el teléfono. Susurrus no guarda datos tuyos en servidores propios. Tus compras quedan registradas en Google Play y en RevenueCat, asociadas al identificador anónimo, para que puedas restaurarlas. Si quieres que se borre el registro de RevenueCat o lo que mide Google Analytics de esta instalación, o tienes una consulta sobre los registros técnicos del servicio de contenido, escríbenos y te ayudamos a hacer el pedido. Lo que registra Google Play lo gestionas desde tu cuenta de Google.`,
      },
      {
        type: `p`,
        text: `Para consultas sobre privacidad: ${CONTACT_EMAIL}.`,
      },
      { type: `h2`, text: `Cambios en esta política` },
      {
        type: `p`,
        text: `Si más adelante se mide algo más que lo de arriba, o se agregan otros tipos de compra o una copia del progreso, esta política se actualiza **antes** de activarlos.`,
      },
    ],
  },

  privacy: {
    title: `Susurrus Privacy Policy`,
    updated: `Last updated: December 30, 2026.`,
    altLangPath: `/susurrus/privacidad`,
    altLangLabel: `Español`,
    otherDocPath: `/susurrus/terms`,
    otherDocLabel: `Terms of Use`,
    blocks: [
      {
        type: `p`,
        text: `Susurrus has no user accounts and shows no ads. Your progress stays on your phone. The app measures how it’s used, with Google Analytics, only to improve it. This policy explains what is stored, what leaves your phone, and why.`,
      },
      {
        type: `p`,
        text: `The app is built and run by **Natalia Vega**, an individual based in Argentina.`,
      },
      {
        type: `p`,
        text: `If this text and the Spanish version differ, the Spanish version applies, unless a mandatory rule in your country says otherwise.`,
      },
      { type: `h2`, text: `What is stored on your phone` },
      {
        type: `p`,
        text: `The app keeps this in its local storage:`,
      },
      {
        type: `ul`,
        items: [
          `An identifier for this installation and the day you installed the app. The app creates it itself: it is not an account and not an advertising identifier.`,
          `The language and appearance you chose.`,
          `Your personal order of cards, the cards you’ve received and their dates, and how much of the free quota you’ve used.`,
          `Your notification time, whether notifications are paused, and whether permission was already requested.`,
          `Which collections you have active or paused, and your weekly plan.`,
          `If the app has already asked you to rate it, the day and the version when it did, so it doesn’t ask again too soon.`,
          `The last known country of your store account, in case it can’t be checked when downloading content.`,
          `A copy of the downloaded content, so you can read it offline.`,
        ],
      },
      {
        type: `p`,
        text: `The first time you open the app, it checks your phone’s language to start in English or Spanish.`,
      },
      {
        type: `p`,
        text: `None of this is kept on a Susurrus server. The data that does leave your phone is listed in the next section. **If you delete the app, everything stored on your phone is deleted.**`,
      },
      { type: `h2`, text: `What leaves your phone` },
      {
        type: `table`,
        headers: [`When`, `What happens`],
        rows: [
          [
            `Downloading content`,
            `The app requests its cards from an external database service, Supabase, which processes data on servers in the United States. The request says which collection and which content version the app needs, and the country of your store account, which decides which quotes can be shown under that country’s copyright rules. If you bought something, it also includes the anonymous purchase identifier, so the service can ask RevenueCat what you bought. As with any internet connection, the service receives your phone’s IP address and may keep it in its technical logs for a limited time, under its own privacy policy. No data about your progress is sent.`,
          ],
          [
            `Notifications`,
            `Scheduled on your phone. No push-notification identifier is used or sent.`,
          ],
          [
            `App usage`,
            `To learn what works and what to improve, the app uses **Google Analytics for Firebase**, a Google service. It reports which screens are opened and a few actions: opening or sharing a card (and which one), opening the email to report a problem, tapping a notification, finishing the introduction, opening the shop, how a purchase ends, when you’re asked to rate the app, and changes to “Daily content”. Also whether you bought something, whether notifications are on, and the app’s language. Google receives this along with an identifier for this installation created by Firebase, your phone’s model, system and language, the app version, and the country or region, which it infers from your IP address. **The advertising identifier is not sent**, nor your name, your email, or anything you write. The data is used only to improve the app, never for advertising, is kept for 14 months, and Google handles it under its own privacy policy.`,
          ],
          [
            `Purchases`,
            `Google Play (and, once available, the App Store) handles payment and treats your store account data under its own policies. Susurrus never sees your card, your name, or your email. To know what you bought, send you those collections, and let you restore them, the app uses **RevenueCat**, a purchase-management service with servers in the United States. RevenueCat receives an anonymous identifier for this installation, what you bought, the store country, technical data about your phone, and your IP address, and handles them under its own privacy policy.`,
          ],
        ],
      },
      {
        type: `p`,
        text: `We don’t sell data and there are no ads. There is no cross-app tracking: the Google Analytics identifier belongs to Susurrus only.`,
      },
      { type: `h2`, text: `What we don’t ask for` },
      {
        type: `p`,
        text: `We don’t ask for your name, email, or phone number to use the app.`,
      },
      { type: `h2`, text: `Children` },
      {
        type: `p`,
        text: `The app is not directed at children, shows no ads, and doesn’t ask for personal data.`,
      },
      { type: `h2`, text: `Your rights` },
      {
        type: `p`,
        text: `You can stop using the app and delete it: that removes everything stored on your phone. Susurrus keeps no data about you on servers of its own. Your purchases are recorded by Google Play and RevenueCat, linked to the anonymous identifier, so you can restore them. If you want the RevenueCat record or what Google Analytics measured for this installation deleted, or have a question about the content service’s technical logs, write to us and we’ll help you make the request. What Google Play records is managed from your Google account.`,
      },
      {
        type: `p`,
        text: `Privacy questions: ${CONTACT_EMAIL}.`,
      },
      { type: `h2`, text: `Changes to this policy` },
      {
        type: `p`,
        text: `If anything beyond the above is measured later, or other kinds of purchases or a backup of your progress are added, this policy will be updated **before** they’re turned on.`,
      },
    ],
  },

  terminos: {
    title: `Términos de uso de Susurrus`,
    updated: `Última actualización: 30 de diciembre de 2026.`,
    altLangPath: `/susurrus/terms`,
    altLangLabel: `English`,
    otherDocPath: `/susurrus/privacidad`,
    otherDocLabel: `Política de privacidad`,
    blocks: [
      {
        type: `p`,
        text: `Susurrus («la app») te entrega algo que descubrir cada día: una palabra o una frase, con su historia, un aviso en el teléfono y un archivo de lo que ya recibiste. La desarrolla y la opera **Natalia Vega**, persona física, desde Argentina. Es un proyecto personal: no hay una empresa detrás ni un equipo de soporte.`,
      },
      {
        type: `p`,
        text: `Al instalar o usar la app aceptas estos términos, en la medida en que la ley lo permita. Las leyes de defensa del consumidor de Argentina y de tu país pueden limitar o dejar sin efecto alguna de estas cláusulas; si es así, prevalecen esas leyes. En pagos y reembolsos mandan las reglas de Google Play o del App Store.`,
      },
      {
        type: `p`,
        text: `Si este texto y la versión en inglés no dicen lo mismo, vale el español, salvo que una norma obligatoria de tu país diga otra cosa.`,
      },
      { type: `h2`, text: `1. Qué es la app` },
      {
        type: `p`,
        text: `Contenido digital para leer en el teléfono: palabras y frases, cada una con su explicación, y un aviso local por día. No hay cuentas de usuario ni un servidor que guarde tu progreso.`,
      },
      {
        type: `p`,
        text: `Las fichas son culturales e informativas. No son consejo médico, legal, financiero ni de ningún otro profesional.`,
      },
      {
        type: `p`,
        text: `No hay un calendario fijo de actualizaciones ni la promesa de contenido nuevo sin fin.`,
      },
      { type: `h2`, text: `2. Lo gratis y los planes` },
      {
        type: `p`,
        text: `Con la app gratis recibes **las primeras 15 fichas**, una por día, y conservas en el Archivo todo lo que ya te llegó. No incluye una colección completa.`,
      },
      {
        type: `p`,
        text: `Las compras se hacen a través de Google Play (y, cuando esté disponible, del App Store), con estos planes:`,
      },
      {
        type: `table`,
        headers: [`Plan`, `Qué incluye`],
        rows: [
          [
            `1 colección`,
            `La colección que elijas. Se compran de a una y puedes sumar otras cuando quieras.`,
          ],
          [
            `Acceso completo`,
            `Un solo pago por todas las colecciones de la app, las de hoy y las que se publiquen después, y por las funciones extra, mientras la app siga publicada y se pueda descargar y usar con normalidad.`,
          ],
        ],
      },
      {
        type: `p`,
        text: `Si ya compraste colecciones, el acceso completo puede ofrecerse con un precio de mejora, que tiene en cuenta lo que ya pagaste. La tienda muestra los precios en tu moneda antes de comprar.`,
      },
      {
        type: `p`,
        text: `**El acceso completo no es para siempre** ni «de por vida»: dura mientras la app exista. **No incluye las ediciones especiales**, que se venden aparte. No obliga a publicar colecciones nuevas, y no hay un ritmo garantizado para hacerlo.`,
      },
      {
        type: `p`,
        text: `Si la app deja de publicarse, el acceso completo no da por sí solo derecho a una compensación más allá de lo que exijan la ley o la tienda.`,
      },
      {
        type: `p`,
        text: `Los reembolsos se piden en **Google Play** o en el **App Store**, que deciden según sus reglas y la ley que corresponda. Si ya pasó el plazo de la tienda o te indica que hables con quien hizo la app, escribe a ${CONTACT_EMAIL}: Natalia revisa tu pedido y te responde. Si una compra se reembolsa, la app deja de ofrecer lo que incluía, y lo que habías personalizado con ella (la hora de los avisos, el plan semanal o las colecciones en pausa) vuelve a como viene de fábrica. «Restaurar compras», con la misma cuenta de la tienda, te devuelve lo que compraste. No te devuelve el progreso del teléfono.`,
      },
      { type: `h2`, text: `3. Tu progreso queda en el teléfono` },
      {
        type: `p`,
        text: `El idioma, la apariencia, tu orden personal de fichas, las fichas que recibiste con sus fechas y el avance del cupo gratis se guardan **solo en tu teléfono**.`,
      },
      {
        type: `p`,
        text: `Si desinstalas o borras la app, ese progreso **se pierde**. No hay copia en la nube ni forma de pasarlo a otro teléfono. Si algún día existe, se va a explicar aquí y en la política de privacidad antes de activarlo.`,
      },
      { type: `h2`, text: `4. Las frases y el dominio público` },
      {
        type: `p`,
        text: `Algunas obras tienen plazos distintos según el país. Por eso, al descargar el contenido, la app indica el país de tu cuenta de la tienda y recibe solo las frases que se pueden mostrar ahí. Qué se envía está en la política de privacidad.`,
      },
      {
        type: `h2`,
        text: `5. Las colecciones terminan, y la app puede cerrar`,
      },
      {
        type: `p`,
        text: `Cada colección tiene una cantidad limitada de fichas. Cuando se terminan, la colección puede repetirse o detenerse. No hay derecho a exigir fichas nuevas ni un reembolso por falta de novedades.`,
      },
      {
        type: `p`,
        text: `Natalia puede discontinuar la app, una colección o una función, con el aviso que exijan la ley y la tienda. Una compra es una licencia personal para usar el contenido dentro de la app **mientras la app esté publicada y mientras funcione en tu teléfono**. No es un archivo permanente en un servidor.`,
      },
      {
        type: `p`,
        text: `Si la app deja de publicarse o el servicio de contenido se da de baja, puedes seguir usando lo que ya está en tu teléfono mientras la app funcione en él. Pero puede que ya no sea posible descargar contenido, recibir correcciones, restaurar compras ni volver a instalar la app si la borras o cambias de teléfono. Esto no limita los derechos que te den la ley o las reglas de la tienda.`,
      },
      { type: `h2`, text: `6. Avisos y disponibilidad` },
      {
        type: `p`,
        text: `Los avisos se programan en tu teléfono, por defecto a las 10:00. Elegir otra hora y armar un plan semanal (qué colección llega cada día, o que un día no llegue nada) son parte del acceso completo. Quien compró al menos una colección puede poner en pausa las colecciones que no quiere recibir por un tiempo. Dependen del sistema, del permiso que des y del teléfono. Puedes rechazarlos o pausarlos, y la app sigue funcionando.`,
      },
      {
        type: `p`,
        text: `La app necesita conexión la primera vez, para descargar el contenido. Después, lo que ya está en el teléfono se puede leer sin conexión. No se garantiza que el servicio de contenido esté disponible siempre.`,
      },
      { type: `h2`, text: `7. De quién es el contenido` },
      {
        type: `p`,
        text: `Las definiciones, escenas, contextos, notas y traducciones de las fichas son originales de Susurrus. Las frases citadas son de sus autores y se usan porque sus obras están en dominio público en el país donde se muestran. Cada ficha indica de dónde sale.`,
      },
      {
        type: `p`,
        text: `Recibes una licencia personal y no exclusiva para usar el contenido dentro de la app. No está permitido copiar el catálogo para redistribuirlo, ni extraer las colecciones pagas para revenderlas, en la medida en que la ley permita ese límite.`,
      },
      { type: `h2`, text: `8. Responsabilidad` },
      {
        type: `p`,
        text: `En la medida en que la ley lo permita, Natalia no responde por daños indirectos ni por ganancias que se dejen de obtener. Este límite no anula los derechos que la ley no permite renunciar, incluidos los de defensa del consumidor.`,
      },
      { type: `h2`, text: `9. Cambios en estos términos` },
      {
        type: `p`,
        text: `Estos términos pueden actualizarse. Si un cambio es importante (por ejemplo, nuevos tipos de compra o datos que salgan del teléfono), el texto nuevo se publica en la app o en esta página **antes** de que el cambio entre en vigor. Donde la ley exija un aviso más claro, se da ese aviso.`,
      },
      { type: `h2`, text: `10. Ley aplicable y contacto` },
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
    title: `Susurrus Terms of Use`,
    updated: `Last updated: December 30, 2026.`,
    altLangPath: `/susurrus/terminos`,
    altLangLabel: `Español`,
    otherDocPath: `/susurrus/privacy`,
    otherDocLabel: `Privacy Policy`,
    blocks: [
      {
        type: `p`,
        text: `Susurrus (“the app”) gives you something to discover each day: a word or a quote, with the story behind it, a notification on your phone, and an archive of everything you’ve received. It is built and run by **Natalia Vega**, an individual based in Argentina. It’s a personal project: there is no company behind it and no support team.`,
      },
      {
        type: `p`,
        text: `By installing or using the app, you accept these terms to the extent the law allows. Consumer-protection laws in Argentina and in your country may limit or override some of these clauses; where they do, those laws prevail. Payments and refunds follow the rules of Google Play or the App Store.`,
      },
      {
        type: `p`,
        text: `If this text and the Spanish version differ, the Spanish version applies, unless a mandatory rule in your country says otherwise.`,
      },
      { type: `h2`, text: `1. What the app is` },
      {
        type: `p`,
        text: `Digital content to read on your phone: words and quotes, each with an explanation, and one local notification a day. There are no user accounts and no server that stores your progress.`,
      },
      {
        type: `p`,
        text: `The cards are cultural and informative. They are not medical, legal, financial, or any other professional advice.`,
      },
      {
        type: `p`,
        text: `There is no fixed update schedule and no promise of endless new content.`,
      },
      { type: `h2`, text: `2. The free version and the plans` },
      {
        type: `p`,
        text: `The free version gives you **the first 15 cards**, one a day, and you keep everything you’ve received in your Archive. It does not include a full collection.`,
      },
      {
        type: `p`,
        text: `Purchases go through Google Play (and, once available, the App Store), with these plans:`,
      },
      {
        type: `table`,
        headers: [`Plan`, `What it includes`],
        rows: [
          [
            `1 collection`,
            `One collection of your choice. They’re bought one at a time, and you can add others whenever you like.`,
          ],
          [
            `Full access`,
            `One payment for every collection in the app, those available today and those published later, plus the extra features, for as long as the app remains published and can be downloaded and used normally.`,
          ],
        ],
      },
      {
        type: `p`,
        text: `If you already bought collections, full access may be offered at an upgrade price that takes into account what you already paid. The store shows prices in your currency before you buy.`,
      },
      {
        type: `p`,
        text: `**Full access is not forever** and not “for life”: it lasts as long as the app exists. **It does not include special editions**, which are sold separately. It doesn’t oblige anyone to publish new collections, and there is no guaranteed pace for new ones.`,
      },
      {
        type: `p`,
        text: `If the app stops being published, full access does not by itself give you a right to compensation beyond what the law or the store requires.`,
      },
      {
        type: `p`,
        text: `You request refunds from **Google Play** or the **App Store**, which decide under their rules and the applicable law. If the store’s window has passed, or it tells you to contact the developer, write to ${CONTACT_EMAIL}: Natalia will review your request and reply. If a purchase is refunded, the app stops offering what it included, and whatever you had personalized with it (the notification time, the weekly plan or paused collections) goes back to the default settings. “Restore purchases”, with the same store account, gives you back what you bought. It does not bring back the progress stored on your phone.`,
      },
      { type: `h2`, text: `3. Your progress stays on your phone` },
      {
        type: `p`,
        text: `Your language, appearance, personal order of cards, the cards you’ve received and their dates, and your free-quota progress are stored **only on your phone**.`,
      },
      {
        type: `p`,
        text: `If you uninstall or delete the app, that progress **is lost**. There is no cloud copy and no way to move it to another phone. If that ever exists, it will be described here and in the privacy policy before it’s turned on.`,
      },
      { type: `h2`, text: `4. Quotes and the public domain` },
      {
        type: `p`,
        text: `Some works have different terms by country. That’s why, when it downloads content, the app gives the country of your store account and receives only the quotes that can be shown there. The privacy policy explains what is sent.`,
      },
      { type: `h2`, text: `5. Collections end, and the app may close` },
      {
        type: `p`,
        text: `Each collection has a limited number of cards. When they run out, the collection may repeat or stop. You have no right to demand new cards, or a refund for a lack of new content.`,
      },
      {
        type: `p`,
        text: `Natalia may discontinue the app, a collection, or a feature, with whatever notice the law and the store require. A purchase is a personal license to use the content in the app **while the app is published and while it works on your phone**. It is not a permanent archive on a server.`,
      },
      {
        type: `p`,
        text: `If the app stops being published or the content service is shut down, you can keep using what’s already on your phone for as long as the app works on it. But it may no longer be possible to download content, receive corrections, restore purchases, or reinstall the app if you delete it or change phones. This doesn’t limit the rights the law or the store’s rules give you.`,
      },
      { type: `h2`, text: `6. Notifications and availability` },
      {
        type: `p`,
        text: `Notifications are scheduled on your phone, at 10:00 by default. Choosing another time and setting up a weekly plan (which collection arrives each day, or nothing on a given day) are part of full access. If you bought at least one collection, you can pause the collections you don’t want to receive for a while. They depend on the system, the permission you give, and your phone. You can decline or pause them, and the app keeps working.`,
      },
      {
        type: `p`,
        text: `The app needs a connection the first time, to download its content. After that, what’s already on your phone can be read offline. The content service is not guaranteed to be available at all times.`,
      },
      { type: `h2`, text: `7. Who owns the content` },
      {
        type: `p`,
        text: `The definitions, scenes, context, notes, and translations on each card are original to Susurrus. Quoted passages belong to their authors and are used because their works are in the public domain in the country where they are shown. Every card says where it comes from.`,
      },
      {
        type: `p`,
        text: `You get a personal, non-exclusive license to use the content inside the app. You may not copy the catalog to redistribute it, or extract paid collections to resell them, to the extent the law allows that restriction.`,
      },
      { type: `h2`, text: `8. Liability` },
      {
        type: `p`,
        text: `To the extent the law allows, Natalia is not liable for indirect damages or lost profits. This limit does not remove rights that the law doesn’t let you waive, including consumer-protection rights.`,
      },
      { type: `h2`, text: `9. Changes to these terms` },
      {
        type: `p`,
        text: `These terms may be updated. If a change is significant (for example, new kinds of purchases, or data leaving the phone), the new text is published in the app or on this page **before** the change takes effect. Where the law requires clearer notice, that notice is given.`,
      },
      { type: `h2`, text: `10. Governing law and contact` },
      {
        type: `p`,
        text: `These terms are governed by the laws of the **Argentine Republic**. Any claim goes to the court that has jurisdiction under consumer-protection rules and the developer’s domicile. Mandatory rules of your country and the store’s rules may also apply.`,
      },
      {
        type: `p`,
        text: `Questions: ${CONTACT_EMAIL}.`,
      },
    ],
  },
};

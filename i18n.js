/* Idioma de la web: català (al HTML), gallec, basc, castellà i anglès.
   Ordre: el que hagi triat el visitant (desat) → regió des d'on es connecta (GeoJS, sense cookies) → català. */
(function () {
  var M = 'mailto:info@kasaapps.cat?subject=';
  var T = {
    es: {
      versio: 'Versión',
      pkFet: '¡Descargada! Ahora, ábrela', pkFet2: 'Toca el aviso de la descarga, o busca «kasa-parking.apk» en la carpeta Descargas.', pkFet3: '¿No la encuentras? Descárgala otra vez',
      pkIos: 'On està? es solo para Android', pkIos2: 'No se puede instalar en un iPhone. Abre esta página desde un móvil Android para descargarla.',
      pkObre: 'Abrir la app',
      title: 'Kasa Apps · Apps hechas con cariño, en catalán, gallego y euskera',
      titleFit: 'Kasa Fit · Tu gimnasio en casa, en catalán, gallego y euskera',
      titleInv: 'Kasa Inversió · Tu cartera en casa', titlePark: 'Kasa Parking · On està? Recuerda dónde has aparcado',
      tagline: 'Apps hechas con cariño, en catalán, gallego y euskera', nav: 'Nuestras apps',
      fitSub: 'Tu gimnasio en casa, en catalán, gallego y euskera',
      titleOrg: 'Kasa Organitzar Fotos · Las fotos del móvil, en carpetas', orgSub: 'Las fotos del móvil, ordenadas en carpetas', orgTags: 'Gratis · En catalán, gallego y euskera · Sin anuncios · Sin registros', orgF1t: 'Carpetas de verdad', orgF1: 'Crea carpetas y subcarpetas y mueve las fotos y los vídeos. No se copian: no ocupan más espacio, y las demás apps también los ven allí.', orgF2t: 'El orden que tú quieras', orgF2: 'Por fecha, por nombre o arrastrándolas, para todas las carpetas o solo para una.', orgF3t: 'Fecha y nombre, a tu gusto', orgF3: 'Corrige la fecha de captura de una foto y cambia el nombre de fotos y carpetas.', orgF4t: 'Si te equivocas, tiene arreglo', orgF4: 'Deshaz el último cambio o recupera lo borrado de la Papelera durante 30 días.', orgF5t: 'Tus fotos no salen del móvil', orgF5: 'Sin anuncios, sin cuentas y sin pagos.', orgIos: 'Kasa Organitzar Fotos es solo para Android', orgSt3: 'Abre Organitzar Fotos y da permiso para ver las fotos y los vídeos.', orgFet2: 'Toca el aviso de la descarga, o busca «kasa-organitzar-fotos.apk» en la carpeta Descargas.', orgNota: 'Para móviles con Android 11 o posterior: no funciona en iPhone. En catalán, euskera, gallego, castellano e inglés. Gratis, sin anuncios, sin cuentas y sin pagos.', orgPriv: 'Privacidad: la app solo lee tus fotos y vídeos para mostrarlos y ordenarlos en tu móvil. No se envían a ningún sitio.',
      invSub: 'Gestiona tu cartera de inversión',
      parkSub: 'On està? Recuerda dónde has aparcado', parkSub2: 'On està? Recuerda dónde has aparcado el coche',
      soon: 'Próximamente', stampIOS: 'Pronto en la App Store',
      fotosSub: 'La tableta o el móvil, un marco de fotos', onlyAndroid: 'Solo para Android', platFit: 'Android · Pronto en iPhone',
      talkH: '¿Hablamos?',
      talkIntro: 'Hago las apps escuchando a quien las usa. <b>Escríbeme</b> por cualquiera de estos motivos:',
      why1: '<b>Has encontrado un error</b>Cuéntame qué ha pasado, en qué app y con qué móvil. Si puedes, adjunta una captura de pantalla.',
      why2: '<b>Tienes una idea de mejora</b>Algo que echas en falta, una opción que te iría bien, un texto que no se entiende…',
      why3: '<b>Quieres una app a medida</b>¿Tienes una idea de app (para ti, tu entidad o tu negocio)? Cuéntamela y hablamos.',
      write: 'Escríbeme',
      mail: M + encodeURIComponent('Kasa Apps: sugerencia') + '&body=' + encodeURIComponent('Cuéntamelo aquí:\n'),
      talkLegal: 'Se abrirá tu correo con un mensaje preparado. Si no se abre, escribe a <a href="mailto:info@kasaapps.cat">info@kasaapps.cat</a>. Leo todos los mensajes y respondo lo antes que puedo. Solo uso tu correo para contestarte.',
      geo: 'El idioma se elige según la región desde la que te conectas, sin cookies. Puedes cambiarlo arriba.',
      fitTags: 'Gratis · Voces en catalán, gallego y euskera · Sin anuncios · Sin registros',
      fitDesc: 'Ejercicios guiados en 3D, con cuenta atrás y avisos por voz en catalán, gallego y euskera. Con material o sin él, por tiempo o por repeticiones, con historial, reloj y medallas.',
      fitPlay: 'Descarga Kasa Fit en Google Play', privacy: 'Política de privacidad',
      press: 'Hablan de nosotros', pressSrc: 'Ràdio Maricel · Sitges · Diciembre 2026', pressGo: 'Escucha la entrevista (en catalán) →',
      invDesc: 'Una app pensada para pequeños inversores. Pronto la encontrarás en Google Play.',
      heroH: "Apps hechas con cuidado, para la <b>vida diaria</b>.", heroE: 'En catalán, gallego y euskera', hc1: 'Gratis', hc2: 'Sin anuncios', hc3: 'Sin registros', open: "Abrir",
      invTags: 'Gratis · En catalán, gallego y euskera · Sin anuncios · Sin registros', invF1t: 'Toda la cartera en un lugar', invF1: 'Fondos, ETFs y acciones, con el valor de hoy y la rentabilidad de cada inversión.', invF2t: 'Coste fiscal FIFO', invF2: 'Cada venta calcula la plusvalía con el criterio FIFO, y los traspasos entre fondos no tributan.', invF3t: 'Cuánto pagarías en la Renta', invF3: 'Antes de vender, ves cuánto pagarías de más en el impuesto del ahorro.', invF4t: 'Los datos son tuyos', invF4: 'Se guardan solo en tu móvil. Sin anuncios, sin cuentas y sin pagos.', invIos: 'Kasa Inversió es solo para Android', invIos2: 'No se puede instalar en un iPhone. Abre esta página desde un móvil Android para descargarla.', invSt3: 'Abre Kasa Inversió y añade tu primera inversión.', invFet: '¡Descargada! Ahora, ábrela', invFet2: 'Toca el aviso de la descarga, o busca «kasa-inversio.apk» en la carpeta Descargas.', invNota: 'Versión de prueba, para móviles con Android 7 o posterior. Puede tener errores: todavía no es la app de Google Play.', invPriv: 'Privacidad: la cartera solo se guarda en tu móvil. Para los precios se consulta un proveedor de cotizaciones, sin enviarle el detalle de tu cartera.',
      parkTags: 'Gratis · Voces en catalán, gallego y euskera · Sin anuncios · Sin registros',
      pk1t: 'O guárdala tú con un toque', pk1: 'El coche o la moto, con una nota y una foto si quieres.',
      pk2t: 'Vuelve a pie', pk2: 'Mapa y ruta a pie hasta el vehículo, con voz en catalán, gallego y euskera.',
      pk3t: 'Guarda y borra la posición sola', pk3: 'Una vez configurada con el Bluetooth del coche o Android Auto (por cable o inalámbrico), guarda dónde has aparcado cuando bajas y lo borra cuando vuelves a subir. Sin tocar nada y aunque la app esté cerrada.',
      pk4t: 'Zona de pago', pk4: 'Te avisa antes de que se acabe el tiempo, aunque tengas la app cerrada.',
      pk5t: 'Desde la pantalla de inicio', pk5: 'Con el widget, guarda la posición o ve hasta el vehículo sin abrir la app.',
      parkH: 'Descárgala gratis',
      pkSt1: 'Descarga la app en el móvil y abre el archivo.',
      pkSt2: 'Si Android lo pide, permite instalar apps desde el navegador. Es normal: no viene de Google Play.',
      pkSt3: 'Abre On està? y sigue la guía rápida.',
      pkBtn: 'Descargar para Android',
      pkNota: 'Para móviles con Android 7 o posterior: no funciona en iPhone. En catalán, euskera, gallego, castellano e inglés. Gratis, sin anuncios, sin cuentas y sin pagos.',
      pkPriv: 'Privacidad: las posiciones solo se guardan en tu móvil. Para saber la dirección y la ruta a pie se consulta OpenStreetMap, sin enviar nada más.',
      parkDesc: 'Una app para recordar dónde has aparcado el coche, totalmente automática.'
    },
    en: {
      versio: 'Version',
      pkFet: 'Downloaded! Now open it', pkFet2: 'Tap the download notification, or look for “kasa-parking.apk” in your Downloads folder.', pkFet3: 'Can’t find it? Download it again',
      pkIos: 'On està? is for Android only', pkIos2: 'It cannot be installed on an iPhone. Open this page on an Android phone to download it.',
      pkObre: 'Open the app',
      title: 'Kasa Apps · Apps made with care, in Catalan, Galician and Basque',
      titleFit: 'Kasa Fit · Your home gym, in Catalan, Galician and Basque',
      titleInv: 'Kasa Inversió · Your portfolio at home', titlePark: 'Kasa Parking · On està? Remember where you parked',
      tagline: 'Apps made with care, in Catalan, Galician and Basque', nav: 'Our apps',
      fitSub: 'Your home gym, in Catalan, Galician and Basque',
      titleOrg: 'Kasa Organitzar Fotos · Your phone’s photos, in folders', orgSub: 'Your phone’s photos, sorted into folders', orgTags: 'Free · In Catalan, Galician and Basque · No ads · No sign-up', orgF1t: 'Real folders', orgF1: 'Create folders and subfolders and move your photos and videos. They are not copied: they take up no extra space, and other apps see them there too.', orgF2t: 'The order you want', orgF2: 'By date, by name or by dragging them, for every folder or just one.', orgF3t: 'Date and name, your way', orgF3: 'Correct the date a photo was taken and rename photos and folders.', orgF4t: 'Mistakes can be fixed', orgF4: 'Undo the last change or restore deleted items from the Trash for 30 days.', orgF5t: 'Your photos never leave your phone', orgF5: 'No ads, no accounts and no payments.', orgIos: 'Kasa Organitzar Fotos is for Android only', orgSt3: 'Open Organitzar Fotos and allow access to your photos and videos.', orgFet2: 'Tap the download notification, or look for “kasa-organitzar-fotos.apk” in your Downloads folder.', orgNota: 'For phones with Android 11 or later: it does not work on iPhone. In Catalan, Basque, Galician, Spanish and English. Free, no ads, no accounts and no payments.', orgPriv: 'Privacy: the app only reads your photos and videos to show and sort them on your phone. They are not sent anywhere.',
      invSub: 'Manage your investment portfolio',
      parkSub: 'On està? Remember where you parked', parkSub2: 'On està? Remember where you parked your car',
      soon: 'Coming soon', stampIOS: 'Soon on the App Store',
      fotosSub: 'Your tablet or phone, a photo frame', onlyAndroid: 'Android only', platFit: 'Android · Soon on iPhone',
      talkH: 'Shall we talk?',
      talkIntro: 'I make these apps by listening to the people who use them. <b>Write to me</b> for any of these reasons:',
      why1: '<b>You found a bug</b>Tell me what happened, in which app and on which phone. If you can, attach a screenshot.',
      why2: '<b>You have an idea</b>Something you miss, an option that would help you, a text that is hard to understand…',
      why3: '<b>You want a custom app</b>Do you have an idea for an app (for you, your organisation or your business)? Tell me and we will talk.',
      write: 'Write to me',
      mail: M + encodeURIComponent('Kasa Apps: suggestion') + '&body=' + encodeURIComponent('Tell me here:\n'),
      talkLegal: 'Your email app will open with a message ready. If it does not, write to <a href="mailto:info@kasaapps.cat">info@kasaapps.cat</a>. I read every message and reply as soon as I can. I only use your address to answer you.',
      geo: 'The language is chosen from the region you connect from, without cookies. You can change it above.',
      fitTags: 'Free · Voices in Catalan, Galician and Basque · No ads · No sign-up',
      fitDesc: 'Guided 3D exercises, with countdown and voice prompts in Catalan, Galician and Basque. With or without equipment, by time or by reps, with history, a clock and medals.',
      fitPlay: 'Get Kasa Fit on Google Play', privacy: 'Privacy policy',
      press: 'In the press', pressSrc: 'Ràdio Maricel · Sitges · December 2026', pressGo: 'Listen to the interview (in Catalan) →',
      invDesc: 'An app designed for small investors. Coming soon to Google Play.',
      heroH: "Apps made with care, for <b>everyday life</b>.", heroE: 'In Catalan, Galician and Basque', hc1: 'Free', hc2: 'No ads', hc3: 'No sign-up', open: "Open",
      invTags: 'Free · In Catalan, Galician and Basque · No ads · No sign-up', invF1t: 'The whole portfolio in one place', invF1: 'Funds, ETFs and stocks, with today’s value and the return of each investment.', invF2t: 'FIFO tax cost', invF2: 'Each sale works out the gain using FIFO, and transfers between funds are not taxed.', invF3t: 'What you would pay in tax', invF3: 'Before selling, you can see how much extra you would pay in savings tax.', invF4t: 'Your data stays yours', invF4: 'It is stored only on your phone. No ads, no accounts and no payments.', invIos: 'Kasa Inversió is Android only', invIos2: 'It cannot be installed on an iPhone. Open this page from an Android phone to download it.', invSt3: 'Open Kasa Inversió and add your first investment.', invFet: 'Downloaded! Now open it', invFet2: 'Tap the download notification, or look for “kasa-inversio.apk” in your Downloads folder.', invNota: 'Test version, for phones with Android 7 or later. It may have bugs: it is not the Google Play app yet.', invPriv: 'Privacy: your portfolio is only stored on your phone. Prices come from a quotes provider, without sending it the details of your portfolio.',
      parkTags: 'Free · Voices in Catalan, Galician and Basque · No ads · No sign-up',
      pk1t: 'Or save it yourself with one tap', pk1: 'Car or motorbike, with a note and a photo if you like.',
      pk2t: 'Walk back', pk2: 'Map and walking route to your vehicle, with voice in Catalan, Galician and Basque.',
      pk3t: 'Saves and clears the spot by itself', pk3: 'Once set up with your car’s Bluetooth or Android Auto (wired or wireless), it saves where you parked when you get out and clears it when you get back in. Without touching anything, even with the app closed.',
      pk4t: 'Paid parking', pk4: 'It warns you before your time runs out, even with the app closed.',
      pk5t: 'From the home screen', pk5: 'With the widget, save the spot or head to your vehicle without opening the app.',
      parkH: 'Get it free',
      pkSt1: 'Download the app on your phone and open the file.',
      pkSt2: 'If Android asks, allow installing apps from the browser. This is normal: it does not come from Google Play.',
      pkSt3: 'Open On està? and follow the quick guide.',
      pkBtn: 'Download for Android',
      pkNota: 'For phones with Android 7 or later: it does not work on iPhone. In Catalan, Basque, Galician, Spanish and English. Free, no ads, no accounts and no payments.',
      pkPriv: 'Privacy: your spots are only stored on your phone. OpenStreetMap is used to find the address and the walking route, and nothing else is sent.',
      parkDesc: 'An app to remember where you parked your car, fully automatic.'
    },
    gl: {
      versio: 'Versión',
      pkFet: 'Xa está descargada! Agora, ábrea', pkFet2: 'Toca o aviso da descarga, ou busca «kasa-parking.apk» no cartafol Descargas.', pkFet3: 'Non a atopas? Descárgaa outra vez',
      pkIos: 'On està? é só para Android', pkIos2: 'Non se pode instalar nun iPhone. Abre esta páxina desde un móbil Android para descargala.',
      pkObre: 'Abrir a app',
      title: 'Kasa Apps · Apps feitas con agarimo, en galego, catalán e éuscaro',
      titleFit: 'Kasa Fit · O teu ximnasio na casa, en galego, catalán e éuscaro',
      titleInv: 'Kasa Inversió · A túa carteira na casa', titlePark: 'Kasa Parking · On està? Lembra onde aparcaches',
      tagline: 'Apps feitas con agarimo, en galego, catalán e éuscaro', nav: 'As nosas apps',
      fitSub: 'O teu ximnasio na casa, en galego, catalán e éuscaro',
      titleOrg: 'Kasa Organitzar Fotos · As fotos do móbil, en cartafoles', orgSub: 'As fotos do móbil, ordenadas en cartafoles', orgTags: 'De balde · En catalán, galego e éuscaro · Sen anuncios · Sen rexistros', orgF1t: 'Cartafoles de verdade', orgF1: 'Crea cartafoles e subcartafoles e move as fotos e os vídeos. Non se copian: non ocupan máis espazo, e as demais apps tamén os ven alí.', orgF2t: 'A orde que ti queiras', orgF2: 'Por data, por nome ou arrastrándoas, para todos os cartafoles ou só para un.', orgF3t: 'Data e nome, ao teu gusto', orgF3: 'Corrixe a data de captura dunha foto e cambia o nome de fotos e cartafoles.', orgF4t: 'Se te equivocas, ten arranxo', orgF4: 'Desfai o último cambio ou recupera o borrado da Papeleira durante 30 días.', orgF5t: 'As túas fotos non saen do móbil', orgF5: 'Sen anuncios, sen contas e sen pagamentos.', orgIos: 'Kasa Organitzar Fotos é só para Android', orgSt3: 'Abre Organitzar Fotos e dá permiso para ver as fotos e os vídeos.', orgFet2: 'Toca o aviso da descarga, ou busca «kasa-organitzar-fotos.apk» no cartafol Descargas.', orgNota: 'Para móbiles con Android 11 ou posterior: non funciona en iPhone. En galego, catalán, éuscaro, castelán e inglés. De balde, sen anuncios, sen contas e sen pagamentos.', orgPriv: 'Privacidade: a app só le as túas fotos e vídeos para mostralos e ordenalos no teu móbil. Non se envían a ningures.',
      invSub: 'Xestiona a túa carteira de investimento',
      parkSub: 'On està? Lembra onde aparcaches', parkSub2: 'On està? Lembra onde aparcaches o coche',
      soon: 'Proximamente', stampIOS: 'Axiña na App Store',
      fotosSub: 'A tableta ou o móbil, un marco de fotos', onlyAndroid: 'Só para Android', platFit: 'Android · Axiña en iPhone',
      talkH: 'Falamos?',
      talkIntro: 'Fago as apps escoitando a quen as usa. <b>Escríbeme</b> por calquera destes motivos:',
      why1: '<b>Atopaches un erro</b>Cóntame que pasou, en que app e con que móbil. Se podes, achega unha captura de pantalla.',
      why2: '<b>Tes unha idea de mellora</b>Algo que botes en falta, unha opción que che iría ben, un texto que non se entende…',
      why3: '<b>Queres unha app á medida</b>Tes unha idea de app (para ti, a túa entidade ou o teu negocio)? Cóntama e falamos.',
      write: 'Escríbeme',
      mail: M + encodeURIComponent('Kasa Apps: suxestión') + '&body=' + encodeURIComponent('Cóntamo aquí:\n'),
      talkLegal: 'Abrirase o teu correo cunha mensaxe preparada. Se non se abre, escribe a <a href="mailto:info@kasaapps.cat">info@kasaapps.cat</a>. Leo todas as mensaxes e respondo canto antes. Só uso o teu correo para contestarche.',
      geo: 'O idioma escóllese segundo a rexión desde a que te conectas, sen cookies. Podes cambialo arriba.',
      fitTags: 'Gratis · Voces en galego, catalán e éuscaro · Sen anuncios · Sen rexistros',
      fitDesc: 'Exercicios guiados en 3D, con conta atrás e avisos por voz en galego, catalán e éuscaro. Con material ou sen el, por tempo ou por repeticións, con historial, reloxo e medallas.',
      fitPlay: 'Descarga Kasa Fit en Google Play', privacy: 'Política de privacidade',
      press: 'Falan de nós', pressSrc: 'Ràdio Maricel · Sitges · Decembro 2026', pressGo: 'Escoita a entrevista (en catalán) →',
      invDesc: 'Unha app pensada para pequenos investidores. Axiña a atoparás en Google Play.',
      heroH: "Apps feitas con coidado, para a <b>vida diaria</b>.", heroE: 'En catalán, galego e éuscaro', hc1: 'De balde', hc2: 'Sen anuncios', hc3: 'Sen rexistros', open: "Abrir",
      invTags: 'Gratis · En catalán, galego e éuscaro · Sen anuncios · Sen rexistros', invF1t: 'Toda a carteira nun só lugar', invF1: 'Fondos, ETFs e accións, co valor de hoxe e a rendibilidade de cada investimento.', invF2t: 'Custo fiscal FIFO', invF2: 'Cada venda calcula a plusvalía co criterio FIFO, e os traspasos entre fondos non tributan.', invF3t: 'Canto pagarías na Renda', invF3: 'Antes de vender, ves canto pagarías de máis no imposto do aforro.', invF4t: 'Os datos son teus', invF4: 'Gárdanse só no teu móbil. Sen anuncios, sen contas e sen pagamentos.', invIos: 'Kasa Inversió é só para Android', invIos2: 'Non se pode instalar nun iPhone. Abre esta páxina desde un móbil Android para descargala.', invSt3: 'Abre Kasa Inversió e engade o teu primeiro investimento.', invFet: 'Xa está descargada! Agora, ábrea', invFet2: 'Toca o aviso da descarga, ou busca «kasa-inversio.apk» no cartafol Descargas.', invNota: 'Versión de proba, para móbiles con Android 7 ou posterior. Pode ter erros: aínda non é a app de Google Play.', invPriv: 'Privacidade: a carteira só se garda no teu móbil. Para os prezos consúltase un provedor de cotizacións, sen enviarlle o detalle da túa carteira.',
      parkTags: 'Gratis · Voces en galego, catalán e éuscaro · Sen anuncios · Sen rexistros',
      pk1t: 'Ou gárdaa ti cun toque', pk1: 'O coche ou a moto, cunha nota e unha foto se queres.',
      pk2t: 'Volve a pé', pk2: 'Mapa e ruta a pé ata o vehículo, con voz en galego, catalán e éuscaro.',
      pk3t: 'Garda e borra a posición soa', pk3: 'Unha vez configurada co Bluetooth do coche ou Android Auto (por cable ou sen fíos), garda onde aparcaches cando baixas e bórrao cando volves subir. Sen tocar nada e aínda que a app estea pechada.',
      pk4t: 'Zona de pagamento', pk4: 'Avísate antes de que se acabe o tempo, aínda que teñas a app pechada.',
      pk5t: 'Desde a pantalla de inicio', pk5: 'Co widget, garda a posición ou vai ata o vehículo sen abrir a app.',
      parkH: 'Descárgaa de balde',
      pkSt1: 'Descarga a app no móbil e abre o arquivo.',
      pkSt2: 'Se Android o pide, permite instalar apps desde o navegador. É normal: non vén de Google Play.',
      pkSt3: 'Abre On està? e segue a guía rápida.',
      pkBtn: 'Descárgaa para Android',
      pkNota: 'Para móbiles con Android 7 ou posterior: non funciona en iPhone. En catalán, éuscaro, galego, castelán e inglés. De balde, sen anuncios, sen contas e sen pagamentos.',
      pkPriv: 'Privacidade: as posicións só se gardan no teu móbil. Para saber o enderezo e a ruta a pé conséltase OpenStreetMap, sen enviar nada máis.',
      parkDesc: 'Unha app para lembrar onde aparcaches o coche, totalmente automática e en galego. Axiña a atoparás en Google Play.'
    },
    eu: {
      versio: 'Bertsioa',
      pkFet: 'Deskargatuta dago! Orain, ireki', pkFet2: 'Sakatu deskargaren abisua, edo bilatu «kasa-parking.apk» Deskargak karpetan.', pkFet3: 'Ez duzu aurkitzen? Deskargatu berriro',
      pkIos: 'On està? Android-erako soilik da', pkIos2: 'Ezin da iPhone batean instalatu. Ireki orri hau Android mugikor batetik deskargatzeko.',
      pkObre: 'Ireki aplikazioa',
      title: 'Kasa Apps · Arretaz egindako aplikazioak, euskaraz, katalanez eta galegoz',
      titleFit: 'Kasa Fit · Zure gimnasioa etxean, euskaraz, katalanez eta galegoz',
      titleInv: 'Kasa Inversió · Zure zorroa etxean', titlePark: 'Kasa Parking · On està? Gogoratu non aparkatu duzun',
      tagline: 'Arretaz egindako aplikazioak, euskaraz, katalanez eta galegoz', nav: 'Gure aplikazioak',
      fitSub: 'Zure gimnasioa etxean, euskaraz, katalanez eta galegoz',
      titleOrg: 'Kasa Organitzar Fotos · Mugikorreko argazkiak, karpetetan', orgSub: 'Mugikorreko argazkiak, karpetetan antolatuta', orgTags: 'Doan · Katalanez, galegoz eta euskaraz · Iragarkirik gabe · Erregistrorik gabe', orgF1t: 'Benetako karpetak', orgF1: 'Sortu karpetak eta azpikarpetak, eta mugitu argazkiak eta bideoak. Ez dira kopiatzen: ez dute leku gehiago hartzen, eta beste aplikazioek ere han ikusten dituzte.', orgF2t: 'Zuk nahi duzun ordena', orgF2: 'Dataren arabera, izenaren arabera edo arrastatuz, karpeta guztietarako edo bakar baterako.', orgF3t: 'Data eta izena, zure gustura', orgF3: 'Zuzendu argazki baten hartze-data, eta aldatu argazkien eta karpeten izena.', orgF4t: 'Oker bazabiltza, badu konponbidea', orgF4: 'Desegin azken aldaketa, edo berreskuratu ezabatutakoa zakarrontzitik 30 egunez.', orgF5t: 'Zure argazkiak ez dira mugikorretik ateratzen', orgF5: 'Iragarkirik gabe, konturik gabe eta ordainketarik gabe.', orgIos: 'Kasa Organitzar Fotos Androiderako bakarrik da', orgSt3: 'Ireki Organitzar Fotos eta eman argazkiak eta bideoak ikusteko baimena.', orgFet2: 'Sakatu deskargaren abisua, edo bilatu «kasa-organitzar-fotos.apk» Deskargak karpetan.', orgNota: 'Android 11 edo berriagoa duten mugikorretarako: ez dabil iPhonen. Euskaraz, katalanez, galegoz, gaztelaniaz eta ingelesez. Doan, iragarkirik gabe, konturik gabe eta ordainketarik gabe.', orgPriv: 'Pribatutasuna: aplikazioak zure argazkiak eta bideoak mugikorrean erakusteko eta antolatzeko bakarrik irakurtzen ditu. Ez dira inora bidaltzen.',
      invSub: 'Kudeatu zure inbertsio-zorroa',
      parkSub: 'On està? Gogoratu non aparkatu duzun', parkSub2: 'On està? Gogoratu non aparkatu duzun autoa',
      soon: 'Laster', stampIOS: 'Laster App Storen',
      fotosSub: 'Tableta edo mugikorra, argazki-marko bat', onlyAndroid: 'Androiderako bakarrik', platFit: 'Android · Laster iPhonen',
      talkH: 'Hitz egingo dugu?',
      talkIntro: 'Erabiltzen dituztenei entzunez egiten ditut aplikazioak. <b>Idatz iezadazu</b> arrazoi hauetako edozeinengatik:',
      why1: '<b>Akats bat aurkitu duzu</b>Kontatu iezadazu zer gertatu den, zein aplikaziotan eta zein mugikorrekin. Ahal baduzu, erantsi pantaila-argazki bat.',
      why2: '<b>Hobekuntza-ideia bat duzu</b>Faltan botatzen duzun zerbait, ondo etorriko litzaizukeen aukera bat, ulertzen ez den testu bat…',
      why3: '<b>Neurrirako aplikazio bat nahi duzu</b>Aplikazio baterako ideiarik baduzu (zuretzat, zure elkartearentzat edo zure negozioarentzat)? Kontaidazu eta hitz egingo dugu.',
      write: 'Idatz iezadazu',
      mail: M + encodeURIComponent('Kasa Apps: iradokizuna') + '&body=' + encodeURIComponent('Kontatu hemen:\n'),
      talkLegal: 'Zure posta irekiko da, mezu bat prestatuta duela. Irekitzen ez bada, idatzi helbide honetara: <a href="mailto:info@kasaapps.cat">info@kasaapps.cat</a>. Mezu guztiak irakurtzen ditut eta ahalik eta lasterren erantzuten dut. Zure helbidea erantzuteko bakarrik erabiltzen dut.',
      geo: 'Hizkuntza konektatzen zaren eskualdearen arabera aukeratzen da, cookierik gabe. Goian alda dezakezu.',
      fitTags: 'Doan · Ahotsak euskaraz, katalanez eta galegoz · Iragarkirik gabe · Erregistrorik gabe',
      fitDesc: '3Dko ariketa gidatuak, atzerako kontaketarekin eta ahots-oharrekin euskaraz, katalanez eta galegoz. Materialarekin edo gabe, denboraz edo errepikapenez, historialarekin, erlojuarekin eta dominekin.',
      fitPlay: 'Deskargatu Kasa Fit Google Playn', privacy: 'Pribatutasun-politika',
      press: 'Gutaz ari dira', pressSrc: 'Ràdio Maricel · Sitges · 2026ko abendua', pressGo: 'Entzun elkarrizketa (katalanez) →',
      invDesc: 'Inbertitzaile txikientzat pentsatutako aplikazioa. Laster aurkituko duzu Google Playn.',
      heroH: "Arretaz egindako aplikazioak, <b>egunerokorako</b>.", heroE: 'Katalanez, galegoz eta euskaraz', hc1: 'Doan', hc2: 'Iragarkirik gabe', hc3: 'Erregistrorik gabe', open: "Ireki",
      invTags: 'Doan · Katalanez, galegoz eta euskaraz · Iragarkirik gabe · Erregistrorik gabe', invF1t: 'Zorro osoa leku bakarrean', invF1: 'Funtsak, ETFak eta akzioak, gaurko balioarekin eta inbertsio bakoitzaren errentagarritasunarekin.', invF2t: 'FIFO kostu fiskala', invF2: 'Salmenta bakoitzak FIFO irizpidearekin kalkulatzen du irabazia, eta funtsen arteko transferentziak ez dira zergapetzen.', invF3t: 'Zenbat ordainduko zenukeen Errentan', invF3: 'Saldu aurretik, ikusten duzu zenbat ordainduko zenukeen gehiago aurrezkiaren gaineko zergan.', invF4t: 'Datuak zureak dira', invF4: 'Telefonoan bakarrik gordetzen dira. Iragarkirik, konturik eta ordainketarik gabe.', invIos: 'Kasa Inversió Android-erako bakarrik da', invIos2: 'Ezin da iPhone batean instalatu. Ireki orri hau Android telefono batetik deskargatzeko.', invSt3: 'Ireki Kasa Inversió eta gehitu zure lehen inbertsioa.', invFet: 'Deskargatuta dago! Orain, ireki', invFet2: 'Sakatu deskargaren abisua, edo bilatu «kasa-inversio.apk» Deskargak karpetan.', invNota: 'Proba bertsioa, Android 7 edo ondorengoa duten telefonoentzat. Akatsak izan ditzake: oraindik ez da Google Play-ko aplikazioa.', invPriv: 'Pribatutasuna: zorroa telefonoan bakarrik gordetzen da. Prezioetarako kotizazio-hornitzaile bati galdetzen zaio, zure zorroaren xehetasunik bidali gabe.',
      parkDesc: 'Autoa non aparkatu duzun gogoratzeko aplikazioa, guztiz automatikoa eta euskaraz. Laster aurkituko duzu Google Playn.',
      parkTags: 'Doan · Ahotsak euskaraz, katalanez eta galegoz · Iragarkirik gabe · Erregistrorik gabe',
      pk1t: 'Edo gorde zuk ukitu batekin', pk1: 'Autoa edo motoa, ohar eta argazki batekin nahi baduzu.',
      pk2t: 'Itzuli oinez', pk2: 'Mapa eta oinezko ibilbidea ibilgailuraino, ahotsarekin euskaraz, katalanez eta galegoz.',
      pk3t: 'Kokapena berak gordetzen eta ezabatzen du', pk3: 'Autoaren Bluetootharekin edo Android Autorekin (kablez edo haririk gabe) konfiguratu ondoren, non aparkatu duzun gordetzen du jaistean, eta ezabatu egiten du berriro igotzean. Ezer ukitu gabe eta aplikazioa itxita egon arren.',
      pk4t: 'Ordainpeko gunea', pk4: 'Denbora amaitu aurretik abisatzen dizu, aplikazioa itxita izan arren.',
      pk5t: 'Hasierako pantailatik', pk5: 'Widgetarekin, gorde kokapena edo joan ibilgailuraino aplikazioa ireki gabe.',
      parkH: 'Deskargatu doan',
      pkSt1: 'Deskargatu aplikazioa mugikorrean eta ireki fitxategia.',
      pkSt2: 'Androidek eskatzen badu, baimendu nabigatzailetik aplikazioak instalatzea. Normala da: ez dator Google Playtik.',
      pkSt3: 'Ireki On està? eta jarraitu gida azkarrari.',
      pkBtn: 'Deskargatu Androiderako',
      pkNota: 'Android 7 edo berriagoa duten mugikorretarako: ez du iPhonean funtzionatzen. Katalanez, euskaraz, galegoz, gaztelaniaz eta ingelesez. Doan, iragarkirik, konturik eta ordainketarik gabe.',
      pkPriv: 'Pribatutasuna: kokapenak zure mugikorrean bakarrik gordetzen dira. Helbidea eta oinezko ibilbidea jakiteko OpenStreetMap kontsultatzen da, beste ezer bidali gabe.'
    }
  };
  var CA = {}, KEY = 'kasaapps-lang';
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  each('[data-i18n]', function (el) { CA[el.getAttribute('data-i18n')] = el.innerHTML; });
  each('[data-i18n-aria]', function (el) { CA[el.getAttribute('data-i18n-aria')] = el.getAttribute('aria-label'); });
  each('[data-i18n-mail]', function (el) { CA.mail = el.getAttribute('href'); });
  function apply(lg) {
    var d = T[lg] || CA;
    each('[data-i18n]', function (el) { var k = el.getAttribute('data-i18n'); el.innerHTML = d[k] || CA[k]; });
    each('[data-i18n-aria]', function (el) { var k = el.getAttribute('data-i18n-aria'); el.setAttribute('aria-label', d[k] || CA[k]); });
    each('[data-i18n-mail]', function (el) { el.setAttribute('href', d.mail || CA.mail); });
    document.documentElement.lang = T[lg] ? lg : 'ca';
    each('.lang button', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === (T[lg] ? lg : 'ca'))); });
  }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  each('.lang button', function (b) {
    b.addEventListener('click', function () { var l = b.getAttribute('data-l'); set(l); apply(l); });
  });
  // Força un idioma per provar: ?lang=gl
  var q = (location.search.match(/[?&]lang=(ca|gl|eu|es|en)/) || [])[1];
  var saved = q || get();
  if (saved) { apply(saved); return; }
  apply('ca');
  var auto = sessionStorage && (function () { try { return sessionStorage.getItem(KEY + '-auto'); } catch (e) { return null; } })();
  if (auto) { apply(auto); return; }
  var ctl = window.AbortController ? new AbortController() : null;
  if (ctl) setTimeout(function () { ctl.abort(); }, 2500);
  fetch('https://get.geojs.io/v1/ip/geo.json', ctl ? { signal: ctl.signal } : {})
    .then(function (r) { return r.json(); })
    .then(function (g) {
      var reg = String((g && g.region) || '').toLowerCase();
      var lg = g && g.country_code === 'ES' && /galic/.test(reg) ? 'gl'
        : g && g.country_code === 'ES' && /basque|vasco|euskadi/.test(reg) ? 'eu' : 'ca';
      try { sessionStorage.setItem(KEY + '-auto', lg); } catch (e) {}
      if (!get()) apply(lg);
    })
    .catch(function () {});
})();

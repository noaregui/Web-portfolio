export default {
  slug: 'botpress',
  featured: false,
  art: 'chat',
  icon: 'bot',
  accent: '#3b82f6',
  ai: true,
  tags: ['Botpress', 'LLMs', 'WhatsApp API', 'TypeScript'],
  flowIcons: ['calendar', 'database', 'message', 'check', 'link'],
  content: {
    en: {
      title: 'AI-Powered Client Feedback over WhatsApp',
      card: {
        name: 'Client feedback over WhatsApp',
        summary: 'AI agent on WhatsApp that collects personalised feedback after each visit.',
      },
      flow: [
        { title: 'Visit done', text: 'Triggers the flow automatically' },
        { title: 'Client context', text: 'Data loaded from internal systems' },
        { title: 'WhatsApp chat', text: 'The agent asks personalised questions' },
        { title: 'Validation', text: 'Answers checked and structured' },
        { title: 'Sync', text: 'Saved via REST API and webhooks' },
      ],
      sections: [
        {
          heading: 'What is it?',
          content: [
            'A WhatsApp chatbot that collects **client feedback after each property visit**. It holds a natural conversation, adapts its questions to each client’s context and stores the answers in a structured way in the internal systems. It is built with Botpress and **large language models (LLMs)**.',
            [
              'Automated post-visit feedback via WhatsApp',
              'AI-driven, context-aware conversational flows',
              'Structured data collection and persistence',
              'Integration with internal systems',
            ],
          ],
        },
        {
          heading: 'Development',
          content: [
            'The solution connects Botpress with the **WhatsApp Business API** and a custom internal backend to collect and store feedback. The conversational flow starts automatically after each visit.',
            'By accessing internal database records beforehand, the bot personalizes each conversation using existing client data and guides users through a **dynamic feedback flow** based on context and responses.',
            [
              'Adapts questions based on previous answers and stored context',
              'Keeps conversational state across interactions',
              'Collects structured feedback and validates answers',
              'Syncs data with internal systems through REST APIs and webhooks',
              'Natural conversation directly in WhatsApp',
            ],
          ],
        },
      ],
      technologies: [
        'Botpress',
        'WhatsApp Business API',
        'Webhooks',
        'Node.js',
        'TypeScript',
        'REST APIs',
      ],
    },
    es: {
      title: 'Valoraciones de clientes por WhatsApp con IA',
      card: {
        name: 'Valoraciones de clientes por WhatsApp',
        summary:
          'Agente de IA en WhatsApp que recoge valoraciones personalizadas tras cada visita.',
      },
      flow: [
        { title: 'Visita realizada', text: 'Lanza el flujo automáticamente' },
        { title: 'Contexto del cliente', text: 'Datos cargados de los sistemas internos' },
        { title: 'Chat en WhatsApp', text: 'El agente hace preguntas personalizadas' },
        { title: 'Validación', text: 'Respuestas validadas y estructuradas' },
        { title: 'Sincronización', text: 'Guardado vía API REST y webhooks' },
      ],
      sections: [
        {
          heading: '¿Qué es?',
          content: [
            'Un chatbot de WhatsApp que recoge la **valoración de los clientes después de cada visita** a un inmueble. Mantiene una conversación natural, adapta las preguntas al contexto de cada cliente y guarda las respuestas de forma estructurada en los sistemas internos. Está construido con Botpress y **modelos de lenguaje (LLM)**.',
            [
              'Valoraciones automáticas tras cada visita por WhatsApp',
              'Flujos conversacionales con IA que tienen en cuenta el contexto',
              'Recogida y almacenamiento de datos estructurados',
              'Integración con los sistemas internos',
            ],
          ],
        },
        {
          heading: 'Desarrollo',
          content: [
            'La solución conecta Botpress con la **API de WhatsApp Business** y un backend interno propio para recoger y guardar las valoraciones. El flujo conversacional se inicia automáticamente después de cada visita.',
            'Consultando antes los registros de la base de datos interna, el bot personaliza cada conversación con los datos del cliente y lo guía por un **flujo de valoración dinámico** según el contexto y sus respuestas.',
            [
              'Adapta las preguntas según las respuestas anteriores y el contexto guardado',
              'Mantiene el estado de la conversación entre interacciones',
              'Recoge valoraciones estructuradas y valida las respuestas',
              'Sincroniza los datos con los sistemas internos mediante APIs REST y webhooks',
              'Conversación natural directamente en WhatsApp',
            ],
          ],
        },
      ],
      technologies: [
        'Botpress',
        'API de WhatsApp Business',
        'Webhooks',
        'Node.js',
        'TypeScript',
        'APIs REST',
      ],
    },
    eu: {
      title: 'Botpress – AA agenteekin automatizatutako elkarrizketak',
      card: {
        name: 'Chatbota',
        summary:
          'Bisita bakoitzaren ondoren balorazio pertsonalizatuak biltzen dituen AA agentea, WhatsAppen.',
      },
      flow: [
        { title: 'Bisita eginda', text: 'Fluxua automatikoki abiarazten du' },
        { title: 'Bezeroaren testuingurua', text: 'Barne-sistemetatik kargatutako datuak' },
        { title: 'WhatsApp txata', text: 'Agenteak galdera pertsonalizatuak egiten ditu' },
        { title: 'Balioztapena', text: 'Erantzunak balioztatuta eta egituratuta' },
        { title: 'Sinkronizazioa', text: 'REST API eta webhooken bidez gordeta' },
      ],
      sections: [
        {
          heading: 'Zer da?',
          content: [
            'Botpress **AA bidezko plataforma konbertsazional** bat da, txatbot adimendunak eta testuingurua gogoratzen dutenak sortzeko aukera ematen duena, **hizkuntza-eredu handiak (LLM)** erabiliz. Enpresei elkarrizketa-fluxu malguak diseinatzeko, kanpoko sistemak integratzeko eta WhatsApp bezalako kanaletan elkarrizketak zabaltzeko aukera ematen die.',
            [
              'Bisita ondorengo balorazio automatikoak WhatsApp bidez',
              'Testuingurua kontuan hartzen duten AA bidezko elkarrizketa-fluxuak',
              'Datu egituratuen bilketa eta gordetzea',
              'Barne-sistemekin integrazio arina',
            ],
          ],
        },
        {
          heading: 'Garapena',
          content: [
            'Irtenbide honek Botpress **WhatsApp Business APIarekin** eta neurrira egindako barne-backend batekin lotzen zuen, balorazioak jaso eta gordetzeko. Elkarrizketa-fluxua automatikoki abiarazten zen bisita bakoitzaren ondoren.',
            'Aurretik barne-datu baseko erregistroak kontsultatuz, botak elkarrizketa bakoitza bezeroaren datuekin pertsonalizatzen zuen, eta **balorazio-fluxu dinamiko** batean zehar gidatzen zuen testuinguruaren eta erantzunen arabera.',
            [
              'Galderak aurreko erantzunen eta gordetako testuinguruaren arabera egokitzen ditu',
              'Elkarrizketaren egoera mantentzen du elkarreraginen artean',
              'Balorazio egituratuak jasotzen ditu eta erantzunak balioztatzen ditu',
              'Datuak barne-sistemekin sinkronizatzen ditu neurrira egindako REST API eta webhooken bidez',
              'Esperientzia natural eta erraza eskaintzen du zuzenean WhatsAppen',
            ],
          ],
        },
      ],
      technologies: [
        'Botpress (AA agente konbertsazionala)',
        'WhatsApp Business APIa',
        'Neurrira egindako webhookak',
        'Node.js',
        'TypeScript',
        'Neurrira egindako REST APIak',
        'Autentifikazio-tokenak',
      ],
    },
  },
}

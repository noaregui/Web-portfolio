export default {
  slug: 'vapi',
  featured: false,
  art: 'call',
  icon: 'phone',
  accent: '#ec4899',
  ai: true,
  tags: ['VAPI', 'Voice AI', 'Node.js', 'React'],
  flowIcons: ['phone', 'sparkles', 'database', 'calendar', 'document'],
  content: {
    en: {
      title: 'AI Voice Assistant for Phone Calls',
      card: {
        name: 'AI Voice Assistant',
        summary:
          'AI voice assistant that answers calls, checks availability in real time and books visits.',
      },
      flow: [
        { title: 'Incoming call', text: 'A client calls the agency' },
        { title: 'Voice AI', text: 'VAPI understands what the caller wants' },
        { title: 'Live lookup', text: 'Properties and availability via REST API' },
        { title: 'Booking', text: 'Visit scheduled automatically' },
        { title: 'Call log', text: 'Call data saved for the sales team' },
      ],
      sections: [
        {
          heading: 'What is it?',
          content: [
            'An AI voice assistant that **answers the phone calls** of a real estate agency. It understands what the caller needs, checks the available properties and **books visits in real time**, without the sales team having to step in. It runs on VAPI, a platform for voice agents.',
            [
              'Answers incoming calls automatically',
              'Identifies what the caller needs',
              'Gives property and availability information during the call',
            ],
          ],
        },
        {
          heading: 'Development',
          content: [
            'Implementation of VAPI to handle incoming calls from potential property clients. The assistant **queries the internal database in real time** to locate properties and check availability for visits.',
            'It also schedules appointments automatically, logs caller information and responses in the database, and **integrates with internal sales applications** to streamline operations.',
            [
              'Real-time queries to the property database during the call',
              'Automatic visit booking',
              'Call data and answers logged for the sales team',
            ],
          ],
        },
      ],
      technologies: ['Node.js', 'JavaScript', 'React', 'REST APIs', 'VAPI'],
    },
    es: {
      title: 'Asistente de voz con IA para atención telefónica',
      card: {
        name: 'Asistente de voz con IA',
        summary:
          'Asistente de voz con IA que atiende llamadas, consulta la disponibilidad en tiempo real y agenda visitas.',
      },
      flow: [
        { title: 'Llamada entrante', text: 'Un cliente llama a la inmobiliaria' },
        { title: 'IA de voz', text: 'VAPI entiende qué quiere quien llama' },
        { title: 'Consulta en directo', text: 'Inmuebles y disponibilidad vía API REST' },
        { title: 'Cita', text: 'Visita agendada automáticamente' },
        { title: 'Registro', text: 'Datos de la llamada guardados para ventas' },
      ],
      sections: [
        {
          heading: '¿Qué es?',
          content: [
            'Un asistente de voz con inteligencia artificial que **atiende las llamadas** de una inmobiliaria. Entiende qué necesita quien llama, consulta los inmuebles disponibles y **agenda visitas en tiempo real**, sin que tenga que intervenir el equipo comercial. Funciona sobre VAPI, una plataforma de agentes de voz.',
            [
              'Atiende las llamadas entrantes automáticamente',
              'Identifica qué necesita quien llama',
              'Informa de inmuebles y disponibilidad durante la llamada',
            ],
          ],
        },
        {
          heading: 'Desarrollo',
          content: [
            'Implementación de VAPI para atender las llamadas de posibles clientes interesados en inmuebles. El asistente **consulta la base de datos interna en tiempo real** para localizar inmuebles y comprobar la disponibilidad para visitas.',
            'También agenda citas automáticamente, registra los datos y respuestas de cada llamada en la base de datos y se **integra con las aplicaciones internas de ventas** para agilizar el trabajo.',
            [
              'Consultas en tiempo real a la base de datos de inmuebles durante la llamada',
              'Reserva automática de visitas',
              'Registro de los datos y respuestas de cada llamada para el equipo comercial',
            ],
          ],
        },
      ],
      technologies: ['Node.js', 'JavaScript', 'React', 'APIs REST', 'VAPI'],
    },
    eu: {
      title: 'VAPI – AA bidezko ahots-laguntzailea',
      card: {
        name: 'AA bidezko ahots-laguntzailea',
        summary:
          'Deiak erantzun, erabilgarritasuna denbora errealean kontsultatu eta bisitak antolatzen dituen AA ahots-laguntzailea.',
      },
      flow: [
        { title: 'Sarrerako deia', text: 'Bezero batek agentziara deitzen du' },
        { title: 'Ahots-AA', text: 'VAPIk deitzaileak zer nahi duen ulertzen du' },
        { title: 'Zuzeneko kontsulta', text: 'Higiezinak eta erabilgarritasuna REST API bidez' },
        { title: 'Hitzordua', text: 'Bisita automatikoki antolatuta' },
        { title: 'Erregistroa', text: 'Deiaren datuak salmenta-taldearentzat gordeta' },
      ],
      sections: [
        {
          heading: 'Zer da?',
          content: [
            'VAPI adimen artifizialean oinarritutako ahots-laguntzaile bat da, **telefono-deien kudeaketa automatizatzeko** eta bezeroekiko harremana errazteko diseinatua. Laguntzaile birtual batek deiak erantzun, deitzailearen asmoa ulertu eta modu naturalean jardun dezake **denbora errealean**, eskuzko esku-hartzearen beharra nabarmen murriztuz. Horri esker, eguneroko lana arinagoa da eta bezeroek arreta azkarragoa jasotzen dute.',
            [
              'Sarrerako deiak automatikoki kudeatzen ditu',
              'Erabiltzailearen asmoa AA bidez ezagutzen du',
              'Informazio zehatza berehala ematen du',
            ],
          ],
        },
        {
          heading: 'Garapena',
          content: [
            'VAPIren inplementazioa, etxebizitzetan interesa zuten bezero potentzialen deiak kudeatzeko. Laguntzaileak **barne-datu basea denbora errealean kontsulta** zezakeen, etxebizitzak aurkitzeko eta bisitetarako erabilgarritasuna egiaztatzeko.',
            'Gainera, hitzorduak automatikoki antola zitzakeen, deitzaileen datuak eta erantzunak datu-basean erregistratu, eta **barne-salmenta aplikazioekin integratu** lana errazteko.',
            [
              'Sarrerako deiei modu eraginkorrean erantzuten zien',
              'Bezeroekiko elkarreraginen erregistro zehatza mantentzen zuen',
              'Eskuzko lana murriztu eta eraginkortasuna handitu zuen',
            ],
          ],
        },
      ],
      technologies: [
        'Node.js',
        'JavaScript (ES6+)',
        'React',
        'Neurrira egindako REST APIak',
        'VAPI AI',
      ],
    },
  },
}

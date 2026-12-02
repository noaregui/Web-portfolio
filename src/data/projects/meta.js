export default {
  slug: 'meta',
  featured: false,
  art: 'flow',
  icon: 'message',
  accent: '#22c55e',
  ai: false,
  tags: ['WhatsApp Cloud API', 'Landbot', 'Webhooks', 'Node.js'],
  flowIcons: ['user', 'message', 'bot', 'calendar', 'link'],
  content: {
    en: {
      title: 'Visit Management Automation over WhatsApp',
      card: {
        name: 'Automated visit management',
        summary:
          'Automated WhatsApp flows to contact clients, handle their requests and schedule visits.',
      },
      flow: [
        { title: 'Client contact', text: 'Conversation with a client starts' },
        { title: 'Template message', text: 'Approved WhatsApp template sent on time' },
        { title: 'Landbot flow', text: 'Guided conversation gathers what the client needs' },
        { title: 'Visit booked', text: 'Appointment set inside WhatsApp' },
        { title: 'Webhooks', text: 'Internal app updated in real time' },
      ],
      sections: [
        {
          heading: 'What is it?',
          content: [
            'A system that **automates communication with clients over WhatsApp** to manage property visits. It sends approved template messages at the right moment, guides the conversation and leaves the visit booked inside the chat itself. It runs on Meta’s WhatsApp Business Cloud API.',
            [
              'Automated WhatsApp contact with clients',
              'Guided conversational flows via **Landbot**',
              'Appointment scheduling inside WhatsApp',
            ],
          ],
        },
        {
          heading: 'Development',
          content: [
            'The solution connects Meta’s WhatsApp Business Cloud API with a **custom internal application** and **Landbot conversational flows**.',
            [
              'Controlled message timing',
              'Custom-made Webhooks & real-time updates',
              'Fully automated client conversations',
            ],
          ],
        },
      ],
      technologies: [
        'Meta WhatsApp Business Cloud API',
        'Landbot',
        'Webhooks',
        'Node.js',
        'JavaScript',
        'REST APIs',
      ],
    },
    es: {
      title: 'Automatización de visitas por WhatsApp',
      card: {
        name: 'Gestión automatizada de visitas',
        summary:
          'Flujos automáticos de WhatsApp para contactar con clientes, gestionar sus solicitudes y agendar visitas.',
      },
      flow: [
        { title: 'Contacto con el cliente', text: 'Se inicia la conversación con un cliente' },
        { title: 'Plantilla', text: 'Plantilla aprobada de WhatsApp enviada a tiempo' },
        {
          title: 'Flujo de Landbot',
          text: 'Conversación guiada que recoge lo que necesita el cliente',
        },
        { title: 'Visita agendada', text: 'Cita reservada dentro de WhatsApp' },
        { title: 'Webhooks', text: 'App interna actualizada en tiempo real' },
      ],
      sections: [
        {
          heading: '¿Qué es?',
          content: [
            'Un sistema que **automatiza la comunicación con los clientes por WhatsApp** para gestionar las visitas a inmuebles. Envía mensajes con plantillas aprobadas en el momento adecuado, guía la conversación y deja la visita agendada dentro del propio chat. Funciona con la API de WhatsApp Business Cloud de Meta.',
            [
              'Contacto automático por WhatsApp con clientes',
              'Flujos conversacionales guiados con **Landbot**',
              'Reserva de citas dentro de WhatsApp',
            ],
          ],
        },
        {
          heading: 'Desarrollo',
          content: [
            'La solución conecta la API de WhatsApp Business Cloud de Meta con una **aplicación interna a medida** y con **flujos conversacionales de Landbot**.',
            [
              'Control del momento de envío de los mensajes',
              'Webhooks a medida y actualizaciones en tiempo real',
              'Conversaciones con clientes totalmente automatizadas',
            ],
          ],
        },
      ],
      technologies: [
        'API de WhatsApp Business Cloud de Meta',
        'Landbot',
        'Webhooks',
        'Node.js',
        'JavaScript',
        'APIs REST',
      ],
    },
    eu: {
      title: 'Meta – WhatsApp Business automatizazioa',
      card: {
        name: 'Bisiten kudeaketa automatizatua',
        summary:
          'WhatsApp fluxu automatikoak, bezero potentzialekin harremanetan jarri, kalifikatu eta bisitak antolatzeko.',
      },
      flow: [
        { title: 'Kontaktu berria', text: 'Bezero potentzial batek interesa erakusten du' },
        { title: 'Txantiloia', text: 'Onartutako WhatsApp txantiloia garaiz bidalita' },
        { title: 'Landbot fluxua', text: 'Elkarrizketa gidatuak kontaktua kalifikatzen du' },
        { title: 'Bisita antolatuta', text: 'Hitzordua WhatsAppen barruan' },
        { title: 'Webhookak', text: 'Barne-aplikazioa denbora errealean eguneratuta' },
      ],
      sections: [
        {
          heading: 'Zer da?',
          content: [
            'Metaren WhatsApp Business Cloud APIak WhatsApp mezuen **automatizazioa** ahalbidetzen du aldez aurretik onartutako txantiloien bidez, eta horri esker enpresek bezeroekin modu eraginkorrean harremanetan jarri eta kontaktu berriak lor ditzakete.',
            'Proiektu honetan, higiezinen inguruko kontsultak arintzeko erabili zen: mezu automatikoak sekuentzia egituratu batean bidaltzen ziren, koherentzia eta bidalketa-unea zainduz.',
            [
              'Bezero potentzialekin harreman automatikoa WhatsApp bidez',
              '**Landbot** bidez gidatutako elkarrizketa-fluxuak',
              'Hitzorduen antolaketa WhatsAppen barruan',
            ],
          ],
        },
        {
          heading: 'Garapena',
          content: [
            'Irtenbide honek Metaren WhatsApp Business Cloud APIa **neurrira egindako barne-aplikazio** batekin eta **Landboteko elkarrizketa-fluxuekin** lotzen zuen.',
            [
              'Mezuen bidalketa-unearen kontrola',
              'Neurrira egindako webhookak eta denbora errealeko eguneraketak',
              'Kontaktuen kalifikazio guztiz automatizatua',
            ],
          ],
        },
      ],
      technologies: [
        'Metaren WhatsApp Business Cloud APIa',
        'Landbot',
        'Neurrira egindako webhookak',
        'Node.js',
        'JavaScript (ES6+)',
        'Neurrira egindako REST APIak',
      ],
    },
  },
}

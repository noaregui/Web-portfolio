export default {
  slug: 'nativeappback',
  featured: false,
  art: 'database',
  icon: 'database',
  accent: '#06b6d4',
  ai: false,
  tags: ['Node.js', 'MongoDB', 'MySQL', 'Docker'],
  flowIcons: ['database', 'code', 'database', 'server', 'box'],
  content: {
    en: {
      title: 'Cloud Native Admin – Backend',
      card: {
        name: 'Internal application migration from MySQL to MongoDB',
        summary:
          'Migration of an internal application database from MySQL to MongoDB, with the backend in Docker containers.',
      },
      flow: [
        { title: 'MySQL', text: 'Legacy relational data' },
        { title: 'Migration', text: 'Data models redesigned and migrated' },
        { title: 'MongoDB', text: 'Flexible document database' },
        { title: 'REST API', text: 'Node.js services for the frontend' },
        { title: 'Docker', text: 'Containerised and scalable' },
      ],
      sections: [
        {
          heading: 'What is it?',
          content: [
            'The migration of an internal management application from a relational MySQL database to **MongoDB**, together with a new **cloud-native backend in Node.js and Docker**. The application centralises the company’s operational data: records, contracts, contacts and incident tracking.',
            'The new architecture improves scalability, works with data in real time and gives a more reliable foundation for future features.',
            [
              'Centralised management of the application data',
              'Real-time access to records and financial data',
              'Automated handling of requests and incidents',
            ],
          ],
        },
        {
          heading: 'Development',
          content: [
            [
              'Complete migration from MySQL to MongoDB, with redesigned data models and data integrity preserved',
              '**Custom REST APIs** in Node.js for the frontend and other internal services',
              'Backend packaged in **Docker containers** for scalability, simpler deployments and a consistent development environment',
              'Optimised workflow logic for improved efficiency',
            ],
          ],
        },
      ],
      technologies: ['Node.js', 'Docker', 'MongoDB', 'MySQL', 'REST APIs'],
    },
    es: {
      title: 'Cloud Native Admin – Backend',
      card: {
        name: 'Migración de aplicación interna de MySQL a MongoDB',
        summary:
          'Migración de la base de datos de una aplicación interna de MySQL a MongoDB, con el backend en contenedores Docker.',
      },
      flow: [
        { title: 'MySQL', text: 'Datos relacionales heredados' },
        { title: 'Migración', text: 'Modelos de datos rediseñados y migrados' },
        { title: 'MongoDB', text: 'Base de datos documental flexible' },
        { title: 'API REST', text: 'Servicios Node.js para el frontend' },
        { title: 'Docker', text: 'En contenedores y escalable' },
      ],
      sections: [
        {
          heading: '¿Qué es?',
          content: [
            'La migración de una aplicación interna de gestión desde una base de datos relacional MySQL a **MongoDB**, junto con un nuevo **backend cloud-native en Node.js y Docker**. La aplicación centraliza los datos operativos de la empresa: registros, contratos, contactos y seguimiento de incidencias.',
            'La nueva arquitectura mejora la escalabilidad, permite trabajar con datos en tiempo real y ofrece una base más fiable para futuras funcionalidades.',
            [
              'Gestión centralizada de los datos de la aplicación',
              'Acceso en tiempo real a registros y datos financieros',
              'Gestión automatizada de solicitudes e incidencias',
            ],
          ],
        },
        {
          heading: 'Desarrollo',
          content: [
            [
              'Migración completa de MySQL a MongoDB, con modelos de datos rediseñados y la integridad de los datos garantizada',
              '**APIs REST a medida** en Node.js para el frontend y otros servicios internos',
              'Backend empaquetado en **contenedores Docker** para ganar escalabilidad, simplificar los despliegues y tener un entorno de desarrollo homogéneo',
              'Lógica de flujos optimizada para ganar eficiencia',
            ],
          ],
        },
      ],
      technologies: ['Node.js', 'Docker', 'MongoDB', 'MySQL', 'APIs REST'],
    },
    eu: {
      title: 'Cloud Native Admin – Backenda',
      card: {
        name: 'Backendaren migrazioa MySQLtik MongoDBra',
        summary:
          'Higiezinak kudeatzeko barne-backendaren migrazioa MySQLtik MongoDBra, Docker edukiontzietan.',
      },
      flow: [
        { title: 'MySQL', text: 'Datu erlazional zaharrak' },
        { title: 'Migrazioa', text: 'Datu-ereduak birdiseinatu eta migratuta' },
        { title: 'MongoDB', text: 'Dokumentu-datu-base malgua' },
        { title: 'REST APIa', text: 'Frontendarentzako Node.js zerbitzuak' },
        { title: 'Docker', text: 'Edukiontzietan eta eskalagarria' },
      ],
      sections: [
        {
          heading: 'Zer da?',
          content: [
            'Cloud-native Admin backend-sistema moderno bat da, higiezinak kudeatzeko barne-aplikazioaren alderdi guztiak kudeatzeko diseinatua. Erregistro finantzarioak, alokairu-kontratuak, maizter eta jabeen datuak eta mantentze-eskaerak zentralizatzen ditu.',
            'Node.js eta Docker erabiliz cloud-native arkitektura batera egindako migrazioak eskalagarritasuna hobetzen du, denbora errealeko datuekin lan egitea ahalbidetzen du eta etorkizuneko funtzionalitateetarako oinarri fidagarriagoa eskaintzen du.',
            'Alderdi nagusiak:',
            [
              'Higiezinen, maizterren eta jabeen kudeaketa zentralizatua',
              'Datu finantzarioen jarraipena denbora errealean',
              'Mantentze-eskaeren eta gorabeheren kudeaketa automatizatua',
            ],
          ],
        },
        {
          heading: 'Garapena',
          content: [
            'Proiektu honetan barne-sistema MySQLtik MongoDBra migratu zen, eta, aldi berean, backenda **Docker eta Node.js erabiliz cloud-native aplikazio gisa** birdiseinatu.',
            'Sistemak higiezinekin lotutako datu guztiak kudeatzen ditu: erregistro finantzarioak, alokairu-kontratuak, maizterrak, jabeak eta mantentze-eskaerak. Migrazioak datuen osotasuna bermatu zuen, eta funtzionalitate berriak eta denbora errealeko lana ahalbidetu zituen.',
            'Backend berriak **neurrira egindako REST APIak** eskaintzen ditu, frontendak eta beste barne-zerbitzu batzuek datu-basearekin arazorik gabe komunika daitezen. Aplikazioa Docker edukiontzietan paketatu zen, eskalagarritasuna, hedapen errazagoak eta garapen-ingurune homogeneoa lortzeko.',
            'Ezaugarri nagusiak:',
            [
              'MySQLtik MongoDBrako migrazio osoa',
              'Barne-aplikazioaren funtzionalitateetarako neurrira egindako REST APIak',
              'Docker edukiontzietako backenda, hedapenerako eta eskalagarritasunerako',
              'Datu-eredu eta lan-fluxuen logika optimizatuak, eraginkortasuna hobetzeko',
              'Maizter, higiezin eta gorabeheren kudeaketa denbora errealean',
            ],
          ],
        },
      ],
      technologies: [
        'Node.js',
        'Docker',
        'MongoDB',
        'MySQL',
        'Neurrira egindako REST APIak',
        'Vue.js',
      ],
    },
  },
}

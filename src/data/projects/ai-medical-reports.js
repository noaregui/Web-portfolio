// Client work: described only, no code or screenshots can be shown.
export default {
  slug: 'ai-medical-reports',
  featured: true,
  art: 'dictation',
  icon: 'mic',
  accent: '#14b8a6',
  ai: true,
  tags: ['Voice AI', 'LLM-as-a-judge', 'RAG', 'AWS Bedrock', 'FastAPI', 'React'],
  flowIcons: ['mic', 'text', 'document', 'check', 'search', 'message'],
  content: {
    en: {
      title: 'AI Medical Reporting Platform',
      card: {
        name: 'AI medical reports',
        summary:
          'From voice dictation to a structured, automatically validated radiology report, in real time and backed by medical literature.',
        highlights: [
          'Real-time dictation with medical terminology normalisation',
          "Report types built on radiologists' own criteria",
          'Automated validation of every report (LLM-as-a-judge)',
          'Citations from verifiable medical literature',
          'Assistant to edit and query the report',
        ],
      },
      flow: [
        { title: 'Dictation', text: 'Audio streamed live over WebSocket, several speakers' },
        { title: 'Medical terminology', text: 'An orchestrator normalises specialised terms live' },
        {
          title: 'Structured report',
          text: "An LLM with radiologists' criteria builds the report type",
        },
        {
          title: 'Evaluator agent',
          text: 'Validates the report against the dictation and clinical criteria',
        },
        { title: 'Citations', text: 'Medical literature from the knowledge base' },
        { title: 'Assistant', text: 'Edits the report and answers questions with sources' },
      ],
      sections: [
        {
          heading: 'What is it?',
          content: [
            'An AI platform for radiology that supports the radiologist from dictation to the final report. The radiologist **dictates the findings out loud** and gets a **structured report** for that type of study, automatically validated and backed by **references from medical literature**.',
            'An integrated **assistant** lets the radiologist change the report or ask clinical questions about it.',
          ],
        },
        {
          heading: 'Development',
          content: [
            [
              '**Real time:** audio streaming over WebSockets with Python asyncio, robust under concurrency, with configurable transcription providers',
              '**Applied AI:** report generation, an evaluator agent (LLM-as-a-judge) and a conversational assistant with Claude on AWS Bedrock, using tool calls',
              '**Knowledge and citations:** a Bedrock Knowledge Base with an automated ingestion pipeline and traceable citations',
              '**Sensitive data:** anonymisation of patient data',
              '**Frontend:** multilingual interface in React and TypeScript',
              '**Workflow:** Spec-Driven Development with AI-agent-assisted coding',
            ],
          ],
        },
      ],
      technologies: [
        'Python',
        'FastAPI',
        'WebSockets',
        'React',
        'TypeScript',
        'AWS Bedrock (Claude)',
        'Bedrock Knowledge Bases',
        'AWS Transcribe',
        'Gemini',
        'S3',
        'ECS Fargate',
        'Cognito',
      ],
    },
    es: {
      title: 'Plataforma de informes médicos con IA',
      card: {
        name: 'Informes médicos con IA',
        summary:
          'Del dictado por voz a un informe radiológico estructurado y validado automáticamente, en tiempo real y con respaldo bibliográfico.',
        highlights: [
          'Dictado en tiempo real con normalización de la terminología médica',
          'Tipos de informe basados en criterios de los propios radiólogos',
          'Validación automática de cada informe (LLM-as-a-judge)',
          'Citas de bibliografía médica verificable',
          'Asistente para editar y consultar el informe',
        ],
      },
      flow: [
        { title: 'Dictado', text: 'Audio en directo por WebSocket, varios interlocutores' },
        { title: 'Terminología médica', text: 'Un orquestador normaliza los términos en directo' },
        {
          title: 'Informe estructurado',
          text: 'Un LLM con criterios de radiólogos genera el tipo de informe',
        },
        {
          title: 'Agente evaluador',
          text: 'Valida el informe frente al dictado y los criterios clínicos',
        },
        { title: 'Citas', text: 'Bibliografía médica desde la base de conocimiento' },
        { title: 'Asistente', text: 'Edita el informe y responde consultas con fuentes' },
      ],
      sections: [
        {
          heading: '¿Qué es?',
          content: [
            'Una plataforma de IA para radiología que acompaña al radiólogo desde el dictado hasta el informe final. El radiólogo **dicta los hallazgos en voz alta** y obtiene un **informe estructurado** según el tipo de estudio, validado automáticamente y respaldado con **referencias de bibliografía médica**.',
            'Un **asistente** integrado permite modificar el informe o hacer consultas clínicas sobre él.',
          ],
        },
        {
          heading: 'Desarrollo',
          content: [
            [
              '**Tiempo real:** streaming de audio por WebSockets con Python asyncio, robusto ante la concurrencia, y proveedores de transcripción configurables',
              '**IA aplicada:** generación de informes, agente evaluador (LLM-as-a-judge) y asistente conversacional con Claude en AWS Bedrock, mediante tool calls',
              '**Conocimiento y citas:** base de conocimiento en Bedrock Knowledge Bases con un pipeline de ingesta automatizado y citas trazables',
              '**Datos sensibles:** anonimización de los datos del paciente',
              '**Frontend:** interfaz multilingüe en React y TypeScript',
              '**Forma de trabajar:** Spec-Driven Development con desarrollo asistido por agentes de IA',
            ],
          ],
        },
      ],
      technologies: [
        'Python',
        'FastAPI',
        'WebSockets',
        'React',
        'TypeScript',
        'AWS Bedrock (Claude)',
        'Bedrock Knowledge Bases',
        'AWS Transcribe',
        'Gemini',
        'S3',
        'ECS Fargate',
        'Cognito',
      ],
    },
    eu: {
      title: 'AA bidezko txosten medikoen plataforma',
      card: {
        name: 'AA bidezko txosten medikoak',
        summary:
          'Ahozko diktaketa txosten mediko egituratu bihurtzen du, iturriak aipatzen dituen laguntzaile batekin.',
        highlights: [
          'Denbora errealeko diktaketa, hainbat hiztunekin',
          'Txosten egituratuak, aipamen egiaztagarriekin',
          'Txostena editatu eta kontsultatzeko laguntzailea',
        ],
      },
      flow: [
        { title: 'Diktaketa', text: 'Audioa zuzenean WebSocket bidez' },
        { title: 'Transkripzioa', text: 'Zuzenean, hainbat hiztunekin' },
        { title: 'Txostenaren sorrera', text: 'Claude-k Bedrocken aurkikuntzak egituratzen ditu' },
        { title: 'Iturriak (RAG)', text: 'Ezagutza-basea, aipamen egiaztagarriekin' },
        { title: 'Laguntzailea', text: 'Txostena editatu eta galderak erantzuten ditu' },
      ],
      sections: [
        {
          heading: 'Zer da?',
          content: [
            'Erradiologoei txostenak azkarrago eta modu homogeneoagoan idazten laguntzen dien plataforma. Erradiologoak **aurkikuntzak ozen diktatzen ditu** eta transkripzioa zuzenean ikusten du, eta AAk diktaketa **txosten egituratu** bihurtzen du, berrikusteko prest.',
            'Laguntzaile integratu batek txostena editatu edo horri buruzko galdera klinikoak erantzun ditzake, eta literatura zientifikoko **aipamen egiaztagarriekin** babesten ditu erantzunak.',
            [
              'Denbora errealeko diktaketa, hainbat hiztunekin',
              'Diktaketatik sortutako txosten egituratuak',
              'RAG literatura zientifikoaren gainean, aipamen egiaztagarriekin',
              'Txostena editatzeko edo galderak egiteko laguntzailea',
              'Interfaze eleaniztuna',
            ],
          ],
        },
        {
          heading: 'Garapena',
          content: [
            'Plataforman hasieratik amaierara aritu naiz taldeko kide gisa, backendean, frontendean eta hodeiko azpiegituran.',
            'Backendean, **WebSocket bidezko denbora errealeko audio-streamingean** aritu naiz, Python asyncio-rekin konkurrentzia-arazoak konponduz (lasterketa-baldintzak eta isilpeko hutsegiteak, adibidez), baita transkripzioa eta txostenen sorrera **AWSn** integratzen ere.',
            'Ezagutza-basea automatikoki eguneratzen da iturri zientifikoetatik, eta aipamen bakoitza gordetako metadatuetatik dator; beraz, ereduak ez du inoiz erreferentziarik asmatzen.',
            [
              'WebSocket bidezko audio-streaming-a, transkripzio-hornitzaile konfiguragarriekin',
              'Txostenen sorrera eta laguntzailea Claude-rekin AWS Bedrocken, tool call bidez',
              'Bedrock Knowledge Bases, ingesta-pipeline automatizatu batekin',
              'Pazientearen datuen anonimizazioa',
              'Spec-Driven Development, AA agenteek lagundutako garapenarekin',
            ],
          ],
        },
      ],
      technologies: [
        'Python',
        'FastAPI',
        'WebSockets',
        'React',
        'TypeScript',
        'AWS Bedrock (Claude)',
        'Bedrock Knowledge Bases',
        'AWS Transcribe',
        'Gemini',
        'S3',
        'ECS Fargate',
        'Cognito',
      ],
    },
  },
}

import { SamplePassage } from '../types';

export const SAMPLE_PASSAGES: SamplePassage[] = [
  {
    id: 'writing-systems',
    title: 'The Evolution of Human Writing Systems',
    source: 'Cambridge IELTS Academic Reading Passage 2',
    category: 'Linguistics & History',
    rawText: `The emergence of writing represents one of humanity's most transformative cognitive breakthroughs. Early logographic systems, such as Sumerian cuneiform and Egyptian hieroglyphs, initially served utilitarian administrative purposes in ancient agrarian societies. Over subsequent millennia, these complex pictorial symbols underwent systematic phonetic abstraction, culminating in the streamlined alphabetic scripts that govern contemporary global communication. Recent archaeological excavations at Uruk demonstrate that early clay tokens functioned as proto-monetary recordkeeping devices before evolving into full script. Consequently, the transition from pictorial representation to symbolic phonetics fundamentally rewired human cognitive processing and collective memory storage.`,
    precomputedAnalysis: {
      title: 'The Evolution of Human Writing Systems',
      topicCategory: 'Linguistics & Cognitive History',
      wordCount: 88,
      overallSummary: 'This passage analyzes how human writing transitioned from administrative pictorial tokens into abstract phonetic scripts, arguing that this evolution fundamentally transformed human cognition.',
      readabilityLevel: 'IELTS Band 8.5 (Academic)',
      paragraphs: [
        {
          paragraphIndex: 0,
          mainIdea: 'The cognitive transformation and administrative origins of early writing systems.',
          headingRecommendation: 'From Administrative Tokens to Cognitive Evolution',
          sentences: [
            {
              id: 's0-0',
              sentenceIndex: 0,
              text: "The emergence of writing represents one of humanity's most transformative cognitive breakthroughs.",
              pieRole: 'point',
              pieLabel: 'Core Thesis Point',
              confidence: 0.98,
              explanation: 'Establishes the central proposition that writing was a major milestone in human cognitive history.',
              translation: '文字的出现代表了人类最具有变革意义的认知突破之一。',
              vocabularyIds: ['v-emergence', 'v-transformative', 'v-breakthrough'],
              collocationIds: ['c-cognitive-breakthrough']
            },
            {
              id: 's0-1',
              sentenceIndex: 1,
              text: 'Early logographic systems, such as Sumerian cuneiform and Egyptian hieroglyphs, initially served utilitarian administrative purposes in ancient agrarian societies.',
              pieRole: 'illustration',
              pieLabel: 'Historical Illustration',
              confidence: 0.94,
              explanation: 'Provides concrete historical examples (Sumerian cuneiform, Egyptian hieroglyphs) to illustrate early practical uses.',
              translation: '早期的表意文字系统（例如苏美尔楔形文字和埃及象形文字）最初在古代农业社会中发挥着实用的管理功能。',
              vocabularyIds: ['v-logographic', 'v-utilitarian', 'v-agrarian'],
              collocationIds: ['c-utilitarian-purposes', 'c-agrarian-societies']
            },
            {
              id: 's0-2',
              sentenceIndex: 2,
              text: 'Over subsequent millennia, these complex pictorial symbols underwent systematic phonetic abstraction, culminating in the streamlined alphabetic scripts that govern contemporary global communication.',
              pieRole: 'evidence',
              pieLabel: 'Developmental Evidence',
              confidence: 0.92,
              explanation: 'Traces the chronological mechanism of phonetic abstraction leading to modern alphabets.',
              translation: '在接下来的数千年里，这些复杂的图画符号经历了系统性的语音抽象化，最终演变为统治当代全球交流的精简字母文字。',
              vocabularyIds: ['v-abstraction', 'v-culminating', 'v-streamlined'],
              collocationIds: ['c-phonetic-abstraction', 'c-global-communication']
            },
            {
              id: 's0-3',
              sentenceIndex: 3,
              text: 'Recent archaeological excavations at Uruk demonstrate that early clay tokens functioned as proto-monetary recordkeeping devices before evolving into full script.',
              pieRole: 'evidence',
              pieLabel: 'Empirical Evidence',
              confidence: 0.96,
              explanation: 'Cites tangible archaeological findings at Uruk to substantiate the claim regarding utilitarian origins.',
              translation: '乌鲁克的近期考古发掘表明，早期的泥筹在演变为完整文字之前，起到了原始货币记录装置的作用。',
              vocabularyIds: ['v-excavations', 'v-proto'],
              collocationIds: ['c-archaeological-excavations']
            },
            {
              id: 's0-4',
              sentenceIndex: 4,
              text: 'Consequently, the transition from pictorial representation to symbolic phonetics fundamentally rewired human cognitive processing and collective memory storage.',
              pieRole: 'point',
              pieLabel: 'Synthesizing Concluding Point',
              confidence: 0.95,
              explanation: 'Summarizes the profound cognitive consequence of writing systems for human society.',
              translation: '因此，从图画表征向符号语音的转变，从根本上重塑了人类的认知处理与集体记忆存储。',
              vocabularyIds: ['v-transition', 'v-rewired'],
              collocationIds: ['c-cognitive-processing', 'c-collective-memory']
            }
          ]
        }
      ],
      vocabulary: [
        {
          id: 'v-emergence',
          word: 'emergence',
          phonetic: '/ɪˈmɜːrdʒəns/',
          pos: 'noun',
          cefrLevel: 'C1',
          definition: 'The process of coming into existence or becoming prominent.',
          contextSentence: 'The emergence of writing represents one of humanity\'s breakthroughs.',
          synonyms: ['appearance', 'advent', 'rise'],
          ieltsBandNote: 'Band 8.0 key academic noun for essay intros and reading passages.',
          translation: '出现；兴起'
        },
        {
          id: 'v-transformative',
          word: 'transformative',
          phonetic: '/trænsˈfɔːrmətɪv/',
          pos: 'adjective',
          cefrLevel: 'C1',
          definition: 'Causing a marked change in someone or something, typically for the better.',
          contextSentence: 'Writing was a transformative cognitive milestone.',
          synonyms: ['revolutionary', 'life-changing', 'profound'],
          ieltsBandNote: 'High-frequency adjective for evaluating impacts in Task 2 & Reading.',
          translation: '具有变革意义的；颠覆性的'
        },
        {
          id: 'v-utilitarian',
          word: 'utilitarian',
          phonetic: '/ˌjuːtɪlɪˈteəriən/',
          pos: 'adjective',
          cefrLevel: 'C2',
          definition: 'Designed to be useful or practical rather than attractive or ornamental.',
          contextSentence: 'Writing initially served utilitarian administrative purposes.',
          synonyms: ['functional', 'pragmatic', 'serviceable'],
          ieltsBandNote: 'Band 8.5 academic descriptor for systems and design.',
          translation: '实用的；功利的'
        },
        {
          id: 'v-culminating',
          word: 'culminating',
          phonetic: '/ˈkʌlmɪneɪtɪŋ/',
          pos: 'verb',
          cefrLevel: 'C1',
          definition: 'Reaching a climax or point of highest development.',
          contextSentence: 'Underwent systematic abstraction, culminating in streamlined scripts.',
          synonyms: ['climaxing', 'resulting in', 'peak'],
          ieltsBandNote: 'Crucial transition verb for historical sequence questions in IELTS Reading.',
          translation: '达到顶点；以…告终'
        },
        {
          id: 'v-abstraction',
          word: 'abstraction',
          phonetic: '/æbˈstrækʃn/',
          pos: 'noun',
          cefrLevel: 'C2',
          definition: 'The quality of dealing with ideas rather than events or concrete objects.',
          contextSentence: 'Pictorial symbols underwent systematic phonetic abstraction.',
          synonyms: ['conceptualization', 'generalization'],
          ieltsBandNote: 'Key linguistic & psychological term frequently tested in Paragraph Matching.',
          translation: '抽象化；抽象概念'
        }
      ],
      collocations: [
        {
          id: 'c-cognitive-breakthrough',
          collocation: 'cognitive breakthrough',
          type: 'Adjective + Noun',
          explanation: 'A major advancement in mental processing or intellectual understanding.',
          exampleInPassage: 'represents one of humanity\'s most transformative cognitive breakthroughs.',
          ieltsUsageTip: 'Ideal phrase for IELTS Writing Task 2 when discussing technology, education, or human evolution.',
          translation: '认知突破'
        },
        {
          id: 'c-utilitarian-purposes',
          collocation: 'utilitarian purposes',
          type: 'Adjective + Noun',
          explanation: 'Practical or functional objectives rather than decorative ones.',
          exampleInPassage: 'initially served utilitarian administrative purposes.',
          ieltsUsageTip: 'Useful in Reading summaries regarding early inventions or architecture.',
          translation: '实用目的'
        },
        {
          id: 'c-phonetic-abstraction',
          collocation: 'phonetic abstraction',
          type: 'Adjective + Noun',
          explanation: 'The conversion of visual images into sound-representing symbols.',
          exampleInPassage: 'underwent systematic phonetic abstraction.',
          ieltsUsageTip: 'Specialized linguistic collocation appearing in historical science passages.',
          translation: '语音抽象化'
        },
        {
          id: 'c-archaeological-excavations',
          collocation: 'archaeological excavations',
          type: 'Adjective + Noun',
          explanation: 'The scientific unearthing of historical sites and artifacts.',
          exampleInPassage: 'Recent archaeological excavations at Uruk demonstrate...',
          ieltsUsageTip: 'Extremely common in Cambridge IELTS Passage 2/3 history topics.',
          translation: '考古发掘'
        }
      ],
      predictedQuestions: [
        {
          id: 'pq-1',
          questionType: 'Matching Headings',
          description: 'Predicts paragraph section headers based on structural topic sentences.',
          targetSentenceIndices: [0, 1],
          sampleQuestion: 'Which heading best fits Paragraph 1? -> "The Practical Origins of Early Scripts"'
        },
        {
          id: 'pq-2',
          questionType: 'True / False / Not Given',
          description: 'Tests specific factual statements about archaeological findings at Uruk.',
          targetSentenceIndices: [3],
          sampleQuestion: 'Clay tokens in Uruk were created primarily for artistic storytelling. (FALSE)'
        },
        {
          id: 'pq-3',
          questionType: 'Summary Completion',
          description: 'Gap fill exercise tracing the evolution from logographs to modern alphabets.',
          targetSentenceIndices: [1, 2, 4],
          sampleQuestion: 'Logographic scripts gradually underwent phonetic ______ before becoming modern scripts. (abstraction)'
        }
      ]
    }
  },
  {
    id: 'urban-farming',
    title: 'Controlled-Environment Agriculture and Urban Vertical Farming',
    source: 'Cambridge IELTS Academic Reading Passage 1',
    category: 'Agronomy & Environmental Science',
    rawText: `As demographic shifts accelerate global urbanization, conventional agriculture faces unprecedented ecological constraints, notably soil degradation and freshwater scarcity. Controlled-Environment Agriculture (CEA), particularly multi-tier vertical farming housed within metropolitan skyscrapers, presents a viable paradigm shift for sustainable food security. By substituting arable land with closed-loop hydroponic systems, vertical farms optimize nutrient delivery while reducing water consumption by up to ninety-five percent. Empirical trials in Singapore indicate that vertical facilities yield twenty times more leafy produce per square meter than rural farms. Nevertheless, high initial capital expenditures and substantial energy demands for LED illumination remain formidable economic hurdles to widespread commercial viability.`,
    precomputedAnalysis: {
      title: 'Controlled-Environment Agriculture and Urban Vertical Farming',
      topicCategory: 'Agronomy & Sustainable Engineering',
      wordCount: 88,
      overallSummary: 'An examination of vertical farming as a solution to urban food insecurity, weighing its resource efficiency against high operational energy costs.',
      readabilityLevel: 'IELTS Band 8.0 (Academic)',
      paragraphs: [
        {
          paragraphIndex: 0,
          mainIdea: 'The necessity and environmental mechanics of urban vertical farming versus its financial drawbacks.',
          headingRecommendation: 'Promises and Economic Reality of Vertical Farming',
          sentences: [
            {
              id: 's1-0',
              sentenceIndex: 0,
              text: 'As demographic shifts accelerate global urbanization, conventional agriculture faces unprecedented ecological constraints, notably soil degradation and freshwater scarcity.',
              pieRole: 'point',
              pieLabel: 'Contextual Problem Point',
              confidence: 0.97,
              explanation: 'Frames the global urban pressure and environmental limitations forcing agricultural innovation.',
              translation: '随着人口结构转变加速全球城市化，传统农业面临着前所未有的生态制约，特别是土壤退化和淡水匮乏。',
              vocabularyIds: ['v-demographic', 'v-unprecedented', 'v-constraints'],
              collocationIds: ['c-ecological-constraints', 'c-freshwater-scarcity']
            },
            {
              id: 's1-1',
              sentenceIndex: 1,
              text: 'Controlled-Environment Agriculture (CEA), particularly multi-tier vertical farming housed within metropolitan skyscrapers, presents a viable paradigm shift for sustainable food security.',
              pieRole: 'point',
              pieLabel: 'Solution Thesis Point',
              confidence: 0.96,
              explanation: 'Proposes CEA and vertical farming as the transformative solution to urban food demand.',
              translation: '受控环境农业（CEA），特别是坐落于大都市摩天大楼内的多层垂直农场，为可持续粮食安全提供了一种可行的范式转变。',
              vocabularyIds: ['v-paradigm', 'v-viable'],
              collocationIds: ['c-paradigm-shift', 'c-food-security']
            },
            {
              id: 's1-2',
              sentenceIndex: 2,
              text: 'By substituting arable land with closed-loop hydroponic systems, vertical farms optimize nutrient delivery while reducing water consumption by up to ninety-five percent.',
              pieRole: 'illustration',
              pieLabel: 'Technical Illustration',
              confidence: 0.95,
              explanation: 'Explains the technical mechanism (closed-loop hydroponics) and resource conservation ratios.',
              translation: '通过用闭环水培系统替代可耕地，垂直农场优化了营养输送，同时将耗水量减少了高达95%。',
              vocabularyIds: ['v-hydroponic', 'v-arable'],
              collocationIds: ['c-hydroponic-systems', 'c-arable-land']
            },
            {
              id: 's1-3',
              sentenceIndex: 3,
              text: 'Empirical trials in Singapore indicate that vertical facilities yield twenty times more leafy produce per square meter than rural farms.',
              pieRole: 'evidence',
              pieLabel: 'Empirical Data Evidence',
              confidence: 0.98,
              explanation: 'Provides specific numerical yield comparison data from Singapore field trials.',
              translation: '新加坡的实证试验表明，垂直农业设施每平方米的叶菜产量是乡村农场的20倍。',
              vocabularyIds: ['v-empirical'],
              collocationIds: ['c-empirical-trials']
            },
            {
              id: 's1-4',
              sentenceIndex: 4,
              text: 'Nevertheless, high initial capital expenditures and substantial energy demands for LED illumination remain formidable economic hurdles to widespread commercial viability.',
              pieRole: 'evidence',
              pieLabel: 'Counter-argument Evidence',
              confidence: 0.93,
              explanation: 'Presents economic data regarding capital expenditure and LED energy costs that temper optimism.',
              translation: '然而，高昂的初始资本支出和LED照明的巨大能源需求，依然是其实现广泛商业可行性的严峻经济障碍。',
              vocabularyIds: ['v-expenditures', 'v-formidable'],
              collocationIds: ['c-capital-expenditures', 'c-commercial-viability']
            }
          ]
        }
      ],
      vocabulary: [
        {
          id: 'v-demographic',
          word: 'demographic',
          phonetic: '/ˌdeməˈɡræfɪk/',
          pos: 'adjective',
          cefrLevel: 'B2',
          definition: 'Relating to the structure of populations.',
          contextSentence: 'Demographic shifts accelerate global urbanization.',
          synonyms: ['population-based', 'statistical'],
          ieltsBandNote: 'Essential for graph describing in Task 1 and population essays in Task 2.',
          translation: '人口统计学的'
        },
        {
          id: 'v-unprecedented',
          word: 'unprecedented',
          phonetic: '/ʌnˈpresɪdentɪd/',
          pos: 'adjective',
          cefrLevel: 'C1',
          definition: 'Never done or known before.',
          contextSentence: 'Conventional agriculture faces unprecedented ecological constraints.',
          synonyms: ['unmatched', 'unparalleled', 'extraordinary'],
          ieltsBandNote: 'Top Band 8 descriptor for major environmental or social shifts.',
          translation: '史无前例的；前所未有的'
        },
        {
          id: 'v-paradigm',
          word: 'paradigm',
          phonetic: '/ˈpærədaɪm/',
          pos: 'noun',
          cefrLevel: 'C2',
          definition: 'A typical example or pattern of something; a model or worldview.',
          contextSentence: 'Presents a viable paradigm shift for food security.',
          synonyms: ['archetype', 'benchmark', 'framework'],
          ieltsBandNote: 'High academic style score in Band 8.5+ Reading passages.',
          translation: '范式；典范'
        },
        {
          id: 'v-empirical',
          word: 'empirical',
          phonetic: '/ɪmˈpɪrɪkl/',
          pos: 'adjective',
          cefrLevel: 'C1',
          definition: 'Based on observation or experience rather than theory or pure logic.',
          contextSentence: 'Empirical trials in Singapore indicate vertical facilities yield 20x produce.',
          synonyms: ['experimental', 'observed', 'factual'],
          ieltsBandNote: 'Distinguishes scientific evidence from anecdotal claims in IELTS Reading.',
          translation: '实证的；经验主义的'
        },
        {
          id: 'v-formidable',
          word: 'formidable',
          phonetic: '/ˈfɔːrmɪdəbl/',
          pos: 'adjective',
          cefrLevel: 'C1',
          definition: 'Inspiring fear or respect through being impressively large, powerful, intense, or capable.',
          contextSentence: 'Formidable economic hurdles to widespread commercial viability.',
          synonyms: ['daunting', 'intimidating', 'imposing'],
          ieltsBandNote: 'Excellent academic substitute for "very difficult".',
          translation: '令人敬畏的；难以克服的'
        }
      ],
      collocations: [
        {
          id: 'c-paradigm-shift',
          collocation: 'paradigm shift',
          type: 'Noun + Noun',
          explanation: 'A fundamental change in approach or underlying assumptions.',
          exampleInPassage: 'presents a viable paradigm shift for sustainable food security.',
          ieltsUsageTip: 'High-impact vocabulary phrase for discussing technological solutions.',
          translation: '范式转变'
        },
        {
          id: 'c-empirical-trials',
          collocation: 'empirical trials',
          type: 'Adjective + Noun',
          explanation: 'Scientific experiments based on direct measurement and observation.',
          exampleInPassage: 'Empirical trials in Singapore indicate that vertical facilities yield...',
          ieltsUsageTip: 'Commonly cited in research-oriented IELTS Reading passages.',
          translation: '实证试验'
        },
        {
          id: 'c-capital-expenditures',
          collocation: 'capital expenditures',
          type: 'Adjective + Noun',
          explanation: 'Money spent by a business on acquiring or maintaining fixed physical assets.',
          exampleInPassage: 'high initial capital expenditures and substantial energy demands...',
          ieltsUsageTip: 'Business & economic topic term frequently used in Passage 3.',
          translation: '资本支出；初始投资'
        },
        {
          id: 'c-commercial-viability',
          collocation: 'commercial viability',
          type: 'Adjective + Noun',
          explanation: 'The ability of a project or business to generate sufficient profit.',
          exampleInPassage: 'remain formidable economic hurdles to widespread commercial viability.',
          ieltsUsageTip: 'Key phrase for technology adoption discussions.',
          translation: '商业可行性'
        }
      ],
      predictedQuestions: [
        {
          id: 'pq-11',
          questionType: 'Matching Information',
          description: 'Locating specific numerical evidence regarding resource savings.',
          targetSentenceIndices: [2, 3],
          sampleQuestion: 'Paragraph 1 contains reference to the percentage of water saved by vertical systems. (Paragraph A)'
        },
        {
          id: 'pq-12',
          questionType: 'True / False / Not Given',
          description: 'Evaluating claims regarding Singapore\'s vertical farming experiments.',
          targetSentenceIndices: [3],
          sampleQuestion: 'Vertical farming in Singapore produces twenty times more food per unit area than traditional farming. (TRUE)'
        }
      ]
    }
  }
];

const DEFAULT_WA_NUMBER = '923236715731';
const LEGACY_WA_NUMBER = ['923', '476', '242709'].join('');

const products = [
  {id:'chatgpt',name:'ChatGPT Plus',category:'AI Assistants',description:'Advanced writing, research, coding, image and creative assistance in one workspace.',price:2300,oldPrice:3000,usdPrice:'8.99',oldUsdPrice:'11.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.9,badge:'Best Seller',bestFor:['Writing','Coding','Study'],logo:'assets/product-logos/chatgpt.png',features:['Advanced AI models','Image generation','File analysis','Voice conversations'],intent:['writing','research','study','code','coding','content'],officialUrl:'https://chatgpt.com'},
  {id:'gemini',name:'Gemini Pro',category:'AI Assistants',description:'Google’s multimodal AI for research, documents, code and everyday workflows.',price:800,oldPrice:1500,usdPrice:'3.99',oldUsdPrice:'5.99',duration:'18 Months',access:'Invitation',delivery:'After payment confirmation',warranty:'30 Days',rating:4.8,badge:'Best Value',bestFor:['Research','Study','Google'],logo:'assets/product-logos/gemini.png',features:['Long-context document analysis','Google service integrations','Multimodal reasoning','Research assistance'],intent:['writing','research','study','content'],officialUrl:'https://gemini.google.com'},
  {id:'veo',name:'Veo 3 Ultra',category:'AI Video',description:'Generate cinematic AI video with realistic motion and audio-capable workflows.',price:2100,oldPrice:3000,usdPrice:'8.49',oldUsdPrice:'11.99',duration:'Unlimited',access:'Shared',delivery:'After payment confirmation',warranty:'7 Days',rating:4.9,badge:'Trending',bestFor:['Video','Ads','Creators'],logo:'assets/product-logos/veo.png',features:['Text-to-video workflow','Audio-capable generation','Consistent motion tools','Plan allowance confirmed before payment'],intent:['video','videos','creator'],officialUrl:'https://deepmind.google/technologies/veo/'},
  {id:'leonardo',name:'Leonardo AI Essential',category:'Design',description:'Create production-ready digital art, marketing visuals, assets and concepts.',price:1900,oldPrice:2600,usdPrice:'7.49',oldUsdPrice:'10.49',duration:'8,500 Credits',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.7,badge:'For Creators',bestFor:['Images','Assets','Concepts'],logo:'assets/product-logos/leonardo.png',features:['PhotoReal & Alchemy pipeline','Realtime canvas','Prompt enhancer','Commercial license'],intent:['image','images','design','creator'],officialUrl:'https://leonardo.ai'},
  {id:'elevenlabs',name:'ElevenLabs',category:'AI Voice',description:'Realistic AI speech, dubbing and permitted voice-cloning workflows for media.',price:3300,oldPrice:4200,usdPrice:'12.99',oldUsdPrice:'16.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.8,badge:'Premium',bestFor:['Voice','Dubbing','Audio'],logo:'assets/product-logos/elevenlabs.webp',features:['Monthly voice credit allowance','Voice library tools','Multilingual speech','API access subject to plan'],intent:['voice','audio','video','creator'],officialUrl:'https://elevenlabs.io'},
  {id:'canva',name:'Canva Pro Edu',category:'Design',description:'Design social media posts, pitch decks, presentations and branded assets.',price:900,oldPrice:1800,usdPrice:'3.99',oldUsdPrice:'6.99',duration:'1 Year',access:'Invitation',delivery:'After payment confirmation',warranty:'30 Days',rating:4.9,badge:'Best Seller',bestFor:['Design','Social','Students'],logo:'assets/product-logos/canva.png',features:['Premium templates and assets','Background-removal tools','Magic Studio AI tools','Brand management features'],intent:['image','images','design','presentation','study','creator','social'],officialUrl:'https://www.canva.com'},
  {id:'figma',name:'Figma Pro Private',category:'Design',description:'Professional interface design, prototyping and design system workspace.',price:3000,oldPrice:4800,usdPrice:'11.99',oldUsdPrice:'18.99',duration:'2 Years',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.8,badge:'Long Term',bestFor:['UI/UX','Teams','Web'],logo:'assets/product-logos/figma.png',features:['Unlimited files & version history','Dev Mode inspection','Shared design libraries','Full prototype viewer'],intent:['design','code','coding','business'],officialUrl:'https://www.figma.com'},
  {id:'capcut',name:'CapCut Pro',category:'AI Video',description:'Fast, intuitive editing suite for viral TikToks, Instagram Reels, and YouTube Shorts.',price:900,oldPrice:1400,usdPrice:'3.99',oldUsdPrice:'5.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.7,badge:'Popular',bestFor:['Reels','Shorts','Editing'],logo:'assets/product-logos/capcut.png',features:['Pro video transitions & filters','Auto captions generator','AI background remover','Cloud draft sync'],intent:['video','videos','creator','social'],officialUrl:'https://www.capcut.com'},
  {id:'adobe',name:'Adobe Creative Cloud',category:'Design',description:'Complete suite of Photoshop, Illustrator, Premiere Pro, After Effects and Firefly.',price:1700,oldPrice:2600,usdPrice:'6.99',oldUsdPrice:'10.49',duration:'2 Months',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.8,badge:'Pro Choice',bestFor:['Creative','Photo','Video'],logo:'assets/product-logos/adobe.png',features:['20+ desktop & web apps','Firefly generative credits','100GB Adobe Cloud storage','Adobe Fonts access'],intent:['image','images','design','video','creator'],officialUrl:'https://www.adobe.com'},
  {id:'lovable',name:'Lovable Pro',category:'Development',description:'Build, design and ship full-stack web applications and MVPs with natural language.',price:1600,oldPrice:2200,usdPrice:'6.49',oldUsdPrice:'8.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.6,badge:'For Builders',bestFor:['Apps','Web','MVPs'],logo:'assets/product-logos/lovable.png',features:['AI full-stack code generator','Direct GitHub integration','Custom domains & deploy','Fast iterative edits'],intent:['code','coding','business','automation'],officialUrl:'https://lovable.dev'},
  {id:'gamma',name:'Gamma Pro',category:'Productivity',description:'Turn raw ideas, briefs and outlines into interactive presentations, decks and docs.',price:23000,oldPrice:28000,usdPrice:'89.99',oldUsdPrice:'109.99',duration:'1 Year',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.6,badge:'Annual',bestFor:['Slides','Pitching','Docs'],logo:'assets/product-logos/gamma.png',features:['Unlimited AI generation','Custom fonts & themes','Analytics & tracking','Export to PDF/PowerPoint'],intent:['presentation','content','business','study'],officialUrl:'https://gamma.app'},
  {id:'replit',name:'Replit Core',category:'Development',description:'Code, collaborate, host and scale web applications with autonomous AI agents.',price:3200,oldPrice:4200,usdPrice:'12.49',oldUsdPrice:'16.49',duration:'$40 Credits',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.7,badge:'Developer Pick',bestFor:['Coding','Apps','Deploy'],logo:'assets/product-logos/replit.png',features:['Autonomous AI code agent','Instant cloud environments','Serverless hosting','$40 included usage credits'],intent:['code','coding','automation'],officialUrl:'https://replit.com'},
  {id:'n8n',name:'n8n Starter',category:'Development',description:'Self-hosted or cloud visual workflow automation for AI agents, APIs and business logic.',price:7000,oldPrice:9000,usdPrice:'26.99',oldUsdPrice:'34.99',duration:'1 Year',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.7,badge:'Automation',bestFor:['Workflow','Agents','Teams'],logo:'assets/product-logos/n8n.png',features:['Visual drag-and-drop builder','400+ native app integrations','LangChain AI nodes','Custom JavaScript execution'],intent:['code','coding','automation','business'],officialUrl:'https://n8n.io'},
  {id:'notion',name:'Notion Business',category:'Productivity',description:'All-in-one connected workspace for team knowledge, project boards, and AI summaries.',price:2200,oldPrice:3000,usdPrice:'8.99',oldUsdPrice:'11.99',duration:'3 Months',access:'Invitation',delivery:'After payment confirmation',warranty:'30 Days',rating:4.8,badge:'Team Pick',bestFor:['Docs','Projects','Teams'],logo:'assets/product-logos/notion.png',features:['Unlimited team blocks','Integrated Notion AI assistant','Advanced team permissions','Custom database views'],intent:['writing','content','business','study'],officialUrl:'https://www.notion.so'},
  {id:'nordvpn',name:'NordVPN',category:'VPN & Security',description:'Military-grade encrypted browsing, high-speed servers, and threat protection.',price:1800,oldPrice:2400,usdPrice:'6.99',oldUsdPrice:'9.49',duration:'3 Months',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.7,badge:'Secure',bestFor:['Privacy','Travel','Streaming'],logo:'assets/product-logos/nordvpn.png',features:['Ultra-fast 10Gbps servers','Threat protection & ad blocker','6 simultaneous connections','Strict zero-logs policy'],intent:['vpn','security','privacy'],officialUrl:'https://nordvpn.com'},
  {id:'surfshark',name:'Surfshark VPN',category:'VPN & Security',description:'Reliable everyday privacy, geo-unblocking, and unlimited device connections.',price:800,oldPrice:1200,usdPrice:'3.49',oldUsdPrice:'4.99',duration:'2 Months',access:'Shared',delivery:'After payment confirmation',warranty:'7 Days',rating:4.6,badge:'Best Value',bestFor:['Privacy','Devices','Travel'],logo:'assets/product-logos/surfshark.png',features:['Unlimited device support','CleanWeb ad & tracker blocker','Global server locations','Bypasser split tunneling'],intent:['vpn','security','privacy'],officialUrl:'https://surfshark.com'},
  {id:'youtube',name:'YouTube Premium',category:'Entertainment',description:'Ad-free videos, background play on mobile, offline downloads, and YouTube Music.',price:1200,oldPrice:1700,usdPrice:'4.99',oldUsdPrice:'6.99',duration:'3 Months',access:'Invitation',delivery:'After payment confirmation',warranty:'30 Days',rating:4.8,badge:'Popular',bestFor:['Music','Video','Mobile'],logo:'assets/product-logos/youtube.png',features:['Zero video ads','Background & picture-in-picture','Offline smart downloads','Full YouTube Music access'],intent:['entertainment','video','music'],officialUrl:'https://www.youtube.com/premium'},
  {id:'netflix',name:'Netflix Premium 4K',category:'Entertainment',description:'Stream global movies and series in crisp 4K Ultra HD with spatial audio.',price:400,oldPrice:650,usdPrice:'1.99',oldUsdPrice:'2.99',duration:'1 Month',access:'Shared',delivery:'After payment confirmation',warranty:'7 Days',rating:4.5,badge:'Quick Delivery',bestFor:['Movies','Series','4K'],logo:'assets/product-logos/netflix.png',features:['4K Ultra HD & HDR resolution','Spatial audio support','Smart TV & laptop compatibility','Dedicated profile access'],intent:['entertainment','video','movies'],officialUrl:'https://www.netflix.com'},
  {id:'linkedin',name:'LinkedIn Premium',category:'Business',description:'Career insights, applicant tools and professional learning features.',price:1500,oldPrice:2400,usdPrice:'5.99',oldUsdPrice:'9.49',duration:'2 Months',access:'Invitation',delivery:'After payment confirmation',warranty:'7 Days',rating:4.6,badge:'Career',bestFor:['Jobs','Learning','Sales'],logo:'assets/product-logos/linkedin.png',features:['InMail allowance subject to tier','Profile-viewer insights','Applicant comparison tools','LinkedIn Learning access'],intent:['business','jobs','study'],officialUrl:'https://www.linkedin.com/premium'},
  {id:'windows',name:'Windows 11 Pro Key',category:'Software',description:'Digital license key for Windows 11 Pro activation, subject to confirmed terms.',price:1900,oldPrice:2800,usdPrice:'7.99',oldUsdPrice:'10.99',duration:'Lifetime',access:'License Key',delivery:'After payment confirmation',warranty:'7 Days',rating:4.7,badge:'License Key',bestFor:['PC','Work','Security'],logo:'assets/product-logos/windows.svg',features:['Digital retail activation key','BitLocker drive encryption','Remote Desktop Host','Online activation instructions'],intent:['software','windows','business'],officialUrl:'https://www.microsoft.com/windows'},
  {id:'claude',name:'Claude Pro',category:'AI Assistants',description:'Anthropic’s flagship AI for coding, deep analysis, technical writing, and live Artifacts rendering.',price:2200,oldPrice:3000,usdPrice:'8.99',oldUsdPrice:'11.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.9,badge:'Best Seller',bestFor:['Coding','Artifacts','Logic'],logo:'assets/product-logos/claude.svg',features:['Claude Sonnet & Opus models','Interactive Artifacts visualizer','200K token deep context','Private access on your personal email'],intent:['claude','coding','code','writing','artifacts'],officialUrl:'https://claude.ai'},
  {id:'midjourney',name:'Midjourney v6.1 Pro',category:'Design',description:'Industry-standard ultra-photorealistic AI image and art generation via Discord and Web portal.',price:2400,oldPrice:3500,usdPrice:'9.99',oldUsdPrice:'13.99',duration:'1 Month',access:'Private / Discord',delivery:'After payment confirmation',warranty:'7 Days',rating:4.9,badge:'Trending',bestFor:['Photorealism','Art','Creatives'],logo:'assets/product-logos/midjourney.png',features:['Ultra-high resolution outputs','Fast GPU generation hours','Commercial reproduction rights','Web generator and Discord bot'],intent:['midjourney','images','art','design','photorealism'],officialUrl:'https://www.midjourney.com'},
  {id:'cursor',name:'Cursor AI Pro',category:'Development',description:'The AI-first code editor built on VS Code with multi-file Composer, Claude Sonnet & GPT-4o.',price:2800,oldPrice:3800,usdPrice:'10.99',oldUsdPrice:'14.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.9,badge:'Developer Pick',bestFor:['Coding','Engineers','Fullstack'],logo:'assets/product-logos/cursor.png',features:['Composer multi-file AI editing','Unlimited fast tab completions','Claude Sonnet & GPT-4o inside IDE','Private code indexing'],intent:['cursor','code','coding','editor','developer'],officialUrl:'https://www.cursor.com'},
  {id:'perplexity',name:'Perplexity Pro',category:'AI Assistants',description:'Real-time AI research engine with direct source citations, PDF deep search, and multi-model access.',price:1400,oldPrice:2200,usdPrice:'5.49',oldUsdPrice:'8.49',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.8,badge:'Top Research',bestFor:['Research','Students','Fact-Checking'],logo:'assets/product-logos/perplexity.png',features:['Pro Search with cited links','Unlimited file & document uploads','Switch Claude Sonnet, GPT-4o & Sonar','Included monthly API credits'],intent:['perplexity','research','study','search'],officialUrl:'https://www.perplexity.ai'},
  {id:'deepseek',name:'DeepSeek Unlimited',category:'AI Assistants',description:'Cutting-edge DeepSeek R1 & V3 reasoning engine with chain-of-thought logic and instant math solving.',price:1100,oldPrice:1800,usdPrice:'4.49',oldUsdPrice:'6.99',duration:'1 Month',access:'Private Portal',delivery:'After payment confirmation',warranty:'7 Days',rating:4.8,badge:'Viral AI',bestFor:['Math','Logic','Reasoning'],logo:'assets/product-logos/deepseek.webp',features:['DeepSeek R1 full reasoning chain','Mathematical proof & coding engine','Zero queue peak-hour access','Fast web & mobile access'],intent:['deepseek','reasoning','math','code'],officialUrl:'https://chat.deepseek.com'},
  {id:'grok',name:'SuperGrok',category:'AI Assistants',description:'X Premium Grok with real-time Twitter/X intelligence and uncensored Flux image generation.',price:1800,oldPrice:2600,usdPrice:'6.99',oldUsdPrice:'9.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.7,badge:'X Premium',bestFor:['Realtime X','Flux Art','News'],logo:'assets/product-logos/grok.png',features:['Real-time news search on X','Flux-powered photorealistic images','Creative & uncensored mode','Direct X web access'],intent:['grok','supergrok','twitter','news'],officialUrl:'https://x.ai'},
  {id:'runway',name:'Runway ML Gen-3 Pro',category:'AI Video',description:'Hollywood-grade cinematic video generator with Gen-3 Alpha, Motion Brush, and multi-camera directing.',price:3500,oldPrice:4800,usdPrice:'13.99',oldUsdPrice:'18.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.8,badge:'Hollywood AI',bestFor:['VFX','Cinematics','Video Ads'],logo:'assets/product-logos/runway.png',features:['Gen-3 Alpha photorealistic video','Motion brush camera pathing','4K output upscaler','Commercial video license'],intent:['runway','video','vfx','animation'],officialUrl:'https://runwayml.com'},
  {id:'heygen',name:'HeyGen AI Avatar Pro',category:'AI Video',description:'AI video creation platform with hyper-realistic human avatars, lip-syncing, and multi-language voiceovers.',price:4200,oldPrice:5800,usdPrice:'16.99',oldUsdPrice:'22.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days',rating:4.8,badge:'Video Avatars',bestFor:['Marketing','TikTok Ads','Spokesperson'],logo:'assets/product-logos/heygen.png',features:['Studio-quality human avatars','Automatic 40+ language voice dubbing','Instant script-to-video generator','Custom personal avatar cloning'],intent:['heygen','avatar','video','marketing'],officialUrl:'https://www.heygen.com'},
  {id:'grammarly',name:'Grammarly Premium',category:'Writing & SEO',description:'AI writing assistant for error-free essays, grammar correction, vocabulary enhancement, and tone refinement.',price:750,oldPrice:1200,usdPrice:'2.99',oldUsdPrice:'4.99',duration:'1 Month',access:'Private / Shared',delivery:'After payment confirmation',warranty:'7 Days',rating:4.8,badge:'Student Pick',bestFor:['Essays','Grammar','Proposals'],logo:'assets/product-logos/grammarly.png',features:['Full sentence rewrites & tone tuner','Built-in plagiarism detector','Browser extension & MS Word plugin','Vocabulary & clarity enhancement'],intent:['grammarly','writing','grammar','student','plagiarism'],officialUrl:'https://www.grammarly.com'},
  {id:'quillbot',name:'QuillBot Premium',category:'Writing & SEO',description:'Fast AI paraphraser, summarizer, citation generator, and grammar checker for academic writing.',price:450,oldPrice:800,usdPrice:'1.99',oldUsdPrice:'3.49',duration:'1 Month',access:'Private / Shared',delivery:'After payment confirmation',warranty:'7 Days',rating:4.8,badge:'Lowest Price',bestFor:['Paraphrasing','Students','Assignments'],logo:'assets/product-logos/quillbot.png',features:['Unlimited words in Paraphraser','All 8 custom paraphrasing modes','Freeze words terminology protection','Grammar & citation creator'],intent:['quillbot','paraphrase','writing','assignment'],officialUrl:'https://quillbot.com'},
  {id:'semrush',name:'SEMrush Pro',category:'Writing & SEO',description:'All-in-one SEO and digital marketing suite for keyword research, competitor analysis, and site audit.',price:1500,oldPrice:2500,usdPrice:'5.99',oldUsdPrice:'9.99',duration:'1 Month',access:'Shared',delivery:'After payment confirmation',warranty:'7 Days',rating:4.7,badge:'SEO Suite',bestFor:['SEO','Keywords','Agencies'],logo:'assets/product-logos/semrush.svg',features:['Keyword Magic tool with PKR metrics','Competitor organic search audit','Backlink analytics & link gaps','On-page SEO checker'],intent:['semrush','seo','keywords','backlinks','ranking'],officialUrl:'https://www.semrush.com'},
  {id:'allinone',name:'All-in-One Mega AI Portal',category:'AI Assistants',description:'Unified AI workspace combining Claude Sonnet, GPT-4o, Gemini Pro, Perplexity Pro & DeepSeek in 1 login.',price:1999,oldPrice:4500,usdPrice:'7.99',oldUsdPrice:'15.99',duration:'1 Month',access:'Private Portal (LibreChat)',delivery:'After payment confirmation',warranty:'30 Days',rating:4.98,badge:'Best Value Deal',bestFor:['All Models','Full Power','Cost Saver'],logo:'assets/product-logos/allinone.svg',features:['Claude Sonnet + GPT-4o + Gemini + Perplexity in 1 portal','Single simple login on PC & Mobile','Zero VPN needed in Pakistan','Delivery after payment confirmation on WhatsApp'],intent:['allinone','portal','mega','claude','chatgpt','gemini','perplexity','deepseek'],officialUrl:'https://aitoolgems.tech/deals/'},
  {id:'tradingview',name:'TradingView Pro',category:'Business',description:'Institutional-grade technical charting, custom Pine Script indicators, and real-time alerts.',price:3500,oldPrice:5000,usdPrice:'14.99',oldUsdPrice:'19.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.9,badge:'Pro Trader',bestFor:['Charts','Crypto','Stocks'],logo:'assets/product-logos/tradingview.svg',features:['5 indicators per chart','Bar Replay backtesting','Volume Profile analysis','Server-side price alerts'],intent:['tradingview','trading','crypto','stocks','forex','finance'],officialUrl:'https://www.tradingview.com'},
  {id:'kling',name:'Kling AI',category:'AI Video',description:'Hollywood-grade physics simulation, cinematic camera motion, and hyper-realistic AI video generation.',price:4800,oldPrice:6500,usdPrice:'19.99',oldUsdPrice:'25.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.9,badge:'Ultra Realistic',bestFor:['Cinematic','Motion','VFX'],logo:'assets/product-logos/kling.png',features:['1080p Full HD video generation','Advanced 3D camera controls','Physics-accurate simulation','No watermark & commercial use'],intent:['kling','video','ai video','cinematic','animation','vfx'],officialUrl:'https://klingai.com'},
  {id:'freepik',name:'Freepik Premium',category:'Design',description:'Millions of premium vector illustrations, high-res stock photos, PSD mockups, and AI Pikaso.',price:2400,oldPrice:3500,usdPrice:'9.99',oldUsdPrice:'13.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.8,badge:'Graphic Essential',bestFor:['Vectors','PSD','Mockups'],logo:'assets/product-logos/freepik.svg',features:['100 daily premium downloads','Full commercial license & no attribution','Freepik Pikaso AI generator','Layered Photoshop PSD templates'],intent:['freepik','vectors','design','psd','mockup','stock','photos'],officialUrl:'https://www.freepik.com'},
  {id:'spotify',name:'Spotify Premium',category:'Entertainment',description:'Ad-free music and podcasts, offline downloads, unlimited skips, and 320kbps extreme audio quality.',price:1200,oldPrice:1800,usdPrice:'4.99',oldUsdPrice:'7.49',duration:'3 Months',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.9,badge:'Ad-Free Audio',bestFor:['Music','Podcasts','Offline'],logo:'assets/product-logos/spotify.png',features:['100% ad-free streaming','Download up to 10,000 songs offline','Ultra-high 320kbps bitrate','Activate on your personal account'],intent:['spotify','music','songs','audio','streaming','podcast'],officialUrl:'https://spotify.com'},
  {id:'copilot',name:'GitHub Copilot',category:'Development',description:'AI pair programmer for VS Code and JetBrains with real-time autocompletion and Copilot Chat.',price:2500,oldPrice:3800,usdPrice:'9.99',oldUsdPrice:'14.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.9,badge:'Developer Pick',bestFor:['VS Code','Autocomplete','Fullstack'],logo:'assets/product-logos/copilot.svg',features:['Real-time code completions','GitHub Copilot Chat inside IDE','Unit test generation & bug fixes','Private personal GitHub activation'],intent:['copilot','github','code','coding','developer','vscode','python'],officialUrl:'https://github.com/features/copilot'},
  {id:'suno',name:'Suno AI',category:'AI Voice',description:'Generate studio-grade full vocal songs, catchy commercial jingles, and instrumental beats from text.',price:3200,oldPrice:4500,usdPrice:'12.99',oldUsdPrice:'17.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.8,badge:'AI Music Hits',bestFor:['Songwriting','Vocals','Beats'],logo:'assets/product-logos/suno.png',features:['Full vocal songs in seconds','2,500 monthly generation credits','Commercial monetization rights','Custom lyrics & song continuation'],intent:['suno','music','audio','songs','voice','beats','creator'],officialUrl:'https://suno.com'},
  {id:'turnitin',name:'Turnitin Student Account',category:'Writing & SEO',description:'Non-repository academic similarity check and AI writing detection report for thesis and research.',price:3600,oldPrice:5000,usdPrice:'13.99',oldUsdPrice:'18.99',duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.9,badge:'Academic Pick',bestFor:['Thesis','Assignments','AI Detection'],logo:'assets/product-logos/turnitin.webp',features:['Strict Non-Repository guarantee','Similarity percentage index report','AI writing detection percentage','Downloadable highlighted PDF'],intent:['turnitin','plagiarism','similarity','student','thesis','research','academic'],officialUrl:'https://turnitin.com'},
  {id:'office365',name:'Microsoft Office 365 (1TB)',category:'Productivity',description:'Word, Excel, PowerPoint, Outlook desktop apps on 5 devices simultaneously with 1TB OneDrive cloud.',price:2200,oldPrice:3800,usdPrice:'8.99',oldUsdPrice:'14.99',duration:'1 Year',access:'Private',delivery:'After payment confirmation',warranty:'30 Days',rating:4.9,badge:'1TB Cloud',bestFor:['Word/Excel','OneDrive','5 Devices'],logo:'assets/product-logos/office365.webp',features:['Word, Excel & PowerPoint desktop apps','1TB (1,000 GB) secure OneDrive storage','Use on 5 devices simultaneously','Genuine digital retail activation'],intent:['office','office365','microsoft','word','excel','onedrive','cloud','productivity'],officialUrl:'https://www.microsoft.com/microsoft-365'},
          {id:'windsurf',name:'Windsurf Editor',developer:'Exafunction, Inc. (Codeium)',category:'AI Coding & Development',description:'Windsurf Editor is an agentic Integrated Development Environment (IDE) built by Codeium on a modifie...',price:5600,oldPrice:7500,usdPrice:'19.99',oldUsdPrice:'26.99',pricingModel:'Save 25%',officialPricing:'$20 / month (Pro)',billingPeriod:'Monthly / Annual',freePlan:'Free tier with unlimited basic single/multi-line code completions and limited Ca',commercialStatus:'ASSISTED',officialUrl:'https://codeium.com/windsurf',documentationUrl:'https://docs.codeium.com/windsurf',badge:'Next-Gen IDE',isExternal:false,bestFor:["Coding", "Cascade", "IDE"],logo:'assets/product-logos/windsurf.svg',features:["Cascade Agentic AI", "Supercomplete Real-Time Engine", "Complete VS Code Compatibility"],intent:["windsurf", "windsurf editor", "windsurf ai price pakistan", "windsurf vs cursor", "codeium cascade editor"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'v0',name:'v0 by Vercel',developer:'Vercel Inc.',category:'AI Coding & UI Generation',description:'v0 by Vercel revolutionized generative frontend development by combining large language models fine-...',price:5600,oldPrice:7500,usdPrice:'19.99',oldUsdPrice:'26.99',pricingModel:'Save 25%',officialPricing:'$20 / month (Premium)',billingPeriod:'Monthly / Annual',freePlan:'Free plan with 200 monthly credits and community public generation',commercialStatus:'ASSISTED',officialUrl:'https://v0.dev',documentationUrl:'https://v0.dev/docs',badge:'Generative UI',isExternal:false,bestFor:["Frontend", "React", "Tailwind"],logo:'assets/product-logos/v0.svg',features:["shadcn/ui & Tailwind Native", "Figma & Screenshot to Code", "Interactive Live Sandbox"],intent:["v0", "v0 by vercel", "v0 dev price pakistan", "v0 ai review", "v0 react generator"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'bolt-new',name:'Bolt.new',developer:'StackBlitz, Inc.',category:'AI Coding & Fullstack Development',description:'Bolt.new harnesses StackBlitzs groundbreaking WebContainer technology to execute Node.js runtimes d...',price:5600,oldPrice:7500,usdPrice:'19.99',oldUsdPrice:'26.99',pricingModel:'Save 25%',officialPricing:'$20 / month (Pro)',billingPeriod:'Monthly / Annual',freePlan:'Free plan with daily token allowances to create and run full-stack apps in the b',commercialStatus:'ASSISTED',officialUrl:'https://bolt.new',documentationUrl:'https://stackblitz.com/docs',badge:'Full-Stack AI',isExternal:false,bestFor:["Fullstack", "Sandboxes", "Prototypes"],logo:'assets/product-logos/bolt-new.svg',features:["In-Browser Node.js Runtime", "Autonomous Multi-File Generation", "Real-Time Error Auto-Correction"],intent:["bolt-new", "bolt.new", "bolt new price pakistan", "bolt.new review", "stackblitz ai editor"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'manus-ai',name:'Manus AI',developer:'Butterfly Effect Pte. Ltd.',category:'Autonomous AI Agents',description:'Manus AI represents a significant leap from conversational chatbots toward truly autonomous digital ...',price:5600,oldPrice:7800,usdPrice:'19.99',oldUsdPrice:'27.99',pricingModel:'Save 28%',officialPricing:'Waitlist / Early Access',billingPeriod:'Monthly / Annual',freePlan:'Invitation-based free beta preview for selected developers and researchers',commercialStatus:'ASSISTED',officialUrl:'https://manus.im',documentationUrl:'https://manus.im',badge:'Autonomous Agent',isExternal:false,bestFor:["Agents", "Research", "Automation"],logo:'assets/product-logos/manus-ai.png',features:["Autonomous Multi-Tool Orchestration", "Virtual Computer Sandbox", "Deep Research & Synthesis"],intent:["manus-ai", "manus ai", "manus ai agent review", "manus ai pakistan access", "autonomous ai agents 2026"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'qwen',name:'Qwen AI (Tongyi Qianwen)',developer:'Alibaba Cloud',category:'AI Assistants & Open Foundation Models',description:'Qwen (Tongyi Qianwen), developed by Alibaba Cloud, has emerged as one of the worlds most formidable...',price:1500,oldPrice:2500,usdPrice:'4.99',oldUsdPrice:'8.99',pricingModel:'Save 40%',officialPricing:'Free Web Chat / Pay-as-you-go API',billingPeriod:'Monthly / Annual',freePlan:'100% Free web chat with Qwen 2.5 Max, Qwen 2.5 Coder, and Vision models',commercialStatus:'ASSISTED',officialUrl:'https://chat.qwenlm.ai',documentationUrl:'https://qwenlm.github.io',badge:'Frontier Model',isExternal:false,bestFor:["Reasoning", "Multilingual", "Coding"],logo:'assets/product-logos/qwen.svg',features:["Qwen 2.5 Coder Specialized Model", "128K Context Window", "Multimodal Vision (Qwen2-VL)"],intent:["qwen", "qwen ai", "qwen 2.5 review", "qwen price pakistan", "qwen coder 32b"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'coursera-plus',name:'Coursera Plus',developer:'Coursera, Inc.',category:'Online Learning & Professional Certification',description:'Coursera Plus is an all-inclusive subscription program offered by Coursera, Inc. Instead of paying p...',price:16500,oldPrice:22000,usdPrice:'59.00',oldUsdPrice:'79.00',pricingModel:'Save 25%',officialPricing:'$59 / month or $399 / year',billingPeriod:'Monthly / Annual',freePlan:'Audit thousands of individual courses for free (certificates require Plus or ind',commercialStatus:'ASSISTED',officialUrl:'https://www.coursera.org/courseraplus',documentationUrl:'https://www.coursera.support',badge:'Verified Certs',isExternal:false,bestFor:["Degrees", "Courses", "Certificates"],logo:'assets/product-logos/coursera-plus.png',features:["Over 7,000 Verified Courses", "Accredited Professional Certificates", "Applied Guided Projects"],intent:["coursera-plus", "coursera plus price pakistan", "coursera plus review", "coursera discount pakistan", "google professional certificates"],duration:'1 Year',access:'Invitation',delivery:'After payment confirmation',warranty:'30 Days'},
  {id:'udemy-personal',name:'Udemy Personal Plan',developer:'Udemy, Inc.',category:'Online Learning & Skill Development',description:'Udemy, Inc. launched the Personal Plan to provide high-volume learners with unrestricted access to i...',price:5600,oldPrice:8000,usdPrice:'19.99',oldUsdPrice:'29.99',pricingModel:'Save 30%',officialPricing:'$20 - $30 / month',billingPeriod:'Monthly / Annual',freePlan:'Thousands of free community courses available; individual course purchases start',commercialStatus:'ASSISTED',officialUrl:'https://www.udemy.com/personal-plan/',documentationUrl:'https://support.udemy.com',badge:'Tech Skills',isExternal:false,bestFor:["Coding", "IT Skills", "Certifications"],logo:'assets/product-logos/udemy-personal.svg',features:["11,000+ Curated Top-Tier Courses", "Hands-On Coding Workspaces", "Certification Practice Exams"],intent:["udemy-personal", "udemy personal plan price pakistan", "udemy subscription review", "udemy discount coupon pakistan", "best udemy courses 2026"],duration:'1 Month',access:'Invitation',delivery:'After payment confirmation',warranty:'30 Days'},
  {id:'opus-clip',name:'OpusClip',developer:'Opus Visual Inc.',category:'AI Video Repurposing & Virality',description:'OpusClip leverages multimodal video intelligence to analyze long-form video content, pinpointing the...',price:2520,oldPrice:3600,usdPrice:'8.99',oldUsdPrice:'12.99',pricingModel:'Save 30%',officialPricing:'$9 - $29 / month',billingPeriod:'Monthly / Annual',freePlan:'Free plan with 60 processing minutes per month and 1080p watermark-free exports',commercialStatus:'ASSISTED',officialUrl:'https://www.opus.pro',documentationUrl:'https://help.opus.pro',badge:'Viral Shorts',isExternal:false,bestFor:["Shorts", "Captions", "Reels"],logo:'assets/product-logos/opus-clip.png',features:["AI Virality Score Engine", "Dynamic Active Speaker Reframing", "Animated Karaoke Captions"],intent:["opus-clip", "opusclip price pakistan", "opusclip ai review", "opus clip discount", "ai shorts generator"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'invideo-ai',name:'InVideo AI',developer:'InVideo Inc.',category:'AI Video Generation & Prompt-to-Video',description:'InVideo AI by InVideo Inc. is a cloud-based generative video engine designed to eliminate the comple...',price:7000,oldPrice:9500,usdPrice:'24.99',oldUsdPrice:'34.99',pricingModel:'Save 26%',officialPricing:'$25 - $60 / month',billingPeriod:'Monthly / Annual',freePlan:'Free plan with 10 minutes/week of AI generation (includes InVideo watermark)',commercialStatus:'ASSISTED',officialUrl:'https://invideo.io',documentationUrl:'https://help.invideo.io',badge:'Pro Video AI',isExternal:false,bestFor:["Faceless", "Prompts", "Voiceover"],logo:'assets/product-logos/invideo-ai.svg',features:["Prompt-to-Video Pipeline", "Millions of Premium Stock Media Assets", "Hyper-Realistic AI Voiceovers"],intent:["invideo-ai", "invideo ai price pakistan", "invideo ai review 2026", "invideo discount code", "faceless youtube ai"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'descript',name:'Descript',developer:'Descript, Inc.',category:'AI Audio & Video Editing',description:'Descript revolutionized media editing by treating audio and video as text documents. When you record...',price:5320,oldPrice:7200,usdPrice:'18.99',oldUsdPrice:'25.99',pricingModel:'Save 26%',officialPricing:'$19 - $35 / month',billingPeriod:'Monthly / Annual',freePlan:'Free plan with 1 transcription hour/month and 720p watermark-free exports',commercialStatus:'ASSISTED',officialUrl:'https://www.descript.com',documentationUrl:'https://help.descript.com',badge:'Audio & Video',isExternal:false,bestFor:["Podcasts", "Transcripts", "Studio Sound"],logo:'assets/product-logos/descript.svg',features:["Edit Video Like a Doc", "Studio Sound AI Enhancement", "One-Click Filler Word Removal"],intent:["descript", "descript price pakistan", "descript review 2026", "descript studio sound", "edit video like a doc"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'make',name:'Make (Integromat)',developer:'Celonis SE',category:'Visual Workflow Automation',description:'Make by Celonis is widely praised as the most flexible and cost-effective visual automation platform...',price:2520,oldPrice:3600,usdPrice:'8.99',oldUsdPrice:'12.99',pricingModel:'Save 30%',officialPricing:'$9 - $29 / month',billingPeriod:'Monthly / Annual',freePlan:'Free plan with 1,000 operations per month and unlimited active scenarios',commercialStatus:'ASSISTED',officialUrl:'https://www.make.com',documentationUrl:'https://www.make.com/en/help',badge:'Automation Pro',isExternal:false,bestFor:["Workflows", "APIs", "Integrations"],logo:'assets/product-logos/make.svg',features:["Infinite Visual Canvas", "1,800+ Direct App Integrations", "Native AI Modules"],intent:["make", "make.com price pakistan", "make automation review", "integromat vs zapier", "no code ai automation"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'firecrawl',name:'Firecrawl',developer:'Mendable, Inc.',category:'Developer Tools & AI Web Scraping',description:'Firecrawl solves the single biggest bottleneck in building Retrieval-Augmented Generation (RAG) and ...',price:4480,oldPrice:6200,usdPrice:'15.99',oldUsdPrice:'21.99',pricingModel:'Save 28%',officialPricing:'$16 - $83 / month',billingPeriod:'Monthly / Annual',freePlan:'Free plan with 500 scrapable page credits upon signup',commercialStatus:'ASSISTED',officialUrl:'https://www.firecrawl.dev',documentationUrl:'https://docs.firecrawl.dev',badge:'LLM Crawler',isExternal:false,bestFor:["Scraping", "Markdown", "RAG"],logo:'assets/product-logos/firecrawl.png',features:["Crawl Entire Websites Recursively", "Automatic JavaScript & SPA Rendering", "Anti-Bot & CAPTCHA Bypass"],intent:["firecrawl", "firecrawl price pakistan", "firecrawl review", "web scraping for llms", "firecrawl vs crawl4ai"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'notebooklm',name:'Google NotebookLM',developer:'Google LLC',category:'AI Research & Grounded Assistants',description:'Google NotebookLM is Googles breakout research and thinking assistant built on Google Gemini mas...',price:1200,oldPrice:2000,usdPrice:'4.20',oldUsdPrice:'6.99',pricingModel:'Save 40%',officialPricing:'100% Free with Google Account',billingPeriod:'Monthly / Annual',freePlan:'Permanent free access with up to 50 source documents (500k words each) per noteb',commercialStatus:'ASSISTED',officialUrl:'https://notebooklm.google',documentationUrl:'https://notebooklm.google/faq',badge:'Research Copilot',isExternal:false,bestFor:["Study", "Notes", "Audio Overview"],logo:'assets/product-logos/notebooklm.svg',features:["Source-Grounded Truth", "Viral AI Audio Overviews", "Massive 500K Word Capacity Per Source"],intent:["notebooklm", "google notebooklm", "notebooklm review 2026", "notebooklm audio overview", "notebooklm free in pakistan"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'30 Days'},
  {id:'supabase',name:'Supabase',developer:'Supabase, Inc.',category:'Developer Tools & Cloud Database',description:'Supabase has emerged as the premier cloud backend platform for modern web and mobile developers. Bui...',price:7000,oldPrice:9500,usdPrice:'24.99',oldUsdPrice:'34.99',pricingModel:'Save 26%',officialPricing:'Free / $25 / month (Pro)',billingPeriod:'Monthly / Annual',freePlan:'Generous Free Tier with 2 free PostgreSQL projects, 500MB database, 50k monthly ',commercialStatus:'ASSISTED',officialUrl:'https://supabase.com',documentationUrl:'https://supabase.com/docs',badge:'Postgres Cloud',isExternal:false,bestFor:["Postgres", "Auth", "Backend"],logo:'assets/product-logos/supabase.svg',features:["Dedicated Enterprise PostgreSQL Database", "Instant Auto-Generated APIs", "Complete Auth & User Management"],intent:["supabase", "supabase price pakistan", "supabase review", "supabase vs firebase", "open source postgres backend"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'ahrefs',name:'Ahrefs (Free & Starter)',developer:'Ahrefs Pte. Ltd.',category:'Writing & SEO Intelligence',description:'Ahrefs is globally recognized as the gold standard in search engine optimization, backlink analysis,...',price:8120,oldPrice:11000,usdPrice:'29.00',oldUsdPrice:'39.99',pricingModel:'Save 26%',officialPricing:'Free AWT / $29 / month (Starter) / $99 / month (Lite)',billingPeriod:'Monthly / Annual',freePlan:'Ahrefs Webmaster Tools (AWT) is 100% free for verified website owners with 5,000',commercialStatus:'ASSISTED',officialUrl:'https://ahrefs.com',documentationUrl:'https://ahrefs.com/help',badge:'SEO Toolkit',isExternal:false,bestFor:["SEO", "Backlinks", "Keywords"],logo:'assets/product-logos/ahrefs.svg',features:["World's #1 Backlink Index", "Ahrefs Webmaster Tools (100% Free)", "Keywords Explorer with Search Volume"],intent:["ahrefs", "ahrefs price pakistan", "ahrefs review 2026", "ahrefs webmaster tools free", "best seo tool pakistan"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'railway',name:'Railway',developer:'Railway Corp.',category:'Developer Tools & Cloud Infrastructure',description:'Railway was created to bring back the simplicity of early cloud platforms like Heroku, but with mode...',price:1400,oldPrice:2200,usdPrice:'4.99',oldUsdPrice:'7.99',pricingModel:'Save 36%',officialPricing:'$5 / month base fee + usage compute',billingPeriod:'Monthly / Annual',freePlan:'$5 free trial compute credit upon signup with GitHub',commercialStatus:'ASSISTED',officialUrl:'https://railway.com',documentationUrl:'https://docs.railway.com',badge:'Dev Infra',isExternal:false,bestFor:["Hosting", "Docker", "Deployments"],logo:'assets/product-logos/railway.png',features:["Git-Push Auto Deployments", "One-Click Production Databases", "Automatic Environment Variables"],intent:["railway", "railway app price pakistan", "railway deployment review", "railway vs heroku", "deploy next.js on railway"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'davinci-resolve',name:'DaVinci Resolve Studio',developer:'Blackmagic Design Pty. Ltd.',category:'Professional Video Editing & Color Grading',description:'DaVinci Resolve is globally celebrated as the film industrys premier post-production ecosystem. Unl...',price:82600,oldPrice:95000,usdPrice:'295.00',oldUsdPrice:'340.00',pricingModel:'Save 13%',officialPricing:'Free Standard / $295 One-Time Lifetime License',billingPeriod:'Monthly / Annual',freePlan:'Incredibly capable 100% free version with no watermark, 4K timeline support, and',commercialStatus:'ASSISTED',officialUrl:'https://www.blackmagicdesign.com/products/davinciresolve',documentationUrl:'https://www.blackmagicdesign.com/support',badge:'Studio Grade',isExternal:false,bestFor:["Color Grading", "VFX", "Hollywood"],logo:'assets/product-logos/davinci-resolve.svg',features:["Industry-Standard Color Grading", "DaVinci Neural Engine AI", "Fusion Visual Effects Built-In"],intent:["davinci-resolve", "davinci resolve price pakistan", "davinci resolve studio review", "best free video editor 2026", "davinci resolve vs premiere pro"],duration:'Lifetime',access:'License Key',delivery:'After payment confirmation',warranty:'Lifetime'},
  {id:'skillshare',name:'Skillshare Premium',developer:'Skillshare, Inc.',category:'Creative Arts & Design Learning',description:'Skillshare Premium is the worlds most vibrant online learning platform for creative professionals, ...',price:8900,oldPrice:12000,usdPrice:'31.99',oldUsdPrice:'42.00',pricingModel:'Save 26%',officialPricing:'~$32 / year (Pakistan Localized) / $32 / month (Standard US)',billingPeriod:'Monthly / Annual',freePlan:'7-day or 30-day free trial on referral links; several free introductory classes',commercialStatus:'ASSISTED',officialUrl:'https://www.skillshare.com',documentationUrl:'https://help.skillshare.com',badge:'Creative Skills',isExternal:false,bestFor:["Design", "Freelancing", "Illustration"],logo:'assets/product-logos/skillshare.svg',features:["25,000+ Creative Classes", "Project-Based Hands-On Learning", "Offline Mobile App Viewing"],intent:["skillshare", "skillshare price pakistan", "skillshare premium review", "skillshare discount code pakistan", "graphic design courses"],duration:'1 Year',access:'Invitation',delivery:'After payment confirmation',warranty:'30 Days'},
  {id:'hailuo-ai',name:'MiniMax / Hailuo AI',developer:'MiniMax Technology',category:'AI Video Generation',description:'Hailuo AI, developed by Chinese AI powerhouse MiniMax, shocked the global generative video community...',price:2800,oldPrice:4000,usdPrice:'9.99',oldUsdPrice:'14.99',pricingModel:'Save 30%',officialPricing:'Free daily credits / ~$10 - $25 / month',billingPeriod:'Monthly / Annual',freePlan:'Free daily generation credits to create 720p/1080p AI video clips',commercialStatus:'ASSISTED',officialUrl:'https://hailuoai.video',documentationUrl:'https://hailuoai.video',badge:'Cinematic AI',isExternal:false,bestFor:["Camera", "Motion", "1080p"],logo:'assets/product-logos/hailuo-ai.png',features:["Video-01 Diffusion Transformer Engine", "Text-to-Video & Image-to-Video", "Exceptional Physical & Motion Realism"],intent:["hailuo-ai", "hailuo ai", "minimax hailuo video review", "hailuo ai price pakistan", "best ai video generator 2026"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'quizlet',name:'Quizlet Plus',developer:'Quizlet, Inc.',category:'Study Tools & Active Recall Flashcards',description:'Quizlet is used by over 60 million learners every month to memorize terminology, prepare for competi...',price:2240,oldPrice:3200,usdPrice:'7.99',oldUsdPrice:'11.99',pricingModel:'Save 30%',officialPricing:'Free Standard / $7.99 / month or $35.99 / year',billingPeriod:'Monthly / Annual',freePlan:'Free digital flashcards, practice tests, and spaced-repetition study modes',commercialStatus:'ASSISTED',officialUrl:'https://quizlet.com',documentationUrl:'https://help.quizlet.com',badge:'Study Booster',isExternal:false,bestFor:["Flashcards", "MDCAT", "Exam Prep"],logo:'assets/product-logos/quizlet.svg',features:["7 Proven Study Modes", "Q-Chat AI Study Tutor", "Millions of Pre-Built Study Sets"],intent:["quizlet", "quizlet plus price pakistan", "quizlet review", "quizlet discount coupon", "mdcat flashcards quizlet"],duration:'1 Year',access:'Invitation',delivery:'After payment confirmation',warranty:'30 Days'},
  {id:'genspark',name:'Genspark AI',developer:'MainFunc Inc.',category:'AI Search & Autonomous Research',description:'Genspark AI by MainFunc Inc. rethinks search by moving beyond both traditional blue links and single...',price:2800,oldPrice:4000,usdPrice:'9.99',oldUsdPrice:'14.99',pricingModel:'Save 30%',officialPricing:'Free Web Search / $9.99 / month (Plus)',billingPeriod:'Monthly / Annual',freePlan:'Free daily search credits and full Sparkpage generation',commercialStatus:'ASSISTED',officialUrl:'https://genspark.ai',documentationUrl:'https://genspark.ai',badge:'AI Research',isExternal:false,bestFor:["Sparkpages", "Search", "Multi-Agent"],logo:'assets/product-logos/genspark.png',features:["Autonomous Multi-Agent Search", "Dynamic Sparkpage Generation", "Unbiased Commercial Synthesis"],intent:["genspark", "genspark ai", "genspark review", "genspark price pakistan", "best ai search engine 2026"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'chatprd',name:'ChatPRD',developer:'Claire Vo',category:'AI Product Management & Strategy',description:'Created by veteran tech executive Claire Vo, ChatPRD is a specialized AI co-pilot designed exclusive...',price:4200,oldPrice:5800,usdPrice:'14.99',oldUsdPrice:'20.99',pricingModel:'Save 28%',officialPricing:'$15 / month (Pro) / $30 / month (Elite)',billingPeriod:'Monthly / Annual',freePlan:'7-day free trial on signup',commercialStatus:'ASSISTED',officialUrl:'https://www.chatprd.ai',documentationUrl:'https://www.chatprd.ai',badge:'PM Copilot',isExternal:false,bestFor:["PRD", "Agile", "User Stories"],logo:'assets/product-logos/chatprd.png',features:["Product-Specific AI Personas", "Comprehensive PRD Generation", "Edge Case & Scope Hunter"],intent:["chatprd", "chatprd review", "chatprd price pakistan", "ai for product managers", "write prd with ai"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'domo-ai',name:'Domo AI',developer:'DomoAI',category:'AI Video Stylization & Anime Transfer',description:'Domo AI has captured the social media world by solving one of the hardest challenges in generative v...',price:2800,oldPrice:4000,usdPrice:'9.99',oldUsdPrice:'14.99',pricingModel:'Save 30%',officialPricing:'$9.99 - $19.99 / month',billingPeriod:'Monthly / Annual',freePlan:'Free trial credits upon Discord / Web signup',commercialStatus:'ASSISTED',officialUrl:'https://domoai.app',documentationUrl:'https://docs.domoai.app',badge:'Anime & VFX',isExternal:false,bestFor:["Animation", "Style Transfer", "Discord"],logo:'assets/product-logos/domo-ai.png',features:["Video-to-Video Style Transfer", "Consistent Character Identity", "Text-to-Video & Image-to-Video"],intent:["domo-ai", "domo ai price pakistan", "domo ai review", "video to anime ai", "ai video style transfer"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'morphic',name:'Morphic AI',developer:'Morphic (Open Source)',category:'Open Source Generative AI Search',description:'Morphic was developed as an open-source answer to proprietary AI search engines like Perplexity. Bui...',price:1500,oldPrice:2500,usdPrice:'4.99',oldUsdPrice:'8.99',pricingModel:'Save 40%',officialPricing:'100% Free Open Source / $10 / month (Pro Cloud)',billingPeriod:'Monthly / Annual',freePlan:'Fully free public search with live citations and code generation',commercialStatus:'ASSISTED',officialUrl:'https://morphic.sh',documentationUrl:'https://github.com/miurla/morphic',badge:'Open Research',isExternal:false,bestFor:["Citations", "Generative UI", "Search"],logo:'assets/product-logos/morphic.webp',features:["100% Open Source Architecture", "Real-Time Web Search Grounding", "Direct Source Verification Links"],intent:["morphic", "morphic ai", "morphic search review", "open source perplexity alternative", "morphic ai pakistan"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {id:'higgsfield',name:'Higgsfield AI',developer:'Higgsfield AI',category:'Mobile Cinematic AI Video & Motion',description:'Higgsfield AI was founded by Alex Mashrabov (former Head of Generative AI at Snap) with a bold missi...',price:2800,oldPrice:4000,usdPrice:'9.99',oldUsdPrice:'14.99',pricingModel:'Save 30%',officialPricing:'Free daily credits / ~$10 - $20 / month',billingPeriod:'Monthly / Annual',freePlan:'Free credits daily for mobile video generation',commercialStatus:'ASSISTED',officialUrl:'https://higgsfield.ai',documentationUrl:'https://higgsfield.ai',badge:'Mobile Camera',isExternal:false,bestFor:["Director", "Camera", "Orbit"],logo:'assets/product-logos/higgsfield.png',features:["Mobile-First Generative Video", "Cinematic Camera Direction Controls", "Personalized Character & Avatar Animation"],intent:["higgsfield", "higgsfield ai", "higgsfield video review", "higgsfield price pakistan", "mobile ai video generator"],duration:'1 Month',access:'Private',delivery:'After payment confirmation',warranty:'7 Days'},
  {"id": "1password", "name": "1Password", "category": "VPN & Security", "description": "Protect passwords and secrets, manage app access, and secure AI tools with 1Password. Easy to adopt from growing teams to enterprise.", "price": 800, "oldPrice": 1100, "usdPrice": "2.88", "oldUsdPrice": "3.96", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/onepass.svg", "features": ["Verified 1Password access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["1password", "1password", "1password pakistan", "1password price pkr"], "officialUrl": "https://1password.com/", "detailPath": "directory/1password/"},
  {"id": "adobe-firefly", "name": "Adobe Firefly", "category": "Design", "description": "Adobe Firefly generative AI for text-to-image, generative fill, vector recoloring, and commercial-safe creative assets.", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/adobe-firefly.webp", "features": ["Verified Adobe Firefly access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["adobe-firefly", "adobe firefly", "adobe firefly pakistan", "adobe firefly price pkr"], "officialUrl": "https://www.adobe.com/products/firefly.html", "detailPath": "directory/adobe-firefly/"},
  {"id": "adobe-illustrator", "name": "Adobe Illustrator", "category": "Design", "description": "Adobe Illustrator vector graphics software for logos, typography, packaging, and scalable brand illustrations.", "price": 3050, "oldPrice": 3550, "usdPrice": "10.97", "oldUsdPrice": "12.77", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/adobe-illustrator.svg", "features": ["Verified Adobe Illustrator access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["adobe-illustrator", "adobe illustrator", "adobe illustrator pakistan", "adobe illustrator price pkr"], "officialUrl": "https://www.adobe.com/products/illustrator.html", "detailPath": "directory/adobe-illustrator/"},
  {"id": "adobe-photoshop", "name": "Adobe Photoshop", "category": "Design", "description": "Adobe Photoshop photo editing and compositing suite with Generative Fill, layers, and AI retouching tools.", "price": 3050, "oldPrice": 3550, "usdPrice": "10.97", "oldUsdPrice": "12.77", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/adobe-photoshop.svg", "features": ["Verified Adobe Photoshop access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["adobe-photoshop", "adobe photoshop", "adobe photoshop pakistan", "adobe photoshop price pkr"], "officialUrl": "https://www.adobe.com/products/photoshop.html", "detailPath": "directory/adobe-photoshop/"},
  {"id": "adobe-podcast", "name": "Adobe Podcast", "category": "AI Voice", "description": "Next generation audio from Adobe is here. Record, transcribe, edit, share. Crisp and clear, every time.", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/adobe-podcast.webp", "features": ["Verified Adobe Podcast access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["adobe-podcast", "adobe podcast", "adobe podcast pakistan", "adobe podcast price pkr"], "officialUrl": "https://podcast.adobe.com/", "detailPath": "directory/adobe-podcast/"},
  {"id": "affinity-designer", "name": "Affinity Designer", "category": "VPN & Security", "description": "Affinity Designer vector and raster graphic design studio for UI, branding, print, and illustration workflows.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/affinity-designer.webp", "features": ["Verified Affinity Designer access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["affinity-designer", "affinity designer", "affinity designer pakistan", "affinity designer price pkr"], "officialUrl": "https://affinity.serif.com/en-us/designer/", "detailPath": "directory/affinity-designer/"},
  {"id": "airtable", "name": "Airtable", "category": "Productivity", "description": "500,000+ brands use Airtable to enable real-time collaboration, automate repetitive tasks & manual work, and streamline business processes in...", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/airtable.svg", "features": ["Verified Airtable access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["airtable", "airtable", "airtable pakistan", "airtable price pkr"], "officialUrl": "https://airtable.com/", "detailPath": "directory/airtable/"},
  {"id": "aiva", "name": "AIVA", "category": "AI Voice", "description": "AIVA AI music composition assistant for generating original soundtracks, scores, and royalty-free audio themes.", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/aiva.webp", "features": ["Verified AIVA access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["aiva", "aiva", "aiva pakistan", "aiva price pkr"], "officialUrl": "https://www.aiva.ai/", "detailPath": "directory/aiva/"},
  {"id": "amazon-q-developer", "name": "Amazon Q Developer", "category": "Development", "description": "Accelerate software development with Amazon Q Developer — an AI coding assistant that writes, debugs, and refactors code natively in your IDE.", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Development", "Pakistan", "PKR"], "logo": "assets/product-logos/amazon-q-developer.webp", "features": ["Verified Amazon Q Developer access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["amazon-q-developer", "amazon q developer", "amazon q developer pakistan", "amazon q developer price pkr"], "officialUrl": "https://aws.amazon.com/q/developer/", "detailPath": "directory/amazon-q-developer/"},
  {"id": "asana", "name": "Asana", "category": "Productivity", "description": "Work management software for teams and AI agents. Plan, automate, and execute critical workflows together.", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/asana.webp", "features": ["Verified Asana access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["asana", "asana", "asana pakistan", "asana price pkr"], "officialUrl": "https://asana.com/", "detailPath": "directory/asana/"},
  {"id": "atas", "name": "ATAS", "category": "Business", "description": "Analyze order flow and market volume like a pro. Advanced trading analysis software for stocks, futures, and crypto traders. Free 14-day...", "price": 4700, "oldPrice": 5200, "usdPrice": "16.91", "oldUsdPrice": "18.71", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/atas.webp", "features": ["Verified ATAS access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["atas", "atas", "atas pakistan", "atas price pkr"], "officialUrl": "https://atas.net/", "detailPath": "directory/atas/"},
  {"id": "audacity", "name": "Audacity", "category": "AI Voice", "description": "Audacity multi-track audio editor and recorder with AI noise reduction, effects, and podcast mastering.", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/audacity.webp", "features": ["Verified Audacity access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["audacity", "audacity", "audacity pakistan", "audacity price pkr"], "officialUrl": "https://www.audacityteam.org/", "detailPath": "directory/audacity/"},
  {"id": "autodesk-autocad", "name": "Autodesk AutoCAD", "category": "VPN & Security", "description": "Autodesk AutoCAD 2D/3D CAD drafting and engineering design software for architecture and precision blueprints.", "price": 7700, "oldPrice": 8200, "usdPrice": "27.70", "oldUsdPrice": "29.50", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/autodesk-autocad.svg", "features": ["Verified Autodesk AutoCAD access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["autodesk-autocad", "autodesk autocad", "autodesk autocad pakistan", "autodesk autocad price pkr"], "officialUrl": "https://www.autodesk.com/products/autocad/overview", "detailPath": "directory/autodesk-autocad/"},
  {"id": "autodesk-revit", "name": "Autodesk Revit", "category": "VPN & Security", "description": "Autodesk Revit BIM software for 3D architectural modeling, structural engineering, and MEP coordination.", "price": 9100, "oldPrice": 9600, "usdPrice": "32.73", "oldUsdPrice": "34.53", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/autodesk-revit.svg", "features": ["Verified Autodesk Revit access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["autodesk-revit", "autodesk revit", "autodesk revit pakistan", "autodesk revit price pkr"], "officialUrl": "https://www.autodesk.com/products/revit/overview", "detailPath": "directory/autodesk-revit/"},
  {"id": "bardeen", "name": "Bardeen", "category": "Productivity", "description": "Source leads with our agentic web scraper, qualify them with AI and reach them with contact enrichment.", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/bardeen.webp", "features": ["Verified Bardeen access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["bardeen", "bardeen", "bardeen pakistan", "bardeen price pkr"], "officialUrl": "https://www.bardeen.ai/", "detailPath": "directory/bardeen/"},
  {"id": "beautifulai", "name": "Beautiful.ai", "category": "Productivity", "description": "The AI presentation platform built for enterprise teams. Beautiful.ai keeps every deck on-brand and ready to share across the whole company.", "price": 1350, "oldPrice": 1650, "usdPrice": "4.86", "oldUsdPrice": "5.94", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/beautifulai.webp", "features": ["Verified Beautiful.ai access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["beautifulai", "beautiful.ai", "beautiful.ai pakistan", "beautiful.ai price pkr"], "officialUrl": "https://www.beautiful.ai/", "detailPath": "directory/beautifulai/"},
  {"id": "blender", "name": "Blender", "category": "VPN & Security", "description": "Blender 3D creation suite for modeling, rigging, animation, simulation, rendering, and compositing.", "price": 1050, "oldPrice": 1350, "usdPrice": "3.78", "oldUsdPrice": "4.86", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/blender.webp", "features": ["Verified Blender access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["blender", "blender", "blender pakistan", "blender price pkr"], "officialUrl": "https://www.blender.org/", "detailPath": "directory/blender/"},
  {"id": "bookmap", "name": "Bookmap", "category": "Business", "description": "Bookmap real-time order book heatmap and market liquidity visualization platform for futures, stocks, and crypto.", "price": 7700, "oldPrice": 8200, "usdPrice": "27.70", "oldUsdPrice": "29.50", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/bookmap.webp", "features": ["Verified Bookmap access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["bookmap", "bookmap", "bookmap pakistan", "bookmap price pkr"], "officialUrl": "https://bookmap.com/", "detailPath": "directory/bookmap/"},
  {"id": "buffer", "name": "Buffer", "category": "Writing & SEO", "description": "Use Buffer to manage your social media so that you can create and share your content everywhere, consistently. Try our forever free plan or...", "price": 1350, "oldPrice": 1650, "usdPrice": "4.86", "oldUsdPrice": "5.94", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/buffer.webp", "features": ["Verified Buffer access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["buffer", "buffer", "buffer pakistan", "buffer price pkr"], "officialUrl": "https://buffer.com/", "detailPath": "directory/buffer/"},
  {"id": "characterai", "name": "Character.AI", "category": "AI Assistants", "description": "Character.AI conversational AI platform for interactive roleplay, tutoring, brainstorming, and custom personas.", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/characterai.webp", "features": ["Verified Character.AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["characterai", "character.ai", "character.ai pakistan", "character.ai price pkr"], "officialUrl": "https://character.ai/", "detailPath": "directory/characterai/"},
  {"id": "clickup", "name": "ClickUp", "category": "Productivity", "description": "Our mission is to make the world more productive. To do this, we built the everything app for work - Tasks, Docs, Goals, and Chat.", "price": 1050, "oldPrice": 1350, "usdPrice": "3.78", "oldUsdPrice": "4.86", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/clickup.webp", "features": ["Verified ClickUp access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["clickup", "clickup", "clickup pakistan", "clickup price pkr"], "officialUrl": "https://clickup.com/", "detailPath": "directory/clickup/"},
  {"id": "cloudflare", "name": "Cloudflare", "category": "VPN & Security", "description": "Cloudflare global edge network, CDN, WAF security, Workers serverless compute, and Zero Trust protection.", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/cloudflare.webp", "features": ["Verified Cloudflare access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["cloudflare", "cloudflare", "cloudflare pakistan", "cloudflare price pkr"], "officialUrl": "https://www.cloudflare.com/", "detailPath": "directory/cloudflare/"},
  {"id": "codeium", "name": "Codeium", "category": "Development", "description": "Manage any agent, locally or in the cloud, from one command center. Plan, review, and ship with a team of agents.", "price": 3900, "oldPrice": 4400, "usdPrice": "14.03", "oldUsdPrice": "15.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Development", "Pakistan", "PKR"], "logo": "assets/product-logos/codeium.webp", "features": ["Verified Codeium access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["codeium", "codeium", "codeium pakistan", "codeium price pkr"], "officialUrl": "https://windsurf.com/", "detailPath": "directory/codeium/"},
  {"id": "codesandbox", "name": "CodeSandbox", "category": "Development", "description": "CodeSandbox is a cloud development platform that empowers developers to code, collaborate and ship projects of any size from any device in...", "price": 4450, "oldPrice": 4950, "usdPrice": "16.01", "oldUsdPrice": "17.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Development", "Pakistan", "PKR"], "logo": "assets/product-logos/codesandbox.svg", "features": ["Verified CodeSandbox access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["codesandbox", "codesandbox", "codesandbox pakistan", "codesandbox price pkr"], "officialUrl": "https://codesandbox.io/", "detailPath": "directory/codesandbox/"},
  {"id": "coingecko", "name": "CoinGecko", "category": "Business", "description": "View top cryptocurrency prices live, crypto charts, market cap, and trading volume. Discover today’s new and trending coins, top crypto...", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/coingecko.webp", "features": ["Verified CoinGecko access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["coingecko", "coingecko", "coingecko pakistan", "coingecko price pkr"], "officialUrl": "https://www.coingecko.com/", "detailPath": "directory/coingecko/"},
  {"id": "coinmarketcap", "name": "CoinMarketCap", "category": "Business", "description": "Top cryptocurrency prices and charts, listed by market capitalization. Free access to current and historic data for Bitcoin and thousands of...", "price": 3050, "oldPrice": 3550, "usdPrice": "10.97", "oldUsdPrice": "12.77", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/coinmarketcap.webp", "features": ["Verified CoinMarketCap access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["coinmarketcap", "coinmarketcap", "coinmarketcap pakistan", "coinmarketcap price pkr"], "officialUrl": "https://coinmarketcap.com/", "detailPath": "directory/coinmarketcap/"},
  {"id": "consensus", "name": "Consensus", "category": "Writing & SEO", "description": "Consensus is an AI academic search engine for peer-reviewed literature—your research OS for finding, organizing, and analyzing science 10x...", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/consensus.webp", "features": ["Verified Consensus access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["consensus", "consensus", "consensus pakistan", "consensus price pkr"], "officialUrl": "https://consensus.app/", "detailPath": "directory/consensus/"},
  {"id": "continuedev", "name": "Continue.dev", "category": "Development", "description": "Continue has been acquired by Cursor.", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Development", "Pakistan", "PKR"], "logo": "assets/product-logos/continuedev.webp", "features": ["Verified Continue.dev access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["continuedev", "continue.dev", "continue.dev pakistan", "continue.dev price pkr"], "officialUrl": "https://www.continue.dev/", "detailPath": "directory/continuedev/"},
  {"id": "copyai", "name": "Copy.ai", "category": "Writing & SEO", "description": "Introducing the first-ever GTM AI platform. Automate hundreds of tedious, repetitive tasks and empower your team to scale success like never...", "price": 2500, "oldPrice": 3000, "usdPrice": "8.99", "oldUsdPrice": "10.79", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/copyai.webp", "features": ["Verified Copy.ai access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["copyai", "copy.ai", "copy.ai pakistan", "copy.ai price pkr"], "officialUrl": "https://www.copy.ai/", "detailPath": "directory/copyai/"},
  {"id": "coreldraw", "name": "CorelDRAW", "category": "VPN & Security", "description": "CorelDRAW.com offers professional graphic design software with vector, technical illustration & CAD software options to design logos,...", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/coreldraw.webp", "features": ["Verified CorelDRAW access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["coreldraw", "coreldraw", "coreldraw pakistan", "coreldraw price pkr"], "officialUrl": "https://www.coreldraw.com/", "detailPath": "directory/coreldraw/"},
  {"id": "cryptoquant", "name": "CryptoQuant", "category": "Business", "description": "Institutional-grade on-chain and market data for Bitcoin, crypto and stablecoins. Labeled exchange, miner and whale flows, prices and funding...", "price": 4150, "oldPrice": 4650, "usdPrice": "14.93", "oldUsdPrice": "16.73", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/cryptoquant.webp", "features": ["Verified CryptoQuant access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["cryptoquant", "cryptoquant", "cryptoquant pakistan", "cryptoquant price pkr"], "officialUrl": "https://cryptoquant.com/", "detailPath": "directory/cryptoquant/"},
  {"id": "d-id", "name": "D-ID", "category": "AI Video", "description": "D-ID (AI video) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/d-id.webp", "features": ["Verified D-ID access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["d-id", "d-id", "d-id pakistan", "d-id price pkr"], "officialUrl": "https://www.d-id.com/", "detailPath": "directory/d-id/"},
  {"id": "deepl", "name": "DeepL", "category": "Writing & SEO", "description": "Explore our AI suite and get more done: Translate speech, text, and media, or integrate the DeepL API.", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/deepl.webp", "features": ["Verified DeepL access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["deepl", "deepl", "deepl pakistan", "deepl price pkr"], "officialUrl": "https://www.deepl.com/", "detailPath": "directory/deepl/"},
  {"id": "docker", "name": "Docker", "category": "VPN & Security", "description": "Run AI agents and containers safely, anywhere. Docker gives builders trusted sandboxes, governance, and a secure supply chain for modern...", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/docker.svg", "features": ["Verified Docker access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["docker", "docker", "docker pakistan", "docker price pkr"], "officialUrl": "https://www.docker.com/", "detailPath": "directory/docker/"},
  {"id": "dreamina", "name": "Dreamina", "category": "AI Video", "description": "Dreamina (AI video) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/dreamina.webp", "features": ["Verified Dreamina access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["dreamina", "dreamina", "dreamina pakistan", "dreamina price pkr"], "officialUrl": "https://dreamina.capcut.com/", "detailPath": "directory/dreamina/"},
  {"id": "dune-analytics", "name": "Dune Analytics", "category": "Business", "description": "Normalized blockchain datasets across stablecoins, tokenized assets, payments, trading, and lending. Delivered anywhere you work — warehouse,...", "price": 3050, "oldPrice": 3550, "usdPrice": "10.97", "oldUsdPrice": "12.77", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/dune-analytics.webp", "features": ["Verified Dune Analytics access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["dune-analytics", "dune analytics", "dune analytics pakistan", "dune analytics price pkr"], "officialUrl": "https://dune.com/", "detailPath": "directory/dune-analytics/"},
  {"id": "dzine-ai", "name": "Dzine AI", "category": "Design", "description": "Create, edit, and collaborate with powerful AI tools in Dzine, an all-in-one creative suite for creators and teams. Bring image, video, and...", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/dzine-ai.webp", "features": ["Verified Dzine AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["dzine-ai", "dzine ai", "dzine ai pakistan", "dzine ai price pkr"], "officialUrl": "https://www.dzine.ai/", "detailPath": "directory/dzine-ai/"},
  {"id": "elicit", "name": "Elicit", "category": "Writing & SEO", "description": "Elicit helps you synthesize evidence, understand the landscape, design programs and experiments, draft proposals, and weigh tradeoffs....", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/elicit.webp", "features": ["Verified Elicit access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["elicit", "elicit", "elicit pakistan", "elicit price pkr"], "officialUrl": "https://elicit.com/", "detailPath": "directory/elicit/"},
  {"id": "expressvpn", "name": "ExpressVPN", "category": "VPN & Security", "description": "ExpressVPN (Professional software, security) platform for professional workflows, automation, and productivity—available with flat PKR...", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/expressvpn.webp", "features": ["Verified ExpressVPN access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["expressvpn", "expressvpn", "expressvpn pakistan", "expressvpn price pkr"], "officialUrl": "https://www.expressvpn.com/", "detailPath": "directory/expressvpn/"},
  {"id": "finviz-elite", "name": "Finviz Elite", "category": "Business", "description": "Finviz Elite (Trading, finance) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 5000, "oldPrice": 5500, "usdPrice": "17.99", "oldUsdPrice": "19.78", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/finviz-elite.webp", "features": ["Verified Finviz Elite access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["finviz-elite", "finviz elite", "finviz elite pakistan", "finviz elite price pkr"], "officialUrl": "https://finviz.com/", "detailPath": "directory/finviz-elite/"},
  {"id": "firebase", "name": "Firebase", "category": "Development", "description": "Discover Firebase, Google’s mobile and web app development platform that helps developers build apps and games that users will love.", "price": 3350, "oldPrice": 3850, "usdPrice": "12.05", "oldUsdPrice": "13.85", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Development", "Pakistan", "PKR"], "logo": "assets/product-logos/firebase.webp", "features": ["Verified Firebase access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["firebase", "firebase", "firebase pakistan", "firebase price pkr"], "officialUrl": "https://firebase.google.com/", "detailPath": "directory/firebase/"},
  {"id": "flux-ai", "name": "FLUX AI", "category": "Design", "description": "Black Forest Labs is building visual intelligence: models that understand, reason, and act in the world. Use FLUX models via our API.", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/flux-ai.webp", "features": ["Verified FLUX AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["flux-ai", "flux ai", "flux ai pakistan", "flux ai price pkr"], "officialUrl": "https://blackforestlabs.ai/", "detailPath": "directory/flux-ai/"},
  {"id": "github", "name": "GitHub", "category": "VPN & Security", "description": "Join the world's most widely adopted, AI-powered developer platform where millions of developers, businesses, and the largest open source...", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/github.svg", "features": ["Verified GitHub access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["github", "github", "github pakistan", "github price pkr"], "officialUrl": "https://github.com/", "detailPath": "directory/github/"},
  {"id": "gitlab", "name": "GitLab", "category": "VPN & Security", "description": "Teams and agents ship trusted software faster with GitLab, the intelligent orchestration platform with context and governance for the entire...", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/gitlab.webp", "features": ["Verified GitLab access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["gitlab", "gitlab", "gitlab pakistan", "gitlab price pkr"], "officialUrl": "https://about.gitlab.com/", "detailPath": "directory/gitlab/"},
  {"id": "glassnode", "name": "Glassnode", "category": "Business", "description": "Glassnode (Trading, finance) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 4700, "oldPrice": 5200, "usdPrice": "16.91", "oldUsdPrice": "18.71", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/glassnode.webp", "features": ["Verified Glassnode access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["glassnode", "glassnode", "glassnode pakistan", "glassnode price pkr"], "officialUrl": "https://glassnode.com/", "detailPath": "directory/glassnode/"},
  {"id": "google-workspace", "name": "Google Workspace", "category": "Productivity", "description": "Usa gli strumenti e le app aziendali per la produttività e collaborazione di Google Workspace. Tra cui Gmail, Drive, Meet e molto altro.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/google-workspace.svg", "features": ["Verified Google Workspace access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["google-workspace", "google workspace", "google workspace pakistan", "google workspace price pkr"], "officialUrl": "https://workspace.google.com/", "detailPath": "directory/google-workspace/"},
  {"id": "helium-10", "name": "Helium 10", "category": "Writing & SEO", "description": "Helium 10 has the most comprehensive Amazon seller tools, Walmart seller tools, and TikTok Shop tools in the industry. Try our full software...", "price": 7700, "oldPrice": 8200, "usdPrice": "27.70", "oldUsdPrice": "29.50", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/helium-10.webp", "features": ["Verified Helium 10 access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["helium-10", "helium 10", "helium 10 pakistan", "helium 10 price pkr"], "officialUrl": "https://www.helium10.com/", "detailPath": "directory/helium-10/"},
  {"id": "hootsuite", "name": "Hootsuite", "category": "Writing & SEO", "description": "Hootsuite is a social media management tool that brings scheduling, content creation, analytics, and social listening to one place.", "price": 10450, "oldPrice": 10950, "usdPrice": "37.59", "oldUsdPrice": "39.39", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/hootsuite.webp", "features": ["Verified Hootsuite access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["hootsuite", "hootsuite", "hootsuite pakistan", "hootsuite price pkr"], "officialUrl": "https://www.hootsuite.com/", "detailPath": "directory/hootsuite/"},
  {"id": "hubspot", "name": "HubSpot", "category": "Writing & SEO", "description": "HubSpot (SEO, marketing) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/hubspot.webp", "features": ["Verified HubSpot access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["hubspot", "hubspot", "hubspot pakistan", "hubspot price pkr"], "officialUrl": "https://www.hubspot.com/", "detailPath": "directory/hubspot/"},
  {"id": "hugging-face", "name": "Hugging Face", "category": "AI Assistants", "description": "We’re on a journey to advance and democratize artificial intelligence through open source and open science.", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/hugging-face.webp", "features": ["Verified Hugging Face access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["hugging-face", "hugging face", "hugging face pakistan", "hugging face price pkr"], "officialUrl": "https://huggingface.co/", "detailPath": "directory/hugging-face/"},
  {"id": "ideogram", "name": "Ideogram", "category": "Design", "description": "Ideogram is a generative media platform for AI image generation and editing. Use its AI image generator, editing apps and video models in the...", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/ideogram.webp", "features": ["Verified Ideogram access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["ideogram", "ideogram", "ideogram pakistan", "ideogram price pkr"], "officialUrl": "https://ideogram.ai/", "detailPath": "directory/ideogram/"},
  {"id": "ideogram-canvas", "name": "Ideogram Canvas", "category": "Design", "description": "Ideogram is a generative media platform for AI image generation and editing. Use its AI image generator, editing apps and video models in the...", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/ideogram-canvas.webp", "features": ["Verified Ideogram Canvas access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["ideogram-canvas", "ideogram canvas", "ideogram canvas pakistan", "ideogram canvas price pkr"], "officialUrl": "https://ideogram.ai/", "detailPath": "directory/ideogram-canvas/"},
  {"id": "investingcom", "name": "Investing.com", "category": "Business", "description": "Investing.com (Trading, finance) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/investingcom.webp", "features": ["Verified Investing.com access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["investingcom", "investing.com", "investing.com pakistan", "investing.com price pkr"], "officialUrl": "https://www.investing.com/", "detailPath": "directory/investingcom/"},
  {"id": "jasper-ai", "name": "Jasper AI", "category": "Writing & SEO", "description": "Orchestrate intelligent agents to run end-to-end marketing workflows delivering speed, control, and measurable impact.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/jasper-ai.webp", "features": ["Verified Jasper AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["jasper-ai", "jasper ai", "jasper ai pakistan", "jasper ai price pkr"], "officialUrl": "https://www.jasper.ai/", "detailPath": "directory/jasper-ai/"},
  {"id": "jetbrains-ide-suite", "name": "JetBrains IDE Suite", "category": "VPN & Security", "description": "One place to run AI agents and verify their work – JetBrains IDEs, built for every stack. Free 30-day trial.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/jetbrains-ide-suite.webp", "features": ["Verified JetBrains IDE Suite access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["jetbrains-ide-suite", "jetbrains ide suite", "jetbrains ide suite pakistan", "jetbrains ide suite price pkr"], "officialUrl": "https://www.jetbrains.com/ides/", "detailPath": "directory/jetbrains-ide-suite/"},
  {"id": "jungle-scout", "name": "Jungle Scout", "category": "Writing & SEO", "description": "Jungle Scout delivers unmatched Amazon intelligence—powering market trends, 1P/3P sales insights, and optimization for brands, retailers, and...", "price": 6350, "oldPrice": 6850, "usdPrice": "22.84", "oldUsdPrice": "24.64", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/jungle-scout.webp", "features": ["Verified Jungle Scout access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["jungle-scout", "jungle scout", "jungle scout pakistan", "jungle scout price pkr"], "officialUrl": "https://www.junglescout.com/", "detailPath": "directory/jungle-scout/"},
  {"id": "kimi-ai", "name": "Kimi AI", "category": "AI Assistants", "description": "Kimi AI by Moonshot AI for long-context document analysis, coding, 3D modeling, financial research, and autonomous workflows.", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/kimi-ai.webp", "features": ["Verified Kimi AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["kimi-ai", "kimi ai", "kimi ai pakistan", "kimi ai price pkr"], "officialUrl": "https://www.kimi.com/", "detailPath": "directory/kimi-ai/"},
  {"id": "koyfin", "name": "Koyfin", "category": "Business", "description": "Koyfin provides tools for advisors and investors to research markets, analyze portfolios, and create client-ready reports in one place....", "price": 6350, "oldPrice": 6850, "usdPrice": "22.84", "oldUsdPrice": "24.64", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/koyfin.webp", "features": ["Verified Koyfin access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["koyfin", "koyfin", "koyfin pakistan", "koyfin price pkr"], "officialUrl": "https://www.koyfin.com/", "detailPath": "directory/koyfin/"},
  {"id": "krea-ai", "name": "Krea AI", "category": "Design", "description": "Krea AI (AI image) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 3050, "oldPrice": 3550, "usdPrice": "10.97", "oldUsdPrice": "12.77", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/krea-ai.webp", "features": ["Verified Krea AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["krea-ai", "krea ai", "krea ai pakistan", "krea ai price pkr"], "officialUrl": "https://www.krea.ai/", "detailPath": "directory/krea-ai/"},
  {"id": "krisp", "name": "Krisp", "category": "AI Voice", "description": "Clear calls, smarter meetings—powered by #1 noise cancellation. Krisp brings Voice AI with an AI Note Taker, Accent AI, and Call Center AI.", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/krisp.webp", "features": ["Verified Krisp access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["krisp", "krisp", "krisp pakistan", "krisp price pkr"], "officialUrl": "https://krisp.ai/", "detailPath": "directory/krisp/"},
  {"id": "lalalai", "name": "Lalal.ai", "category": "AI Voice", "description": "Lalal.ai (AI voice, audio) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/lalalai.webp", "features": ["Verified Lalal.ai access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["lalalai", "lalal.ai", "lalal.ai pakistan", "lalal.ai price pkr"], "officialUrl": "https://www.lalal.ai/", "detailPath": "directory/lalalai/"},
  {"id": "languagetool", "name": "LanguageTool", "category": "Writing & SEO", "description": "Instantly check grammar, punctuation, and spelling errors with LanguageTool's AI-powered grammar checker. Enhance your writing in over 30...", "price": 3050, "oldPrice": 3550, "usdPrice": "10.97", "oldUsdPrice": "12.77", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/languagetool.svg", "features": ["Verified LanguageTool access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["languagetool", "languagetool", "languagetool pakistan", "languagetool price pkr"], "officialUrl": "https://languagetool.org/", "detailPath": "directory/languagetool/"},
  {"id": "later", "name": "Later", "category": "Writing & SEO", "description": "Influencer marketing built for creators and trusted by brands. Run campaigns, manage social media, and track performance with AI-powered...", "price": 3050, "oldPrice": 3550, "usdPrice": "10.97", "oldUsdPrice": "12.77", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/later.webp", "features": ["Verified Later access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["later", "later", "later pakistan", "later price pkr"], "officialUrl": "https://later.com/", "detailPath": "directory/later/"},
  {"id": "lovo-ai", "name": "LOVO AI", "category": "AI Voice", "description": "LOVO AI (AI voice, audio) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 3350, "oldPrice": 3850, "usdPrice": "12.05", "oldUsdPrice": "13.85", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/lovo-ai.webp", "features": ["Verified LOVO AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["lovo-ai", "lovo ai", "lovo ai pakistan", "lovo ai price pkr"], "officialUrl": "https://lovo.ai/", "detailPath": "directory/lovo-ai/"},
  {"id": "luma-dream-machine", "name": "Luma Dream Machine", "category": "AI Video", "description": "Plan, generate, iterate, and refine, keeping full context across every stage of creative work.", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/luma-dream-machine.webp", "features": ["Verified Luma Dream Machine access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["luma-dream-machine", "luma dream machine", "luma dream machine pakistan", "luma dream machine price pkr"], "officialUrl": "https://lumalabs.ai/dream-machine", "detailPath": "directory/luma-dream-machine/"},
  {"id": "magnific-ai", "name": "Magnific AI", "category": "Design", "description": "Magnific AI (AI image) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 4700, "oldPrice": 5200, "usdPrice": "16.91", "oldUsdPrice": "18.71", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/magnific-ai.webp", "features": ["Verified Magnific AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["magnific-ai", "magnific ai", "magnific ai pakistan", "magnific ai price pkr"], "officialUrl": "https://magnific.ai/", "detailPath": "directory/magnific-ai/"},
  {"id": "mangools", "name": "Mangools", "category": "Writing & SEO", "description": "Discover easy-to-rank keywords, track your rankings, uncover competitor gaps, find backlink opportunities, and boost SEO with a simple,...", "price": 4700, "oldPrice": 5200, "usdPrice": "16.91", "oldUsdPrice": "18.71", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/mangools.webp", "features": ["Verified Mangools access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["mangools", "mangools", "mangools pakistan", "mangools price pkr"], "officialUrl": "https://mangools.com/", "detailPath": "directory/mangools/"},
  {"id": "meta-ai", "name": "Meta AI", "category": "AI Assistants", "description": "Meta AI (AI assistants) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 1050, "oldPrice": 1350, "usdPrice": "3.78", "oldUsdPrice": "4.86", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/meta-ai.webp", "features": ["Verified Meta AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["meta-ai", "meta ai", "meta ai pakistan", "meta ai price pkr"], "officialUrl": "https://www.meta.ai/", "detailPath": "directory/meta-ai/"},
  {"id": "metatrader-4", "name": "MetaTrader 4", "category": "Business", "description": "MetaTrader 4 (Trading, finance) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/metatrader-4.webp", "features": ["Verified MetaTrader 4 access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["metatrader-4", "metatrader 4", "metatrader 4 pakistan", "metatrader 4 price pkr"], "officialUrl": "https://www.metatrader4.com/", "detailPath": "directory/metatrader-4/"},
  {"id": "metatrader-5", "name": "MetaTrader 5", "category": "Business", "description": "MetaTrader 5 (Trading platform software) platform for professional workflows, automation, and productivity—available with flat PKR pricing in...", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/metatrader-5.webp", "features": ["Verified MetaTrader 5 access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["metatrader-5", "metatrader 5", "metatrader 5 pakistan", "metatrader 5 price pkr"], "officialUrl": "https://www.metatrader5.com/", "detailPath": "directory/metatrader-5/"},
  {"id": "metricool", "name": "Metricool", "category": "Writing & SEO", "description": "Save time scheduling, analyzing, and managing your social media and ad content. Create your FREE account and grow your business presence.", "price": 3350, "oldPrice": 3850, "usdPrice": "12.05", "oldUsdPrice": "13.85", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/metricool.webp", "features": ["Verified Metricool access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["metricool", "metricool", "metricool pakistan", "metricool price pkr"], "officialUrl": "https://metricool.com/", "detailPath": "directory/metricool/"},
  {"id": "microsoft-copilot", "name": "Microsoft Copilot", "category": "AI Assistants", "description": "Microsoft Copilot is AI built to help you get things done. Create, brainstorm, learn, and solve problems with AI chat that works across your day.", "price": 2650, "oldPrice": 3150, "usdPrice": "9.53", "oldUsdPrice": "11.33", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/microsoft-copilot.webp", "features": ["Verified Microsoft Copilot access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["microsoft-copilot", "microsoft copilot", "microsoft copilot pakistan", "microsoft copilot price pkr"], "officialUrl": "https://copilot.microsoft.com/", "detailPath": "directory/microsoft-copilot/"},
  {"id": "microsoft-designer", "name": "Microsoft Designer", "category": "Design", "description": "A graphic design app that helps you create professional quality social media posts, invitations, digital postcards, graphics, and more. Start...", "price": 1350, "oldPrice": 1650, "usdPrice": "4.86", "oldUsdPrice": "5.94", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/microsoft-designer.webp", "features": ["Verified Microsoft Designer access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["microsoft-designer", "microsoft designer", "microsoft designer pakistan", "microsoft designer price pkr"], "officialUrl": "https://designer.microsoft.com/", "detailPath": "directory/microsoft-designer/"},
  {"id": "minimax-ai", "name": "MiniMax AI", "category": "AI Assistants", "description": "Building AGI with our mission Intelligence with Everyone. Global leader in multi-modal models and AI-native products with over 300 million users.", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/minimax-ai.webp", "features": ["Verified MiniMax AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["minimax-ai", "minimax ai", "minimax ai pakistan", "minimax ai price pkr"], "officialUrl": "https://www.minimax.io/", "detailPath": "directory/minimax-ai/"},
  {"id": "miro", "name": "Miro", "category": "Productivity", "description": "Speed up product development from ideation to launch. Align teams, break tool silos, and ship what customers need in one AI-powered visual...", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/miro.webp", "features": ["Verified Miro access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["miro", "miro", "miro pakistan", "miro price pkr"], "officialUrl": "https://miro.com/", "detailPath": "directory/miro/"},
  {"id": "mistral-le-chat", "name": "Mistral Le Chat", "category": "AI Assistants", "description": "Mistral Le Chat (AI chat assistants) platform for professional workflows, automation, and productivity—available with flat PKR pricing in...", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/mistral-le-chat.webp", "features": ["Verified Mistral Le Chat access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["mistral-le-chat", "mistral le chat", "mistral le chat pakistan", "mistral le chat price pkr"], "officialUrl": "https://chat.mistral.ai/", "detailPath": "directory/mistral-le-chat/"},
  {"id": "moises-ai", "name": "Moises AI", "category": "AI Voice", "description": "The best app for practicing music. Remove vocals, separate instruments, master your tracks, and remix songs with the power of AI. Try it today!", "price": 3350, "oldPrice": 3850, "usdPrice": "12.05", "oldUsdPrice": "13.85", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/moises-ai.webp", "features": ["Verified Moises AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["moises-ai", "moises ai", "moises ai pakistan", "moises ai price pkr"], "officialUrl": "https://moises.ai/", "detailPath": "directory/moises-ai/"},
  {"id": "mondaycom", "name": "Monday.com", "category": "Productivity", "description": "Get more work done with AI agents that work side by side with your people. Execute, manage, and operate together on one AI Workspace to drive...", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/mondaycom.webp", "features": ["Verified Monday.com access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["mondaycom", "monday.com", "monday.com pakistan", "monday.com price pkr"], "officialUrl": "https://monday.com/", "detailPath": "directory/mondaycom/"},
  {"id": "motion", "name": "Motion", "category": "Productivity", "description": "Motion is the #1 Rated Productivity Platform for the AI Era. AI Projects, AI Tasks, AI Calendar, AI Meetings, AI Docs, AI Notes, AI Reports,...", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/motion.webp", "features": ["Verified Motion access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["motion", "motion", "motion pakistan", "motion price pkr"], "officialUrl": "https://www.usemotion.com/", "detailPath": "directory/motion/"},
  {"id": "motivewave", "name": "MotiveWave", "category": "Business", "description": "MotiveWave (Trading, finance) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 4150, "oldPrice": 4650, "usdPrice": "14.93", "oldUsdPrice": "16.73", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/motivewave.webp", "features": ["Verified MotiveWave access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["motivewave", "motivewave", "motivewave pakistan", "motivewave price pkr"], "officialUrl": "https://www.motivewave.com/", "detailPath": "directory/motivewave/"},
  {"id": "moz-pro", "name": "Moz Pro", "category": "Writing & SEO", "description": "Backed by the largest community of SEOs on the planet, Moz builds the tools that make SEO, content marketing, market research, digital PR,...", "price": 6350, "oldPrice": 6850, "usdPrice": "22.84", "oldUsdPrice": "24.64", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/moz-pro.webp", "features": ["Verified Moz Pro access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["moz-pro", "moz pro", "moz pro pakistan", "moz pro price pkr"], "officialUrl": "https://moz.com/", "detailPath": "directory/moz-pro/"},
  {"id": "mubert", "name": "Mubert", "category": "AI Voice", "description": "Discover Mubert, the best AI music generator for royalty free music ➠ Generate music from text prompts for videos and projects online ✓...", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/mubert.webp", "features": ["Verified Mubert access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["mubert", "mubert", "mubert pakistan", "mubert price pkr"], "officialUrl": "https://mubert.com/", "detailPath": "directory/mubert/"},
  {"id": "murf-ai", "name": "Murf AI", "category": "AI Voice", "description": "Generate human-like speech and deploy Conversational agents with Murf AI. The complete AI Voice platform trusted by 10 million+ developers,...", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/murf-ai.webp", "features": ["Verified Murf AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["murf-ai", "murf ai", "murf ai pakistan", "murf ai price pkr"], "officialUrl": "https://murf.ai/", "detailPath": "directory/murf-ai/"},
  {"id": "ninjatrader", "name": "NinjaTrader", "category": "Business", "description": "Learn the markets, understand your trading, and test your strategies. The #1-rated futures broker, now with AI by your side.", "price": 3050, "oldPrice": 3550, "usdPrice": "10.97", "oldUsdPrice": "12.77", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/ninjatrader.webp", "features": ["Verified NinjaTrader access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["ninjatrader", "ninjatrader", "ninjatrader pakistan", "ninjatrader price pkr"], "officialUrl": "https://ninjatrader.com/", "detailPath": "directory/ninjatrader/"},
  {"id": "openart", "name": "OpenArt", "category": "Design", "description": "Create AI art, images, videos and music on OpenArt with leading AI models from Google, OpenAI, Seedance and more, all in one place. Loved by...", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/openart.webp", "features": ["Verified OpenArt access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["openart", "openart", "openart pakistan", "openart price pkr"], "officialUrl": "https://openart.ai/", "detailPath": "directory/openart/"},
  {"id": "phind", "name": "Phind", "category": "AI Assistants", "description": "Phind (AI assistants) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/phind.webp", "features": ["Verified Phind access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["phind", "phind", "phind pakistan", "phind price pkr"], "officialUrl": "https://www.phind.com/", "detailPath": "directory/phind/"},
  {"id": "photoroom", "name": "Photoroom", "category": "Design", "description": "Photoroom turns your product photos into listing images and videos that help you sell, from product page videos to video ads.", "price": 1050, "oldPrice": 1350, "usdPrice": "3.78", "oldUsdPrice": "4.86", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/photoroom.webp", "features": ["Verified Photoroom access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["photoroom", "photoroom", "photoroom pakistan", "photoroom price pkr"], "officialUrl": "https://www.photoroom.com/", "detailPath": "directory/photoroom/"},
  {"id": "picsart", "name": "Picsart", "category": "Design", "description": "Picsart (AI image) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 1350, "oldPrice": 1650, "usdPrice": "4.86", "oldUsdPrice": "5.94", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/picsart.webp", "features": ["Verified Picsart access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["picsart", "picsart", "picsart pakistan", "picsart price pkr"], "officialUrl": "https://picsart.com/", "detailPath": "directory/picsart/"},
  {"id": "pika", "name": "Pika", "category": "AI Video", "description": "Create AI video, images and audio with Pika. Use Seedance 2.5, Kling 4.0, Veo 3.1, Wan 3.0 and more models in one creative platform.", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/pika.webp", "features": ["Verified Pika access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["pika", "pika", "pika pakistan", "pika price pkr"], "officialUrl": "https://pika.art/", "detailPath": "directory/pika/"},
  {"id": "pixverse", "name": "PixVerse", "category": "AI Video", "description": "Proprietary AI research in video generation and production, extended into real-time worlds and interactive entertainment.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/pixverse.webp", "features": ["Verified PixVerse access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["pixverse", "pixverse", "pixverse pakistan", "pixverse price pkr"], "officialUrl": "https://pixverse.ai/", "detailPath": "directory/pixverse/"},
  {"id": "playht", "name": "PlayHT", "category": "AI Voice", "description": "PlayHT (AI voice, audio) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/playht.webp", "features": ["Verified PlayHT access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["playht", "playht", "playht pakistan", "playht price pkr"], "officialUrl": "https://play.ht/", "detailPath": "directory/playht/"},
  {"id": "podcastle", "name": "Podcastle", "category": "AI Voice", "description": "Chat-based AI creative suite for video content production. From raw footage and AI-generated scenes to finished videos in one AI workflow -...", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/podcastle.webp", "features": ["Verified Podcastle access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["podcastle", "podcastle", "podcastle pakistan", "podcastle price pkr"], "officialUrl": "https://podcastle.ai/", "detailPath": "directory/podcastle/"},
  {"id": "poe", "name": "Poe", "category": "AI Assistants", "description": "Poe (AI assistants) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/poe.webp", "features": ["Verified Poe access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["poe", "poe", "poe pakistan", "poe price pkr"], "officialUrl": "https://poe.com/", "detailPath": "directory/poe/"},
  {"id": "postman", "name": "Postman", "category": "VPN & Security", "description": "Go faster from development to production with higher accuracy and fewer tokens.", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/postman.webp", "features": ["Verified Postman access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["postman", "postman", "postman pakistan", "postman price pkr"], "officialUrl": "https://www.postman.com/", "detailPath": "directory/postman/"},
  {"id": "proton-vpn", "name": "Proton VPN", "category": "VPN & Security", "description": "Proton VPN (Professional software, security) platform for professional workflows, automation, and productivity—available with flat PKR...", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/proton-vpn.svg", "features": ["Verified Proton VPN access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["proton-vpn", "proton vpn", "proton vpn pakistan", "proton vpn price pkr"], "officialUrl": "https://protonvpn.com/", "detailPath": "directory/proton-vpn/"},
  {"id": "prowritingaid", "name": "ProWritingAid", "category": "Writing & SEO", "description": "ProWritingAid (Writing, education) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 2500, "oldPrice": 3000, "usdPrice": "8.99", "oldUsdPrice": "10.79", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/prowritingaid.webp", "features": ["Verified ProWritingAid access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["prowritingaid", "prowritingaid", "prowritingaid pakistan", "prowritingaid price pkr"], "officialUrl": "https://prowritingaid.com/", "detailPath": "directory/prowritingaid/"},
  {"id": "quantower", "name": "Quantower", "category": "Business", "description": "Meet the Quantower — a multi-asset & multi-connect trading platform for any trader and free to start Download", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/quantower.webp", "features": ["Verified Quantower access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["quantower", "quantower", "quantower pakistan", "quantower price pkr"], "officialUrl": "https://www.quantower.com/", "detailPath": "directory/quantower/"},
  {"id": "reclaim-ai", "name": "Reclaim AI", "category": "Productivity", "description": "Reclaim is an AI-powered app that creates 40% more time for teams — auto-schedule tasks, habits, meeting & breaks – free on Google Calendar &...", "price": 1350, "oldPrice": 1650, "usdPrice": "4.86", "oldUsdPrice": "5.94", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/reclaim-ai.webp", "features": ["Verified Reclaim AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["reclaim-ai", "reclaim ai", "reclaim ai pakistan", "reclaim ai price pkr"], "officialUrl": "https://reclaim.ai/", "detailPath": "directory/reclaim-ai/"},
  {"id": "recraft", "name": "Recraft", "category": "Design", "description": "Recraft is a top-ranked text-to-image model and design platform for photorealism, vector generation, custom styles, mockups, and more", "price": 2500, "oldPrice": 3000, "usdPrice": "8.99", "oldUsdPrice": "10.79", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/recraft.webp", "features": ["Verified Recraft access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["recraft", "recraft", "recraft pakistan", "recraft price pkr"], "officialUrl": "https://www.recraft.ai/", "detailPath": "directory/recraft/"},
  {"id": "removebg", "name": "Remove.bg", "category": "Design", "description": "Remove.bg (AI image) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Design", "Pakistan", "PKR"], "logo": "assets/product-logos/removebg.webp", "features": ["Verified Remove.bg access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["removebg", "remove.bg", "remove.bg pakistan", "remove.bg price pkr"], "officialUrl": "https://www.remove.bg/", "detailPath": "directory/removebg/"},
  {"id": "render", "name": "Render", "category": "Development", "description": "Deploy and scale any app or agent from your first user to your billionth. Build faster on intuitive cloud infrastructure for the modern web.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Development", "Pakistan", "PKR"], "logo": "assets/product-logos/render.svg", "features": ["Verified Render access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["render", "render", "render pakistan", "render price pkr"], "officialUrl": "https://render.com/", "detailPath": "directory/render/"},
  {"id": "researchrabbit", "name": "ResearchRabbit", "category": "Writing & SEO", "description": "Save hours on your literature review. Use ResearchRabbit to find related papers, build citation maps, and track research trends — powered by AI.", "price": 1050, "oldPrice": 1350, "usdPrice": "3.78", "oldUsdPrice": "4.86", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/researchrabbit.webp", "features": ["Verified ResearchRabbit access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["researchrabbit", "researchrabbit", "researchrabbit pakistan", "researchrabbit price pkr"], "officialUrl": "https://www.researchrabbit.ai/", "detailPath": "directory/researchrabbit/"},
  {"id": "resemble-ai", "name": "Resemble AI", "category": "AI Voice", "description": "Resemble AI powers real-time deepfake detection for enterprise. Verify media and satisfy AI content compliance standards. On-prem or cloud,...", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/resemble-ai.webp", "features": ["Verified Resemble AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["resemble-ai", "resemble ai", "resemble ai pakistan", "resemble ai price pkr"], "officialUrl": "https://www.resemble.ai/", "detailPath": "directory/resemble-ai/"},
  {"id": "rvc", "name": "RVC", "category": "AI Voice", "description": "Easily train a good VC model with voice data <= 10 mins! - RVC-Project/Retrieval-based-Voice-Conversion-WebUI", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/rvc.webp", "features": ["Verified RVC access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["rvc", "rvc", "rvc pakistan", "rvc price pkr"], "officialUrl": "https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI", "detailPath": "directory/rvc/"},
  {"id": "rytr", "name": "Rytr", "category": "Writing & SEO", "description": "Rytr is an AI relationship manager for professionals. It brings client context from Gmail, Slack, calendars, and meeting notes into one...", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/rytr.webp", "features": ["Verified Rytr access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["rytr", "rytr", "rytr pakistan", "rytr price pkr"], "officialUrl": "https://rytr.me/", "detailPath": "directory/rytr/"},
  {"id": "salesforce", "name": "Salesforce", "category": "Writing & SEO", "description": "Salesforce is the #1 AI CRM, helping companies connect with customers in a whole new way — uniting the data, apps, and agents that run the...", "price": 4700, "oldPrice": 5200, "usdPrice": "16.91", "oldUsdPrice": "18.71", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/salesforce.webp", "features": ["Verified Salesforce access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["salesforce", "salesforce", "salesforce pakistan", "salesforce price pkr"], "officialUrl": "https://www.salesforce.com/", "detailPath": "directory/salesforce/"},
  {"id": "scholarcy", "name": "Scholarcy", "category": "Writing & SEO", "description": "Summarize anything, understand complex research, and organise your knowledge with Scholarcy.", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/scholarcy.webp", "features": ["Verified Scholarcy access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["scholarcy", "scholarcy", "scholarcy pakistan", "scholarcy price pkr"], "officialUrl": "https://www.scholarcy.com/", "detailPath": "directory/scholarcy/"},
  {"id": "scispace", "name": "SciSpace", "category": "Writing & SEO", "description": "SciSpace (Writing, education) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/scispace.webp", "features": ["Verified SciSpace access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["scispace", "scispace", "scispace pakistan", "scispace price pkr"], "officialUrl": "https://scispace.com/", "detailPath": "directory/scispace/"},
  {"id": "scite", "name": "Scite", "category": "Writing & SEO", "description": "Scite searches 300M+ scholarly articles to give you citation-backed answers and show you how every claim is supported or disputed.", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/scite.webp", "features": ["Verified Scite access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["scite", "scite", "scite pakistan", "scite price pkr"], "officialUrl": "https://scite.ai/", "detailPath": "directory/scite/"},
  {"id": "screaming-frog-seo-spider", "name": "Screaming Frog SEO Spider", "category": "Writing & SEO", "description": "Screaming Frog SEO Spider (SEO, marketing) platform for professional workflows, automation, and productivity—available with flat PKR pricing...", "price": 4450, "oldPrice": 4950, "usdPrice": "16.01", "oldUsdPrice": "17.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/screaming-frog-seo-spider.webp", "features": ["Verified Screaming Frog SEO Spider access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["screaming-frog-seo-spider", "screaming frog seo spider", "screaming frog seo spider pakistan", "screaming frog seo spider price pkr"], "officialUrl": "https://www.screamingfrog.co.uk/seo-spider/", "detailPath": "directory/screaming-frog-seo-spider/"},
  {"id": "se-ranking", "name": "SE Ranking", "category": "Writing & SEO", "description": "SE Ranking (SEO, marketing) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 6350, "oldPrice": 6850, "usdPrice": "22.84", "oldUsdPrice": "24.64", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/se-ranking.webp", "features": ["Verified SE Ranking access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["se-ranking", "se ranking", "se ranking pakistan", "se ranking price pkr"], "officialUrl": "https://seranking.com/", "detailPath": "directory/se-ranking/"},
  {"id": "similarweb", "name": "Similarweb", "category": "Writing & SEO", "description": "Similarweb is an AI-powered digital data company providing real-time market intelligence, competitive insights, and consumer trends to...", "price": 9100, "oldPrice": 9600, "usdPrice": "32.73", "oldUsdPrice": "34.53", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/similarweb.webp", "features": ["Verified Similarweb access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["similarweb", "similarweb", "similarweb pakistan", "similarweb price pkr"], "officialUrl": "https://www.similarweb.com/", "detailPath": "directory/similarweb/"},
  {"id": "sketchup", "name": "SketchUp", "category": "VPN & Security", "description": "SketchUp (Professional software, security) platform for professional workflows, automation, and productivity—available with flat PKR pricing...", "price": 4150, "oldPrice": 4650, "usdPrice": "14.93", "oldUsdPrice": "16.73", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["VPN", "Pakistan", "PKR"], "logo": "assets/product-logos/sketchup.svg", "features": ["Verified SketchUp access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["sketchup", "sketchup", "sketchup pakistan", "sketchup price pkr"], "officialUrl": "https://www.sketchup.com/", "detailPath": "directory/sketchup/"},
  {"id": "slack", "name": "Slack", "category": "Productivity", "description": "Boost productivity and save time with Slack‌ — ‌the AI work platform for managing projects, automating workflows, and connecting teams...", "price": 1050, "oldPrice": 1350, "usdPrice": "3.78", "oldUsdPrice": "4.86", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/slack.webp", "features": ["Verified Slack access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["slack", "slack", "slack pakistan", "slack price pkr"], "officialUrl": "https://slack.com/", "detailPath": "directory/slack/"},
  {"id": "sora", "name": "Sora", "category": "AI Video", "description": "Sora (AI video generation) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 4150, "oldPrice": 4650, "usdPrice": "14.93", "oldUsdPrice": "16.73", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/sora.webp", "features": ["Verified Sora access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["sora", "sora", "sora pakistan", "sora price pkr"], "officialUrl": "https://sora.com/", "detailPath": "directory/sora/"},
  {"id": "soundraw", "name": "Soundraw", "category": "AI Voice", "description": "AI music generator that lets you create royalty free beats in seconds. Customize every instrument, download stems, monetize your music—try...", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/soundraw.webp", "features": ["Verified Soundraw access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["soundraw", "soundraw", "soundraw pakistan", "soundraw price pkr"], "officialUrl": "https://soundraw.io/", "detailPath": "directory/soundraw/"},
  {"id": "sourcegraph-cody", "name": "Sourcegraph Cody", "category": "Development", "description": "Learn how to use, integrate, and administer Sourcegraph.", "price": 3350, "oldPrice": 3850, "usdPrice": "12.05", "oldUsdPrice": "13.85", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Development", "Pakistan", "PKR"], "logo": "assets/product-logos/sourcegraph-cody.webp", "features": ["Verified Sourcegraph Cody access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["sourcegraph-cody", "sourcegraph cody", "sourcegraph cody pakistan", "sourcegraph cody price pkr"], "officialUrl": "https://sourcegraph.com/cody", "detailPath": "directory/sourcegraph-cody/"},
  {"id": "speechify", "name": "Speechify", "category": "AI Voice", "description": "Speechify reads anything aloud to you. Listen to books, PDFs, or web pages anytime with natural voices. Try Speechify free.", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/speechify.webp", "features": ["Verified Speechify access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["speechify", "speechify", "speechify pakistan", "speechify price pkr"], "officialUrl": "https://speechify.com/", "detailPath": "directory/speechify/"},
  {"id": "spyfu", "name": "SpyFu", "category": "Writing & SEO", "description": "Search for a competitor. See their PPC and SEO secrets, download their best keywords, get the backlinks that drive their rankings, and laugh...", "price": 6350, "oldPrice": 6850, "usdPrice": "22.84", "oldUsdPrice": "24.64", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/spyfu.webp", "features": ["Verified SpyFu access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["spyfu", "spyfu", "spyfu pakistan", "spyfu price pkr"], "officialUrl": "https://www.spyfu.com/", "detailPath": "directory/spyfu/"},
  {"id": "stackblitz", "name": "StackBlitz", "category": "Development", "description": "StackBlitz is the collaborative browser-based IDE for web developers. StackBlitz eliminates time-consuming local configuration and lets...", "price": 3900, "oldPrice": 4400, "usdPrice": "14.03", "oldUsdPrice": "15.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Development", "Pakistan", "PKR"], "logo": "assets/product-logos/stackblitz.webp", "features": ["Verified StackBlitz access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["stackblitz", "stackblitz", "stackblitz pakistan", "stackblitz price pkr"], "officialUrl": "https://stackblitz.com/", "detailPath": "directory/stackblitz/"},
  {"id": "stockcharts", "name": "StockCharts", "category": "Business", "description": "Trusted by millions of investors around the world, StockCharts offers advanced charting, screening and financial analysis tools to help you...", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/stockcharts.webp", "features": ["Verified StockCharts access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["stockcharts", "stockcharts", "stockcharts pakistan", "stockcharts price pkr"], "officialUrl": "https://stockcharts.com/", "detailPath": "directory/stockcharts/"},
  {"id": "surfer-seo", "name": "Surfer SEO", "category": "Writing & SEO", "description": "Surfer SEO (SEO, marketing) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 7700, "oldPrice": 8200, "usdPrice": "27.70", "oldUsdPrice": "29.50", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/surfer-seo.webp", "features": ["Verified Surfer SEO access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["surfer-seo", "surfer seo", "surfer seo pakistan", "surfer seo price pkr"], "officialUrl": "https://surferseo.com/", "detailPath": "directory/surfer-seo/"},
  {"id": "synthesia", "name": "Synthesia", "category": "AI Video", "description": "Official Synthesia site. The AI video platform trusted by 90%+ of the Fortune 100 to communicate, train, and upskill teams in 140+ languages.", "price": 5550, "oldPrice": 6050, "usdPrice": "19.96", "oldUsdPrice": "21.76", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/synthesia.webp", "features": ["Verified Synthesia access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["synthesia", "synthesia", "synthesia pakistan", "synthesia price pkr"], "officialUrl": "https://www.synthesia.io/", "detailPath": "directory/synthesia/"},
  {"id": "tabnine", "name": "Tabnine", "category": "Development", "description": "Ship AI-generated code with confidence. The Tricentis Agentic Quality Engineering Platform unifies specialized AI agents under one governed...", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Development", "Pakistan", "PKR"], "logo": "assets/product-logos/tabnine.webp", "features": ["Verified Tabnine access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["tabnine", "tabnine", "tabnine pakistan", "tabnine price pkr"], "officialUrl": "https://www.tabnine.com/", "detailPath": "directory/tabnine/"},
  {"id": "tome", "name": "Tome", "category": "Productivity", "description": "Tome (Productivity, office) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/tome.webp", "features": ["Verified Tome access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["tome", "tome", "tome pakistan", "tome price pkr"], "officialUrl": "https://tome.app/", "detailPath": "directory/tome/"},
  {"id": "trade-ideas", "name": "Trade Ideas", "category": "Business", "description": "Real-time AI stock scanner and Holly AI signals. Catch stocks as volume and momentum start to pick up. Free account, just an email.", "price": 10450, "oldPrice": 10950, "usdPrice": "37.59", "oldUsdPrice": "39.39", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/trade-ideas.webp", "features": ["Verified Trade Ideas access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["trade-ideas", "trade ideas", "trade ideas pakistan", "trade ideas price pkr"], "officialUrl": "https://www.trade-ideas.com/", "detailPath": "directory/trade-ideas/"},
  {"id": "trading-economics", "name": "Trading Economics", "category": "Business", "description": "View more than 20 million economic indicators for 196 countries. Get free indicators, Historical Data, Charts, News and Forecasts for 196...", "price": 4700, "oldPrice": 5200, "usdPrice": "16.91", "oldUsdPrice": "18.71", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/trading-economics.svg", "features": ["Verified Trading Economics access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["trading-economics", "trading economics", "trading economics pakistan", "trading economics price pkr"], "officialUrl": "https://tradingeconomics.com/", "detailPath": "directory/trading-economics/"},
  {"id": "trello", "name": "Trello", "category": "Productivity", "description": "Make the impossible, possible with Trello. The ultimate tool to boost your productivity. Escape the clutter and chaos—stay efficient with...", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/trello.webp", "features": ["Verified Trello access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["trello", "trello", "trello pakistan", "trello price pkr"], "officialUrl": "https://trello.com/", "detailPath": "directory/trello/"},
  {"id": "trendspider", "name": "TrendSpider", "category": "Business", "description": "TrendSpider (Trading, finance) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 7700, "oldPrice": 8200, "usdPrice": "27.70", "oldUsdPrice": "29.50", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Business", "Pakistan", "PKR"], "logo": "assets/product-logos/trendspider.webp", "features": ["Verified TrendSpider access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["trendspider", "trendspider", "trendspider pakistan", "trendspider price pkr"], "officialUrl": "https://trendspider.com/", "detailPath": "directory/trendspider/"},
  {"id": "tubebuddy", "name": "TubeBuddy", "category": "Writing & SEO", "description": "Boost your YouTube growth with TubeBuddy – powerful SEO, keyword, and thumbnail tools used by millions of creators. Start growing today.", "price": 1900, "oldPrice": 2200, "usdPrice": "6.83", "oldUsdPrice": "7.91", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/tubebuddy.webp", "features": ["Verified TubeBuddy access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["tubebuddy", "tubebuddy", "tubebuddy pakistan", "tubebuddy price pkr"], "officialUrl": "https://www.tubebuddy.com/", "detailPath": "directory/tubebuddy/"},
  {"id": "ubersuggest", "name": "Ubersuggest", "category": "Writing & SEO", "description": "Ubersuggest is a FREE SEO tool that enables you to do keyword research, analyze competitors, do site audits and more! Level up your marketing...", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "Lifetime", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/ubersuggest.webp", "features": ["Verified Ubersuggest access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["ubersuggest", "ubersuggest", "ubersuggest pakistan", "ubersuggest price pkr"], "officialUrl": "https://neilpatel.com/ubersuggest/", "detailPath": "directory/ubersuggest/"},
  {"id": "udio", "name": "Udio", "category": "AI Voice", "description": "Discover, create, and share music with the world. Use the latest technology to create AI music in seconds.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/udio.webp", "features": ["Verified Udio access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["udio", "udio", "udio pakistan", "udio price pkr"], "officialUrl": "https://www.udio.com/", "detailPath": "directory/udio/"},
  {"id": "veedio", "name": "VEED.io", "category": "AI Video", "description": "Generate and edit in one workflow. Create talking heads, edit with AI, dub videos, and add subtitles — all in VEED. Built for marketers and...", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/veedio.webp", "features": ["Verified VEED.io access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["veedio", "veed.io", "veed.io pakistan", "veed.io price pkr"], "officialUrl": "https://www.veed.io/", "detailPath": "directory/veedio/"},
  {"id": "vercel", "name": "Vercel", "category": "Development", "description": "The autonomous stack for every app and agent.", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Development", "Pakistan", "PKR"], "logo": "assets/product-logos/vercel.webp", "features": ["Verified Vercel access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["vercel", "vercel", "vercel pakistan", "vercel price pkr"], "officialUrl": "https://vercel.com/", "detailPath": "directory/vercel/"},
  {"id": "vidiq", "name": "vidIQ", "category": "Writing & SEO", "description": "Unlock faster YouTube growth with vidIQ. AI keyword research, video SEO, thumbnails, and daily content ideas trusted by millions of creators....", "price": 2800, "oldPrice": 3300, "usdPrice": "10.07", "oldUsdPrice": "11.87", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/vidiq.webp", "features": ["Verified vidIQ access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["vidiq", "vidiq", "vidiq pakistan", "vidiq price pkr"], "officialUrl": "https://vidiq.com/", "detailPath": "directory/vidiq/"},
  {"id": "vidu-ai", "name": "Vidu AI", "category": "AI Video", "description": "Create videos with Vidu, an AI video generator for text prompts, images, and references with fast workflows for social content, ads, and...", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/vidu-ai.webp", "features": ["Verified Vidu AI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["vidu-ai", "vidu ai", "vidu ai pakistan", "vidu ai price pkr"], "officialUrl": "https://www.vidu.studio/", "detailPath": "directory/vidu-ai/"},
  {"id": "voicemod", "name": "Voicemod", "category": "AI Voice", "description": "Voicemod (AI voice, audio) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 1350, "oldPrice": 1650, "usdPrice": "4.86", "oldUsdPrice": "5.94", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/voicemod.webp", "features": ["Verified Voicemod access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["voicemod", "voicemod", "voicemod pakistan", "voicemod price pkr"], "officialUrl": "https://www.voicemod.net/", "detailPath": "directory/voicemod/"},
  {"id": "wellsaid-labs", "name": "WellSaid Labs", "category": "AI Voice", "description": "Professional voiceover from licensed voice actors, produced in Claude, your team’s tools, or WellSaid Studio. Talk to our team to start.", "price": 5800, "oldPrice": 6300, "usdPrice": "20.86", "oldUsdPrice": "22.66", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/wellsaid-labs.webp", "features": ["Verified WellSaid Labs access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["wellsaid-labs", "wellsaid labs", "wellsaid labs pakistan", "wellsaid labs price pkr"], "officialUrl": "https://www.wellsaid.io/", "detailPath": "directory/wellsaid-labs/"},
  {"id": "wordai", "name": "WordAI", "category": "Writing & SEO", "description": "WordAI (Writing, education) platform for professional workflows, automation, and productivity—available with flat PKR pricing in Pakistan.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/wordai.webp", "features": ["Verified WordAI access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["wordai", "wordai", "wordai pakistan", "wordai price pkr"], "officialUrl": "https://wordai.com/", "detailPath": "directory/wordai/"},
  {"id": "wordtune", "name": "Wordtune", "category": "Writing & SEO", "description": "Perfect your English with a free AI writer that can paraphrase, rewrite, correct your grammar and more.", "price": 1600, "oldPrice": 1900, "usdPrice": "5.76", "oldUsdPrice": "6.83", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/wordtune.webp", "features": ["Verified Wordtune access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["wordtune", "wordtune", "wordtune pakistan", "wordtune price pkr"], "officialUrl": "https://www.wordtune.com/", "detailPath": "directory/wordtune/"},
  {"id": "writesonic", "name": "Writesonic", "category": "Writing & SEO", "description": "The AI search visibility platform for GEO and AEO. Track mentions, rank, and sentiment across AI, then close the gaps. Trusted by Amazon and...", "price": 3050, "oldPrice": 3550, "usdPrice": "10.97", "oldUsdPrice": "12.77", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Writing", "Pakistan", "PKR"], "logo": "assets/product-logos/writesonic.webp", "features": ["Verified Writesonic access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["writesonic", "writesonic", "writesonic pakistan", "writesonic price pkr"], "officialUrl": "https://writesonic.com/", "detailPath": "directory/writesonic/"},
  {"id": "youcom", "name": "You.com", "category": "AI Assistants", "description": "The core AI infrastructure you need to maximize accuracy while reducing latency and costs.", "price": 2150, "oldPrice": 2450, "usdPrice": "7.73", "oldUsdPrice": "8.81", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["AI", "Pakistan", "PKR"], "logo": "assets/product-logos/youcom.webp", "features": ["Verified You.com access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["youcom", "you.com", "you.com pakistan", "you.com price pkr"], "officialUrl": "https://you.com/", "detailPath": "directory/youcom/"},
  {"id": "zapier", "name": "Zapier", "category": "Productivity", "description": "Build and scale AI workflows and agents across 10,000+ apps with Zapier—the most connected AI orchestration platform. Trusted by 3 million+...", "price": 3600, "oldPrice": 4100, "usdPrice": "12.95", "oldUsdPrice": "14.75", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/zapier.webp", "features": ["Verified Zapier access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["zapier", "zapier", "zapier pakistan", "zapier price pkr"], "officialUrl": "https://zapier.com/", "detailPath": "directory/zapier/"},
  {"id": "zoom-workplace", "name": "Zoom Workplace", "category": "Productivity", "description": "Modernize workflows with Zoom's trusted collaboration tools: including video meetings, Zoom Chat, VoIP phone, webinars, whiteboard, contact...", "price": 2450, "oldPrice": 2750, "usdPrice": "8.81", "oldUsdPrice": "9.89", "duration": "1 Month", "access": "Private", "delivery": "After payment confirmation", "warranty": "7 Days", "rating": 4.8, "badge": "Verified PKR", "bestFor": ["Productivity", "Pakistan", "PKR"], "logo": "assets/product-logos/zoom-workplace.webp", "features": ["Verified Zoom Workplace access", "Flat PKR pricing (0% auto-debit)", "EasyPaisa, JazzCash, SadaPay & IBFT", "7-day replacement warranty"], "intent": ["zoom-workplace", "zoom workplace", "zoom workplace pakistan", "zoom workplace price pkr"], "officialUrl": "https://www.zoom.com/", "detailPath": "directory/zoom-workplace/"}
];

const categoryData = [
  ['AI Assistants','AI','7 tools'],
  ['AI Video','▶','5 tools'],
  ['Design','✦','6 tools'],
  ['Development','</>','5 tools'],
  ['Writing & SEO','✍','4 tools'],
  ['Productivity','P','3 tools'],
  ['AI Voice','∿','2 tools'],
  ['VPN & Security','S','2 tools'],
  ['Entertainment','E','3 tools'],
  ['Business','B','2 tools'],
  ['Software','W','1 tool']
];

const officialLogos = {
  chatgpt: 'assets/product-logos/chatgpt.png',
  gemini: 'assets/product-logos/gemini.png',
  veo: 'assets/product-logos/veo.png',
  leonardo: 'assets/product-logos/leonardo.png',
  elevenlabs: 'assets/product-logos/elevenlabs.webp',
  canva: 'assets/product-logos/canva.png',
  figma: 'assets/product-logos/figma.png',
  capcut: 'assets/product-logos/capcut.png',
  adobe: 'assets/product-logos/adobe.png',
  lovable: 'assets/product-logos/lovable.png',
  gamma: 'assets/product-logos/gamma.png',
  replit: 'assets/product-logos/replit.png',
  n8n: 'assets/product-logos/n8n.png',
  notion: 'assets/product-logos/notion.png',
  nordvpn: 'assets/product-logos/nordvpn.png',
  surfshark: 'assets/product-logos/surfshark.png',
  youtube: 'assets/product-logos/youtube.png',
  netflix: 'assets/product-logos/netflix.png',
  linkedin: 'assets/product-logos/linkedin.png',
  windows: 'assets/product-logos/windows.svg',
  claude: 'assets/product-logos/claude.svg',
  midjourney: 'assets/product-logos/midjourney.png',
  cursor: 'assets/product-logos/cursor.png',
  perplexity: 'assets/product-logos/perplexity.png',
  deepseek: 'assets/product-logos/deepseek.webp',
  grok: 'assets/product-logos/grok.png',
  runway: 'assets/product-logos/runway.png',
  heygen: 'assets/product-logos/heygen.png',
  grammarly: 'assets/product-logos/grammarly.png',
  quillbot: 'assets/product-logos/quillbot.png',
  semrush: 'assets/product-logos/semrush.svg',
  allinone: 'assets/product-logos/chatgpt.png',
  tradingview: 'assets/product-logos/tradingview.svg',
  kling: 'assets/product-logos/kling.png',
  freepik: 'assets/product-logos/freepik.svg',
  spotify: 'assets/product-logos/spotify.png',
  copilot: 'assets/product-logos/copilot.svg',
  suno: 'assets/product-logos/suno.png',
  turnitin: 'assets/product-logos/turnitin.webp',
  office365: 'assets/product-logos/office365.webp'
};

products.forEach(p => {
  if (officialLogos[p.id]) {
    p.logo = officialLogos[p.id];
  }
});

const safeCatalogText = value => String(value || '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);

try {
  const managedCatalog = JSON.parse(localStorage.getItem('atg-admin-products') || '[]');
  if (Array.isArray(managedCatalog)) {
    managedCatalog.forEach(saved => {
      const existing = products.find(product => product.id === saved.id);
      if (existing) {
        if (saved.name) existing.name = safeCatalogText(saved.name);
        if (saved.category) existing.category = safeCatalogText(saved.category);
        if (Number(saved.price) > 0) existing.price = Number(saved.price);
        if (saved.description) existing.description = safeCatalogText(saved.description);
        if (saved.logo && /^(https:\/\/|assets\/)/.test(saved.logo)) existing.logo = saved.logo;
      } else if (saved.id && saved.name && saved.category && Number(saved.price) > 0) {
        products.push({
          id: saved.id,
          name: safeCatalogText(saved.name),
          category: safeCatalogText(saved.category),
          description: saved.description ? safeCatalogText(saved.description) : 'A newly added subscription. Contact our team for complete plan details.',
          price: Number(saved.price),
          oldPrice: Math.ceil(Number(saved.price) * 1.2),
          duration: '1 Month',
          access: 'Private',
          delivery:'After payment confirmation',
          warranty: '7 Days',
          rating: 4.5,
          badge: 'New',
          bestFor: [safeCatalogText(saved.category)],
          logo: saved.logo && /^(https:\/\/|assets\/)/.test(saved.logo) ? saved.logo : 'assets/brand-logo-light.webp',
          features: ['Plan details confirmed before payment', 'Direct WhatsApp activation'],
          intent: [String(saved.category).toLowerCase(), String(saved.name).toLowerCase()]
        });
      }
    });
  }
} catch {
  localStorage.removeItem('atg-admin-products');
}

function loadStoredCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('atg-cart') || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.map(item => {
      if (typeof item === 'string') return { id: item, qty: 1 };
      if (item && item.id) return { id: item.id, qty: Math.max(1, parseInt(item.qty, 10) || 1) };
      return null;
    }).filter(item => item && products.some(p => p.id === item.id && p.commercialStatus !== 'DIRECTORY_ONLY' && !p.isExternal));
  } catch {
    localStorage.removeItem('atg-cart');
    return [];
  }
}

function isItemInCart(id) {
  return state.cart.some(item => (typeof item === 'string' ? item === id : item.id === id));
}

function getCartItems() {
  return state.cart.map(item => {
    const id = typeof item === 'string' ? item : item.id;
    const qty = (typeof item === 'object' && item.qty) ? Math.max(1, parseInt(item.qty, 10) || 1) : 1;
    const product = products.find(p => p.id === id && p.commercialStatus !== 'DIRECTORY_ONLY' && !p.isExternal);
    return product ? { p: product, qty } : null;
  }).filter(Boolean);
}

function loadStoredFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem('atg-favorites') || '[]');
    return Array.isArray(saved) ? saved.filter(id => products.some(p => p.id === id)) : [];
  } catch {
    localStorage.removeItem('atg-favorites');
    return [];
  }
}

let state = {
  currency: localStorage.getItem('atg-currency') || 'PKR',
  category: 'All',
  query: '',
  limit: products.length,
  showAllCatalog: false,
  cart: loadStoredCart(),
  favorites: loadStoredFavorites(),
  compare: [],
  finder: { intent: '', minBudget: 0, maxBudget: Infinity }
};
let productsRendered = false;

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = (n, usd) => {
  if (n === null || n === undefined) return 'N/A';
  if (state.currency === 'USD') {
    return usd !== undefined ? '$' + usd + ' USD (Ref)' : 'Quote on Inquiry';
  }
  return 'Rs. ' + n.toLocaleString('en-PK');
};
const discount = p => Math.round((1 - p.price / p.oldPrice) * 100);
const svg = id => `<svg><use href="#${id}"></use></svg>`;
const escapeHTML = value => String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);

window.dataLayer = window.dataLayer || [];
function trackEvent(event, details = {}) {
  window.dataLayer.push({ event, ...details });
}

function clearSearchField() {
  const input = $('#heroSearch');
  if (input) input.value = '';
}

/* --------------------------------------------------------------------------
   RENDERING FUNCTIONS
   -------------------------------------------------------------------------- */
function renderCategories() {
  const container = $('#categoryGrid');
  if (!container) return;
  container.innerHTML = categoryData.map((c, index) => {
    const count = products.filter(product => product.category === c[0]).length;
    return `
    <a href="#products" class="category-card" data-category="${c[0]}">
      <span class="category-visual" style="--category-x:${(index % 5) * 25}%;--category-y:${index < 5 ? 0 : 100}%">
        <span class="category-count">${count} ${count === 1 ? 'tool' : 'tools'}</span>
      </span>
      <span class="category-content">
        <span>
          <small>Explore Collection</small>
          <b>${c[0]}</b>
        </span>
        <i aria-hidden="true">${svg('i-arrow')}</i>
      </span>
    </a>`;
  }).join('');
}

function renderFilters() {
  const cats = ['All', 'Favorites', 'AI Assistants', 'AI Video', 'Design', 'Development', 'Writing & SEO', 'Productivity', 'VPN & Security', 'Entertainment'];
  const row = $('#filterRow');
  if (!row) return;
  row.innerHTML = cats.map(c => {
    const label = c === 'Favorites' ? `★ Favorites${state.favorites.length ? ` (${state.favorites.length})` : ''}` : c;
    return `<button class="filter-chip ${state.category === c ? 'active' : ''}" data-filter="${c}" aria-pressed="${state.category === c}">${label}</button>`;
  }).join('');
}

function filteredProducts() {
  let out;
  if (state.category === 'Favorites') {
    out = products.filter(p => state.favorites.includes(p.id));
  } else {
    out = products.filter(p => state.category === 'All' || p.category === state.category);
  }
  const q = state.query.toLowerCase().trim();
  if (q === 'under 1000') {
    out = out.filter(p => p.price < 1000);
  } else if (q) {
    out = out.filter(p => [p.name, p.category, p.description, ...p.bestFor, ...p.intent].join(' ').toLowerCase().includes(q));
  }
  const sort = $('#sortSelect') ? $('#sortSelect').value : 'featured';
  if (sort === 'price-low') out.sort((a, b) => a.price - b.price);
  if (sort === 'rating') out.sort((a, b) => b.rating - a.rating);
  if (sort === 'discount') out.sort((a, b) => discount(b) - discount(a));
  return out;
}

const STATIC_TOOL_PAGES = new Set([
  'adobe', 'canva', 'capcut', 'chatgpt', 'elevenlabs', 'figma', 'gamma', 'gemini',
  'leonardo', 'linkedin', 'lovable', 'n8n', 'netflix', 'nordvpn', 'notion',
  'replit', 'surfshark', 'veo', 'windows', 'youtube',
  'claude', 'midjourney', 'cursor', 'perplexity', 'deepseek', 'grok',
  'runway', 'heygen', 'grammarly', 'quillbot', 'semrush', 'allinone',
  'tradingview', 'kling', 'freepik', 'spotify', 'copilot', 'suno', 'turnitin', 'office365',
  'windsurf', 'v0', 'bolt-new', 'manus-ai', 'qwen', 'coursera-plus', 'udemy-personal',
  'opus-clip', 'invideo-ai', 'descript', 'make', 'firecrawl',
  'notebooklm', 'supabase', 'ahrefs', 'railway', 'davinci-resolve', 'skillshare', 'hailuo-ai', 'quizlet', 'genspark', 'chatprd', 'domo-ai', 'morphic', 'higgsfield'
]);

const DIRECTORY_TOOL_PAGES = new Set([
  "1password", "adobe-firefly", "adobe-illustrator", "adobe-photoshop", "adobe-podcast", "affinity-designer", "airtable", "aiva", "amazon-q-developer", "asana", "atas", "audacity", "autodesk-autocad", "autodesk-revit", "bardeen", "beautifulai", "blender", "bookmap", "buffer", "characterai", "clickup", "cloudflare", "codeium", "codesandbox", "coingecko", "coinmarketcap", "consensus", "continuedev", "copyai", "coreldraw", "cryptoquant", "d-id", "deepl", "docker", "dreamina", "dune-analytics", "dzine-ai", "elicit", "expressvpn", "finviz-elite", "firebase", "flux-ai", "github", "gitlab", "glassnode", "google-workspace", "helium-10", "hootsuite", "hubspot", "hugging-face", "ideogram", "ideogram-canvas", "investingcom", "jasper-ai", "jetbrains-ide-suite", "jungle-scout", "kimi-ai", "koyfin", "krea-ai", "krisp", "lalalai", "languagetool", "later", "lovo-ai", "luma-dream-machine", "magnific-ai", "mangools", "meta-ai", "metatrader-4", "metatrader-5", "metricool", "microsoft-copilot", "microsoft-designer", "minimax-ai", "miro", "mistral-le-chat", "moises-ai", "mondaycom", "motion", "motivewave", "moz-pro", "mubert", "murf-ai", "ninjatrader", "openart", "phind", "photoroom", "picsart", "pika", "pixverse", "playht", "podcastle", "poe", "postman", "proton-vpn", "prowritingaid", "quantower", "reclaim-ai", "recraft", "removebg", "render", "researchrabbit", "resemble-ai", "rvc", "rytr", "salesforce", "scholarcy", "scispace", "scite", "screaming-frog-seo-spider", "se-ranking", "similarweb", "sketchup", "slack", "sora", "soundraw", "sourcegraph-cody", "speechify", "spyfu", "stackblitz", "stockcharts", "surfer-seo", "synthesia", "tabnine", "tome", "trade-ideas", "trading-economics", "trello", "trendspider", "tubebuddy", "ubersuggest", "udio", "veedio", "vercel", "vidiq", "vidu-ai", "voicemod", "wellsaid-labs", "wordai", "wordtune", "writesonic", "youcom", "zapier", "zoom-workplace"
]);

const toolDetailPath = (p) => p.detailPath || `tools/${p.id}/`;


function card(p) {
  const inCart = isItemInCart(p.id);
  const isFav = state.favorites.includes(p.id);
  const isDir = p.commercialStatus === 'DIRECTORY_ONLY' || p.isExternal;
  const isUSD = state.currency === 'USD';

  const ratingBadge = isUSD ? 'USD Reference' : 'Verified PKR';
  let oldPriceDisplay = '';
  let mainPriceDisplay = '';

  if (isUSD) {
    mainPriceDisplay = p.usdPrice ? `$${p.usdPrice} USD` : 'Quote on Inquiry';
    if (p.oldUsdPrice) {
      oldPriceDisplay = `<small>$${p.oldUsdPrice} USD</small>`;
    }
  } else {
    mainPriceDisplay = `Rs. ${p.price.toLocaleString('en-PK')}`;
    if (p.oldPrice && p.oldPrice > p.price) {
      oldPriceDisplay = `<small>Rs. ${p.oldPrice.toLocaleString('en-PK')}</small>`;
    }
  }

  if (isDir) {
    const badgeText = escapeHTML(p.badge || 'Popular');
    const durationDisplay = escapeHTML(p.duration || '1 Month');
    const accessDisplay = escapeHTML(p.access ? (p.access.endsWith('Access') ? p.access : p.access + ' Access') : 'Private Access');
    const warrantyDisplay = escapeHTML(p.warranty ? p.warranty : '7 Days');
    const savingBadge = escapeHTML(p.pricingModel || 'Save 25%');

    return `
  <article class="product-card directory-card" data-id="${p.id}">
    <div class="product-media">
      <span class="product-badge">${badgeText}</span>
      <button class="favorite-toggle${isFav ? ' active' : ''}" data-favorite="${p.id}" aria-label="${isFav ? 'Remove ' + p.name + ' from favorites' : 'Add ' + p.name + ' to favorites'}" aria-pressed="${isFav}" title="${isFav ? 'Remove from favorites' : 'Add to favorites'}">
        <svg><use href="#i-star"></use></svg>
      </button>
      <img class="brand-logo" src="${p.logo}" width="128" height="128" loading="lazy" alt="Official ${p.name} logo" decoding="async" onerror="this.onerror=null;this.src='assets/logo-transparent.webp';">
    </div>
    <div class="product-body">
      <div class="product-meta">
        <span class="category-pill">${p.category}</span>
        <span class="rating">${ratingBadge}</span>
      </div>
      <h3 class="product-title"><a class="product-page-link" href="${toolDetailPath(p)}">${p.name}</a></h3>
      <p class="product-desc">${p.description}</p>
      <div class="tags">
        ${(p.bestFor || []).map(t => `<button type="button" class="tag-chip" data-tag="${safeCatalogText(t)}" title="Filter by ${safeCatalogText(t)}">${safeCatalogText(t)}</button>`).join('')}
      </div>
      <div class="product-specs">
        <span><i></i>${durationDisplay}</span>
        <span>${accessDisplay}</span>
        <span>${warrantyDisplay} Warranty</span>
      </div>
      <div class="product-price">
        <div class="price-block">
          ${oldPriceDisplay}
          <strong>${mainPriceDisplay}</strong>
        </div>
        <span class="saving">${savingBadge}</span>
      </div>
      <div class="product-delivery-note">Official Vendor Directory · Direct Access</div>
      <div class="card-actions directory-actions">
        <a class="buy-now-card explore-tool-btn" href="${toolDetailPath(p)}">Explore Free Tool ↗</a>
        <a class="detail-button" href="${toolDetailPath(p)}" aria-label="View details for ${escapeHTML(p.name)}">View details</a>
        <a class="official-link-btn" href="${p.officialUrl}" target="_blank" rel="noopener noreferrer" title="Visit ${p.name} official website" aria-label="Visit ${p.name} official website">
          ${svg('i-external')}
        </a>
      </div>
    </div>
    <span hidden style="display:none!important">Directory Reference</span>
  </article>`;
  }

  const savingBadgeHtml = (p.oldPrice && p.oldPrice > p.price) ? `<span class="saving">Save ${discount(p)}%</span>` : '';

  return `
  <article class="product-card" data-id="${p.id}">
    <div class="product-media">
      <span class="product-badge">${escapeHTML(p.badge || 'Popular')}</span>
      <button class="favorite-toggle${isFav ? ' active' : ''}" data-favorite="${p.id}" aria-label="${isFav ? 'Remove ' + p.name + ' from favorites' : 'Add ' + p.name + ' to favorites'}" aria-pressed="${isFav}" title="${isFav ? 'Remove from favorites' : 'Add to favorites'}">
        <svg><use href="#i-star"></use></svg>
      </button>
      <img class="brand-logo" src="${p.logo}" width="128" height="128" loading="lazy" alt="Official ${p.name} logo" decoding="async" onerror="this.onerror=null;this.src='assets/logo-transparent.webp';">
    </div>
    <div class="product-body">
      <div class="product-meta">
        <span class="category-pill">${p.category}</span>
        <span class="rating">${ratingBadge}</span>
      </div>
      <h3 class="product-title"><a class="product-page-link" href="${toolDetailPath(p)}">${p.name}</a></h3>
      <p class="product-desc">${p.description}</p>
      <div class="tags">
        ${(p.bestFor || []).map(t => `<button type="button" class="tag-chip" data-tag="${safeCatalogText(t)}" title="Filter by ${safeCatalogText(t)}">${safeCatalogText(t)}</button>`).join('')}
      </div>
      <div class="product-specs">
        <span><i></i>${p.duration}</span>
        <span>${p.access} Access</span>
        <span>${p.warranty || '7-Day'} Warranty</span>
      </div>
      <div class="product-price">
        <div class="price-block">
          ${oldPriceDisplay}
          <strong>${mainPriceDisplay}</strong>
        </div>
        ${savingBadgeHtml}
      </div>
      <div class="product-delivery-note">Verified WhatsApp Delivery · After Confirmation</div>
      <div class="card-actions">
        <button class="buy-now-card" data-order="${p.id}">${svg('i-whatsapp')} Buy now</button>
        <a class="detail-button" href="${toolDetailPath(p)}" aria-label="View details for ${escapeHTML(p.name)}">View details</a>
        <a class="official-link-btn" href="${p.officialUrl || '#'}" target="_blank" rel="noopener noreferrer" title="Visit ${p.name} official website" aria-label="Visit ${p.name} official website">
          ${svg('i-external')}
        </a>
        <button class="add-button${inCart ? ' added' : ''}" data-add="${p.id}" aria-label="${inCart ? 'View ' + p.name + ' in cart' : 'Add ' + p.name + ' to cart'}" aria-pressed="${inCart}">
          ${svg(inCart ? 'i-check' : 'i-plus')}
        </button>
      </div>
    </div>
  </article>`;
}

function renderProducts() {
  productsRendered = true;
  const all = filteredProducts();
  const shown = all.slice(0, state.limit);
  const grid = $('#productGrid');
  if (grid) grid.innerHTML = shown.map(card).join('');
  
  const empty = $('#emptyState');
  if (empty) {
    empty.classList.toggle('show', !all.length);
    if (!all.length) {
      empty.innerHTML = `
        <img src="assets/brand-logo-light.webp" width="119" height="119" loading="lazy" class="empty-state-logo" alt="AI Tool Gems Diamond">
        <h3>No matching tools found</h3>
        <p>Try searching for other keywords like "video", "assistant", or "design".</p>
        <button class="secondary-button" id="clearFilters">Clear filters</button>
      `;
      const btn = empty.querySelector('#clearFilters');
      if (btn) {
        btn.addEventListener('click', () => {
          state.query = '';
          state.category = 'All';
          const s = $('#searchInput');
          if (s) s.value = '';
          renderProducts();
        });
      }
      empty.removeAttribute('hidden');
      empty.style.display = 'block';
    } else {
      empty.innerHTML = '';
      empty.setAttribute('hidden', '');
      empty.style.display = 'none';
    }
  }
  
  const aq = $('#activeQuery');
  if (aq) {
    aq.classList.toggle('show', !!state.query);
    aq.innerHTML = state.query ? `Showing verified results for “${escapeHTML(state.query)}” · <button id="clearQuery">Clear search</button>` : '';
  }
  
  renderFilters();
  syncCatalogVisibility();
}

const INITIAL_CATALOG_PREVIEW = 12;
function syncCatalogVisibility() {
  const grid = $('#productGrid');
  const bar = $('#catalogExpandBar');
  const btn = $('#toggleAllCatalogBtn');
  const meta = $('#catalogExpandMeta');
  if (!grid || !bar || !btn) return;

  const cards = [...grid.querySelectorAll('.product-card')];
  const sortVal = $('#sortSelect') ? $('#sortSelect').value : 'featured';
  const isDefaultAll = state.category === 'All' && !state.query && sortVal === 'featured';

  if (isDefaultAll && !state.showAllCatalog && cards.length > INITIAL_CATALOG_PREVIEW) {
    cards.forEach((c, idx) => {
      c.hidden = idx >= INITIAL_CATALOG_PREVIEW;
    });
    const remaining = cards.length - INITIAL_CATALOG_PREVIEW;
    btn.textContent = `Show All ${cards.length} AI Tools (+${remaining} more)`;
    btn.setAttribute('aria-expanded', 'false');
    if (meta) meta.textContent = `Showing top ${INITIAL_CATALOG_PREVIEW} featured tools · Instant search & category filters cover all ${cards.length}`;
    bar.hidden = false;
  } else {
    cards.forEach(c => { c.hidden = false; });
    if (isDefaultAll && cards.length > INITIAL_CATALOG_PREVIEW) {
      btn.textContent = `Show Fewer Tools (Top ${INITIAL_CATALOG_PREVIEW})`;
      btn.setAttribute('aria-expanded', 'true');
      if (meta) meta.textContent = `Showing all ${cards.length} tools with verified pricing`;
      bar.hidden = false;
    } else {
      bar.hidden = true;
    }
  }
}

const toggleAllCatalogBtn = $('#toggleAllCatalogBtn');
if (toggleAllCatalogBtn) {
  toggleAllCatalogBtn.addEventListener('click', () => {
    state.showAllCatalog = !state.showAllCatalog;
    syncCatalogVisibility();
    if (!state.showAllCatalog) {
      $('#products')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* --------------------------------------------------------------------------
   CART & COMPARE LOGIC
   -------------------------------------------------------------------------- */
function updateCart() {
  try {
    localStorage.setItem('atg-cart', JSON.stringify(state.cart));
  } catch (_) {}

  const items = getCartItems();
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  const cCount = $('#cartCount');
  const mCount = $('#mobileCartCount');
  if (cCount) cCount.textContent = totalCount;
  if (mCount) mCount.textContent = totalCount;

  const cartItems = $('#cartItems');
  if (cartItems) {
    cartItems.innerHTML = items.length ? items.map(({ p, qty }) => `
      <div class="cart-item" data-cart-id="${p.id}">
        <img src="${p.logo}" width="56" height="56" loading="lazy" alt="${p.name}" onerror="this.onerror=null;this.src='assets/logo-transparent.webp';">
        <div class="cart-item-details">
          <b>${p.name}</b>
          <small>${p.duration} · ${p.access} Access</small>
          <div class="cart-qty-row">
            <button type="button" class="cart-qty-btn minus" data-qty-change="${p.id}" data-delta="-1" aria-label="Decrease quantity for ${p.name}">−</button>
            <span class="cart-qty-val">${qty}</span>
            <button type="button" class="cart-qty-btn plus" data-qty-change="${p.id}" data-delta="1" aria-label="Increase quantity for ${p.name}">+</button>
            <strong class="cart-line-price">${state.currency === 'USD' && p.usdPrice ? '$' + (parseFloat(p.usdPrice) * qty).toFixed(2) + ' USD' : 'Rs. ' + (p.price * qty).toLocaleString('en-PK')}</strong>
          </div>
        </div>
        <button type="button" class="remove-cart" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button>
      </div>
    `).join('') : `
      <div class="cart-empty">
        <img src="assets/logo-transparent.webp" width="80" height="80" loading="lazy" class="empty-state-logo" alt="AI Tool Gems Diamond">
        <h3>Your cart is empty</h3>
        <p>Explore verified AI subscriptions and add them to your cart.</p>
        <a href="#products" class="cart-empty-browse-btn" onclick="closeLayer($('#cartDrawer'))">Browse Subscriptions &darr;</a>
      </div>
    `;
  }

  const isUSD = state.currency === 'USD';
  const subtotalPkr = items.reduce((sum, { p, qty }) => sum + (p.price * qty), 0);
  const subtotalUsd = items.reduce((sum, { p, qty }) => sum + (parseFloat(p.usdPrice || 0) * qty), 0);
  const totalEl = $('#cartTotal');
  if (totalEl) {
    totalEl.textContent = isUSD ? '$' + subtotalUsd.toFixed(2) + ' USD' : 'Rs. ' + subtotalPkr.toLocaleString('en-PK');
  }
  
  const footer = $('#cartFooter');
  if (footer) footer.style.display = items.length ? 'block' : 'none';
  updateBundleButton();
}

function updateBundleButton() {
  const button = $('#addBundle');
  if (!button) return;
  const bundleIds = ['chatgpt', 'canva', 'capcut', 'elevenlabs'];
  const isComplete = bundleIds.every(id => isItemInCart(id));
  button.classList.toggle('added', isComplete);
  button.setAttribute('aria-pressed', String(isComplete));
  button.innerHTML = isComplete ? `Stack in cart ${svg('i-check')}` : `Add creator stack ${svg('i-plus')}`;
}

function addToCart(id, qty = 1) {
  if (!id) return;
  const product = products.find(p => p.id === id);
  if (!product) return;

  if (product.commercialStatus === 'DIRECTORY_ONLY' || product.isExternal) {
    toast(`${product.name} is a directory listing and cannot be ordered through cart.`);
    return;
  }

  const existing = state.cart.find(item => (typeof item === 'string' ? item === id : item.id === id));
  if (existing) {
    if (typeof existing === 'string') {
      const idx = state.cart.indexOf(existing);
      state.cart[idx] = { id, qty: Math.min(10, 1 + qty) };
    } else {
      existing.qty = Math.min(10, (existing.qty || 1) + qty);
    }
    toast(`Updated quantity for ${product.name}`);
  } else {
    state.cart.push({ id, qty: Math.max(1, qty) });
    trackEvent('add_to_cart', { item_id: product.id, item_name: product.name, value: product.price, currency: 'PKR' });
    toast(`Added ${product.name} to your cart`);
  }
  updateCart();
  syncCartUI(id);
}

function updateCartQty(id, delta) {
  const existing = state.cart.find(item => (typeof item === 'string' ? item === id : item.id === id));
  if (!existing) return;
  if (typeof existing === 'string') {
    const idx = state.cart.indexOf(existing);
    const newQty = 1 + delta;
    if (newQty <= 0) {
      removeFromCart(id);
      return;
    }
    state.cart[idx] = { id, qty: newQty };
  } else {
    existing.qty = (existing.qty || 1) + delta;
    if (existing.qty <= 0) {
      removeFromCart(id);
      return;
    }
  }
  updateCart();
  syncCartUI(id);
}

function clearCart() {
  if (!state.cart.length) return;
  state.cart = [];
  try {
    localStorage.removeItem('atg-cart');
  } catch (_) {}
  updateCart();
  products.forEach(p => syncCartUI(p.id));
  toast('Cart cleared');
}

function removeFromCart(id) {
  if (!id) return;
  const product = products.find(p => p.id === id);
  state.cart = state.cart.filter(item => (typeof item === 'string' ? item !== id : item.id !== id));
  if (product) trackEvent('remove_from_cart', { item_id: product.id, item_name: product.name, value: product.price, currency: 'PKR' });
  toast(`Removed ${product ? product.name : 'item'} from cart`);
  updateCart();
  syncCartUI(id);
}

function syncCartUI(id) {
  const inCart = isItemInCart(id);
  const cardBtns = document.querySelectorAll(`button.add-button[data-add="${id}"]`);
  cardBtns.forEach(btn => {
    btn.classList.toggle('added', inCart);
    btn.setAttribute('aria-pressed', String(inCart));
    const p = products.find(x => x.id === id);
    const pName = p ? p.name : 'product';
    btn.setAttribute('aria-label', inCart ? `View ${pName} in cart` : `Add ${pName} to cart`);
    btn.innerHTML = svg(inCart ? 'i-check' : 'i-plus');
  });

  const modalBtn = document.querySelector(`.add-detail[data-add="${id}"]`);
  if (modalBtn) {
    modalBtn.classList.toggle('added', inCart);
    modalBtn.textContent = inCart ? 'Added to cart' : 'Add to cart';
  }
}

function toggleFavorite(id) {
  if (!id) return;
  const product = products.find(p => p.id === id);
  if (!product) return;
  const wasFav = state.favorites.includes(id);
  state.favorites = wasFav ? state.favorites.filter(x => x !== id) : [...state.favorites, id];
  try {
    localStorage.setItem('atg-favorites', JSON.stringify(state.favorites));
  } catch (e) {}
  syncFavoritesUI(id);
  renderFilters();
  if (state.category === 'Favorites') {
    renderProducts();
  }
  toast(wasFav ? `Removed ${product.name} from favorites` : `Added ${product.name} to favorites`);
}

function syncFavoritesUI(id) {
  const isFav = state.favorites.includes(id);
  const p = products.find(x => x.id === id);
  const pName = p ? p.name : 'tool';
  const btns = document.querySelectorAll(`[data-favorite="${id}"]`);
  btns.forEach(btn => {
    btn.classList.toggle('active', isFav);
    btn.setAttribute('aria-pressed', String(isFav));
    btn.setAttribute('aria-label', isFav ? `Remove ${pName} from favorites` : `Add ${pName} to favorites`);
    btn.setAttribute('title', isFav ? `Remove ${pName} from favorites` : `Add ${pName} to favorites`);
  });
}

function syncAllFavorites() {
  products.forEach(p => syncFavoritesUI(p.id));
}

function updateCompare() {
  const compCount = $('#compareCount');
  const compBar = $('#compareBar');
  const compMini = $('#compareMini');
  if (compCount) compCount.textContent = state.compare.length;
  if (compBar) compBar.classList.toggle('show', state.compare.length > 0);
  document.body.classList.toggle('compare-mode', state.compare.length > 0);
  if (compMini) {
    compMini.innerHTML = state.compare.map(id => {
      const p = products.find(x => x.id === id);
      return `<img src="${p.logo}" width="128" height="128" alt="${p.name}">`;
    }).join('');
  }
}

function toggleCompare(id) {
  if (state.compare.includes(id)) {
    state.compare = state.compare.filter(x => x !== id);
  } else if (state.compare.length < 3) {
    state.compare.push(id);
  } else {
    return toast('You can compare up to 3 tools at once');
  }
  updateCompare();
  renderProducts();
}

let focusBeforeLayer = null;

function openLayer(el) {
  if (!el) return;
  // Close any other open modal or drawer so layers never overlap
  $$('.drawer.open, .modal.open').forEach(x => {
    if (x !== el) {
      x.classList.remove('open');
      x.setAttribute('aria-hidden', 'true');
    }
  });
  focusBeforeLayer = document.activeElement;
  const backdrop = $('#backdrop');
  if (backdrop) backdrop.classList.add('show');
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.body.classList.add('layer-active');
  requestAnimationFrame(() => {
    const first = el.querySelector('[data-close], button, a, input, select, [tabindex="0"]');
    if (first) first.focus();
  });
}

function closeLayers() {
  $$('.drawer, .modal').forEach(x => {
    x.classList.remove('open');
    x.setAttribute('aria-hidden', 'true');
  });
  const backdrop = $('#backdrop');
  if (backdrop) backdrop.classList.remove('show');
  document.body.style.overflow = '';
  document.body.classList.remove('layer-active');
  if (focusBeforeLayer && document.contains(focusBeforeLayer)) focusBeforeLayer.focus();
  focusBeforeLayer = null;
}

function openProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  trackEvent('view_item', { item_id: p.id, item_name: p.name, item_category: p.category, value: p.price || 0, currency: 'PKR' });
  const detail = $('#productDetail');
  if (detail) {
    if (p.commercialStatus === 'DIRECTORY_ONLY') {
      detail.innerHTML = `
        <div class="product-detail directory-detail">
          <div class="detail-media">
            <img class="brand-logo" src="${p.logo}" width="128" height="128" alt="Official ${p.name} logo" onerror="this.onerror=null;this.src='assets/logo-transparent.webp';">
          </div>
          <div class="detail-copy">
            <span class="detail-category">${p.category} · Directory Profile</span>
            <h2 id="productDetailTitle">${p.name}</h2>
            <div class="detail-rating">Reference & Research Listing</div>
            <p>${p.description}</p>
            <div class="product-delivery-note">Directory Listing: This profile is provided for research and workflow evaluation. It is not available for direct purchase or automated checkout.</div>
            <div class="feature-list">
              ${p.features.map(f => `<span>${svg('i-check')}${f}</span>`).join('')}
            </div>
            <div class="detail-actions">
              ${(STATIC_TOOL_PAGES.has(p.id) || DIRECTORY_TOOL_PAGES.has(p.id)) ? `<a class="open-details-btn directory-btn" href="${toolDetailPath(p)}">Open Full Tool Profile ${svg('i-arrow')}</a>` : ""}
            </div>
          </div>
        </div>
      `;
    } else {
      const isUsd = state.currency === 'USD';
      const priceHtml = isUsd && p.usdPrice
        ? `<strong>$${p.usdPrice} USD (Reference Inquiry)</strong> <em class="alt-currency">(Domestic: Rs. ${p.price.toLocaleString('en-PK')})</em>`
        : `<strong>Rs. ${p.price.toLocaleString('en-PK')}</strong> ${p.oldPrice ? `<del>Rs. ${p.oldPrice.toLocaleString('en-PK')}</del>` : ''} ${p.usdPrice ? `<em class="alt-currency">(USD Ref: $${p.usdPrice})</em>` : ''}`;
      
      const inCart = isItemInCart(p.id);
      detail.innerHTML = `
        <div class="product-detail">
          <div class="detail-media">
            <img class="brand-logo" src="${p.logo}" width="128" height="128" alt="Official ${p.name} logo" onerror="this.onerror=null;this.src='assets/logo-transparent.webp';">
          </div>
          <div class="detail-copy">
            <span class="detail-category">${p.category} · ${p.badge}</span>
            <h2 id="productDetailTitle">${p.name}</h2>
            <div class="detail-rating">Plan details confirmed before payment</div>
            <p>${p.description} Availability, access type, and delivery timing are confirmed directly on WhatsApp before payment.</p>
            <div class="detail-price">${priceHtml}</div>
            <div class="detail-grid">
              <div class="detail-spec"><small>Plan duration</small><b>${p.duration}</b></div>
              <div class="detail-spec"><small>Access type</small><b>${p.access} Plan</b></div>
              <div class="detail-spec"><small>Delivery speed</small><b>${p.delivery}</b></div>
              <div class="detail-spec"><small>Warranty</small><b>${p.warranty}</b></div>
            </div>
            <div class="feature-list">
              ${p.features.map(f => `<span>${svg('i-check')}${f}</span>`).join('')}
            </div>
            <div class="detail-actions">
              <button class="add-detail ${inCart ? 'added' : ''}" data-add="${p.id}">${inCart ? 'Added to cart' : 'Add to cart'}</button>
              <button class="order-now" data-order="${p.id}">${svg('i-whatsapp')} Order on WhatsApp</button>
            </div>
            <div class="product-delivery-note">Verified WhatsApp delivery · Access details confirmed prior to payment.</div>
            ${(STATIC_TOOL_PAGES.has(p.id) || DIRECTORY_TOOL_PAGES.has(p.id)) ? `<a class="full-details-link" href="${toolDetailPath(p)}">Open full product page ${svg('i-arrow')}</a>` : ""}
          </div>
        </div>
      `;
    }
  }
  openLayer($('#productModal'));
}

function waLink(message) {
  const saved = localStorage.getItem('atg-whatsapp');
  const cleanSaved = (saved || '').replace(/\D/g, '');
  if (cleanSaved === LEGACY_WA_NUMBER) localStorage.setItem('atg-whatsapp', DEFAULT_WA_NUMBER);
  const number = /^\d{10,15}$/.test(cleanSaved)
    && cleanSaved !== '923001234567'
    && cleanSaved !== LEGACY_WA_NUMBER
    ? cleanSaved
    : DEFAULT_WA_NUMBER;
  const attributedMessage = window.ATGAttribution ? window.ATGAttribution.appendToMessage(message) : message;
  return `https://wa.me/${number}?text=${encodeURIComponent(attributedMessage)}`;
}

function openWhatsApp(url) {
  try {
    const win = window.open(url, '_blank');
    if (!win || win.closed || typeof win.closed === 'undefined') {
      window.location.href = url;
    }
  } catch (_) {
    window.location.href = url;
  }
}

function orderProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  if (p.commercialStatus === 'DIRECTORY_ONLY') {
    toast('This tool is a directory reference profile and is not available for purchase.');
    return;
  }
  const isUsd = state.currency === 'USD';
  const priceDisplay = isUsd && p.usdPrice ? `$${p.usdPrice} USD (Reference Inquiry)` : `Rs. ${p.price.toLocaleString('en-PK')}`;
  const paymentInstructions = isUsd
    ? '💳 Preferred Payment: Wise / SWIFT (International Quote Upon Inquiry)\n\nPlease confirm availability and delivery process.'
    : '💳 Preferred Payment: EasyPaisa / JazzCash / SadaPay / NayaPay / Raast / Bank IBFT\n\nPlease confirm availability and delivery process.';

  trackEvent('whatsapp_order_click', { item_id: p.id, item_name: p.name, value: isUsd && p.usdPrice ? parseFloat(p.usdPrice) : (p.price || 0), currency: isUsd ? 'USD' : 'PKR', destination: 'whatsapp_order' });
  trackEvent('begin_checkout', { item_id: p.id, item_name: p.name, value: isUsd && p.usdPrice ? parseFloat(p.usdPrice) : (p.price || 0), currency: isUsd ? 'USD' : 'PKR', destination: 'whatsapp' });
  openWhatsApp(waLink(`Hello AI Tool Gems 👋\n\nI would like to order:\n\n💎 Product: ${p.name}\n⏱️ Duration: ${p.duration}\n🔑 Access: ${p.access}\n💰 Price: ${priceDisplay}\n\n${paymentInstructions}`));
}

function checkout() {
  const items = getCartItems();
  if (!items.length) {
    toast('Your cart is empty. Please add items to proceed.');
    return;
  }

  const subtotalPkr = items.reduce((sum, { p, qty }) => sum + (p.price * qty), 0);
  const totalDisplay = 'Rs. ' + subtotalPkr.toLocaleString('en-PK') + ' PKR';
  const lines = items.map(({ p, qty }, i) => `${i + 1}. ${p.name} (${p.duration}, ${p.access} Access) — Qty: ${qty} — Rs. ${(p.price * qty).toLocaleString('en-PK')}`).join('\n');

  const paymentInstructions = '💳 Domestic Payment: EasyPaisa / JazzCash / SadaPay / NayaPay / Raast / Bank IBFT\n🌍 International Inquiry: Wise / SWIFT (Upon Inquiry)\n\nPlease confirm availability and delivery process.';

  trackEvent('begin_checkout', { item_ids: items.map(x => x.p.id), item_count: items.reduce((s, x) => s + x.qty, 0), value: subtotalPkr, currency: 'PKR', destination: 'whatsapp' });

  openWhatsApp(waLink(`Hello AI Tool Gems 👋\n\nI want to place an order for my cart:\n\n${lines}\n\n💎 Total: ${totalDisplay}\n\n${paymentInstructions}`));
}

function showSuggestions(q) {
  const box = $('#suggestions');
  if (!box) return;
  if (!q.trim()) {
    box.classList.remove('show');
    return;
  }
  const hits = products.filter(p => [p.name, p.category, ...p.intent].join(' ').toLowerCase().includes(q.toLowerCase())).slice(0, 5);
  box.innerHTML = hits.length ? hits.map(p => `
    <button type="button" class="suggestion" data-suggest="${p.id}">
      <img src="${p.logo}" width="128" height="128" loading="lazy" alt="${p.name}">
      <span>${p.name}</span>
      <small>${p.commercialStatus === 'DIRECTORY_ONLY' ? 'Directory' : money(p.price)}</small>
    </button>
  `).join('') : `
    <div class="suggestion"><span>No matching tools found</span></div>
  `;
  box.classList.add('show');
}

function applySearch(q) {
  state.query = q;
  state.limit = products.length;
  const sInput = $('#heroSearch');
  if (sInput) sInput.value = q;
  const box = $('#suggestions');
  if (box) box.classList.remove('show');
  renderProducts();
  const prodSec = $('#products');
  if (prodSec) prodSec.scrollIntoView({ behavior: 'smooth' });
}

function renderCompare() {
  const ps = state.compare.map(id => products.find(p => p.id === id));
  const content = $('#compareContent');
  if (!content) return;
  content.innerHTML = ps.length < 2 ? `
    <div class="cart-empty">
      <img src="assets/logo-transparent.webp" width="1024" height="1024" loading="lazy" class="empty-state-logo" alt="">
      <h3>Select one more tool</h3>
      <p>Select 2 or 3 products to compare features and prices side by side.</p>
    </div>
  ` : `
    <table class="compare-table">
      <thead>
        <tr>
          <th></th>
          ${ps.map(p => `<th><img src="${p.logo}" width="128" height="128" alt="">${p.name}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${[
          ['Price', p => p.commercialStatus === 'DIRECTORY_ONLY' ? 'Directory Profile' : money(p.price)],
          ['Duration', p => p.commercialStatus === 'DIRECTORY_ONLY' ? 'Reference' : p.duration],
          ['Access Type', p => p.commercialStatus === 'DIRECTORY_ONLY' ? 'Reference Profile' : p.access],
          ['Delivery', p => p.commercialStatus === 'DIRECTORY_ONLY' ? 'Reference Profile' : p.delivery],
          ['Warranty', p => p.commercialStatus === 'DIRECTORY_ONLY' ? 'Reference Profile' : p.warranty],
          ['Best For', p => p.bestFor.join(', ')]
        ].map(r => `
          <tr>
            <td>${r[0]}</td>
            ${ps.map(p => `<td>${r[1](p)}</td>`).join('')}
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  openLayer($('#compareDrawer'));
}

/* --------------------------------------------------------------------------
   GUIDED FINDER MODAL STEPS
   -------------------------------------------------------------------------- */
function finderStep(step = 1) {
  const root = $('#finderSteps');
  if (!root) return;
  if (step === 1) {
    root.innerHTML = `
      <div class="finder-step">
        <div class="progress"><span style="width:33%"></span></div>
        <div class="eyebrow dark"><span></span> Step 1 of 3</div>
        <h2 id="finderTitle">What outcome are you pursuing?</h2>
        <p>Choose your primary ambition to get tailored tool matches.</p>
        <div class="finder-choices">
          ${[
            ['video','Create AI Videos'],
            ['image','Generate Visuals & Art'],
            ['writing','Write Copy & Research'],
            ['code','Build Software & Code'],
            ['presentation','Design Presentations'],
            ['voice','Generate Voice & Audio'],
            ['automation','Automate Workflows'],
            ['study','University & Research'],
            ['design','UI/UX & Graphics']
          ].map(x => `
            <button class="finder-choice" data-intent="${x[0]}">
              ${x[1]}
              <small>View top gems</small>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }
  if (step === 2) {
    root.innerHTML = `
      <div class="finder-step">
        <div class="progress"><span style="width:66%"></span></div>
        <div class="eyebrow dark"><span></span> Step 2 of 3</div>
        <h2 id="finderTitle">What is your budget target?</h2>
        <p>We’ll prioritize tools with the highest verified ROI in your range.</p>
        <div class="finder-choices">
          <button class="finder-choice" data-budget-min="0" data-budget-max="999">Under Rs. 1,000<small>Budget friendly</small></button>
          <button class="finder-choice" data-budget-min="1000" data-budget-max="2500">Rs. 1,000 – 2,500<small>Most popular tier</small></button>
          <button class="finder-choice" data-budget-min="2501" data-budget-max="5000">Rs. 2,500 – 5,000<small>Power creator</small></button>
          <button class="finder-choice" data-budget-min="5001" data-budget-max="999999">Rs. 5,000+<small>Annual &amp; teams</small></button>
        </div>
        <button class="finder-back" type="button" data-finder-back="1">← Change your goal</button>
      </div>
    `;
  }
  if (step === 3) {
    const targetIntent = (state.finder.intent || '').toLowerCase();
    const intentMatch = p => p.intent.some(i => {
      const n = i.toLowerCase();
      return n === targetIntent || n.startsWith(targetIntent) || targetIntent.startsWith(n) || (targetIntent === 'image' && n.startsWith('image'));
    });

    let matches = products.filter(p => intentMatch(p) && p.price >= state.finder.minBudget && p.price <= state.finder.maxBudget).sort((a, b) => a.price - b.price).slice(0, 3);
    let outsideBudget = false;
    if (!matches.length) {
      matches = products.filter(intentMatch).sort((a, b) => a.price - b.price).slice(0, 3);
      outsideBudget = matches.length > 0;
    }
    if (!matches.length) {
      root.innerHTML = `
        <div class="finder-step">
          <div class="progress"><span style="width:100%"></span></div>
          <div class="eyebrow dark"><span></span> No matches found</div>
          <h2 id="finderTitle">No matching tools found</h2>
          <p>We could not find a tool matching that specific selection. Explore all verified tools or choose another goal.</p>
          <div style="margin:24px 0;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <a href="#products" class="light-button" data-close style="text-decoration:none;">Browse all tools</a>
            <button class="finder-back" type="button" data-finder-back="1">Start over</button>
          </div>
        </div>
      `;
      return;
    }
    root.innerHTML = `
      <div class="finder-step">
        <div class="progress"><span style="width:100%"></span></div>
        <div class="eyebrow dark"><span></span> Step 3 of 3 · Recommendation ready</div>
        <h2 id="finderTitle">${outsideBudget ? 'Closest available matches' : 'Your best tool matches'}</h2>
        <p>${outsideBudget ? 'No exact tool is available in that budget. These are the lowest-priced relevant options, shown transparently.' : 'Matched for your objective and exact budget range using the catalog details shown.'}</p>
        <div class="finder-results">
          ${matches.map((p, i) => `
            <a class="finder-result" href="${toolDetailPath(p)}" style="text-decoration:none;display:flex;align-items:center;">
              <img src="${p.logo}" width="128" height="128" loading="lazy" alt="${p.name}">
              <div>
                <small>${outsideBudget ? 'CLOSEST OPTION · ABOVE BUDGET' : (i === 0 ? 'TOP BUDGET MATCH' : 'RECOMMENDED OPTION')}</small>
                <b>${p.name}</b>
                <span>${p.bestFor.join(' · ')} · ${p.duration} · ${p.access} Plan</span>
              </div>
              <strong>${money(p.price)}</strong>
            </a>
          `).join('')}
        </div>
        <button class="finder-back" type="button" data-finder-back="2">← Change your budget</button>
      </div>
    `;
  }
}

const finderPreviewPresets = {
  video: {
    counter: '01 / 04',
    badge: 'Top match · 96% fit',
    id: 'veo',
    name: 'Veo 3 Ultra',
    desc: 'Unlimited cinematic video generation with photorealistic physics',
    price: 2100,
    logo: 'assets/product-logos/veo.png'
  },
  image: {
    counter: '02 / 04',
    badge: 'Top match · 98% fit',
    id: 'leonardo',
    name: 'Leonardo AI Essential',
    desc: 'Production-ready digital art, photorealistic assets & visuals',
    price: 1900,
    logo: 'assets/product-logos/leonardo.png'
  },
  writing: {
    counter: '03 / 04',
    badge: 'Top match · 99% fit',
    id: 'chatgpt',
    name: 'ChatGPT Plus',
    desc: 'Advanced research, coding, writing and creative assistance',
    price: 2300,
    logo: 'assets/product-logos/chatgpt.png'
  },
  code: {
    counter: '04 / 04',
    badge: 'Top match · 95% fit',
    id: 'lovable',
    name: 'Lovable Pro',
    desc: 'Build, design and ship full-stack web applications and MVPs',
    price: 1600,
    logo: 'assets/product-logos/lovable.png'
  }
};

function updateFinderPreview(intent) {
  const data = finderPreviewPresets[intent] || finderPreviewPresets.video;
  $$('.preview-option').forEach(btn => {
    const selected = btn.dataset.previewIntent === intent;
    btn.classList.toggle('selected', selected);
    btn.setAttribute('aria-pressed', String(selected));
  });
  const counter = $('#previewCounter');
  if (counter) counter.textContent = data.counter;
  const badge = $('#finderMatchBadge');
  if (badge) badge.textContent = data.badge;
  const name = $('#finderMatchName');
  if (name) name.textContent = data.name;
  const desc = $('#finderMatchDesc');
  if (desc) desc.textContent = data.desc;
  const price = $('#finderMatchPrice');
  if (price) price.textContent = money(data.price);
  const logo = $('#finderMatchLogo');
  if (logo) {
    logo.src = data.logo;
    logo.alt = data.name;
  }
  const card = $('#finderMatchCard');
  if (card) {
    card.href = toolDetailPath(data);
    card.setAttribute('aria-label', `View recommended ${data.name} details`);
    card.classList.remove('pulse-update');
    void card.offsetWidth;
    card.classList.add('pulse-update');
  }
}

function openFinder() {
  state.finder = { intent: '', minBudget: 0, maxBudget: Infinity };
  trackEvent('finder_start');
  finderStep(1);
  openLayer($('#finderModal'));
}

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* --------------------------------------------------------------------------
   3D INTERACTIVE PHYSICS & TILT ENGINE
   -------------------------------------------------------------------------- */
function init3dHero() {
  const stage = $('#heroVisualStage');
  const gem = $('#hero3dGem');
  const orbits = $('#heroOrbitSystem');
  const cards = $$('.hero-visual .float-card');
  if (!stage || !gem) return;

  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;
  let animationFrame = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onMouseMove(e) {
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    targetX = x * 24; // tilt degrees
    targetY = -y * 24;
    if (!reducedMotion && !animationFrame) animationFrame = requestAnimationFrame(renderHero3d);
  }

  function onMouseLeave() {
    targetX = 0;
    targetY = 0;
    if (!reducedMotion && !animationFrame) animationFrame = requestAnimationFrame(renderHero3d);
  }

  function renderHero3d() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    if (gem) {
      gem.style.transform = `translateZ(50px) rotateY(${currentX * 0.9}deg) rotateX(${currentY * 0.9}deg)`;
    }
    if (orbits) {
      orbits.style.transform = `translate(-50%, -50%) rotateY(${currentX * 0.4}deg) rotateX(${currentY * 0.4}deg)`;
    }
    cards.forEach(c => {
      const depth = Number(c.dataset.depth || 45);
      c.style.transform = `translate(${currentX * 0.35}px, ${-currentY * 0.35}px) translateZ(${depth}px) rotateY(${currentX * 0.5}deg) rotateX(${currentY * 0.5}deg)`;
    });

    const stillMoving = Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02;
    animationFrame = stillMoving ? requestAnimationFrame(renderHero3d) : 0;
  }

  stage.addEventListener('mousemove', onMouseMove);
  stage.addEventListener('mouseleave', onMouseLeave);
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries[0]?.isIntersecting && !document.hidden;
      if (!visible && animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    }, { threshold: 0.05 });
    observer.observe(stage);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    });
  }
}

function init3dCards() {
  const grid = $('#productGrid');
  if (!grid) return;

  grid.addEventListener('mousemove', e => {
    const c = e.target.closest('.product-card');
    if (!c) return;
    const rect = c.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    c.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
    c.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
    c.style.setProperty('--mx', `${((x / rect.width) * 100).toFixed(1)}%`);
    c.style.setProperty('--my', `${((y / rect.height) * 100).toFixed(1)}%`);
  });

  grid.addEventListener('mouseleave', e => {
    const c = e.target.closest('.product-card');
    if (c) {
      c.style.setProperty('--rx', '0deg');
      c.style.setProperty('--ry', '0deg');
    }
  }, true);
}

/* --------------------------------------------------------------------------
   GLOBAL EVENT DELEGATION
   -------------------------------------------------------------------------- */
document.addEventListener('click', e => {
  const fav = e.target.closest('[data-favorite]');
  if (fav) {
    e.stopPropagation();
    e.preventDefault();
    toggleFavorite(fav.dataset.favorite);
    return;
  }
  const add = e.target.closest('[data-add]');
  if (add) {
    e.stopPropagation();
    addToCart(add.dataset.add);
    return;
  }
  const remove = e.target.closest('[data-remove]');
  if (remove) {
    e.stopPropagation();
    removeFromCart(remove.dataset.remove);
    return;
  }
  const qtyChange = e.target.closest('[data-qty-change]');
  if (qtyChange) {
    e.stopPropagation();
    const id = qtyChange.dataset.qtyChange;
    const delta = parseInt(qtyChange.dataset.delta, 10) || 0;
    updateCartQty(id, delta);
    return;
  }
  const clearBtn = e.target.closest('#clearCartBtn');
  if (clearBtn) {
    e.stopPropagation();
    clearCart();
    return;
  }
  const comp = e.target.closest('[data-compare]');
  if (comp) {
    toggleCompare(comp.dataset.compare);
    return;
  }
  const detail = e.target.closest('[data-detail]');
  if (detail) {
    closeLayers();
    setTimeout(() => openProduct(detail.dataset.detail), 50);
    return;
  }
  const tag = e.target.closest('[data-tag]');
  if (tag) {
    e.preventDefault();
    state.query = tag.dataset.tag;
    state.category = 'All';
    const sInput = $('#heroSearch');
    if (sInput) sInput.value = state.query;
    const activeQ = $('#activeQuery');
    if (activeQ) {
      activeQ.innerHTML = `Filter tag: <b>"${safeCatalogText(state.query)}"</b> <button type="button" id="clearTagFilter" style="margin-left:8px;text-decoration:underline;cursor:pointer;background:none;border:none;color:inherit;font:inherit;">Clear</button>`;
      activeQ.classList.add('show');
    }
    renderProducts();
    const pSec = $('#products');
    if (pSec) pSec.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (e.target.closest('#clearTagFilter')) {
    e.preventDefault();
    state.query = '';
    state.category = 'All';
    const sInput = $('#heroSearch');
    if (sInput) sInput.value = '';
    const activeQ = $('#activeQuery');
    if (activeQ) {
      activeQ.innerHTML = '';
      activeQ.classList.remove('show');
    }
    renderProducts();
    return;
  }
  const filter = e.target.closest('[data-filter]');
  if (filter) {
    state.category = filter.dataset.filter;
    state.limit = products.length;
    renderProducts();
    return;
  }

  const cat = e.target.closest('[data-category]');
  if (cat) {
    state.category = cat.dataset.category;
    state.query = '';
    clearSearchField();
    state.limit = products.length;
    renderProducts();
    $('#products').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  const catLink = e.target.closest('[data-category-link]');
  if (catLink) {
    state.category = catLink.dataset.categoryLink;
    state.query = '';
    clearSearchField();
    renderProducts();
    return;
  }
  const query = e.target.closest('[data-query]');
  if (query) {
    applySearch(query.dataset.query);
    return;
  }
  const suggestion = e.target.closest('[data-suggest]');
  if (suggestion) {
    openProduct(suggestion.dataset.suggest);
    $('#suggestions').classList.remove('show');
    return;
  }
  const intent = e.target.closest('[data-intent]');
  if (intent) {
    state.finder.intent = intent.dataset.intent;
    finderStep(2);
    return;
  }
  const budget = e.target.closest('[data-budget-min]');
  if (budget) {
    state.finder.minBudget = Number(budget.dataset.budgetMin);
    state.finder.maxBudget = Number(budget.dataset.budgetMax);
    finderStep(3);
    return;
  }
  const finderBack = e.target.closest('[data-finder-back]');
  if (finderBack) {
    finderStep(Number(finderBack.dataset.finderBack));
    return;
  }
  const order = e.target.closest('[data-order]');
  if (order) {
    orderProduct(order.dataset.order);
    return;
  }
  const previewOpt = e.target.closest('[data-preview-intent]');
  if (previewOpt) {
    updateFinderPreview(previewOpt.dataset.previewIntent);
    return;
  }
  const stepAction = e.target.closest('[data-step-action]');
  if (stepAction) {
    const action = stepAction.dataset.stepAction;
    if (action === 'search') {
      const ps = $('#products');
      if (ps) ps.scrollIntoView({ behavior: 'smooth' });
      if (heroSearch) heroSearch.focus();
    } else if (action === 'cart') {
      openLayer($('#cartDrawer'));
    } else if (action === 'whatsapp') {
      openWhatsApp(waLink('Hello AI Tool Gems 👋\n\nI would like to order an AI tool and have a quick question.'), '_blank');
    } else if (action === 'warranty') {
      toast('✓ Exact delivery time and replacement warranty are shown on every tool');
      const faq = $('#faqList');
      if (faq) faq.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }
  const orderBundle = e.target.closest('#orderBundleWa');
  if (orderBundle) {
    openWhatsApp(waLink(`Hello AI Tool Gems 👋\n\nI want to order the Creator Stack Power Bundle (4 Tools):\n1. ChatGPT Plus (1 Month, Private) — Rs. 2,300\n2. Canva Pro Edu (1 Year, Invitation) — Rs. 900\n3. CapCut Pro (1 Month, Private) — Rs. 900\n4. ElevenLabs (1 Month, Private) — Rs. 3,300\n\n💎 Bundle Total: Rs. 7,400\n\nPlease confirm availability, the accepted payment route, and activation time.`), '_blank');
    return;
  }
  const wa = e.target.closest('[data-whatsapp]');
  if (wa) {
    e.preventDefault();
    openWhatsApp(waLink('Hello AI Tool Gems, I need assistance choosing a premium AI tool.'), '_blank');
    return;
  }
  if (e.target.closest('[data-open-finder]')) {
    e.preventDefault();
    openFinder();
    return;
  }
  if (e.target.closest('[data-close]') || e.target.id === 'backdrop') {
    closeLayers();
    return;
  }
  if (e.target.id === 'clearQuery') {
    state.query = '';
    clearSearchField();
    renderProducts();
    return;
  }
  if (!e.target.closest('.search-wrap')) {
    const suggestions = $('#suggestions');
    if (suggestions) suggestions.classList.remove('show');
  }
});

/* Search listeners */
const heroSearch = $('#heroSearch');
if (heroSearch) {
  heroSearch.addEventListener('input', e => showSuggestions(e.target.value));
  heroSearch.addEventListener('keydown', e => {
    if (e.key === 'Enter') applySearch(e.target.value);
    if (e.key === 'Escape') $('#suggestions').classList.remove('show');
  });
}

const openSearch = $('#openSearch');
if (openSearch && heroSearch) {
  openSearch.onclick = () => {
    heroSearch.focus();
    heroSearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
}

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (heroSearch) {
      heroSearch.focus();
      heroSearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  if (e.key === 'Escape') {
    closeLayers();
    const mobNav = $('#mobileNav');
    if (mobNav) mobNav.classList.remove('show');
    const menuBtn = $('#menuButton');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][tabindex="0"]')) {
    e.preventDefault();
    e.target.click();
  }

  const openLayerEl = $('.drawer.open, .modal.open');
  if (e.key === 'Tab' && openLayerEl) {
    const focusable = [...openLayerEl.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex="0"]')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

const openCart = $('#openCart');
const mobileCart = $('#mobileCart');
if (openCart) openCart.onclick = () => openLayer($('#cartDrawer'));
if (mobileCart) mobileCart.onclick = () => openLayer($('#cartDrawer'));

const checkoutWA = $('#checkoutWhatsApp');
if (checkoutWA) checkoutWA.onclick = checkout;

const openComp = $('#openCompare');
if (openComp) openComp.onclick = renderCompare;

const sortSel = $('#sortSelect');
if (sortSel) sortSel.onchange = renderProducts;

const filterTog = $('#filterToggle');
if (filterTog) {
  filterTog.onclick = () => {
    const row = $('#filterRow');
    if (row) {
      row.classList.toggle('closed');
      filterTog.setAttribute('aria-expanded', String(!row.classList.contains('closed')));
    }
  };
}

const clearFilt = $('#clearFilters');
if (clearFilt) {
  clearFilt.onclick = () => {
    state.category = 'All';
    state.query = '';
    clearSearchField();
    renderProducts();
  };
}

const menuBtn = $('#menuButton');
const closeMobileNavBtn = $('#closeMobileNav');
function closeMobileDrawer() {
  const mobNav = $('#mobileNav');
  if (mobNav) mobNav.classList.remove('show');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
}
if (menuBtn) {
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-controls', 'mobileNav');
  menuBtn.onclick = () => {
    const mobNav = $('#mobileNav');
    if (mobNav) {
      const isOpen = mobNav.classList.toggle('show');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen && closeMobileNavBtn) closeMobileNavBtn.focus();
    }
  };
}
if (closeMobileNavBtn) {
  closeMobileNavBtn.addEventListener('click', () => {
    closeMobileDrawer();
    if (menuBtn) menuBtn.focus();
  });
}

const mobileNav = $('#mobileNav');
if (mobileNav) {
  mobileNav.addEventListener('click', e => {
    if (!e.target.closest('a')) return;
    closeMobileDrawer();
  });
}

const footerCompare = $('#footerCompare');
if (footerCompare) {
  footerCompare.addEventListener('click', e => {
    e.preventDefault();
    if (state.compare.length >= 2) {
      renderCompare();
    } else {
      $('#products')?.scrollIntoView({ behavior: 'smooth' });
      toast('Select 2 or 3 + buttons on product cards to compare');
    }
  });
}

const addBundleBtn = $('#addBundle');
if (addBundleBtn) {
  addBundleBtn.onclick = () => {
    const bundleIds = ['chatgpt', 'canva', 'capcut', 'elevenlabs'];
    if (bundleIds.every(id => state.cart.includes(id))) {
      openLayer($('#cartDrawer'));
      return;
    }
    bundleIds.forEach(id => {
      if (!state.cart.includes(id)) state.cart.push(id);
    });
    updateCart();
    renderProducts();
    toast('4 Creator stack tools added to your cart');
  };
}

/* --------------------------------------------------------------------------
   INITIALIZATION
   -------------------------------------------------------------------------- */
renderCategories();
const hasPreRenderedCatalog = ($('#productGrid')?.children.length || 0) === products.length;
const needsInitialProductRender =
  !hasPreRenderedCatalog ||
  state.currency !== 'PKR' ||
  state.category !== 'All' ||
  !!state.query ||
  state.cart.length > 0 ||
  state.favorites.length > 0 ||
  ($('#sortSelect') && $('#sortSelect').value !== 'featured');
if (needsInitialProductRender) {
  renderProducts();
} else {
  productsRendered = true;
  renderFilters();
  syncCatalogVisibility();
}
updateCart();
updateCompare();

// URL parameter deep-linking support for category, search, and finder
try {
  const urlParams = new URLSearchParams(window.location.search);
  const qParam = urlParams.get('q') || urlParams.get('search');
  const catParam = urlParams.get('category');
  const findParam = urlParams.get('find') || urlParams.get('intent');
  if (catParam) {
    state.category = catParam;
    renderProducts();
  } else if (qParam) {
    state.query = qParam;
    const sInput = $('#heroSearch');
    if (sInput) sInput.value = qParam;
    renderProducts();
  }
  if (findParam) {
    state.finder.intent = findParam.toLowerCase();
    openFinder();
    finderStep(2);
  } else if (window.location.hash === '#finderModal' || window.location.hash === '#finder') {
    openFinder();
  }
} catch (e) {}

// Defer 3D initialization to avoid blocking LCP. Mobile keeps the visual
// centerpiece static so touch scrolling and the first render stay responsive.
const enable3dEffects = !window.matchMedia('(max-width: 768px)').matches;
if (enable3dEffects) {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      init3dHero();
      init3dCards();
    });
  } else {
    setTimeout(() => {
      init3dHero();
      init3dCards();
    }, 0);
  }
}

// ── Pakistan AI Bundle & Savings Calculator ──
function initBundleCalculator() {
  const container = document.getElementById('calcToolsList');
  if (!container) return;

  const popularBundleIds = ['chatgpt', 'claude', 'canva', 'cursor', 'perplexity', 'allinone', 'elevenlabs', 'gemini', 'capcut', 'adobe', 'leonardo', 'notion', 'nordvpn'];
  const calcTools = products.filter(p => popularBundleIds.includes(p.id));

  let selectedIds = new Set(['chatgpt', 'claude', 'canva']); // default selection

  function renderTools() {
    container.innerHTML = calcTools.map(tool => {
      const isSel = selectedIds.has(tool.id);
      return `
        <label class="calc-tool-item ${isSel ? 'selected' : ''}" data-id="${tool.id}">
          <input type="checkbox" class="calc-checkbox" ${isSel ? 'checked' : ''}>
          <img src="${officialLogos[tool.id] || tool.logo}" width="28" height="28" style="border-radius:6px; object-fit:contain;" alt="${tool.name}">
          <div class="calc-tool-info">
            <b>${tool.name}</b>
            <span>Rs. ${tool.price.toLocaleString()}</span>
          </div>
        </label>
      `;
    }).join('');

    container.querySelectorAll('.calc-tool-item').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.tagName !== 'INPUT') {
          const chk = el.querySelector('input');
          chk.checked = !chk.checked;
        }
        const id = el.dataset.id;
        const isChecked = el.querySelector('input').checked;
        if (isChecked) {
          selectedIds.add(id);
          el.classList.add('selected');
        } else {
          selectedIds.delete(id);
          el.classList.remove('selected');
        }
        updateTotals();
      });
    });
  }

  function updateTotals() {
    const selected = calcTools.filter(p => selectedIds.has(p.id));
    const countEl = document.getElementById('calcCount');
    const offEl = document.getElementById('calcOfficialTotal');
    const ourEl = document.getElementById('calcOurTotal');
    const badgeEl = document.getElementById('calcSavingsBadge');
    const btnEl = document.getElementById('calcWhatsAppBtn');

    if (countEl) countEl.textContent = `${selected.length} tool${selected.length === 1 ? '' : 's'}`;

    const ourTotal = selected.reduce((sum, p) => sum + p.price, 0);
    const offTotal = selected.reduce((sum, p) => sum + (p.oldPrice || (p.price * 1.6)), 0);
    const savings = Math.max(0, offTotal - ourTotal);
    const pct = offTotal > 0 ? Math.round((savings / offTotal) * 100) : 0;

    if (offEl) offEl.textContent = `Rs. ${Math.round(offTotal).toLocaleString()}`;
    if (ourEl) ourEl.textContent = `Rs. ${ourTotal.toLocaleString()}`;

    if (badgeEl) {
      if (selected.length > 0 && savings > 0) {
        badgeEl.style.display = 'block';
        badgeEl.innerHTML = `🎉 You Save Rs. ${Math.round(savings).toLocaleString()} (${pct}% OFF)`;
      } else {
        badgeEl.style.display = 'none';
      }
    }

    if (btnEl) {
      const names = selected.map(p => p.name).join(', ');
      const msg = encodeURIComponent(`Hi AI Tool Gems, I want to order this custom AI bundle:\nTools: ${names}\nTotal Price: Rs. ${ourTotal.toLocaleString()}\nPayment: EasyPaisa / JazzCash`);
      btnEl.href = `https://wa.me/923236715731?text=${msg}`;
    }
  }

  renderTools();
  updateTotals();
}

if ('requestIdleCallback' in window) {
  requestIdleCallback(initBundleCalculator, { timeout: 1500 });
} else {
  setTimeout(initBundleCalculator, 0);
}

function initPaymentDisclosure() {
  const disclosure = document.getElementById('paymentMethodsDisclosure');
  if (!disclosure) return;
  const summary = disclosure.querySelector('.payment-disclosure-summary');
  const hint = disclosure.querySelector('.disclosure-toggle-hint');
  const updateAria = () => {
    const isOpen = disclosure.open;
    if (summary) summary.setAttribute('aria-expanded', String(isOpen));
    if (hint) hint.textContent = isOpen ? 'Collapse ▴' : 'Details ▾';
  };
  disclosure.addEventListener('toggle', updateAria);
  updateAria();
}
initPaymentDisclosure();
if (state.favorites.length > 0) {
  syncAllFavorites();
}



function setCurrency(curr) {
  state.currency = curr;
  try {
    localStorage.setItem('atg-currency', curr);
  } catch (_) {}
  document.querySelectorAll('.currency-btn').forEach(btn => {
    const active = btn.dataset.currency === curr;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  renderProducts();
  updateCart();
}

function initCurrencySwitcher() {
  document.querySelectorAll('.currency-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const curr = btn.dataset.currency;
      if (curr && curr !== state.currency) {
        setCurrency(curr);
      }
    });
  });
  // Sync initial state
  document.querySelectorAll('.currency-btn').forEach(btn => {
    const active = btn.dataset.currency === state.currency;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

initCurrencySwitcher();

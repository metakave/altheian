import asyncio
from datetime import datetime, timedelta
from app.db.database import engine, Base, AsyncSessionLocal
from app.db.models import Outlet, Article, Topic, TopicArticle
from app.ingestion.scraper import get_url_hash

async def seed():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as db:
        # 1. Outlets
        outlets_data = [
            {"name": "Prothom Alo", "slug": "prothom-alo", "domain": "prothomalo.com", "default_language": "bn"},
            {"name": "The Daily Star", "slug": "the-daily-star", "domain": "thedailystar.net", "default_language": "en"},
            {"name": "bdnews24", "slug": "bdnews24", "domain": "bdnews24.com", "default_language": "bn"},
            {"name": "Kaler Kantho", "slug": "kaler-kantho", "domain": "kalerkantho.com", "default_language": "bn"},
            {"name": "Dhaka Tribune", "slug": "dhaka-tribune", "domain": "dhakatribune.com", "default_language": "en"},
            {"name": "Bangla Tribune", "slug": "bangla-tribune", "domain": "banglatribune.com", "default_language": "bn"},
            {"name": "Daily Ittefaq", "slug": "daily-ittefaq", "domain": "ittefaq.com.bd", "default_language": "bn"},
            {"name": "Naya Diganta", "slug": "naya-diganta", "domain": "dailynayadiganta.com", "default_language": "bn"},
            {"name": "Jugantor", "slug": "jugantor", "domain": "jugantor.com", "default_language": "bn"},
            {"name": "Samakal", "slug": "samakal", "domain": "samakal.com", "default_language": "bn"}
        ]
        outlets = {}
        for o_data in outlets_data:
            outlet = Outlet(**o_data)
            db.add(outlet)
            await db.flush()
            outlets[outlet.slug] = outlet

        # -------------------------------------------------------------------------------------------------
        # TOPIC 1: Bangladesh-China Bilateral Agreements (The Primary Example from Nadia Islam's proposal)
        # -------------------------------------------------------------------------------------------------
        topic1 = Topic(
            slug="bangladesh-china-cooperation-agreements-financing-scrutiny",
            category="foreign_affairs",
            status="published",
            is_featured=True,
            view_count=1850,
            first_reported_at=datetime.utcnow() - timedelta(hours=22),
            published_at=datetime.utcnow() - timedelta(hours=18),
            neutral_headline_en="Bangladesh and China announce new areas of cooperation; details of financing remain undisclosed",
            neutral_headline_bn="বাংলাদেশ ও চীনের মধ্যে নতুন সহযোগিতার ক্ষেত্র ঘোষণা, অর্থায়নের শর্তাবলী এখনো অপ্রকাশিত",
            neutral_summary_en="Several Bangladeshi outlets reported that Bangladesh and China concluded high-level talks in Beijing, signing MoUs across trade, infrastructure, and regional connectivity. Officials framed the visit positively, though available reports disclose limited details on financing terms, sovereign debt exposure, or parliamentary review.",
            neutral_summary_bn="বেশ কয়েকটি জাতীয় গণমাধ্যমের প্রতিবেদন অনুযায়ী, বাংলাদেশ ও চীনের মধ্যে বাণিজ্য, অবকাঠামো ও আঞ্চলিক সংযোগ নিয়ে উচ্চপর্যায়ের সমঝোতা স্মারক স্বাক্ষরিত হয়েছে। সরকারি প্রতিনিধিরা আলোচনাকে ইতিবাচক হিসেবে তুলে ধরলেও, অর্থায়নের সুদের হার, সার্বভৌম ঋণের দায়বদ্ধতা বা সংসদীয় পর্যালোচনার সুনির্দিষ্ট তথ্য প্রকাশ করা হয়নি।",
            evidence_box={
                "known": [
                    {"en": "Official high-level bilateral summit took place in Beijing between executive delegations.", "bn": "বেইজিংয়ে দুই দেশের উচ্চপর্যায়ের প্রতিনিধিদলের মধ্যে আনুষ্ঠানিক দ্বিপাক্ষিক শীর্ষ বৈঠক অনুষ্ঠিত হয়েছে।"},
                    {"en": "Multiple MoUs on trade facilitation, infrastructure support, and renewable energy were formally exchanged.", "bn": "বাণিজ্য সুবিধা, অবকাঠামো সহায়তা ও নবায়নযোগ্য জ্বালানি সংক্রান্ত একাধিক সমঝোতা স্মারক বিনিময় হয়েছে।"},
                    {"en": "Statements were officially published by the Ministry of Foreign Affairs (MoFA) and the Chinese State Council.", "bn": "পররাষ্ট্র মন্ত্রণালয় (MoFA) এবং চীনা রাষ্ট্রীয় পরিষদ থেকে আনুষ্ঠানিক প্রেস বিজ্ঞপ্তি প্রকাশ করা হয়েছে।"}
                ],
                "claimed": [
                    {"en": "Officials claimed initiatives would boost Bangladesh-China trade volume by up to $5 billion.", "bn": "কর্মকর্তাদের দাবি, এই উদ্যোগের ফলে দ্বিপাক্ষিক বাণিজ্য পাঁচ বিলিয়ন ডলার পর্যন্ত বৃদ্ধি পাবে।"},
                    {"en": "State news agency reported complete alignment with regional connectivity and industrial modernization goals.", "bn": "রাষ্ট্রীয় সংবাদ সংস্থা একে আঞ্চলিক সংযোগ ও শিল্প আধুনিকায়নের সাথে যুগোপযোগী সংযোগ হিসেবে দাবি করেছে।"}
                ],
                "unclear": [
                    {"en": "Exact interest rates, sovereign repayment obligations, and grace periods for infrastructure loans.", "bn": "অবকাঠামো ঋণের সুনির্দিষ্ট সুদের হার, সার্বভৌম পরিশোধের দায় ও গ্রেস পিরিয়ড।"},
                    {"en": "Whether full legal texts of all MoUs will be tabled before Parliament for formal scrutiny.", "bn": "স্বাক্ষরিত সমঝোতা স্মারকগুলোর পূর্ণাঙ্গ আইনি বয়ান জাতীয় সংসদে পর্যালোচনার জন্য উপস্থাপন করা হবে কিনা।"},
                    {"en": "Environmental impact assessments and local labor quotas in proposed special industrial zones.", "bn": "প্রস্তাবিত বিশেষ অর্থনৈতিক অঞ্চলে পরিবেশগত প্রভাব ও দেশীয় শ্রমিকদের জন্য সংরক্ষিত কর্মসংস্থানের অনুপাত।"}
                ]
            },
            discrepancies=[
                {
                    "title_en": "Contradiction in Total Count of Signed Instruments (13 vs 17 MoUs)",
                    "title_bn": "স্বাক্ষরিত চুক্তির সংখ্যা নিয়ে অসঙ্গতি (১৩ বনাম ১৭টি সমঝোতা স্মারক)",
                    "description_en": "Outlets published differing counts of signed documents. bdnews24 and The Daily Star cited 13 government-level MoUs, while Kaler Kantho and state agency copy reported 17 total agreements, likely counting supplementary party-to-party documents.",
                    "description_bn": "স্বাক্ষরিত দলিলের মোট সংখ্যা নিয়ে সংবাদমাধ্যমগুলোর প্রতিবেদনে ভিন্নতা রয়েছে। বিডিনিউজ২৪ ও ডেইলি স্টার ১৩টি সরকারি পর্যায়ের স্মারকের কথা বললেও, কালের কণ্ঠ ও রাষ্ট্রীয় সংবাদ সংস্থা ১৭টি দলিলের কথা উল্লেখ করেছে।",
                    "is_unresolved": True,
                    "unresolved_reasoning_en": "Available published communiques do not distinguish between legally binding intergovernmental pacts and supplementary commercial letters of intent.",
                    "unresolved_reasoning_bn": "সরকারি প্রেস বিজ্ঞপ্তিতে আন্তঃরাষ্ট্রীয় বাধ্যতামূলক চুক্তি এবং সম্পূরক বাণিজ্যিক সম্মতিপত্রের মধ্যে স্পষ্ট পার্থক্য না করায় সংখ্যাটি এখনো চূড়ান্তভাবে স্পষ্ট নয়।",
                    "competing_claims": [
                        {"outlet": "bdnews24", "claim": "13 inter-ministerial MoUs signed in bilateral protocol session."},
                        {"outlet": "The Daily Star", "claim": "13 formal MoUs confirmed by MoFA; 4 supplementary corporate letters pending cabinet sign-off."},
                        {"outlet": "Kaler Kantho", "claim": "Historic 17 bilateral documents and financial pacts concluded."}
                    ]
                },
                {
                    "title_en": "Discrepancy in Meeting Duration & Depth of Deliberations",
                    "title_bn": "বৈঠকের সময়সীমা ও আলোচনার গভীরতা নিয়ে অমিল",
                    "description_en": "Prothom Alo noted a brief formal session of 90 minutes followed by a state banquet, whereas state agency reports depicted an extensive 4-hour marathon strategic dialogue.",
                    "description_bn": "প্রথম আলো ৯০ মিনিটের সংক্ষিপ্ত আনুষ্ঠানিক বৈঠক ও মধ্যাহ্নভোজের কথা উল্লেখ করলেও রাষ্ট্রীয় প্রচারমাধ্যম একে চার ঘণ্টার দীর্ঘ কৌশলগত সংলাপ হিসেবে চিত্রিত করেছে।",
                    "is_unresolved": True,
                    "unresolved_reasoning_en": "Differing outlets conflated official bilateral plenary time with total ceremonial and reception events.",
                    "unresolved_reasoning_bn": "মূল দ্বিপাক্ষিক আলোচনা ও আনুষ্ঠানিক সংবর্ধনার মোট সময়সীমাকে ভিন্ন ভিন্নভাবে গণনা করায় এই বৈপরীত্য তৈরি হয়েছে।",
                    "competing_claims": [
                        {"outlet": "Prothom Alo", "claim": "Formal plenary bilateral lasted approximately 1.5 hours before banquet."},
                        {"outlet": "BSS / Agency Copy", "claim": "Over four hours of comprehensive strategic deliberation conducted."}
                    ]
                }
            ],
            coverage_gaps=[
                {
                    "gap_en": "Absence of sovereign debt risk and external balance of payments sustainability assessments.",
                    "gap_bn": "সার্বভৌম ঋণঝুঁকি বা বৈদেশিক লেনদেনের ভারসাম্য সংক্রান্ত কোনো স্বাধীন বিশ্লেষণ নেই।",
                    "category": "financial"
                },
                {
                    "gap_en": "Zero reaction or policy critique gathered from parliamentary opposition or political parties.",
                    "gap_bn": "সংসদীয় বিরোধী দল বা অন্যান্য রাজনৈতিক দলের কোনো প্রতিক্রিয়া নেওয়া হয়নি।",
                    "category": "scrutiny"
                },
                {
                    "gap_en": "No published independent environmental or community displacement impact analysis for energy plants.",
                    "gap_bn": "বিদ্যুৎ কেন্দ্র ও শিল্পাঞ্চলগুলোর পরিবেশগত প্রভাব বা স্থানীয় জনগোষ্ঠীর পুনর্বাসন নিয়ে কোনো সমীক্ষা নেই।",
                    "category": "environmental"
                }
            ],
            missing_voices=[
                {
                    "voice_category": "independent_experts",
                    "description_en": "Independent macroeconomists and debt specialists were absent from the reporting.",
                    "description_bn": "স্বতন্ত্র অর্থনীতিবিদ ও আন্তর্জাতিক ঋণ বিশেষজ্ঞদের কোনো মূল্যায়ন নেওয়া হয়নি।",
                    "significance": "Essential to evaluate commercial loan terms and debt servicing ratios against public foreign reserves."
                },
                {
                    "voice_category": "opposition",
                    "description_en": "Opposition political parties and civic coalitions were not consulted for counter-perspectives.",
                    "description_bn": "বিরোধী রাজনৈতিক দল বা নাগরিক সমাজের প্রতিনিধিদের কোনো মতামত অন্তর্ভুক্ত ছিল না।",
                    "significance": "Democratic norms require parliamentary and multiparty scrutiny of major foreign commitments."
                },
                {
                    "voice_category": "environmental_specialists",
                    "description_en": "Environmental scientists and ecology researchers were not interviewed regarding power grid projects.",
                    "description_bn": "বিদ্যুৎ সঞ্চালন ও শিল্পাঞ্চল প্রকল্পের পরিবেশগত ভারসাম্য নিয়ে পরিবেশবিদদের মতামত নেই।",
                    "significance": "Crucial to understand long-term impacts on rivers, agricultural lands, and climate resilience."
                }
            ],
            public_interest_questions=[
                {
                    "question_en": "What proportion of financing carries non-concessional commercial interest rates, and what are the default penalty covenants?",
                    "question_bn": "প্রস্তাবিত অর্থায়নের কতটা অংশ বাণিজ্যিক চড়া সুদের এবং খেলাপি হওয়ার ক্ষেত্রে সার্বভৌম শর্ত কী?",
                    "target_institution": "Economic Relations Division (ERD) & Ministry of Finance",
                    "rationale_en": "Sovereign debt repayments directly burden future generations of taxpayers and foreign currency reserves.",
                    "rationale_bn": "সার্বভৌম ঋণের কিস্তি সরাসরি জনগণের করের অর্থ ও জাতীয় রিজার্ভের ওপর চাপ সৃষ্টি করে।"
                },
                {
                    "question_en": "Will the full texts of the signed bilateral agreements be tabled before the Parliamentary Standing Committee for Foreign Affairs?",
                    "question_bn": "স্বাক্ষরিত দ্বিপাক্ষিক চুক্তির পূর্ণাঙ্গ আইনি বয়ান কি পররাষ্ট্র মন্ত্রণালয় সম্পর্কিত সংসদীয় স্থায়ী কমিটিতে উত্থাপন করা হবে?",
                    "target_institution": "Parliament Secretariat & Ministry of Foreign Affairs",
                    "rationale_en": "Constitutional governance mandates transparency and legislative oversight over major inter-state commitments.",
                    "rationale_bn": "রাষ্ট্রীয় গুরুত্বপূর্ণ চুক্তির স্বচ্ছতা ও জবাবদিহিতা নিশ্চিত করতে সংসদীয় তদারকি বাধ্যতামূলক।"
                }
            ],
            timeline=[
                {"time": "10:15 AM", "outlet": "bdnews24", "headline": "Bangladesh, China hold bilateral talks in Beijing", "tone": "neutral"},
                {"time": "11:20 AM", "outlet": "The Daily Star", "headline": "Dhaka signs 13 MoUs in Beijing; financing specifics awaited", "tone": "analytical"},
                {"time": "01:00 PM", "outlet": "Prothom Alo", "headline": "বাংলাদেশ-চীন শীর্ষ বৈঠক: অবকাঠামো ও বাণিজ্য খাতে জোর", "tone": "neutral"},
                {"time": "03:45 PM", "outlet": "Kaler Kantho", "headline": "ঐতিহাসিক সাফল্যে বেইজিং সফর: ১৭ সমঝোতা স্মারক স্বাক্ষর", "tone": "celebratory"}
            ]
        )
        db.add(topic1)
        await db.flush()

        # Topic 1 Articles with full parameters
        topic1_articles_spec = [
            {
                "outlet": outlets["the-daily-star"],
                "url": "https://www.thedailystar.net/news/bangladesh/diplomacy/news/bangladesh-china-cooperation-beijing-368291",
                "title": "Dhaka signs 13 MoUs in Beijing; financing specifics awaited",
                "author": "Diplomatic Correspondent",
                "article_type": "news",
                "content_text": "Bangladesh and China agreed to expand cooperation across infrastructure and energy. However, officials did not release exact financing terms or whether loans are concessional.",
                "emphasis_en": "Emphasized fiscal opacity, absence of grant components, and macroeconomic scrutiny over debt viability.",
                "emphasis_bn": "আর্থিক অস্বচ্ছতা, অনুদানের অভাব এবং ঋণ পরিশোধের সক্ষমতা নিয়ে সামষ্টিক অর্থনৈতিক উদ্বেগকে প্রাধান্য দিয়েছে।",
                "framing_en": "Analytical and cautionary. Probes official announcements by juxtaposing them with sovereign debt obligations and economist warnings.",
                "framing_bn": "বিশ্লেষণধর্মী ও সতর্কতাযুক্ত। ঋণশর্ত ও সার্বভৌম ঋণের স্বচ্ছতার অভাবকে গুরুত্ব দিয়ে স্বাধীন পর্যবেক্ষকদের মূল্যায়ন তুলে ধরেছে।",
                "tone": "analytical",
                "tendency": "analytical",
                "tendency_reasoning_en": "Focuses on accountability, interrogates institutional debt disclosure, and prioritizes transparency over celebratory claims.",
                "tendency_reasoning_bn": "উচ্ছ্বাসপূর্ণ দাবির চেয়ে প্রাতিষ্ঠানিক জবাবদিহিতা, ঋণ পরিশোধের ঝুঁকি ও নাগরিক স্বচ্ছতাকে প্রাধান্য দিয়েছে।",
                "confidence": "high confidence",
                "reported_claims": [
                    "Officials announced 13 intergovernmental memorandums were agreed upon.",
                    "Ministry noted discussions on bilateral local-currency trade settlements."
                ],
                "quoted_entities": ["Foreign Secretary", "Centre for Policy Dialogue (CPD) Economist", "Diplomatic Envoy"],
                "relied_on_official_statements": False,
                "included_independent_voices": ["independent_experts"],
                "quotes": [
                    "Details of loan financing and grace periods were withheld from the initial joint communique.",
                    "Independent economists urge caution on commercial interest rates exceeding SOFR benchmarks."
                ],
                "omissions": ["Omitted cultural exchange protocols", "Did not quote Chinese ambassador directly"]
            },
            {
                "outlet": outlets["prothom-alo"],
                "url": "https://www.prothomalo.com/bangladesh/diplomacy/article-china-bangladesh-meeting",
                "title": "বাংলাদেশ-চীন শীর্ষ বৈঠক: অবকাঠামো ও বাণিজ্য খাতে জোর",
                "author": "কূটনৈতিক প্রতিবেদক",
                "article_type": "news",
                "content_text": "বেইজিংয়ে দুই দেশের শীর্ষ প্রতিনিধিদের মধ্যে দ্বিপাক্ষিক আলোচনা হয়েছে। বাণিজ্য বৈষম্য হ্রাস এবং মুক্ত বাণিজ্য চুক্তির সম্ভাব্যতা নিয়ে আলোচনা হয়েছে বলে জানিয়েছেন কর্মকর্তারা।",
                "emphasis_en": "Emphasized trade deficit reduction, duty-free market access negotiations, and official diplomatic protocols.",
                "emphasis_bn": "বাণিজ্য ঘাটতি হ্রাস, শুল্কমুক্ত বাণিজ্য সুবিধা এবং আনুষ্ঠানিক কূটনৈতিক প্রটোকলকে প্রাধান্য দিয়েছে।",
                "framing_en": "Balanced diplomatic dispatch. Relies heavily on Ministry of Foreign Affairs communiques while adhering to standard factual reporting.",
                "framing_bn": "ভারসাম্যপূর্ণ কূটনৈতিক প্রতিবেদন। মূলত পররাষ্ট্র মন্ত্রণালয়ের বিবৃতির ওপর ভিত্তি করে নিরপেক্ষভাবে তথ্য উপস্থাপন করেছে।",
                "tone": "neutral",
                "tendency": "official-source-heavy",
                "tendency_reasoning_en": "Overwhelming reliance on official foreign ministry press briefings without conducting critical inquiries into fiscal covenants.",
                "tendency_reasoning_bn": "মূলত সরকারি প্রেস ব্রিফিংয়ের ওপর নির্ভর করায় ঋণের শর্ত নিয়ে কোনো স্বাধীন অনুসন্ধানমূলক প্রশ্ন অন্তর্ভুক্ত করেনি।",
                "confidence": "high confidence",
                "reported_claims": [
                    "Negotiations explored feasibility of comprehensive economic partnership agreement.",
                    "Both nations agreed to cooperate on cross-border digital payments."
                ],
                "quoted_entities": ["Foreign Ministry Spokesperson", "Commerce Minister"],
                "relied_on_official_statements": True,
                "included_independent_voices": ["none"],
                "quotes": [
                    "বাণিজ্য বৈষম্য কমাতে দ্বিপাক্ষিক শুল্কমুক্ত সুবিধার পরিধি বাড়ানোর বিষয়ে একমত হয়েছেন দুই নেতা।"
                ],
                "omissions": ["Omitted debt repayment grace period details", "Omitted independent economic risk assessment"]
            },
            {
                "outlet": outlets["kaler-kantho"],
                "url": "https://www.kalerkantho.com/online/national/china-visit-agreements",
                "title": "ঐতিহাসিক সাফল্যে বেইজিং সফর: ১৭ সমঝোতা স্মারক স্বাক্ষর",
                "author": "নিজস্ব প্রতিবেদক",
                "article_type": "news",
                "content_text": "চীন সফরে অভূতপূর্ব কূটনৈতিক সাফল্য লাভ করেছে বাংলাদেশ। ১৭টি দ্বিপাক্ষিক চুক্তি স্বাক্ষরের মাধ্যমে দুই দেশের বন্ধুত্ব নতুন মাত্রায় পৌঁছেছে বলে জানিয়েছেন প্রতিনিধিরা।",
                "emphasis_en": "Emphasized diplomatic triumph, historic friendship, and celebratory framing of mega-infrastructure pledges.",
                "emphasis_bn": "কূটনৈতিক সাফল্য, ঐতিহাসিক বন্ধুত্বপূর্ণ সম্পর্ক এবং মেগা অবকাঠামো তহবিলের উচ্ছ্বাসপূর্ণ ঘোষণাকে প্রাধান্য দিয়েছে।",
                "framing_en": "Celebratory and promotional headline framing. Employs superlatives and presents executive pledges as unassailable milestones.",
                "framing_bn": "প্রশংসাসূচক ও প্রচারধর্মী উপস্থাপন। রাষ্ট্রীয় সাফল্যকে অতিরঞ্জিত করে ১৭টি নথির আইনি বাধ্যতামূলক প্রকৃতি ব্যাখ্যা ব্যতিরেকে প্রকাশ করেছে।",
                "tone": "celebratory",
                "tendency": "government-friendly",
                "tendency_reasoning_en": "Uncritically reproduces government press statements with superlative adjectives and complete omission of financial risks.",
                "tendency_reasoning_bn": "প্রশংসাসূচক বিশেষণের ব্যবহার এবং আর্থিক ঝুঁকির প্রশ্ন সম্পূর্ণ এড়িয়ে সরকারি প্রেস রিলিজ হুবহু প্রচার করেছে।",
                "confidence": "high confidence",
                "reported_claims": [
                    "Bilateral summit unlocked unprecedented diplomatic and financial breakthrough.",
                    "Over 17 major economic cooperation instruments concluded."
                ],
                "quoted_entities": ["Cabinet Minister", "Bilateral Friendship Committee Chair"],
                "relied_on_official_statements": True,
                "included_independent_voices": ["none"],
                "quotes": [
                    "এই সফর দুই বন্ধুপ্রতিম দেশের সম্পর্কের ইতিহাসে এক অনন্য সোনালী অধ্যায়ের সূচনা করেছে।"
                ],
                "omissions": ["Omitted sovereign debt burden", "Omitted all opposition critiques", "Did not clarify non-binding nature of letters"]
            },
            {
                "outlet": outlets["bdnews24"],
                "url": "https://bdnews24.com/bangladesh/dhaka-beijing-mou-announcement",
                "title": "Bangladesh, China sign 13 MoUs to bolster trade, connectivity",
                "author": "Staff Correspondent",
                "article_type": "news",
                "content_text": "Representatives from Bangladesh and China signed 13 MoUs at the Great Hall of the People on Tuesday afternoon covering transport, green energy, and technology transfer.",
                "emphasis_en": "Emphasized concise chronological sequence of signing ceremonies and exact listing of bilateral subjects.",
                "emphasis_bn": "চুক্তি স্বাক্ষরের ধারাবাহিক সময়ক্রম এবং বিষয়ভিত্তিক তালিকার ওপর গুরুত্বারোপ করেছে।",
                "framing_en": "Wire agency style factual brevity. Strict reporting of ministerial signings without analytical critique or celebratory bias.",
                "framing_bn": "সংবাদ সংস্থা শৈলীর সংক্ষিপ্ত প্রতিবেদন। কোনো সম্পাদকীয় রঙ বা উচ্ছ্বাস ছাড়া কেবল তথ্যভিত্তিক সারসংক্ষেপ।",
                "tone": "neutral",
                "tendency": "centrist",
                "tendency_reasoning_en": "Adheres strictly to verifiable facts, maintains measured language, and avoids ideological or promotional commentary.",
                "tendency_reasoning_bn": "যাচাইকৃত তথ্যের মধ্যে সীমাবদ্ধ থেকে পরিমিত ভাষায় সংবাদ উপস্থাপন করেছে এবং কোনো দলীয় বা প্রচারধর্মী বয়ান নেয়নি।",
                "confidence": "high confidence",
                "reported_claims": [
                    "13 MoUs formally signed between ministry delegations.",
                    "Agreements span green energy, rail infrastructure, and tariff-free exports."
                ],
                "quoted_entities": ["Director General of MOFA", "Chinese Protocol Chief"],
                "relied_on_official_statements": True,
                "included_independent_voices": ["none"],
                "quotes": [
                    "The agreements formally cover green energy, transport connectivity, and educational exchange."
                ],
                "omissions": ["Did not conduct independent verification of loan financing covenants"]
            }
        ]

        for spec in topic1_articles_spec:
            url_hash = get_url_hash(spec["url"])
            art = Article(
                outlet_id=spec["outlet"].id,
                url_hash=url_hash,
                original_url=spec["url"],
                title=spec["title"],
                author=spec["author"],
                article_type=spec["article_type"],
                content_text=spec["content_text"],
                published_at=datetime.utcnow() - timedelta(hours=18),
                language="bn" if spec["outlet"].default_language == "bn" else "en"
            )
            db.add(art)
            await db.flush()

            ta = TopicArticle(
                topic_id=topic1.id,
                article_id=art.id,
                emphasis_en=spec["emphasis_en"],
                emphasis_bn=spec["emphasis_bn"],
                framing_analysis_en=spec["framing_en"],
                framing_analysis_bn=spec["framing_bn"],
                tone=spec["tone"],
                tendency=spec["tendency"],
                tendency_reasoning_en=spec["tendency_reasoning_en"],
                tendency_reasoning_bn=spec["tendency_reasoning_bn"],
                confidence_level=spec["confidence"],
                reported_claims=spec["reported_claims"],
                quoted_entities=spec["quoted_entities"],
                relied_on_official_statements=spec["relied_on_official_statements"],
                included_independent_voices=spec["included_independent_voices"],
                quotes_featured=spec["quotes"],
                omissions=spec["omissions"]
            )
            db.add(ta)

        # -------------------------------------------------------------------------------------------------
        # TOPIC 2: ACC Probe into 73 Illicit Overseas Assets
        # -------------------------------------------------------------------------------------------------
        topic2 = Topic(
            slug="acc-probe-73-illicit-overseas-assets-corruption-scrutiny",
            category="politics",
            status="published",
            is_featured=True,
            view_count=1420,
            first_reported_at=datetime.utcnow() - timedelta(days=1, hours=8),
            published_at=datetime.utcnow() - timedelta(days=1),
            neutral_headline_en="ACC initiates inquiry into 73 individuals over alleged offshore assets; questions surface over enforcement equity",
            neutral_headline_bn="বিদেশে অবৈধ সম্পদ অর্জনের অভিযোগে ৭৩ জনের বিরুদ্ধে দুদকের অনুসন্ধান শুরু, সমতা ও স্বচ্ছতা নিয়ে প্রশ্ন",
            neutral_summary_en="The Anti-Corruption Commission announced preliminary investigations into 73 politically connected individuals and businessmen accused of laundering money through offshore jurisdictions. Outlets differed on whether the probe represents an impartial institutional purge or a selective enforcement strategy targeting specific factions.",
            neutral_summary_bn="বিদেশে অর্থপাচার ও বেনামি সম্পদ গড়ার অভিযোগে ৭৩ জন রাজনীতিবিদ ও ব্যবসায়ীর বিরুদ্ধে অনুসন্ধান শুরু করেছে দুর্নীতি দমন কমিশন (দুদক)। বিভিন্ন গণমাধ্যমের বিশ্লেষণে প্রশ্ন উঠেছে—এটি কি দুর্নীতির বিরুদ্ধে সামগ্রিক প্রাতিষ্ঠানিক ব্যবস্থা, নাকি নির্দিষ্ট কিছু গোষ্ঠীকে লক্ষ্য করে বাছাইকৃত অনুসন্ধান।",
            evidence_box={
                "known": [
                    {"en": "ACC formed an 8-member special inquiry panel headed by a Director-level investigator.", "bn": "দুদকের একজন পরিচালকের নেতৃত্বে ৮ সদস্যের বিশেষ অনুসন্ধান দল গঠন করা হয়েছে।"},
                    {"en": "Letters were sent to the Bangladesh Financial Intelligence Unit (BFIU) requesting overseas transaction records.", "bn": "বিদেশে লেনদেনের তথ্য চেয়ে বাংলাদেশ ফিন্যান্সিয়াল ইন্টেলিজেন্স ইউনিটের (বিএফআইইউ) কাছে চিঠি পাঠানো হয়েছে।"}
                ],
                "claimed": [
                    {"en": "ACC chairman stated no individual would receive impunity regardless of political stature.", "bn": "দুদক চেয়ারম্যান দাবি করেছেন রাজনৈতিক পরিচয় নির্বিশেষে কাউকে ছাড় দেওয়া হবে না।"},
                    {"en": "Civil society groups claimed earlier lists yielded zero convictions and recovery of laundered funds.", "bn": "নাগরিক সমাজের দাবি, পূর্ববর্তী তালিকাগুলোর বেশিরভাগেই কোনো অর্থ উদ্ধার বা কার্যকর শাস্তি হয়নি।"}
                ],
                "unclear": [
                    {"en": "Criteria used to select the 73 names while excluding hundreds flagged in international leaks.", "bn": "আন্তর্জাতিক অনুসন্ধানে প্রকাশিত শত শত নামের মধ্য থেকে এই ৭৩ জনকে কোন মানদণ্ডে বাছাই করা হলো তা স্পষ্ট নয়।"},
                    {"en": "Timeline for mutual legal assistance treaty (MLAT) requests to jurisdictions like Dubai and London.", "bn": "দুবাই বা লন্ডনের মতো দেশগুলো থেকে তথ্য পেতে পারস্পরিক আইনি সহায়তা (এমএলএটি) পাঠানোর সময়সীমা কত।"}
                ]
            },
            discrepancies=[
                {
                    "title_en": "Divergence in Total Laundering Estimates ($1.2B vs $3.5B)",
                    "title_bn": "পাচারকৃত অর্থের আনুমানিক পরিমাণে তারতম্য (১.২ বিলিয়ন বনাম ৩.৫ বিলিয়ন ডলার)",
                    "description_en": "Newspapers reported widely conflicting figures regarding the estimated illicit outflow attributed to the 73 suspects.",
                    "description_bn": "অভিযুক্ত ৭৩ জনের পাচার করা অর্থের মোট পরিমাণ নিয়ে পত্রিকাগুলোতে ব্যাপক অসঙ্গতিপূর্ণ সংখ্যা প্রকাশিত হয়েছে।",
                    "is_unresolved": True,
                    "unresolved_reasoning_en": "BFIU intelligence reports remain classified under Official Secrets protocols, preventing independent calculation.",
                    "unresolved_reasoning_bn": "বিএফআইইউ-এর গোয়েন্দা প্রতিবেদনগুলো অপ্রকাশিত থাকায় প্রকৃত আর্থিক পরিমাণ নিরপেক্ষভাবে নির্ধারণ করা সম্ভব নয়।",
                    "competing_claims": [
                        {"outlet": "The Daily Star", "claim": "Conservative estimate of BDT 14,000 crore ($1.2 billion) verified across 4 banks."},
                        {"outlet": "Daily Ittefaq", "claim": "Total offshore asset valuation exceeds BDT 42,000 crore ($3.5 billion) across luxury real estate."}
                    ]
                }
            ],
            coverage_gaps=[
                {
                    "gap_en": "Absence of legal expert critique regarding systemic loopholes in money laundering conviction laws.",
                    "gap_bn": "মানি লন্ডারিং প্রতিরোধ আইনে সাজার দুর্বলতা নিয়ে কোনো আইন বিশেষজ্ঞের মতামত নেই।",
                    "category": "legal"
                },
                {
                    "gap_en": "Omission of institutional accountability metrics regarding why regulatory agencies failed to halt the transfers initially.",
                    "gap_bn": "কেন্দ্রীয় ব্যাংক ও রাজস্ব বিভাগ কেন অর্থপাচারের সময় প্রতিরোধ করতে ব্যর্থ হয়েছিল সে বিষয়ে কোনো প্রশ্ন তোলা হয়নি।",
                    "category": "scrutiny"
                }
            ],
            missing_voices=[
                {
                    "voice_category": "independent_experts",
                    "description_en": "Criminal justice scholars and financial forensic accountants were not interviewed.",
                    "description_bn": "অপরাধ আইন বিশেষজ্ঞ বা ফরেনসিক অডিটরদের বিশ্লেষণ নেওয়া হয়নি।",
                    "significance": "Essential to evaluate whether ACC has the technical capability to freeze cross-border shell companies."
                },
                {
                    "voice_category": "rights_groups",
                    "description_en": "Transparency International Bangladesh (TIB) and human rights monitors were omitted in state reports.",
                    "description_bn": "টিআইবি ও নাগরিক অধিকার পর্যবেক্ষণকারী সংস্থাগুলোর মতামত অনেক মাধ্যমে অনুচ্চারিত ছিল।",
                    "significance": "Crucial to maintain unbiased oversight against selective political persecution."
                }
            ],
            public_interest_questions=[
                {
                    "question_en": "Why has the state recovered less than 1% of siphoned capital despite recurring public lists?",
                    "question_bn": "বারবার তালিকা প্রকাশ সত্ত্বেও পাচার হওয়া অর্থের এক শতাংশও কেন রাষ্ট্রীয় কোষাগারে ফেরত আনা সম্ভব হয়নি?",
                    "target_institution": "Anti-Corruption Commission & Attorney General's Office",
                    "rationale_en": "Public cynicism deepens when headline investigations fail to produce asset repatriation.",
                    "rationale_bn": "অর্থ উদ্ধার না হলে অনুসন্ধান কেবল রাজনৈতিক চমক বা হয়রানির রূপ নেয়।"
                }
            ],
            timeline=[
                {"time": "09:30 AM", "outlet": "The Daily Star", "headline": "ACC launches probe into 73 over siphoned funds; lists submitted to BFIU", "tone": "analytical"},
                {"time": "11:00 AM", "outlet": "Prothom Alo", "headline": "বিদেশে অর্থ পাচার: ৭৩ প্রভাবশালীর বিরুদ্ধে দুদকের অনুসন্ধান শুরু", "tone": "neutral"},
                {"time": "02:15 PM", "outlet": "Daily Ittefaq", "headline": "অর্থপাচারকারীদের বিরুদ্ধে জিরো টলারেন্স: ৭৩ জনের তালিকা প্রস্তুত", "tone": "positive"}
            ]
        )
        db.add(topic2)
        await db.flush()

        # Topic 2 Articles
        topic2_articles = [
            {
                "outlet": outlets["the-daily-star"],
                "url": "https://www.thedailystar.net/news/investigation/acc-probe-73-offshore-assets",
                "title": "ACC launches probe into 73 over siphoned funds; lists submitted to BFIU",
                "author": "Investigative Unit",
                "article_type": "investigative",
                "content_text": "The anti-graft watchdog has initiated inquiries into 73 individuals. Legal analysts question whether the commission can overcome diplomatic hurdles in Dubai and Singapore.",
                "emphasis_en": "Emphasized institutional hurdles, historic low recovery rates, and skepticism over enforcement sincerity.",
                "emphasis_bn": "প্রাতিষ্ঠানিক দুর্বলতা, অর্থ উদ্ধারের ঐতিহাসিক ব্যর্থতা এবং অনুসন্ধানের আন্তরিকতা নিয়ে সন্দেহকে গুরুত্ব দিয়েছে।",
                "framing_en": "Investigative and critical framing. Highlights that previous probes languished for years without charge sheets.",
                "framing_bn": "অনুসন্ধানী ও সতর্কতামূলক বয়ান। অতীতে বহু অভিযোগ বছরের পর বছর অমীমাংসিত থাকার নজির তুলে ধরেছে।",
                "tone": "analytical",
                "tendency": "investigative",
                "tendency_reasoning_en": "Conducts independent data cross-referencing and questions regulatory enforcement impartiality.",
                "tendency_reasoning_bn": "তথ্য যাচাই এবং রেগুলেটরি সংস্থার নিরপেক্ষতা নিয়ে বস্তুনিষ্ঠ অনুসন্ধানমূলক প্রশ্ন উত্থাপন করেছে।",
                "confidence": "high confidence",
                "reported_claims": ["ACC investigators dispatched formal mutual assistance requests."],
                "quoted_entities": ["TIB Executive Director", "Senior ACC Counsel", "Banking Sector Whistleblower"],
                "relied_on_official_statements": False,
                "included_independent_voices": ["independent_experts", "rights_groups"],
                "quotes": ["Without asset freezing before trial, cross-border recovery remains nearly impossible."],
                "omissions": ["Omitted personal denials from named political figures"]
            },
            {
                "outlet": outlets["daily-ittefaq"],
                "url": "https://www.ittefaq.com.bd/national/acc-73-money-laundering-probe",
                "title": "অর্থপাচারকারীদের বিরুদ্ধে জিরো টলারেন্স: ৭৩ জনের তালিকা প্রস্তুত",
                "author": "আদালত প্রতিবেদক",
                "article_type": "news",
                "content_text": "দুর্নীতির বিরুদ্ধে জিরো টলারেন্স নীতি বজায় রেখে ৭৩ জন রাঘববোয়ালের তালিকা নিয়ে মাঠে নেমেছে দুর্নীতি দমন কমিশন। কোনো ছাড় না দেওয়ার কড়া নির্দেশ দেওয়া হয়েছে।",
                "emphasis_en": "Emphasized zero-tolerance rhetoric, institutional resolve, and dramatic crackdowns.",
                "emphasis_bn": "জিরো টলারেন্স নীতি, কঠোর ব্যবস্থা গ্রহণ এবং রাঘববোয়ালদের আইনের আওতায় আনার প্রত্যয়কে প্রাধান্য দিয়েছে।",
                "framing_en": "Supportive and sensational framing echoing executive talking points without analyzing past conviction track records.",
                "framing_bn": "সরকারি দৃঢ়তাকে সমর্থনমূলক ও নাটকীয় বয়ান। অতীতের ব্যর্থতা বা আইনি জটিলতার কোনো বিশ্লেষণ করেনি।",
                "tone": "celebratory",
                "tendency": "government-friendly",
                "tendency_reasoning_en": "Unquestioningly mirrors state agency rhetoric using sensational adjectives like 'zero tolerance'.",
                "tendency_reasoning_bn": "কোনো পাল্টা বিশ্লেষণ ছাড়াই দুদকের প্রেস বিজ্ঞপ্তি ও বক্তব্যকে শতভাগ সত্য ধরে নিয়ে প্রচার করেছে।",
                "confidence": "high confidence",
                "reported_claims": ["ACC confirmed zero leniency will be shown to any corrupt individuals."],
                "quoted_entities": ["ACC Chairman", "Prosecution Officer"],
                "relied_on_official_statements": True,
                "included_independent_voices": ["none"],
                "quotes": ["কাউকে কোনো ছাড় দেওয়া হবে না, আইনের হাত থেকে কেউ রেহাই পাবে না।"],
                "omissions": ["Omitted past recovery statistics", "Omitted defense statements"]
            }
        ]

        for spec in topic2_articles:
            art = Article(
                outlet_id=spec["outlet"].id,
                url_hash=get_url_hash(spec["url"]),
                original_url=spec["url"],
                title=spec["title"],
                author=spec["author"],
                article_type=spec["article_type"],
                content_text=spec["content_text"],
                published_at=datetime.utcnow() - timedelta(days=1),
                language="bn" if spec["outlet"].default_language == "bn" else "en"
            )
            db.add(art)
            await db.flush()

            ta = TopicArticle(
                topic_id=topic2.id,
                article_id=art.id,
                emphasis_en=spec["emphasis_en"],
                emphasis_bn=spec["emphasis_bn"],
                framing_analysis_en=spec["framing_en"],
                framing_analysis_bn=spec["framing_bn"],
                tone=spec["tone"],
                tendency=spec["tendency"],
                tendency_reasoning_en=spec["tendency_reasoning_en"],
                tendency_reasoning_bn=spec["tendency_reasoning_bn"],
                confidence_level=spec["confidence"],
                reported_claims=spec["reported_claims"],
                quoted_entities=spec["quoted_entities"],
                relied_on_official_statements=spec["relied_on_official_statements"],
                included_independent_voices=spec["included_independent_voices"],
                quotes_featured=spec["quotes"],
                omissions=spec["omissions"]
            )
            db.add(ta)

        # -------------------------------------------------------------------------------------------------
        # TOPIC 3: Bangladesh Bank Policy Rate & Inflation Debate
        # -------------------------------------------------------------------------------------------------
        topic3 = Topic(
            slug="bangladesh-bank-interest-rate-hike-inflation-containment",
            category="economy",
            status="published",
            is_featured=False,
            view_count=1120,
            first_reported_at=datetime.utcnow() - timedelta(days=2),
            published_at=datetime.utcnow() - timedelta(days=1, hours=12),
            neutral_headline_en="Bangladesh Bank raises policy rate to curb inflation; economists debate impact on SME growth",
            neutral_headline_bn="মূল্যস্ফীতি নিয়ন্ত্রণে বাংলাদেশ ব্যাংকের নীতি সুদহার বৃদ্ধি, এসএমই খাতে প্রভাব নিয়ে অর্থনীতিবিদদের বিতর্ক",
            neutral_summary_en="The central bank increased the repo rate by 50 basis points to combat double-digit food and non-food inflation. While business associations warned of escalating borrowing costs, policymakers defended the move as essential for macroeconomic stabilization.",
            neutral_summary_bn="উচ্চ মূল্যস্ফীতি নিয়ন্ত্রণে কেন্দ্রীয় ব্যাংক পলিসি রেট ৫০ বেসিস পয়েন্ট বাড়িয়েছে। ব্যবসায়িক সংগঠনগুলো ঋণের বাড়তি ব্যয়ের সতর্কতা দিলেও, নীতি নির্ধারকেরা একে সামষ্টিক অর্থনৈতিক স্থিতিশীলতার জন্য জরুরি বলে অভিহিত করেছেন।",
            evidence_box={
                "known": [
                    {"en": "Policy rate officially raised from 8.5% to 9.0% via Bangladesh Bank circular.", "bn": "বাংলাদেশ ব্যাংকের সার্কুলারের মাধ্যমে রেপো রেট ৮.৫% থেকে বাড়িয়ে ৯.০% নির্ধারণ করা হয়েছে।"},
                    {"en": "Food inflation remained above 10.4% in the previous quarter according to BBS data.", "bn": "বিবিএস-এর তথ্য অনুযায়ী পূর্ববর্তী প্রান্তিকে খাদ্য মূল্যস্ফীতি ১০.৪ শতাংশের উপরে ছিল।"}
                ],
                "claimed": [
                    {"en": "Governor claimed rate tightening will moderate inflation below 7% by year-end.", "bn": "গভর্নর দাবি করেছেন বছর শেষে মূল্যস্ফীতি ৭ শতাংশের নিচে নামবে।"},
                    {"en": "Chamber of Commerce claimed rate hike will stall factory expansion and create job layoffs.", "bn": "চেম্বার নেতৃবৃন্দের দাবি, সুদের হার বাড়লে কারখানার সম্প্রসারণ ব্যাহত হবে ও কর্মী ছাঁটাই বাড়বে।"}
                ],
                "unclear": [
                    {"en": "Effectiveness of transmission mechanism when banking liquidity remains constrained by bad loans.", "bn": "খেলাপি ঋণে ব্যাংক খাতে তারল্য সংকট চলাকালে এই নীতি কতটা কার্যকর হবে তা স্পষ্ট নয়।"},
                    {"en": "Targeted social safety nets for daily-wage workers coping with elevated living costs.", "bn": "উচ্চমূল্যে ক্ষতিগ্রস্ত নিম্নআয়ের মানুষের জন্য সামাজিক সুরক্ষার পরিধি কতটা বাড়ানো হবে।"}
                ]
            },
            discrepancies=[
                {
                    "title_en": "Conflicting Projections on Inflation Trajectory",
                    "title_bn": "মূল্যস্ফীতি হ্রাসের পূর্বাভাসে বিরোধ",
                    "description_en": "Official statements project rapid single-digit moderation within 4 months, whereas private bank research institutes anticipate sticky inflation through Q4.",
                    "description_bn": "সরকারি ভাষ্যে ৪ মাসের মধ্যে মূল্যস্ফীতি একক অঙ্কে নামার পূর্বাভাস থাকলেও বেসরকারি গবেষণা সংস্থাগুলো বছরজুড়ে উচ্চ হারের আশঙ্কা করেছে।",
                    "is_unresolved": True,
                    "unresolved_reasoning_en": "Unpredictable global commodity price volatility and exchange rate depreciation confound monetary modeling.",
                    "unresolved_reasoning_bn": "বৈশ্বিক পণ্যের মূল্যের অস্থিরতা ও ডলারের বিনিময় হারের ওঠানামার কারণে চূড়ান্ত পূর্বাভাস নিশ্চিত করা সম্ভব নয়।",
                    "competing_claims": [
                        {"outlet": "Prothom Alo", "claim": "Cites SANEM warning that interest rate hikes alone cannot tackle market syndicates."},
                        {"outlet": "The Daily Star", "claim": "Highlights non-performing loan overhang diluting monetary transmission."}
                    ]
                }
            ],
            coverage_gaps=[
                {
                    "gap_en": "Impact of credit contraction on small and medium enterprises (SMEs) and informal rural credit.",
                    "gap_bn": "ক্ষুদ্র ও মাঝারি শিল্পে (এসএমই) ঋণ সংকোচন ও গ্রামীণ অনানুষ্ঠানিক ঋণের ওপর প্রভাবের অনুপস্থিতি।",
                    "category": "financial"
                }
            ],
            missing_voices=[
                {
                    "voice_category": "workers",
                    "description_en": "Daily-wage informal workers and low-income families grappling with real wage erosion were not consulted.",
                    "description_bn": "মজুর শ্রেণির দিনমজুর ও নিম্নআয়ের পরিবারের প্রকৃত আয় হ্রাসের অভিজ্ঞতা নেওয়া হয়নি।",
                    "significance": "Essential to evaluate whether monetary tightening is complemented by social safety nets."
                }
            ],
            public_interest_questions=[
                {
                    "question_en": "Why are retail commodity prices continuing to surge despite successive interest rate increases?",
                    "question_bn": "ক্রমাগত নীতি সুদহার বাড়ানো সত্ত্বেও খুচরা বাজারে নিত্যপণ্যের দাম কেন কমছে না?",
                    "target_institution": "Ministry of Commerce & Bangladesh Bank",
                    "rationale_en": "Market syndication and extortion in distribution chains cannot be curbed by monetary tools alone.",
                    "rationale_bn": "কেবলমাত্র ব্যাংকিং নীতি দিয়ে সরবরাহ চেইনের সিন্ডিকেট ও মধ্যস্বত্বভোগীদের দৌরাত্ম্য থামানো যায় না।"
                }
            ],
            timeline=[
                {"time": "02:30 PM", "outlet": "The Daily Star", "headline": "Central bank hikes policy rate to 9% to tame inflation", "tone": "analytical"},
                {"time": "03:15 PM", "outlet": "Prothom Alo", "headline": "মূল্যস্ফীতি ঠেকাতে ফের বাড়ল নীতি সুদহার", "tone": "neutral"}
            ]
        )
        db.add(topic3)
        await db.flush()

        for outlet_key, title, tone, tendency, reasoning, claims, entities in [
            (
                "the-daily-star", 
                "Central bank hikes policy rate to 9% to tame inflation; credit squeeze feared", 
                "analytical", 
                "analytical",
                "Interrogates monetary policy transmission mechanisms and balances institutional claims against market realities.",
                ["Rate hike aims to drain liquidity from speculative sectors."],
                ["Bangladesh Bank Deputy Governor", "BIBM Research Director"]
            ),
            (
                "prothom-alo", 
                "মূল্যস্ফীতি ঠেকাতে ফের বাড়ল নীতি সুদহার", 
                "neutral", 
                "official-source-heavy",
                "Strict adherence to Bangladesh Bank circular details and press briefing notes.",
                ["Central bank expects inflation to moderate in upcoming quarters."],
                ["Governor", "Chief Economist"]
            )
        ]:
            art = Article(
                outlet_id=outlets[outlet_key].id,
                url_hash=get_url_hash(f"https://{outlets[outlet_key].domain}/article-rate-hike"),
                original_url=f"https://{outlets[outlet_key].domain}/article-rate-hike",
                title=title,
                author="Economic Reporter",
                article_type="news",
                content_text="Bangladesh Bank announced rate adjustments to curb price pressures amid lingering balance-of-payment headwinds.",
                published_at=datetime.utcnow() - timedelta(days=1, hours=10),
                language="bn" if outlets[outlet_key].default_language == "bn" else "en"
            )
            db.add(art)
            await db.flush()

            ta = TopicArticle(
                topic_id=topic3.id,
                article_id=art.id,
                emphasis_en="Macroeconomic interest rate dynamics and credit availability.",
                emphasis_bn="সামষ্টিক অর্থনৈতিক সুদের হার ও ঋণের সহজলভ্যতা।",
                framing_analysis_en="Focuses on macroeconomic policy mechanisms, banking liquidity, and expert debates.",
                framing_analysis_bn="সামষ্টিক অর্থনৈতিক নীতি ও বিশেষজ্ঞদের মতবিনিময়ের ওপর আলোকপাত করেছে।",
                tone=tone,
                tendency=tendency,
                tendency_reasoning_en=reasoning,
                tendency_reasoning_bn=reasoning,
                confidence_level="high confidence",
                reported_claims=claims,
                quoted_entities=entities,
                relied_on_official_statements=True if tendency == "official-source-heavy" else False,
                included_independent_voices=["independent_experts"] if tendency == "analytical" else ["none"],
                quotes_featured=["Inflation containment must take precedence over short-term growth."],
                omissions=["Did not survey rural consumer prices", "Omitted microcredit borrower perspectives"]
            )
            db.add(ta)

        await db.commit()
        print("Successfully re-seeded Altheian database with full parameters matching Nadia Islam's mandate!")

if __name__ == "__main__":
    asyncio.run(seed())

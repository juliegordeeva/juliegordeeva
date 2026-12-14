# Юлия Гордеева. Редактура сайта и запуск продюсерского центра
**Задание для Cursor. 14 декабря 2026 года. Русская и английская версии.**

Работай в исходниках личного сайта gordeeva.radarexec.ru. В начале найди проект по CNAME, опубликованным метаданным и существующим страницам. Если открыт только проект bureau-editorial, сообщи о несовпадении проекта. Не переноси код в бюро, RADAR KIDS или Experience. Сверь изменения рабочей копии с этим заданием. Используй существующие компоненты, сборку, форму, правила отправки, обработку согласия и оформления. Сохрани ручные изменения владельца. Подготовь изменения на стенде. Публикация выполняется владельцем отдельно.

## Цель доработки

Основной продукт центра — полное представительство руководителя как самостоятельного эксперта. Его можно выбрать с первого обращения. Карьерная консультация, подготовка к Business Review и работа с портфолио могут привести к этому решению, если руководителю интересны внешние проекты. Короткий старт на 2–3 месяца доступен по желанию. Организатор или бренд может запросить эксперта через ту же форму.

При расхождениях с ТЗ от 11 декабря использовать эту редакцию. Во всех блоках действовать в одном порядке. Полное представительство доступно сразу. Гибкий старт на 2–3 месяца — дополнительный вариант для тех, кто хочет сначала попробовать совместную работу. Сохранить анонимные кейсы, контакты, языковые версии и материалы о подготовке к встречам. Примеры будущих платных проектов помечены как учебные. На публичную страницу не выводить внутренние пометки, финансовые расчёты и гипотезы о результатах клиентов.

Сначала проверь отправку и словари, исправь выбор сценария и языка, затем собери страницу центра, добавь контекстные ссылки, обнови главные страницы и отдельные тексты, синхронизируй SEO и проверь все пути. При недоступной серверной части укажи, какие новые значения требуют поддержки, и протестируй обработку на стенде с имитацией ответа.

## 1. Адреса и роли страниц

| Путь RU | Какой вопрос решает | Основная цель |
|---|---|---|
| / | Что выбрать и как связаться с Юлией | Выбор ситуации либо прямой контакт |
| /career-research/ | Как подготовиться к новой роли, оценить работодателя и обсудить условия | Разовая консультация, персональное исследование или карьерное сопровождение |
| /assessment-business-review/ | Как пройти оценку или защитить результаты перед руководством | Заявка с верным сценарием |
| /international/ | Как подготовить переговоры, портфолио или выступление в другой деловой культуре | Подготовка международной встречи |
| /executive-visibility/ | С какой темой выступить, что предложить редакции, как подготовить первое выступление | Публичный проект или обсуждение продюсирования |
| /representation/ — новая | Кто возьмёт на себя развитие моей публичной работы и коммерческие переговоры | Полное представительство. Дополнительно — гибкий старт на 2–3 месяца и отдельный вход для заказчика |

Каждому пути отвечает английский адрес с префиксом /en/. Используй рабочие относительные пути проекта для ссылок, адреса ниже даны от корня домена. Проверяй итоговый адрес в браузере.

## 2. Главная и общая навигация

В шапке домашней и внутренних страниц оставить имя и единую подпись. RU — «Юлия Гордеева», «Консультант и продюсер руководителей». EN — “Yulia Gordeeva”, “Executive adviser and speaker representative”. На узком экране подпись можно сократить до «Консультант и продюсер» / “Adviser and representative”. В подвале сохранить действующие реквизиты.

Вместо «Пример работы» в общей навигации поставить «Продюсерский центр» → /representation/ и “Representation” → /en/representation/. Последовательность — «Услуги», «Продюсерский центр», «О Юлии», язык, «Написать». Ссылки на конкретные примеры оставить внутри страниц и сохранить все работающие якоря. На странице центра «Написать» выбирает representation. На остальных сохраняет текущую услугу. На общей странице подготовки при известном сценарии сохраняет его.

H1 и поисковые поля приведены в § 8. Сохранить портрет, светлый фон, тёмно-бордовый акцент, нынешний масштаб заголовков и доступный фокус. В заголовке не дублировать имя из шапки.

**Лид под H1**

RU — Готовлю руководителей к переговорам об оффере, оценке и защите результатов. Часто в разговоре о ваших проектах находится тема, с которой вас захотят пригласить в другие компании. В продюсерском центре я представляю ваши интересы, ищу заказчиков и веду переговоры о гонорарах и партнёрствах.

EN — I help executives negotiate offers, prepare for assessments and present their results. The decisions behind those results can become the subject of a talk or workshop for another company. As your representative, I develop your profile, find clients and negotiate fees and partnerships.

- RU — «Обсудить мою задачу» → `/#form`
- EN — “Discuss my situation” → `/en/#form`

- RU — «Как работает полное представительство» → `/representation/`
- EN — “Explore full representation” → `/en/representation/`

Ссылку «Выбрать услугу» / “Explore services” можно оставить текстовой рядом с переходом к #system. На мобильном — не более двух крупных кнопок. Подпись «Отвечу в течение одного рабочего дня» / “I’ll reply within one business day.” сохранить у контакта.

### #system. С чем ко мне приходят / When to get in touch

В каждой карточке ровно одна ссылка. Используй порядок ниже и сверяй видимый текст с доступным названием.

- RU — **Планирую смену работы или обсуждаю оффер**. Подготовим резюме и портфолио, организуем поиск или разберём условия конкретной роли. «Выбрать формат карьерной работы» → `/career-research/`
- EN — **I’m exploring a career move or negotiating an offer**. We can develop your CV and portfolio, organise your search or assess the terms of a specific role. “Explore career support” → `/en/career-research/`

- RU — **Готовлюсь к Assessment Day или Business Review**. Разберём кейс для комиссии или подготовим отчёт о результатах для руководства. «Выбрать встречу» → `/assessment-business-review/`
- EN — **I have an assessment day or a business review**. Practise a management case or prepare to present results to senior leaders. “Choose your meeting” → `/en/assessment-business-review/`

- RU — **Готовлю встречу или выступление за рубежом**. Адаптируем портфолио и отрепетируем разговор с учётом деловой культуры партнёра. «Подготовиться к международной встрече» → `/international/`
- EN — **I’m meeting an international audience**. Adapt your portfolio and rehearse the conversation with your audience’s business culture in mind. “Prepare for an international meeting” → `/en/international/`

- RU — **Хочу выступать или публиковаться**. Выберем тему из вашей практики и подготовим предложение организатору или редакции. «Посмотреть пример темы» → `/executive-visibility/`
- EN — **I want to speak or publish**. Develop a topic from your work and prepare a pitch for an organiser or editor. “Explore a sample topic” → `/en/executive-visibility/`

После карточек вместо общей ссылки «Сравнить форматы продюсирования» вывести следующий пример. Ссылка сравнения останется на странице разовой помощи. На главной сохранить исходную ссылку /career-research/#sales-interview в существующем кейсе, а также #sample. Обе истории различать по подписи и размещению. Не приписывать герою исследования выступление или получение гонорара.

**Новая секция перед #sample. Заголовок**

RU — Когда за советом приходят из другой компании

EN — When peers at other companies ask for your advice

**Пример**

RU — Учебный пример. На внутренней встрече директор объясняет, как два отдела договорились о едином порядке работы. Коллега из другой сети спрашивает, кто теперь может сделать исключение для клиента. Это уже тема практикума. На нём управляющие разберут три спорных обращения и решат, какие полномочия нужны филиалам.

EN — Illustrative example. A director explains how two departments agreed on a common process. A peer at another company asks who can now make an exception for a customer. That question could become a workshop in which managers review three tricky requests and decide what authority each branch needs.

- RU — «Как устроен такой практикум» → `/representation/#workshop`
- EN — “Explore the workshop example” → `/en/representation/#workshop`

**Строка для организаторов рядом со ссылкой, без отдельной карточки**

RU — Ищете эксперта для своей команды или партнёрского проекта?

EN — Looking for an expert for your team or a brand partnership?

- RU — «Пригласить эксперта» → `/representation/#invite`
- EN — “Enquire about booking an expert” → `/en/representation/#invite`

**О Юлии. Первый абзац**

RU — Я преподаю на программах MBA и работаю с руководителями компаний. Когда мы разбираем проект, я задаю два вопроса. Какое решение приняли лично вы? Что смог бы сделать другой директор, если бы разобрал этот пример вместе с вами? С ответа на второй вопрос часто начинается работа над выступлением.

EN — I teach on MBA programmes and advise executives. When we look at a project, I ask two questions. Which decision was yours? What could another director do differently after working through that example with you? The second question can be the starting point for a talk.

Сохранить подтверждённые сведения об опыте, контакт с бюро для компаний и доступные ссылки на проекты. Секцию #ecosystem перенести ниже #form ближе к подвалу, чтобы другие проекты не прерывали переход от примера к обращению. Срок ответа прописан от первого лица единственного числа. Цифры в примерах § 3 и § 4.1 описывают рабочий формат. Не добавлять неподтверждённые показатели, логотипы клиентов или обещания заказов.

## 3. Одна новая страница на каждом языке

Адреса /representation/ и /en/representation/. Выпусти как самостоятельные документы с постоянным URL, общим меню, одним H1 и коротким первым экраном. Над H1 поставить «Полное представительство руководителей» / “Full representation”. На первом экране — основная кнопка представительства и вторичная текстовая ссылка для заказчика. Порядок секций — #partnership, #workshop, #negotiations, #ongoing, #terms, #flexible-start, #invite. На странице нет обязательного стартового периода. Гибкий старт раскрывается ниже основного предложения по желанию посетителя.

**H1**

RU — Продюсерский центр Юлии Гордеевой

EN — Executive and expert representation by Yulia Gordeeva

**Первый экран**

RU — С какой темой вас будут приглашать, даже если вы смените должность и компанию? Начнём с решений, за которыми коллеги уже приходят именно к вам. Я стану вашим продюсером, возьму на себя поиск заказчиков, переговоры о гонорарах и работу с партнёрами — от первого письма до оплаты и повторного заказа.

EN — What would clients still invite you to speak about if you changed roles or employers? We’ll find that topic in the decisions you’ve made. I represent you, find clients, negotiate fees and manage partnerships from the first enquiry through payment and repeat bookings.

- RU — **«Обсудить полное представительство»** → `/?service=representation#form`
- EN — **“Discuss full representation”** → `/en/?service=representation#form`

- RU — «Пригласить эксперта» → `/representation/#invite`
- EN — “Enquire about booking an expert” → `/en/representation/#invite`

### #partnership

**Полное представительство. Что я беру на себя**

Начнём с ваших решений и результатов. Выберем темы, с которыми вы хотите выступать от своего имени, и договоримся, что можно рассказывать публично. Я организую работу редакции, готовлю предложения компаниям, конференциям и брендам. Веду и те переговоры, которые начались с письма лично вам. Вы получаете предложение с описанием задачи, сроками и гонораром. За вами решение, согласиться ли на проект.

**What full representation covers**

We start with the decisions you have made and the results you can show. Together we choose the topics you want to be known for and agree what you can share. I coordinate editorial work, approach companies, event organisers and brands, and negotiate enquiries that come to you directly as well. You review the scope, timing and fee and decide whether to accept.

**Если вы только выбираете тему или уже получили приглашение / Where to begin**

RU — Можно начать с портфолио и одного сильного решения из вашей практики. Если приглашение уже есть, пришлите общее описание. Обсудим, чего ждёт заказчик, какие условия вам подходят и что я могу взять на себя сразу.

EN — We can start with one decision from your portfolio. If you already have an invitation, tell me the outline. We’ll discuss what the client needs, what terms would work for you and what I can handle straight away.

- RU — «Как мы обсудим условия приглашения» → `#negotiations`
- EN — “How I negotiate the terms” → `#negotiations`

**Как из вашего опыта получается публичный проект / How your experience becomes a public project**

RU — Допустим, вы уже несколько раз объясняли коллегам, как решить, какой проект пора остановить. Начнём с разговора о том, что изменило ваше решение. Вы можете надиктовать историю. Я помогу подготовить статью, выбрать фрагменты для видео и сформулировать вопросы для дискуссии с другими директорами. Для компании, которая хочет разобрать свои проекты, подготовлю предложение о закрытой встрече.

EN — Suppose colleagues keep asking how you decide when to stop a project. We’ll talk through what changed your mind. You can dictate the story. I’ll help develop an article, select ideas for short videos and frame a discussion for other directors. If a company wants to review its own projects, I’ll propose a private session.

**Что делаю я и что остаётся за вами / Who does what**

RU — Я отвечаю за позиционирование, календарь публикаций, координацию редакции, контакты с журналистами, организаторами и брендами. Вы определяете профессиональную позицию, проверяете факты, утверждаете материалы до выхода и выбираете проекты. Для каждого предложения мы заранее обсуждаем, где пройдёт встреча, можно ли её записать, кто получит доступ к записи и как будет оплачиваться работа.

EN — I lead positioning, plan publications, coordinate the editorial team and work with journalists, organisers and brands. You set the professional point of view, verify the facts, approve material before publication and choose the projects. For each proposal we agree the setting, recording permissions, distribution and fee.

**Как это вписать в ваш график / How it fits around your main role**

RU — В месяцы активной работы над материалами можно выделить 90 минут на разговор о теме и 20 минут в неделю на сверку планов. Если нужны видео, заранее резервируем две съёмочные сессии по 2–2,5 часа в месяц. Согласуем график с учётом вашей основной работы.

EN — During production months, we might set aside 90 minutes to explore a topic and 20 minutes a week to review plans. If video is part of the brief, we reserve two filming sessions of 2 to 2½ hours per month. We agree the schedule around your main role.

**Для внедрения.** Это содержание основного предложения. Расположить его внутри #partnership перед примером практикума. Показать редакционную и коммерческую работу рядом. Детали графика можно свернуть. Цифры иллюстрируют возможный ритм участия. Упоминание съёмочных сессий относится ко времени руководителя. Профессиональная съёмка и монтаж согласуются отдельно.

- RU — «Обсудить полное представительство» → `/?service=representation#form`.
- EN — “Discuss full representation” → `/en/?service=representation#form`.

### #workshop

**Какие решения оставить филиалу?**

Учебный пример. Директор сети рассказывает коллегам, как распределить полномочия между филиалом и головным офисом. На практикуме директора разбирают три обращения клиентов. Для каждого они определяют, кто вправе решить вопрос, когда нужно согласование и сколько времени может ждать клиент. Участники уносят с собой черновик правил для своей сети.

**Which decisions should a branch manager make?**

Illustrative workshop. A retail operations director helps branch managers work through three customer requests. For each one, the group decides who can act, when head office must approve an exception and how long a customer should wait. They leave with a draft decision guide for their own network.

**Ещё один возможный формат. Сохранить маркировку учебного примера**

RU — Компания, которая разрабатывает сервис для работы с обращениями, может предложить совместный вебинар. До согласия уточним роль эксперта, содержание рекламной части, каналы распространения записи и условия оплаты.

EN — A customer service software provider might propose a joint webinar. Before accepting, we would agree the expert’s role, the sponsored content, where the recording will be shown and the fee.

### #negotiations

**Что входит в гонорар**

Заказчик приглашает вас на конференцию и хочет разместить запись в своей академии. Я уточняю, кто получит доступ к видео и на какой срок. Вы увидите два варианта предложения — выступление само по себе и выступление с записью для обучения. Решение за вами.

**What the fee covers**

An organiser wants a talk and a recording for its learning platform. I check who will have access and for how long. You see separate terms for the live talk and for a package that includes training use of the recording. The decision is yours.

### #ongoing

**Как мы работаем из месяца в месяц**

После проекта я выясняю, что заказчику удалось применить и нужна ли следующая встреча. Каждый месяц мы сверяем предложения, переговоры, оплаты и планы. Вы видите, кому я предложила вашу тему, что ответили заказчики и какие приглашения ждут вашего решения.

**Working together month by month**

After each project I ask what the client put into practice and whether another session would help. Every month we review pitches, negotiations, payments and plans. You can see whom I have approached, what they said and which invitations need your decision.

### #terms

**Как оплачивается полное представительство**

Мы заранее согласуем мою долю от всех оплаченных экспертных проектов, на которые распространяется наше соглашение. Это могут быть гонорары за выступления и практикумы, рекламные проекты, интеграции и коллаборации с брендами.

Я веду переговоры и по тем приглашениям, которые поступили лично вам. В согласованных категориях доля распространяется и на прямые, и на повторные заказы. До начала работы отдельно обсудим уже заключённые договорённости. Зарплата и бонусы по месту работы в расчёт не входят.

**How full representation is paid for**

We agree my commission in advance. It applies to all paid expert engagements within the scope of our agreement. These may include talks, workshops, advertising, sponsored content and brand collaborations.

I also negotiate invitations you receive directly. Within the agreed categories, commission covers both direct and repeat bookings. We review existing commitments before we begin. Your employment salary and bonuses are excluded.

**Отдельные расходы / Additional costs**

RU — Если проекту нужны профессиональная съёмка, монтаж, платные размещения или сторонние сервисы, заранее согласуем бюджет. Объём ежедневной работы с соцсетями и перепиской тоже определим до старта.

EN — If a project requires professional filming, editing, paid placements or third-party services, we agree the budget in advance. We also define the scope of day-to-day social media and inbox support before we start.

**Для редактора.** Условия полного представительства относятся ко всем оплаченным экспертным проектам в согласованных категориях, включая прямые и повторные заказы. Перечень обсуждается до начала сотрудничества. Не переносить ставки, индивидуальные цены, сроки расчётов, контакты или данные частного клиента в публичный текст, метаданные, код или примеры. Условия разового проекта и гибкого старта не создают обязательств по доле.

**Можно начать с разовой задачи / One-off work**

RU — Консультацию или подготовку выступления можно заказать отдельно. Если вам нужен постоянный продюсер, обсудим представительство сразу.

EN — You can book a consultation or help with one talk separately. If you’re looking for an ongoing representative, we can discuss that straight away.

- RU — **«Обсудить полное представительство»** → `/?service=representation#form`
- EN — **“Discuss full representation”** → `/en/?service=representation#form`

### 3.1. #flexible-start. Гибкий старт на 2–3 месяца / An optional two- or three-month project

**Место и приоритет.** Разместить после условий и повторной основной кнопки представительства, перед #invite. На первом экране и в меню оставить прямой вход в полное представительство. Для альтернативы использовать один раскрываемый блок с текстовой ссылкой внутри. Заголовок с длительностью виден сразу. Вёрстка — без отдельной страницы, тарифной карточки и отметки «Основной формат».

**Хотите сначала попробовать совместную работу?**

Можно начать с одной темы и договориться о работе на два или три месяца. Вместе выберем, что хотим проверить, и согласуем стоимость каждого этапа. Например, удастся ли из вашего опыта подготовить материал, после которого руководители захотят обсудить похожие задачи своих команд.

**Would you like to try working together first?**

We can choose one topic and work together for two or three months. We’ll agree what to test and the fee for each stage. For example, would a piece based on your experience prompt other executives to discuss similar challenges in their teams?

**Первый месяц. Выход к аудитории / Month one. Introducing your work**

RU — Выбираем тему и аудиторию, уточняем описание вашего профиля и услуг. Из одного авторского материала готовим статью для сайта, короткие видео, публикации и карточки. Определяем, куда смогут написать читатели, кто им ответит и как будем отслеживать отклик.

EN — We choose a topic and audience and refine your profile and services. We develop a website article, short videos, posts and visual summaries from one original piece. We decide how readers can contact you, who will reply and how to track responses.

**Второй месяц. Партнёры и первые обращения / Month two. Partnerships and enquiries**

RU — Готовим второй авторский материал и полезное дополнение для читателей, например памятку. Я подбираю партнёра для совместного проекта, оформляю ваш профиль для СМИ и готовлю отклики на запросы журналистов. Для повторяющихся организационных вопросов настраиваем ответы и передачу разговора человеку.

EN — We develop a second original piece and a resource for readers, such as a short guide. I approach a potential collaborator, prepare your media profile and draft responses to journalists. We set up replies to common administrative questions and route other enquiries to a person.

**Если выбрали два месяца / If you choose two months**

RU — В конце второго месяца сверяем результаты и передаём вам согласованные материалы. Вы можете использовать их с командой или обсудить со мной полное представительство.

EN — At the end of month two we review results and I hand over the agreed materials. You can use them with your team or discuss full representation with me.

**Если выбрали три месяца / If you choose three months**

RU — Третий месяц посвящаем двум консультациям. На первой разбираем, какие темы и площадки привели к обращениям, что спрашивали читатели и какие приглашения поступили. На второй выбираем, что развивать дальше. Я передаю материалы, и мы решаем, переходить ли к полному представительству.

EN — The third month consists of two consultations. First, we look at which topics and channels led to enquiries, what readers asked and any invitations you received. In the second session we decide what to develop next. I hand over the materials and we discuss whether full representation suits you.

**Что у вас останется / What you keep**

RU — Согласованный комплект может включать концепцию личного бренда, описание услуг, календарь и образцы публикаций, порядок обработки обращений, визуальные образцы и таблицу показателей. Вы сохраняете свои аккаунты и доступ к ним.

EN — Your agreed materials may include a positioning brief, service descriptions, an editorial calendar, sample publications, an enquiry workflow, visual references and a performance tracker. You retain control of your accounts.

- RU — Вторичная ссылка «Обсудить гибкий старт» → `/?service=producer-start#form`.
- EN — Secondary link “Discuss a short project” → `/en/?service=producer-start#form`.

**Граница формата.** Два и три месяца — варианты одной услуги. Итоговый разбор при двухмесячном формате проходит в конце второго месяца. Две отдельные консультации входят в трёхмесячный вариант. Условия уточняются до начала работы. Продолжение согласуется отдельно. Подготовку внешнего выступления, гостевую публикацию, отдельную продуктовую страницу и сложную автоматизацию не включать по умолчанию. Исключить обещания определённого количества обращений, продаж, публикаций или приглашений.

### #invite

**Хотите пригласить эксперта?**

Расскажите, для кого вы готовите встречу или партнёрский проект и что участники должны суметь сделать после него. Укажите дату, язык, формат и бюджет, если он известен. Я уточню детали и скажу, смогу ли предложить подходящего эксперта.

**Looking to book an expert?**

Tell me about the audience, the project and what you want participants to be able to do afterwards. Include the date, format, language and budget if known. I’ll let you know whether I can suggest a suitable expert.

- RU — «Описать задачу для эксперта» → `/?service=book-expert#form`
- EN — “Send an event or partnership brief” → `/en/?service=book-expert#form`

Под кнопками показать срок ответа. Если страницы персональных профилей пока нет, не выводить пустой каталог или чужие биографии. Для примеров использовать наборный текст и простой рабочий образец ниже. Документы клиента и кадры с репетиций не использовать.

### Образец для #workshop, под вводным описанием

**Учебный пример. Черновик правил для филиала** / **Illustrative decision guide for a branch**

| Ситуация / Situation | Кто решает / Decision owner | Когда передать выше / When to escalate |
|---|---|---|
| Клиент просит изменить время доставки / A customer asks to reschedule | Сотрудник филиала / Local team member | Если нужен дополнительный рейс / If an extra trip is required |
| Повторная жалоба на ту же ошибку / A repeated complaint | Руководитель филиала / Branch manager | Если ошибка касается нескольких филиалов / If several branches are affected |
| Просьба изменить общее правило возврата / A request to change the returns policy | Владелец процесса в головном офисе / Head office process owner | Филиал передаёт пример и последствия действующего правила / The branch supplies a case and explains the impact |

На каждой странице выводить одну локаль. На ширине 360 px перестроить строки в три пары «подпись + значение» для каждой ситуации. Данные не растрировать. Слова «учебный пример» должны оставаться видны при переходе по #workshop.

## 4. Контекстные переходы с действующих страниц

Сначала показать результат и основную кнопку конкретной услуги. Продолжение — небольшой блок с одной текстовой ссылкой, размещённый у соответствующего примера. На первом экране разовой услуги приоритет остаётся за ней. При прямом выборе постоянной работы разрешить пройти в центр из меню за один переход.

### 4.1. Карьерное сопровождение руководителей / Executive career support

**Размещение для разработчика.** На /career-research/ и /en/career-research/ сохранить #formats, #method, #sample-memo и #cases. На первом экране поставить короткий лид и ссылки на #formats и #career-support. В #formats дать выбор по ситуации. Тексты ниже заменяют вводные строки соответствующих карточек. Если уже назначена встреча, клиент сразу видит два действующих варианта. Если только начинает поиск, может перейти к модулям. Блок #career-support разместить после #formats перед методом и примерами. В меню остаются четыре ситуации.

**Лид под H1**

RU — Можно прийти ко мне в начале поиска, с приглашением на финальное интервью или с оффером на руках. Сначала разберём, какую роль вы хотите получить, за что готовы отвечать и какие условия для вас принципиальны. Затем выберем, что подготовить к ближайшему разговору.

EN — You can come to me at the start of a search, before a final interview or with an offer in hand. We’ll clarify the role you want, the decisions you want to own and the terms that matter to you. Then we’ll decide what to prepare for your next conversation.

- RU — «У меня уже есть предложение или встреча» → `#formats`. «Планирую смену работы» → `#career-support`.
- EN — “I have an offer or a meeting coming up” → `#formats`. “I’m planning a career move” → `#career-support`.

**#formats. Если встреча уже назначена / If you have a meeting coming up**

- RU — **Хочу обсудить условия.** У вас уже есть данные. Разберём, как обосновать свою позицию и что спросить о полномочиях, окладе, показателях и бонусе. «Обсудить карьерную консультацию» → `/?service=career-consultation#form`.
- EN — **I want to discuss the terms.** Bring the information you already have. We’ll prepare your case and questions about decision-making authority, salary, targets and bonuses. “Discuss a career consultation” → `/en/?service=career-consultation#form`.
- RU — **Мне нужны данные о компании и рынке.** Изучу работодателя, отрасль и конкурентов под вашу задачу. В записке покажу, что подтверждают источники, какие выводы пока остаются гипотезами и что стоит уточнить на встрече. «Обсудить персональное исследование» → `/?service=career-research#form`.
- EN — **I need research on the company and its market.** I’ll examine the employer, industry and competitors in light of your role. Your brief will distinguish evidence from working assumptions and flag questions for the meeting. “Discuss an industry brief” → `/en/?service=career-research#form`.

**#career-support. Хочу перейти на новую руководящую роль / I’m looking for my next leadership role**

RU — Бывает, что в резюме подробно описана ваша должность, а самое интересное остаётся за кадром. Например, как вы решили, какой проект закрыть и куда направить освободившийся бюджет. С таких решений начинается наша работа над портфолио.

EN — A CV can describe your remit in detail yet leave out the decision that matters most. Which project did you stop, for example, and where did you reinvest the budget? We build your portfolio around decisions like these.

**Три основных модуля.** Показывать названием и одной фразой о результате. Подробности открывать на этой же странице под ссылкой «Как мы работаем» / “How we work”. Набор ниже иллюстрирует один из вариантов заказа. Состав и сроки согласуются для конкретного поиска.

**1. Резюме и портфолио руководителя / Executive CV and portfolio**

RU — Вы получите короткое резюме, версию для систем подбора и портфолио с примерами ваших решений. На интервью разбираем масштаб ответственности, вклад команды и ваш личный выбор. Вы проверяете цифры, я собираю из них понятный рассказ о результате.

EN — You receive a concise CV, a version for applicant tracking systems and a portfolio of management decisions. We discuss the scale of your remit, the team’s contribution and the choices you made. You verify the figures and I turn them into a clear account of the results.

RU — Пример объёма работы. Интервью на 90 минут, резюме на 2–3 страницы в DOCX и PDF, 4–5 кейсов в портфолио PDF и два раунда правок. В каждом кейсе видны задача, ваша роль, действия и результат.

EN — A sample brief includes a 90-minute interview, a two- to three-page CV in DOCX and PDF, four or five case studies in a PDF portfolio and two rounds of edits. Each case sets out the challenge, your role, the action you took and the outcome.

**2. Личная страница руководителя / Executive profile page**

RU — Чтобы вас могли рекомендовать одним сообщением, соберу на странице ваш профиль, компетенции, избранные проекты и контакты. Вы решаете, открыть страницу для всех или отправлять ссылку только выбранным людям. У вас останется доступ к редактированию.

EN — A single link makes it easy for someone to introduce you. I’ll build a page with your profile, areas of expertise, selected projects and contact details. You decide whether to publish it openly or share the link with selected people. You retain editing access.

**3. Радар вакансий и новостей / Vacancy and company alerts**

RU — Выбираем роли, компании и страны. Я настраиваю ежедневную подборку вакансий, назначений, новых проектов и расширений со ссылками на источники. По первым выпускам вы говорите, что подходит, и мы уточняем фильтры. У вас остаются работающая подборка и инструкция.

EN — We agree target roles, employers and locations. I set up a daily digest of vacancies, appointments, new projects and expansion plans, with links to sources. Your feedback on the first editions helps refine the filters. You keep the working feed and a guide to using it.

RU — Пример настройки. До 30 компаний и 10 доступных источников, 14 дней на уточнение фильтров в течение 30-дневного пилота. Состав подборки зависит от доступности источников.

EN — A sample setup covers up to 30 companies and 10 available sources, with 14 days of fine-tuning during a 30-day pilot. Coverage depends on source availability.

- RU — «Обсудить карьерное сопровождение» → `/?service=career-support#form`.
- EN — “Discuss career support” → `/en/?service=career-support#form`.

**Что можно заказать отдельно / Optional support at each stage**

Показать компактным списком под модулями. У каждой строки один понятный результат. Не создавать дополнительные тарифы или обязательную последовательность.

| Задача | Русская версия | English version |
|---|---|---|
| Финальное интервью | **Исследование к финальной встрече.** Для одной компании подготовлю записку с источниками, гипотезы о задачах и план первых 90 дней на 6–8 слайдах. Отрепетируем презентацию за час. Ориентиры вознаграждения добавлю, если есть данные. | **Final interview research.** For one employer, I’ll prepare a sourced brief, likely priorities and a six- to eight-slide plan for your first 90 days. We’ll rehearse for an hour. I include compensation benchmarks where data is available. |
| Выбор работодателя | **Компания и будущий руководитель.** По открытым сведениям и вашим интервью проверим, почему открылась роль, как принимаются решения и какие ресурсы вам дадут. Вы получите карту рисков, список неизвестных, 15–20 вопросов и условия для обсуждения. | **Employer and future manager.** We’ll use public sources and your interview notes to explore why the role is open, how decisions are made and what resources you’ll have. You receive a risk map, open issues, 15–20 questions and terms to discuss. |
| Переговоры | **Интервью и оффер.** На двух часовых репетициях отработаем самопрезентацию, сложные вопросы и разговор об условиях. В одной таблице сопоставим оклад, бонус, показатели, ресурсы, подчинённость и полномочия с вашими ожиданиями. | **Interviews and offers.** Two one-hour rehearsals cover your introduction, difficult questions and negotiation. A comparison table matches salary, bonus, targets, resources, reporting lines and authority against your priorities. |
| Выход на рынок | **Компании и рекрутеры.** Составлю карту до 25 целевых компаний и до 15 контактов рекрутеров или других каналов связи. Подготовлю три варианта обращения и таблицу ответов. Вы сами решаете, кому писать, и отправляете сообщения. | **Employers and recruiters.** I map up to 25 target employers and 15 recruiters or other points of contact. You receive three outreach templates and a response tracker. You decide whom to approach and send the messages yourself. |
| После назначения | **Первые 90 дней в должности.** На стартовой встрече определим ожидания. На 30-й, 60-й и 90-й день проверим первые результаты, обсудим обратную связь и скорректируем план. | **First 90 days in the role.** We agree expectations at the outset and meet on days 30, 60 and 90 to review results, discuss feedback and adjust your plan. |

**Условия под списком**

RU — Вы выбираете нужные этапы. До начала работы согласуем состав, сроки, стоимость и язык материалов. Сроки считаем с получения исходных данных. Перевод, домен, хостинг и платные источники обсуждаем отдельно. Вы подтверждаете факты и решаете, что можно раскрыть. Решение о найме и условиях оффера принимает работодатель.

EN — You choose the stages you need. We agree the scope, schedule, fee and language of the materials in advance. Timing starts when I receive the inputs. Translation, domain registration, hosting and paid sources are agreed separately. You verify the facts and decide what may be shared. The employer decides on hiring and offer terms.

**Из портфолио в публичную работу / From a private portfolio to a public topic**

RU — Представьте, что на двух интервью вас спросили об одном и том же. Как вы поняли, что проект пора закрывать, когда команда ещё верила в его успех? Этот вопрос может собрать за одним столом и других директоров. Если вам это интересно, выберем, чем вы готовы поделиться, и подготовим отдельный разбор. Доступ к карьерному портфолио по-прежнему определяете вы.

EN — Suppose two interviewers ask the same question. How did you know it was time to stop a project when the team still believed in it? Other directors might want to explore that question too. If you’re interested, we can build a separate discussion around what you choose to share. You stay in control of access to your career portfolio.

- RU — «Как продюсер будет представлять мои интересы» → `/representation/#partnership`.
- EN — “How full representation works” → `/en/representation/#partnership`.

**Для внедрения.** В #career-support использовать обычный список. Показать заголовки всех трёх модулей и ссылку на обращение сразу. Состав дополнительных работ раскрывать по выбору. Во всех примерах конкретные объёмы служат ориентиром для индивидуального заказа. Сохранить короткий путь к одной встрече и отличать исследование до найма от сопровождения после выхода. Личная страница клиента — результат услуги, её содержимое и реальные резюме в демонстрационные материалы сайта не входят.

### /career-research/ — research

После #sample-memo. Рядом с разбором отраслевых данных.

**Кому ещё пригодится ваш вывод?**

Вместе с ответственностью за маржу вы хотите получить право менять ассортимент. Если вы уже управляли такой категорией, из этого опыта можно сделать разбор для коммерческих директоров. На какие показатели стоит посмотреть, прежде чем расширять ассортимент?

**Who else could use your insight?**

If you are responsible for margin, which decisions about the product range should you control? If you have managed a category yourself, you could show commercial directors what to check before expanding a range.

- RU — «Посмотреть, как выбрать тему для выступления» → `/executive-visibility/#topic-margin`
- EN — “See how to develop a speaking topic” → `/en/executive-visibility/#topic-margin`

### /career-research/ — consultation

В #formats, под вариантом «Со своими данными».

**Что из вашего опыта стоит рассказать коллегам?**

Когда вы объясняете, почему готовы к новой роли, какой пример убеждает собеседника? Если коллеги уже спрашивают, как вы добились результата, можно разобрать с ними одно ваше решение. Начнём с вопроса, который они задают чаще всего.

**What do peers ask you about?**

Which example best illustrates why you are ready for a bigger role? If colleagues often ask how you achieved a result, their question could be the starting point for a talk.

- RU — «Разобрать пример выступления» → `/executive-visibility/#topic-experience`
- EN — “Explore a sample talk” → `/en/executive-visibility/#topic-experience`

### /assessment-business-review/ — assessment

В конце #assessment-day, после кнопки подготовки.

**Какое ваше решение хочется обсудить ещё раз?**

На репетиции вы объяснили, как отличаете нехватку людей от сбоя в процессе. Если вам приходилось делать этот выбор в своей команде, на примере из вашей практики можно показать другим директорам, что проверить до найма.

**Which decision deserves a closer look?**

In rehearsal you explained how you distinguish a staffing shortage from a process failure. If you have faced this at work, you could show other directors what to check before hiring. We would use your own experience for the talk.

- RU — «Посмотреть, как решение становится темой» → `/executive-visibility/#topic-hiring`
- EN — “See how a decision becomes a talk” → `/en/executive-visibility/#topic-hiring`

### /assessment-business-review/ — review

В конце #business-review, после основной кнопки и до #working.

**Что у вас спросят директора других филиалов?**

Допустим, на Business Review вы объяснили, как два отдела перешли на общий порядок работы. Директор другого филиала спросит, когда сотрудник вправе отступить от правила и решить проблему клиента на месте. Такой разбор можно провести для другой управленческой команды. Внутренние слайды останутся у вас.

**What would another branch director ask you?**

In a business review, you might explain how two departments adopted a shared process. Other directors might ask when a local team can make an exception for a customer. That question could become a workshop for another management team. Your internal slides stay with you.

- RU — «Посмотреть пример платного практикума» → `/representation/#workshop`
- EN — “See a sample paid workshop” → `/en/representation/#workshop`

### /international/ — international

После #dual-slides, перед ссылкой на карьерный разбор.

**Партнёр просит выступить перед его командой?**

Сначала уточним, что нужно участникам. Если партнёр хочет, чтобы вы провели практикум для его руководителей, я помогу описать результат на английском, обсужу гонорар и согласую, где можно использовать запись.

**Has your partner invited you to speak to their team?**

Let’s clarify what the audience needs. If your partner is asking for a workshop, I can put together a proposal in English, negotiate the fee and agree how the recording may be used.

- RU — «Как я веду переговоры с заказчиком» → `/representation/#negotiations`
- EN — “How I negotiate with clients” → `/en/representation/#negotiations`

### /executive-visibility/ — visibility

Сразу после #topic-sample, перед #packages.

**Вас уже приглашают. Кто обсуждает гонорар?**

Организатор попросил выступить, провести отдельную встречу с директорами и передать запись. Это три разных условия. Я уточню задачу, предложу формат, обсужу стоимость и передам вам предложение, по которому можно принять решение.

**The invitation arrived. Who negotiates your fee?**

The organiser asks for a talk, a separate session for directors and permission to share the recording. I clarify the brief, negotiate each part and bring you an offer you can assess.

- RU — «Как работает полное представительство» → `/representation/#partnership`
- EN — “How full representation works” → `/en/representation/#partnership`

Для исследования, консультации и оценки первый переход ведёт к своему примеру внутри #topic-sample. Конкретные якоря указаны выше, тексты даны в § 5. Тот, кто нажал на ссылку из Business Review, увидит именно #workshop с готовым образцом. Для переходов из #workshop и #negotiations дать ссылку «Обсудить полное представительство» / “Discuss full representation” на `/?service=representation#form` или `/en/?service=representation#form`. Не создавать повторяющиеся соседние кнопки.

### Исправления по месту

**Карьерная страница.** Заголовок «Что собирает Юлия» заменить на «Какие данные я проверяю» / “What I check”. В примерах #sales-interview, #edtech-growth, #international-partnerships подпись «Вопрос на встрече» заменить на «Что представили на встрече» / “What the candidate presented”. Подписи «Данные обезличены» оставить. В конце сохранить обе прямые кнопки для встречи — career-research и career-consultation. Под ними дать текстовую ссылку на #career-support для тех, кому нужен весь путь от поиска до новой должности. Проект в EdTech и карту партнёров не выдавать за результаты продюсирования.

**Assessment Day и Business Review.** Сохранить единый документ с #assessment-day и #business-review. Сначала короткий вводный текст и выбор встречи. Длинные пояснения оставить в соответствующих секциях. Для #business-review поставить самостоятельный H2 и кнопку со своим track. Возле опции съёмки — два однозначных выбора из § 7. Сохранить условия хранения материалов.

**Короткий лид**

RU — На ассессменте комиссия оценивает, как вы принимаете решения. На Business Review руководство ждёт итогов и предложения о том, что делать дальше. Выберите встречу, чтобы посмотреть пример репетиции.

EN — An assessment panel wants to see how you make decisions. In an internal business review, senior leaders expect results and a recommendation. Choose your meeting to see a rehearsal example.

**Заголовок #business-review**

RU — Business Review — как представить результаты руководству

EN — Internal business review — presenting results to senior leaders

**Международная страница. Заменить строку о географии бюро**

RU — Кто принимает решение и когда уместно перейти к условиям? До встречи уточним, как у ваших партнёров принято обсуждать разногласия, подтверждать договорённости и возвращаться к разговору после переговоров.

EN — Who makes the decision, and when should you raise the terms? We will look at how your counterparts handle disagreement, confirm commitments and follow up after the meeting.

**Третья подача в #dual-slides, новый заголовок**

RU — Один проект для трёх аудиторий

EN — One project, three audiences

**Третий адресат под примерами для партнёра и комитета**

RU — Для программного комитета. «Что проверить на одном объекте до запуска сети?» Организатору важно, какой выбор смогут сделать участники после выступления.

EN — For a conference programme committee. “What should you test at one site before rolling out across the network?” An organiser wants to know what participants will be able to decide after your talk.

## 5. Как изменить /executive-visibility/ и /en/executive-visibility/

Задача страницы — помочь с первой темой и публичной работой. Коммерческие условия долгосрочного представительства раскрывает отдельная страница центра. Сохранить #topic-sample и #packages. Дать прямой переход в центр уже в начале, затем показать пример и оставить самостоятельные заказы.

**Лид**

RU — Выберем одно решение из вашей практики, которое стоит обсудить с коллегами по отрасли. Подготовим тему, профиль спикера и заявку организатору или предложение редакции. Если вас уже приглашают, можно сразу обсудить работу с продюсером.

EN — We will choose a decision from your work that peers would find useful, write a speaker profile and prepare a conference submission or an editorial pitch. If invitations are already coming in, we can discuss representation straight away.

- RU — «Обсудить выступление или публикацию» → `/?service=executive-visibility#form`
- EN — “Discuss a talk or article” → `/en/?service=executive-visibility#form`

- RU — «Меня уже приглашают» → `/representation/#negotiations`
- EN — “I already receive invitations” → `/en/representation/#negotiations`

**Вместо «Как улучшается одна тема»**

RU — Какой вопрос соберёт в зале директоров филиалов?

EN — What would bring branch directors into the room?

**Пример. Сохранить видимую подпись «Учебный пример» / “Illustrative example”**

RU — «Мой опыт трансформации» мало говорит о том, зачем прийти на выступление. Поэтому предложим тему «Какие решения мы вернули директорам филиалов после централизации». Участники разберут, где проходит граница полномочий филиала и головного офиса.

EN — “My transformation journey” gives a programme committee little reason to choose the talk. Try “Which decisions we gave back to branch managers after centralisation”. Participants will consider how to divide authority between branches and head office.

### Три примера внутри #topic-sample

Дать каждому примеру свой id на видимом подзаголовке. При входе по якорю посетитель сразу видит продолжение именно той истории, которую читал. Все три примера учебные. Если на странице есть раскрывающиеся блоки, обеспечь прямое открытие нужного блока, управление с клавиатуры и видимый текст при отключённых скриптах.

**#topic-margin. Как обсуждать маржу, если ассортимент выбирает другой отдел?** Директор по электронной коммерции показывает, как сопоставить ответственность за маржу с правом менять товарную линейку. Участники составляют список вопросов к коммерческому директору до согласования показателей.

**#topic-margin. Who owns margin when another team controls the range?** An e-commerce director shows how to match margin targets with authority over product selection. Participants draft questions for the commercial director before agreeing on targets.

**#topic-experience. Как проверить спрос, прежде чем увеличивать бюджет на продвижение?** На собеседовании вы могли за минуту объяснить свой выбор. На встрече с коллегами можно дать им две альтернативы, предложить выбрать одну и показать, какие данные изменили бы решение. Для занятия берём вымышленную ситуацию.

**#topic-experience. How do you test demand before increasing marketing spend?** In an interview you might explain your choice in a minute. In a workshop, give peers two alternatives and let them decide which evidence would change their minds. Use a fictional case.

**#topic-hiring. Когда очереди растут, нужен ли ещё один сотрудник?** Руководитель даёт группе пример рабочего дня отдела и предлагает найти, где возникает задержка. Участники решают, что попробовать до найма. Условие учебное и составлено отдельно от заданий работодателя.

**#topic-hiring. Does a longer queue call for a new hire?** An executive walks the group through a fictional working day. Participants locate the delay and decide what to try before recruiting. The exercise is independent of any employer’s assessment.

У каждой истории завершить абзац ссылкой «Как продюсер представит мою тему заказчику» / “How my representative will pitch this topic” → /representation/#partnership с правильным языком. Если все три истории видны одновременно, поставить одну общую ссылку под ними. В меню сохранять прямой доступ к центру.

### Проектные форматы

Над карточками форматов убрать выделение «Основной формат» / “Core format” у «Системы запуска». Не превращать представительство в четвёртый одинаковый пакет. Сделать его самостоятельным предложением перед #packages с переходом из § 4. Для редакционных услуг сохранить текущие объёмы и коды. Короткие подписи ниже заменяют вводные строки, фактический состав можно раскрывать по нажатию.

**H2 #packages**

RU — Если вы хотите заказать отдельный этап

EN — If you want help with one stage

**#concept — Концепт / Concept**

RU — Уточним, кому полезен ваш опыт и с какой темой стоит выходить. Вы получите план первых 30 дней и сможете работать по нему самостоятельно.

EN — Define your audience and choose a topic. Take away a 30-day plan you can use independently.

**#launch-system — Система запуска / Launch support**

RU — Подготовим образцы материалов, календарь и первую версию инструмента для поиска отраслевых тем. Передадим всё для работы вашей команде.

EN — We prepare sample content, an editorial calendar and an initial tool for monitoring industry topics, then hand them over to your team.

**#retainer — Редакционное сопровождение / Editorial support**

RU — Регулярно выбираем темы, проверяем материалы и смотрим, что заинтересовало аудиторию. Объём редакторской работы согласуем заранее.

EN — We regularly review topics, edit material and assess audience response. We agree the editorial workload in advance.

Сохранить коды concept, launch-system и retainer для отдельных форматов. Над пакетами — «Как работает полное представительство» / “How full representation works” → `/representation/#partnership` или `/en/representation/#partnership`. В конце страницы — «Обсудить полное представительство» / “Discuss full representation” → `/?service=representation#form` или `/en/?service=representation#form`. Под карточками не дублировать предложение о коротком старте. «Система запуска» означает разовый заказ материалов. Гибкий старт с выпуском и проверкой отклика описан на странице центра. Ссылку на репетицию Business Review переместить к пояснению о внутренних выступлениях.

## 6. FAQ

Первые два ответа — на главную вместо повторов о подготовке и обязательной публичности. Следующие три — в центр. Вопрос о редакторе также может заменить общий ответ про SMM на главной. Сохранить ответы про видео и разовый «Концепт». Вопрос о карьерном сопровождении ниже относится к /career-research/ на обоих языках.

**Можно обратиться только за подготовкой к встрече?**

Да. Заранее договоримся о результате и стоимости. Дальнейшую работу с продюсерским центром можно обсудить отдельно.

**Can I book help with one meeting?**

Yes. We agree the scope and fee upfront. Ongoing representation is a separate decision.

**Я работаю в компании. О чём я могу говорить публично?**

Начнём с вашего опыта и того, что вы можете обсуждать от своего имени. Внутренние документы, материалы оценки и записи репетиций остаются у вас. Для выступления можно отдельно подготовить учебный пример.

**Can I speak publicly while I’m employed?**

We start with what you can discuss in a personal capacity. Your internal documents, assessment materials and rehearsal recordings stay with you. We can develop a separate illustrative example.

**Можно начать, если у меня ещё не было платных выступлений?**

Да. Полное представительство можно обсудить сразу. Мы можем начать с одного примера из вашего портфолио, выбрать аудиторию и подготовить предложение для первых заказчиков.

**What if I haven’t been paid to speak yet?**

Yes. We can discuss full representation straight away. We can start with one decision from your portfolio, identify an audience and prepare a proposal for potential clients.

**Чем продюсирование отличается от редакционного сопровождения?**

Редакция помогает готовить и выпускать материалы. При полном представительстве я также ищу заказчиков и партнёров, веду входящие запросы, обсуждаю гонорары, координирую проекты и договариваюсь о повторной работе.

**How does representation differ from editorial support?**

Editorial support helps you prepare and publish material. With full representation, I also find clients and partners, handle incoming requests, negotiate fees, coordinate projects and pursue repeat business.

**А если заказчик написал мне лично?**

При полном представительстве вы передаёте мне и прямые запросы. Я выясняю, что хочет заказчик, обсуждаю гонорар и условия использования материалов. Согласованная доля распространяется и на такие заказы в рамках нашего соглашения. До старта мы отдельно разбираем действующие договорённости.

**What if a client contacts me directly?**

With full representation, you forward direct enquiries to me too. I clarify the brief, negotiate the fee and agree how the material can be used. The agreed commission also applies to direct bookings within scope. We review existing commitments before we begin.

**Можно начать с резюме и оставить портфолио закрытым?**

Да. Мы можем ограничиться карьерными материалами. Вы решаете, кому показать портфолио. Если позже захотите выступать, подготовим отдельный публичный пример на основе согласованных фактов.

**Can I start with my CV and keep my portfolio private?**

Yes. We can work solely on career materials. You decide who sees the portfolio. If you later choose to speak publicly, we’ll prepare a separate example using facts you have approved.

## 7. Единая форма, разные обращения

Расширить существующий компонент #leadForm на главных страницах. Перед изменениями проверить фактический обработчик, его словарь, уведомления, настройки почты и ошибок. Для каждой локали использовать одну и ту же схему. Все примеры с /?… для EN открывать на /en/?… . Не использовать параметры, содержащие личные данные.

| Значение service | Текст в списке RU / EN | Что передаётся |
|---|---|---|
| career-research | Персональное исследование / Personal research brief | Отраслевые данные к переговорам |
| career-consultation | Карьерная консультация / Career consultation | Разбор данных клиента |
| career-support | Карьерное сопровождение / Executive career support | Поиск новой роли, резюме и портфолио, личная страница, радар или дополнительные модули |
| assessment-business-review | Подготовка к оценке или отчёту / Assessment or review | Показать выбор track и необязательное видео |
| international | Международная встреча или выступление / International meeting or talk | Различие выясняется в общем описании |
| executive-visibility | Выступление или публикация / Talk or article | Один публичный проект |
| concept | Концепт / Concept | Действующий пакет |
| launch-system | Система запуска / Launch support | Действующий пакет |
| retainer | Редакционное сопровождение / Editorial support | Действующая услуга |
| representation | Полное представительство / Full representation | Основной формат центра, доступен сразу, в том числе с уже полученным приглашением |
| producer-start | Гибкий старт на 2–3 месяца / Short project (2–3 months) | Дополнительный формат по выбору, отдельно от полного представительства и «Системы запуска» |
| book-expert | Пригласить эксперта / Book an expert | Организатор, компания или бренд |
| Действующее «Помогите выбрать» | Помогите выбрать / Help me choose | Сохранить исходное значение из кода |

В текущей форме поставить career-support рядом с карьерной консультацией. В группе продюсирования первым выводить representation, затем отдельные услуги и producer-start. Для заказчика оставить book-expert. При переходе из центра через основную кнопку форма всегда выбирает representation. Гибкий старт выбирает только сам клиент. Для длинных наименований на мобильном использовать видимые подписи полей и короткие варианты из списка.

### Тексты по состояниям формы

**Общий заголовок и пояснение**

RU — Что вы хотите обсудить? Напишите, какая встреча вам предстоит или какую работу вы хотите поручить продюсеру. Для начала хватит двух предложений.

EN — What would you like to discuss? Tell me about your upcoming meeting or the work you would like me to handle. A couple of sentences will do.

**При service=career-support**

RU — Обсудить карьерное сопровождение. Какую роль вы рассматриваете и на каком этапе поиска находитесь? Можно указать только ближайшую задачу. Резюме и документы для первого обращения не нужны.

EN — Discuss executive career support. What role are you considering and where are you in the search? You can start with one immediate task. You don’t need to send your CV or other documents yet.

**При service=representation**

RU — Обсудить полное представительство. За каким советом к вам обращаются чаще всего? Если есть приглашение, укажите, чего ждёт заказчик и какие условия вы хотите обсудить.

EN — Discuss full representation. What do people most often ask you about? If you have an invitation, tell me what the client wants and which terms you would like to discuss.

**При service=producer-start**

RU — Обсудить гибкий старт. Какую тему вы хотите проверить и кто ваша аудитория? Если уже знаете, сколько времени готовы выделить, напишите об этом.

EN — Discuss a short project. Which topic and audience would you like to explore? If you know how much time you can set aside, tell me.

**Поведение формы.** В шапке центра «Написать» и основные кнопки обращения из #partnership, #workshop, #negotiations и #terms ведут на полное представительство. Только явный выбор короткого проекта подставляет producer-start. Ссылку из портфолио направить к #partnership. При ручном переключении сохранять введённый текст и актуальный выбор. Срок и модуль можно указать в общем описании. Не добавлять новых обязательных полей, загрузку резюме или договоров.

**При service=book-expert**

RU — Пригласить эксперта. Для какой аудитории вы готовите проект? Укажите тему, формат, язык и дату. Если знаете бюджет или планируете запись, напишите об этом.

EN — Book an expert. Who is the audience? Please include the topic, format, language and date, plus the budget and any recording plans if known.

**Общая подпись сообщения**

RU — Коротко о задаче

EN — A short description

**Успех только после положительного ответа обработчика**

RU — Спасибо, я получила ваш запрос. Отвечу в течение одного рабочего дня.

EN — Thank you, I’ve received your enquiry. I’ll reply within one business day.

Во всех состояниях первая фраза — H2, остальной текст — пояснение под ним. Сохранять введённый текст при ручном переключении услуги. При ошибке оставить введённые данные в текущей форме, дать повторную отправку и действующие email и Telegram. Подтверждение не должно вести к автоматической подписке. Нажатие mailto или Telegram не считать полученной заявкой.

### Приоритетные исправления

1. На обеих страницах /assessment-business-review/ в #video-rehearsal сегодня одна ссылка, которая всегда задаёт track=assessment-day. Сделать два явных действия со статическими href, доступными без скриптов. RU — «Видеорепетиция Assessment Day» и «Видеорепетиция Business Review». EN — “Rehearse my assessment on camera” и “Rehearse my business review on camera”. Для обоих оставить «по желанию», текущие условия очной записи и точную оговорку о том, что все материалы остаются у клиента.
2. Адреса — `/?service=assessment-business-review&track=assessment-day&video=1#form` и `/?service=assessment-business-review&track=business-review&video=1#form`. Английские адреса — `/en/?service=assessment-business-review&track=assessment-day&video=1#form` и `/en/?service=assessment-business-review&track=business-review&video=1#form`. В HTML корректно экранировать амперсанды. Общая кнопка подготовки без выбранного сценария открывает пустой выбор встречи. В форме отразить выбор и дать его изменить.
3. При смене языка из #form перенести в другую локаль только проверенные служебные значения service, track и video и фрагмент #form. Взять фактический выбор формы, если он был изменён вручную. Не переносить имя, контакт, роль, согласие, текст или произвольную часть URL. Нативные ссылки языкового меню всегда имеют корректный адрес назначения. Для меню на страницах услуг сохранять якорь, если он есть и в переводе. SEO-ссылки hreflang, og:url и canonical всегда ведут на чистый адрес.
4. Допустимые значения track — assessment-day и business-review, только при service=assessment-business-review. Видео допустимо при этой услуге и одном выбранном сценарии. При смене услуги на другую сбросить невидимые поля track и video и исключить их из отправляемых данных. При заполнении формы, переходах вперёд и назад не перетирать ручной выбор устаревшими параметрами. Неизвестный service оставляет общий запрос. Заявитель должен видеть и исправлять текущий выбор.
5. Обновить список значений во всех местах — парсер URL, клиентская проверка, обработчик, тема и тело письма, подтверждение, экспорт или CRM, если подключена. Различать «Карьерное сопровождение», «Полное представительство», «Гибкий старт» и «Заказчик — приглашение эксперта». Сопоставлять заявку с контактом и первичной услугой внутри рабочего учёта. Поле первой услуги не заменять последней. Не дублировать заявку при повторном нажатии и повторном ответе обработчика.
6. Под первым контактом оставить короткий срок ответа, активные почту и Telegram. При отсутствии JavaScript сохранить переходы по обычным ссылкам, ручное заполнение доступных полей и способ прямой связи. Не добавлять новых систем сбора данных в рамках этого изменения.

## 8. Метаданные и поиск

На каждую страницу — одна главная тема. Дать уникальные title и description, один видимый H1. В исходном HTML должны быть текст, реальные ссылки a с href, заголовок, языковые альтернативы и canonical. Сделать технически отдельными адресами только две языковые версии центра. Разделы #workshop, #invite, #business-review и другие якоря нужны для переходов по странице. В карту их не добавлять.

### / и /en/

- RU Title — Юлия Гордеева — карьерные консультации и продюсирование руководителей
- RU H1 — Карьерные консультации и продюсирование руководителей
- RU Description — Готовлю к переговорам, ассессменту и Business Review. Помогаю руководителям выйти к отраслевой аудитории и веду переговоры о платных проектах.
- EN Title — Executive Career Advice and Representation — Yulia Gordeeva
- EN H1 — Career advice and representation for executives
- EN Description — Prepare for an offer negotiation, assessment or business review. Develop a talk or workshop and explore long-term representation for paid engagements.

### /career-research/ и /en/career-research/

- RU Title — Карьерное сопровождение руководителей и переговоры об оффере
- RU H1 — Карьерные консультации и сопровождение руководителей
- RU Description — Резюме и портфолио руководителя, радар вакансий, исследование компании перед интервью и переговоры об оффере. Выберите отдельную встречу или сопровождение.
- EN Title — Executive Career Support and Offer Negotiation — Yulia Gordeeva
- EN H1 — Career advice and job search support for executives
- EN Description — Build your executive CV and portfolio, track openings, research an employer and negotiate an offer. Choose one consultation or support throughout your search.

### /assessment-business-review/ и /en/assessment-business-review/

- RU Title — Подготовка к ассессменту и Business Review — Юлия Гордеева
- RU H1 — Подготовка руководителей к Assessment Day и Business Review
- RU Description — Разберём управленческий кейс к оценке на новую роль или соберём презентацию для отчёта руководству. Отрепетируем ответы на сложные вопросы.
- EN Title — Executive Assessment Day and Business Review Coaching
- EN H1 — Prepare for your assessment day or business review
- EN Description — Practise an assessment case or prepare an internal business review. Rehearse your presentation and answer difficult questions from senior leaders.

### /international/ и /en/international/

- RU Title — Международные переговоры и портфолио руководителя — Юлия Гордеева
- RU H1 — Международные переговоры и выступления руководителей
- RU Description — Подготовим портфолио и выступление для зарубежной аудитории. Учтём деловые нормы партнёра и отрепетируем встречу на русском или английском.
- EN Title — International Negotiations and Talks — Yulia Gordeeva
- EN H1 — International negotiations and talks for executives
- EN Description — Adapt your portfolio or talk to a specific audience, explore cultural expectations and rehearse a meeting in English or Russian.

### /executive-visibility/ и /en/executive-visibility/

- RU Title — Личный бренд руководителя — выступления и публикации
- RU H1 — Публичные выступления и публикации руководителей
- RU Description — Выберем тему из вашего опыта, составим профиль спикера и заявку на конференцию или предложение редакции. Разберём, с чего начать публичную работу.
- EN Title — Executive Speaking and Publishing — Yulia Gordeeva
- EN H1 — Talks and publications for executives
- EN Description — Develop a talk or article from a management decision. Prepare a speaker profile, conference submission or editorial pitch with Yulia Gordeeva.

### /representation/ и /en/representation/

- RU Title — Продюсирование и представительство руководителей — Юлия Гордеева
- RU H1 — Продюсерский центр Юлии Гордеевой
- RU Description — Полное представительство руководителей. Развиваю ваш публичный профиль, ищу заказчиков и веду переговоры о гонорарах, рекламе и партнёрствах.
- EN Title — Full Speaker and Expert Representation — Yulia Gordeeva
- EN H1 — Executive and expert representation by Yulia Gordeeva
- EN Description — Ongoing representation for executives and industry experts. I handle speaking enquiries, negotiate fees and manage advertising and brand partnerships.

### Технические условия

- Сохранить существующие десять чистых адресов. Новые — https://gordeeva.radarexec.ru/representation/ и https://gordeeva.radarexec.ru/en/representation/. При выпуске в sitemap.xml должно быть 12 коммерческих URL, если за время работы не появилось других самостоятельных страниц. Даты lastmod должны отражать реальные содержательные изменения. robots.txt должен по-прежнему указывать на карту рабочего домена.
- Проверить собственный canonical каждой страницы, взаимные ru и en, x-default на русскую версию той же услуги. У форм с параметрами canonical главной своей локали. В og:url и sitemap не должно быть параметров заявок. Ссылки из карточек, примеров и навигации — обычные HTML-ссылки, доступные поисковому роботу и с клавиатуры.
- Синхронизировать og:title, og:description и роли страниц. Сейчас десять страниц ссылаются на один и тот же портрет в og:image. В приоритете отдельное превью для центра и второе для первой публичной работы с разными заголовками, имя и портрет использовать из согласованных материалов. Проверить кадрирование и читаемость. Сохранять рабочее изображение до появления новых файлов. Это правка для пересылки ссылок, её эффект на поиск не заявлять.
- На главных сверить Person и ссылку на одного и того же человека в обеих локалях. В jobTitle использовать название роли, в knowsAbout — фактические темы. RU сейчас также содержит ProfessionalService. Указывать общую сущность практики на двух языках только с совпадающими фактами и согласованной идентичностью. В разметке нового направления использовать Service, name и description по содержанию страницы, provider со ссылкой на публичный профиль Юлии. Не создавать неподтверждённое юридическое лицо, вымышленные отзывы, AggregateRating, цены, заказчиков и статистику сделок.
- Дополнительные материалы размещать после содержательной подготовки. Не добавлять в меню пустые ссылки. Разделение Assessment Day и Business Review принимать после проверки разных кластеров спроса и наличия полноценного материала по каждому. При разделении сохранить старые внешние переходы через существующую страницу с рабочими секциями.

## 9. События и проверка изменений

Сначала установить, какие инструменты уже подключены. Использовать текущую аналитику, если она доступна. При отсутствии счётчика передать список точек подключения и подтвердить их в тестовом журнале. Данные контактов и тексты кейсов в счётчик не передавать. Служебные коды ниже — предложение по именованию. При существующей схеме сопоставить значения и не создавать параллельный поток.

| Событие | Точное условие | Признаки |
|---|---|---|
| service_open | Открыта страница услуги | page, lang, entry |
| example_view | Конкретный пример появился в области просмотра, один раз за просмотр страницы | example, page, lang |
| next_step_click | Нажата контекстная ссылка, отдельно от меню | origin, destination, lang |
| representation_view | Открыта страница центра | lang, entry, section |
| lead_start | Первое осмысленное действие в форме, исключая автоподстановку | service, track, lang |
| lead_success | Обработчик подтвердил приём запроса, один раз на заявке | service, track, lang, video |
| lead_error | Отправка завершилась ошибкой | service, тип технической ошибки без текста пользователя |
| contact_click | Посетитель перешёл в мессенджер или почту | page, channel, lang |

Допустимые origin для смысловых переходов — research, consultation, career-support, producer-start, assessment, review, international, visibility, home, menu. Фиксировать исходную страницу и переход на месте клика. Вести первую услугу и историю дальнейших контактов внутри учёта продаж. Одно и то же письмо, контакт и оплаченный проект — разные сущности. Не записывать номер договора, сумму гонорара или запись клиента в открытую веб-аналитику.

Для отчёта о продажах различать прямую заявку на представительство и переход из другой услуги. Основной результат — подтверждённое соглашение о полном представительстве. Дальше отслеживать оплаченные проекты и повторные заказы. Заявка на короткий старт — отдельное обращение. Только если клиент впоследствии выбрал полное представительство, зафиксировать этот переход в его прежней карточке. Данные договорённостей остаются во внутреннем учёте.

### Приёмка на стенде

| Проверка | Как воспроизвести | Ожидается |
|---|---|---|
| Сеть страниц | Прямой вход на 12 страниц, все локальные ссылки и один отсутствующий адрес | Рабочие страницы дают 200, отсутствующая даёт 404. Переход на правильный язык, якорь и видимый под шапкой заголовок |
| Старая форма | В каждой локали открыть восемь прежних базовых значений service без параметров трека, два трека без видео и Assessment Day с видео | Все 22 прежних адреса заполняют форму ожидаемо. Сверить текущие письма и контактные данные |
| Новые пути | Добавить по пять адресов на язык — Business Review с видео, career-support, producer-start, representation и book-expert | Итого минимум 32 прямых адреса с подстановкой. Проверить каждое значение в форме и тестовом письме. Для BR выбраны трек и видео |
| Обратимость | Поменять трек, услугу, язык, вернуться назад. Проверить общий URL, неопознанный код и video=1 у нерелевантной услуги | Нет привязки к чужой услуге, скрытых значений, потери сценария из-за смены языка и данных человека в URL |
| Карьера | Войти с главной и напрямую. Проверить консультацию, исследование и карьерное сопровождение в обеих локалях | Три разных запроса. Видны портфолио, личная страница и радар. Исследование перед интервью и сопровождение после выхода можно выбрать по отдельности |
| Из портфолио в центр | Открыть #career-support → пример из портфолио → #partnership → основную кнопку на RU и EN | На каждой странице сохранён язык, видна связь между решением директора и публичной темой. В форме — representation. Карьерная заявка сама по себе заканчивается выбранной карьерной услугой |
| Гибкий старт | Открыть #flexible-start и проверить оба варианта, затем нажать вторичную ссылку. Повторить в другой локали | Два месяца завершаются разбором и передачей. При трёх месяцах указаны две консультации в третьем месяце. В форме — producer-start. Основная кнопка по-прежнему даёт representation |
| Приоритет и приватность | Сравнить главную, центр, FAQ, форму, материалы и метаданные обеих локалей | Полное представительство видно сразу. Короткий старт — по желанию. Нет цен, процентов, имён клиенток, исходных договоров и обещаний дохода |
| Внутренняя встреча | Business Review → пример практикума → продюсер. Отдельно оценка → учебная тема → центр | Есть контекстные переходы у каждого сценария. Внутренние материалы остаются у клиента |
| Международный путь | Портфолио → пример переговоров о записи → представительство | Видна связь с работой на двух языках |
| Полное представительство | Меню → центр → «Обсудить полное представительство» | Сразу открывается representation. Для начала не нужны участие в короткой программе, выбор пакета или предыдущая консультация |
| Покупатель | Главная → приглашение эксперта → запрос от организатора | На форме подсказка про аудиторию, дату, язык, формат и бюджет. В письме корректный тип |
| Форма | Проверить успешную тестовую отправку, отказ обработчика, повтор, двойной клик, доступность согласия | Одна технически принятая заявка, одна цель. Ошибка не выглядит как успех. Тестировать на стенде или тестовом получателе |
| Телефон | 360×800, 390×844, 768 и 1280 px. Меню Tab, Enter, Escape, выбор ссылки, возврат, увеличение 200% | Кнопки сценариев доступны в начале, надписи целы, фокус виден, таблица практикума читается без боковой прокрутки |
| Обход и отправка ссылок | GET и HTML до выполнения скриптов, карта, robots, JSON-LD, OG и предпросмотр | Совпадают смысл, имя, язык, URL и получатель. Отдельная проверка в кабинетах после публикации |

Передать владельцу адрес стенда, список правок, результаты по обоим языкам, отдельно отметить проверки, для которых нужны реальные данные кабинетов или подтверждение приёма письма. Указанные примеры длительности и объёма служат ориентиром для индивидуального заказа. Не добавлять условия конкретного клиента, суммы, ставки комиссии или обещания гарантированного результата.

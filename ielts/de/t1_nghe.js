// Đề 1, phần Nghe. Tự soạn. Dòng "[20]" là nghỉ 20 giây để đọc câu hỏi. Chữ trước dấu ":" là vai nói.
NGHE.push(
{ id: 't1l1', de: 1, part: 1, ten: 'Pottery course enquiry', tom: 'Hỏi đăng ký lớp làm gốm',
vai: { N: 'nu1', A: 'nam1', B: 'nu2' },
loi: `
N: Part 1. You will hear a woman telephoning a pottery studio to ask about a course. First, you have some time to look at questions 1 to 5.
[25]
N: Now listen and answer questions 1 to 5.
A: Good morning, Kiln Lane Studio, Martin speaking.
B: Oh, hello. I'm interested in learning pottery, and a friend told me you run a course for complete beginners.
A: We do, yes. We've got a new one starting quite soon, actually. Have you ever used a potter's wheel before?
B: Never. I made a few little bowls by hand at school, but that's about it.
A: That's absolutely fine. Most people who come have done even less than that.
B: Good. So how long does the course last? I saw something about ten weeks on a poster.
A: Ah, that's the intermediate course. The beginners' one is shorter. It's eight weeks, with one class a week.
B: OK, that suits me better, to be honest. And which day is it? I can't do Tuesdays because I've got choir practice.
A: You're in luck, then. It used to be on a Tuesday, but we've moved it to Thursday evenings this term.
B: Oh, perfect. And what time would I need to be there?
A: The studio opens at half past six so that people can get changed and find a seat, and the teaching itself begins at six forty-five. We finish at about a quarter to nine.
B: Six forty-five. Right. And are the classes very big? I'd be a bit nervous in a crowd.
A: No, not at all. We have fourteen wheels, but two are kept for the teachers, so the most we ever take is twelve people.
B: That sounds manageable. And the big question, I suppose: how much is it?
A: The full price is a hundred and ninety-five pounds, but if you book before the end of this month, it's a hundred and sixty-eight.
B: So a hundred and sixty-eight if I book now. I'll definitely do that, then.
N: Before you hear the rest of the conversation, you have some time to look at questions 6 to 10.
[25]
N: Now listen and answer questions 6 to 10.
B: Does that price cover everything? I've heard that materials can be expensive.
A: It covers all your clay, and the glazes too, those are the coloured coatings. The one thing that's extra is the firing. We charge by the size of each piece, and it's usually between two and five pounds.
B: So I pay for firing separately. Fine. And do I need to bring anything with me?
A: Well, we've got all the tools here. I'd recommend an old apron, because the clay does get everywhere. And please bring a towel. We used to provide them, but we were spending a fortune on washing.
B: Apron and towel. Got it. Who'd be teaching me, by the way?
A: That'll be Helen Whitlock. She's been with us for six years and people love her.
B: Sorry, could you spell the surname? I'd like to look up her work.
A: Of course. It's W, H, I, T, L, O, C, K.
B: Lovely, thank you. Now, I'll be coming straight from work by car. Is there anywhere to park?
A: There's no parking at the studio itself, and the street outside is for residents only. But there's a free car park behind the library, just two minutes' walk away. Don't use the one by the supermarket, because they'll give you a fine after an hour.
B: Behind the library. That's useful to know. And one last thing. My friend mentioned that something special happens when the course is over?
A: Ah, yes. In the final week, we put on a small exhibition, and everyone chooses one piece to show. Family and friends are welcome, and some people even manage to sell their work.
B: What a nice idea. Well, I'd like to book a place, please.
A: Wonderful. Let me just take your details.
N: That is the end of Part 1.`,
q: [
{ t: 'gap', r: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.', h: 'Kiln Lane Studio: beginners’ pottery course',
b: `Length of course: {1} weeks
Classes are on {2} evenings
Teaching begins at {3} pm
Maximum number of people: {4}
Price if booked this month: £{5}`,
a: { 1: '8|eight', 2: 'Thursday|Thursdays', 3: '6.45|6:45|645', 4: '12|twelve', 5: '168' },
x: { 1: '10 tuần là khoá intermediate. “It’s eight weeks.”', 2: 'Trước đây là Tuesday, “we’ve moved it to Thursday evenings”.', 3: '6.30 là giờ mở cửa, lớp bắt đầu 6.45.', 4: 'Có 14 bàn xoay nhưng giữ 2 cho giáo viên.', 5: '195 là giá đầy đủ.' } },
{ t: 'gap', r: 'Complete the notes below. Write ONE WORD ONLY for each answer.', h: 'Practical information',
b: `Price does not include the {6}
Students should bring an apron and a {7}
Teacher: Helen {8}
Free parking is available behind the {9}
In the last week there is an {10}`,
a: { 6: 'firing', 7: 'towel', 8: 'Whitlock', 9: 'library', 10: 'exhibition' },
x: { 6: 'Clay và glazes đã gồm trong giá. “The one thing that’s extra is the firing.”', 7: '“Please bring a towel.”', 8: 'Đánh vần W-H-I-T-L-O-C-K.', 9: 'Bãi gần supermarket là bẫy (bị phạt).', 10: '“We put on a small exhibition.”' } }
] },

{ id: 't1l2', de: 1, part: 2, ten: 'Volunteering at Marlow Fen', tom: 'Hướng dẫn tình nguyện viên khu bảo tồn',
vai: { N: 'nu1', A: 'nam2' },
loi: `
N: Part 2. You will hear the manager of a nature reserve talking to a group of new volunteers. First, you have some time to look at questions 11 to 15.
[30]
N: Now listen and answer questions 11 to 15.
A: Good morning, everyone, and welcome to Marlow Fen. My name's Peter Ashby, and I've been managing the reserve for the last nine years. It's great to see so many new faces.
A: Let me start with a little background. People often assume that the fen is a piece of ancient wilderness, and the guidebooks don't help, because they love the word "untouched". In fact, until the nineteen sixties most of what you can see was farmland. Before that there was some digging for peat on the eastern edge, but it was growing vegetables that really shaped the land. The reserve itself was only created when the last farmer retired and sold his fields to a local charity.
A: Now, why do we need volunteers? You might think it's about saving money, and I won't pretend that doesn't help. Others imagine that we can't find qualified staff. But the real reason is that when local people work here, they start to care about the place. They tell their neighbours, they bring their children, and they complain loudly when somebody wants to build a road through it. That support is worth more to us than anything else.
A: Most of you have signed up for the Saturday team. I need to mention one change to the information you were sent. We'd planned to begin at nine, as we did last year, but the bus company has altered its timetable, and the first bus now gets in at nine twenty. So we'll meet at half past nine. We'll still finish at one, so please don't worry about your afternoon plans.
A: What about clothes? We'll lend you gloves and a waterproof jacket, and there's a big box of hats in the office that visitors have left behind. What we can't lend you is boots, because we'd need every possible size. So please get yourself a decent pair before next week. Ordinary trainers will be ruined in ten minutes.
A: And finally, safety. We do have snakes, but they're shy and I've only seen three in nine years. The deep water is clearly fenced. The thing that actually catches people out is the weather. It can be sunny when you set off, and then a thick mist comes in from the coast, and you can't see the path in front of you. So never go out alone, and always take one of our radios.
N: Before you hear the rest of the talk, you have some time to look at questions 16 to 20.
[30]
N: Now listen and answer questions 16 to 20.
A: Right, let me tell you about the different areas of the reserve, because you'll be working in all of them over the next few months.
A: We'll start with the reed beds, over on the west side. They look wonderful in winter, when the reeds turn gold, but between March and July you mustn't go in at all. That's when the birds are nesting, and a single visit can make them abandon their eggs.
A: Then there's the old orchard. There are about forty apple trees there, and we think some of the varieties aren't found anywhere else. An expert from the university is coming in the autumn to identify them. So if a branch breaks, don't throw it away. Bring it to the office.
A: The meadow is where you'll find most of our visitors, particularly families with a picnic. That's lovely, but it does mean litter, and I'm afraid that clearing it up is going to be your first job every Saturday morning.
A: North of the meadow is the area we call Long Pond. Now, this is quite new. It was dug by a team of volunteers just three years ago, and already we've recorded eleven species of dragonfly there. So that shows you what a group like this can achieve.
A: And last of all, the woodland. At the moment there's only one way in, across a wooden bridge, and the bridge isn't safe. We're raising money to replace it, and we hope the work will be done by May. Until then, the whole wood is shut to everybody, including staff.
A: OK, if you'd like to follow me, we'll go and find those jackets.
N: That is the end of Part 2.`,
q: [
{ t: 'mc', r: 'Choose the correct letter, A, B or C.', i: {
11: ['What was most of the land at Marlow Fen used for in the past?', ['digging peat', 'growing crops', 'keeping animals'], 'B'],
12: ['According to Peter, what is the main benefit of having volunteers?', ['They reduce the cost of running the reserve.', 'They have skills that are hard to find.', 'They help to build local support.'], 'C'],
13: ['What time will the Saturday team meet?', ['9.00', '9.20', '9.30'], 'C'],
14: ['What do volunteers need to buy?', ['gloves', 'boots', 'a jacket'], 'B'],
15: ['What does Peter say is the greatest danger on the reserve?', ['sudden mist', 'deep water', 'snakes'], 'A'] },
x: { 11: '“Most of what you can see was farmland… growing vegetables.” Peat chỉ ở rìa phía đông.', 12: '“They start to care about the place… That support is worth more to us.”', 13: '9.00 là kế hoạch cũ, 9.20 là giờ xe buýt tới.', 14: 'Găng và áo được cho mượn; “What we can’t lend you is boots.”', 15: '“A thick mist comes in from the coast.”' } },
{ t: 'match', r: 'What does Peter say about each of the following areas of the reserve? Choose FIVE answers from the box and write the correct letter, A to G, next to questions 16 to 20.',
o: { A: 'It may contain rare plants.', B: 'It was created by volunteers.', C: 'It is closed for part of the year.', D: 'It is used for teaching children.', E: 'It cannot be entered at present.', F: 'It regularly needs cleaning.', G: 'It is often under water.' },
i: { 16: ['the reed beds', 'C'], 17: ['the old orchard', 'A'], 18: ['the meadow', 'F'], 19: ['Long Pond', 'B'], 20: ['the woodland', 'E'] },
x: { 16: '“Between March and July you mustn’t go in at all.”', 17: '“Some of the varieties aren’t found anywhere else.”', 18: 'Litter, dọn rác mỗi sáng thứ Bảy.', 19: '“It was dug by a team of volunteers.”', 20: '“The whole wood is shut to everybody.”' } }
] },

{ id: 't1l3', de: 1, part: 3, ten: 'A project on light pollution', tom: 'Hai sinh viên bàn bài thuyết trình',
vai: { N: 'nu1', A: 'nu2', B: 'nam1' },
loi: `
N: Part 3. You will hear two geography students, Priya and Tom, discussing a presentation about light pollution. First, you have some time to look at questions 21 to 25.
[30]
N: Now listen and answer questions 21 to 25.
A: Hi, Tom. Have you got time to go over the presentation? It's only ten days away.
B: Sure. I've been looking at my notes on light pollution, and I have to say, I'm enjoying it more than I thought I would.
A: Really? You weren't keen when Doctor Hales gave us the topic.
B: No, I wanted to do something on rivers. I suppose I assumed light pollution was just about astronomers not being able to see the stars. It was that article about insects that changed my mind. I hadn't realised it affected so many living things.
A: I know. I felt the same. So, the survey. We stood in four different streets and measured the brightness. What did you make of the results?
B: Well, I expected the shopping street to be the brightest, and it was. And the park was the darkest, no surprise there. What I couldn't believe was the residential road. It was almost as bright as the shops.
A: Yes, that was odd. I think it's all those security lights that people put on their garages.
B: Could be. We should say that it's only a possible explanation, though.
A: Agreed. Now, Doctor Hales read our first draft. Did you see her comments?
B: I did. I thought she'd say that we hadn't used enough sources.
A: No, she was happy with those. And she liked the maps. Her problem was that we'd tried to fit in too much. She said we had enough for three presentations.
B: She's right, I suppose. So what do we cut? I'd be sorry to lose the history section.
A: Me too, but it doesn't really help our argument, does it? The health part does, and the bit about wildlife is the strongest thing we've got.
B: OK, you've convinced me. The history goes.
A: And we've still got to decide how to begin. I thought we could start with some statistics.
B: Everybody does that. What about turning off all the lights in the room for thirty seconds and asking people what they notice?
A: Oh, I like that. They'd see how much light still comes in from outside. And it's better than a video, because those never work when you need them.
B: Great, let's do it.
N: Before you hear the rest of the discussion, you have some time to look at questions 26 to 30.
[30]
N: Now listen and answer questions 26 to 30.
A: So let's talk about the case studies. We've read about five towns that have tried to reduce their lighting. What do we want to say about each one?
B: Let's begin with Ashdale. They switched off half their street lamps after midnight, didn't they?
A: Yes, and what's interesting is that everybody predicted more burglaries, and the police figures didn't move at all. Crime stayed exactly where it was.
B: That's a really important point, because someone's bound to ask about it. What about Corran?
A: Corran put in those new orange lamps. They're better for bats, but the council borrowed a huge amount to pay for them and now they're cutting other services. I'd say that's a warning about money rather than a success.
B: Right. And then Fenwick. I liked that one. It was the schoolchildren who started it, wasn't it?
A: That's right. They wrote to every shop on the high street and asked them to turn their signs off at night. The council only got involved a year later.
B: Then there's Port Lunan. I found the report quite hard to follow.
A: It was badly written. But the main thing is that hotels there now sell "dark sky weekends". People come in the middle of winter, when the town used to be empty, just to look at the stars.
B: So it's good for business. I'd never have thought of that. And the last one's Silverton.
A: Silverton's tricky. They said they'd cut their lighting by forty per cent, but when I looked carefully, they'd only measured it in one month, in the summer, when the nights are short anyway.
B: So we can't really trust it.
A: No. I still think we should include it, as an example of how not to do research.
B: Good idea. Shall we divide up the slides?
N: That is the end of Part 3.`,
q: [
{ t: 'mc', r: 'Choose the correct letter, A, B or C.', i: {
21: ['Why did Tom become more interested in the topic?', ['He read about its effects on insects.', 'He learned more about astronomy.', 'He found a link with rivers.'], 'A'],
22: ['What surprised Tom about the results of the survey?', ['how dark the park was', 'how bright the residential road was', 'how bright the shopping street was'], 'B'],
23: ['What was Dr Hales’s criticism of the first draft?', ['It used too few sources.', 'The maps were unclear.', 'It covered too many points.'], 'C'],
24: ['Which section do the students agree to remove?', ['history', 'health', 'wildlife'], 'A'],
25: ['How will the students begin the presentation?', ['by showing a video', 'by giving some statistics', 'by making the room dark'], 'C'] },
x: { 21: '“It was that article about insects that changed my mind.”', 22: '“What I couldn’t believe was the residential road.” Hai nơi kia đúng như dự đoán.', 23: '“We’d tried to fit in too much.” Sources và maps đều được khen.', 24: '“OK, you’ve convinced me. The history goes.”', 25: '“Turning off all the lights in the room.”' } },
{ t: 'match', r: 'What do the students say about the lighting project in each town? Choose FIVE answers from the box and write the correct letter, A to G, next to questions 26 to 30.',
o: { A: 'It brought in more visitors.', B: 'It was begun by young people.', C: 'It was opposed by shop owners.', D: 'It had no effect on crime.', E: 'It was too expensive.', F: 'It harmed local wildlife.', G: 'Its results are unreliable.' },
i: { 26: ['Ashdale', 'D'], 27: ['Corran', 'E'], 28: ['Fenwick', 'B'], 29: ['Port Lunan', 'A'], 30: ['Silverton', 'G'] },
x: { 26: '“The police figures didn’t move at all.”', 27: '“A warning about money.” Đèn mới tốt cho dơi nên F sai.', 28: '“It was the schoolchildren who started it.”', 29: 'Khách tới mùa đông để ngắm sao.', 30: 'Chỉ đo một tháng mùa hè: “we can’t really trust it”.' } }
] },

{ id: 't1l4', de: 1, part: 4, ten: 'Lecture: seaweed farming', tom: 'Bài giảng về nghề trồng rong biển',
vai: { N: 'nu1', A: 'nu3' },
loi: `
N: Part 4. You will hear part of a lecture about seaweed farming. First, you have some time to look at questions 31 to 40.
[45]
N: Now listen and answer questions 31 to 40.
A: In today's lecture, I'm going to look at a crop that needs no soil, no fresh water and no fertiliser, and that is seaweed. Most of the world's supply comes from Asia, but over the last twenty years, farms have begun to appear along coasts in Europe, Africa and the Americas as well.
A: Let's start with how people have used seaweed in the past. We tend to think of it as food, and of course it has been eaten in countries such as Japan and Korea for a very long time. But on the Atlantic coasts of Europe, its main value was to farmers, who carried it up from the beach and spread it on their fields to improve the soil. In some island communities, it was also given to sheep when there was no grass. Later, from the eighteenth century, seaweed was burned in large quantities, because the ash contained chemicals that were needed for making glass. Whole families would work on the shore through the summer, and the smoke could be seen for miles.
A: So how is seaweed farmed today? The basic method is surprisingly simple. The process begins indoors, in tanks, where tiny young plants are allowed to attach themselves to string. This string is then taken out to sea and wrapped around a much thicker rope, which hangs just below the surface. It's held up by a line of floats and kept in place by anchors. After that, the farmer doesn't have a great deal to do. The seaweed takes everything it needs from the water, and some species can grow by several centimetres a day.
A: Timing matters, however. In cooler countries, the young plants are put out in the autumn and harvested in the spring. If the farmer waits until summer, the plants become covered with small animals, and the crop loses most of its value. And once it's been cut, seaweed spoils fast, so it has to be dried within a day or two. That's one of the largest costs for any farm, because it takes so much energy.
A: Now, why are environmental scientists so interested in all this? First, seaweed absorbs substances that run into the sea from farmland, in particular nitrogen. Too much of that in the water causes serious problems for other marine life, so a seaweed farm can act rather like a filter. Secondly, the farms provide shelter. Studies have found larger numbers of young fish around the ropes than in the open water nearby. And thirdly, the lines of seaweed take some of the force out of the waves, which may help to protect the coast from erosion.
A: You may also have read that seaweed could solve the problem of climate change, by taking in carbon. Here I'd like to be a little careful. It certainly takes in carbon as it grows. But if it's then eaten, or if it rots, most of that carbon goes straight back. It's only removed for a long period if the seaweed sinks to the deep ocean floor, and we have very little evidence about how often that happens.
A: There's a more promising idea, which involves cattle. Cows produce large amounts of methane, and in several trials, adding a small quantity of a certain red seaweed to their feed reduced this considerably. The difficulty is producing enough of it, as this particular species is hard to farm.
A: I'd like to finish with the obstacles. In many countries, the greatest one isn't technical at all. It's getting a licence. An application can take years, because so many different authorities are involved. Then there's opposition from local people. Some of them worry about the view, and those who fish for a living fear that they'll lose access to their usual waters. And finally, there's the market. Outside Asia, most shoppers still don't know what to do with seaweed, so companies are putting it into familiar products. One of the most successful so far has been a burger in which about a third of the meat is replaced.
A: So, is seaweed the crop of the future? I'd say it's one of them, provided that we're honest about what it can and can't do. Next week, we'll look at one farm in more detail.
N: That is the end of Part 4. You now have two minutes to check your answers.`,
q: [
{ t: 'gap', r: 'Complete the notes below. Write ONE WORD ONLY for each answer.', h: 'Seaweed farming',
b: `# Uses in the past
In Atlantic Europe, it was spread on fields to improve the {31}
On some islands, it was fed to {32}
It was burned to produce ash for making {33}
# Modern farming
Young plants are grown on string, which is then wrapped around a {34}
In cooler countries, the crop is harvested in the {35}
After cutting, the seaweed must quickly be {36}
# Environmental benefits
It removes {37} that comes from farmland
It offers shelter to young {38}
# Obstacles
It may take years to obtain a {39}
In the West, the market is small. One success is a {40} that contains less meat`,
a: { 31: 'soil', 32: 'sheep', 33: 'glass', 34: 'rope', 35: 'spring', 36: 'dried', 37: 'nitrogen', 38: 'fish', 39: 'licence|license', 40: 'burger' },
x: { 31: '“Spread it on their fields to improve the soil.”', 32: '“It was also given to sheep when there was no grass.”', 33: 'Tro có hoá chất “needed for making glass”.', 34: '“Wrapped around a much thicker rope.”', 35: 'Thả vào autumn, thu hoạch vào spring; chờ tới summer thì hỏng.', 36: '“It has to be dried within a day or two.”', 37: '“In particular nitrogen.”', 38: '“Larger numbers of young fish around the ropes.”', 39: '“It’s getting a licence.”', 40: '“A burger in which about a third of the meat is replaced.”' } }
] }
);

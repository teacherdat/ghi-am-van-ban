// Đề Viết. Số liệu trong biểu đồ là số giả để luyện. Bài mẫu tự viết, nhắm khoảng band 8, không phải bài do giám khảo chấm.
VIET.push(
{ id: 'w1a', de: 1, task: 1, ten: 'Biểu đồ đường: cách đi làm',
p: 'The line graph below shows the percentage of workers in one European city who used four different forms of transport to travel to work between 1990 and 2020.',
hinh: { loai: 'line', y: '% of workers', x: ['1990', '1995', '2000', '2005', '2010', '2015', '2020'], ds: { Car: [42, 48, 53, 52, 45, 38, 31], Bus: [34, 29, 24, 21, 20, 19, 18], Train: [14, 14, 15, 17, 21, 25, 28], Bicycle: [10, 9, 8, 10, 14, 18, 23] } },
mau: `The line graph illustrates how people in a European city travelled to work over a thirty-year period from 1990, in terms of four modes of transport.

Overall, the car remained the most popular choice throughout, although its lead shrank dramatically after the turn of the century. Trains and bicycles both gained ground over the period, whereas bus use fell steadily.

In 1990, 42% of workers drove to their jobs, and this figure climbed to a peak of 53% in 2000. It then went into decline, slowly at first and more sharply from 2005 onwards, ending at 31%. Buses, which had been used by roughly a third of commuters at the start, lost ground in every interval. By 2020 they carried just 18%, making them the least common option.

The other two forms of transport followed the opposite pattern. Rail travel was flat at around 14% until the mid-1990s, but doubled over the following twenty-five years to reach 28%, only three percentage points behind the car. Cycling dipped slightly to 8% in 2000 before almost tripling to 23%, and it overtook the bus at some point after 2015.`,
goi: ['Câu tổng quan (overview) nêu hai ý lớn, không kèm số.', 'Gom nhóm: car với bus (giảm), train với bicycle (tăng).', 'Cụm hay: gained ground · went into decline · in every interval · followed the opposite pattern · three percentage points behind'] },

{ id: 'w1b', de: 1, task: 2, ten: 'Bắt buộc làm tình nguyện ở trường',
p: 'Some people believe that secondary schools should require all students to do unpaid work in the community. Others think that such work should always be a matter of choice.\n\nDiscuss both these views and give your own opinion.',
mau: `In a growing number of countries, teenagers cannot leave school without having completed a certain number of hours of community service. While there are sound reasons for this policy, I believe that schools should make such work easy and attractive, and stop short of making it compulsory.

Those who favour a requirement point out that the students who would gain most from voluntary work are often the least likely to sign up for it. A shy fifteen-year-old, or one whose family has never done anything similar, may simply assume that it is not for people like them. Obliging everyone to take part removes this barrier. It also brings together young people from different backgrounds, and many adults who helped in a care home only because they had to will admit that the experience changed the way they saw older people.

On the other hand, there is something contradictory about forcing a person to be generous. Once service becomes another box to be ticked, students tend to look for the quickest way of ticking it, and the organisations that receive them are left supervising reluctant helpers. There is also the question of fairness. A pupil who works in the evenings to support the family, or who looks after younger brothers and sisters, is already contributing a great deal, and a rule that ignores this punishes precisely those who have the least free time.

In my view, the benefits described by the first group can be achieved without compulsion. Schools could set aside one afternoon a month, arrange a wide range of placements and invite older students to talk about what they have done. Under these conditions most teenagers would, I suspect, choose to take part, and they would do so with far greater commitment.

In conclusion, although compulsory service reaches every student, it risks destroying the spirit that makes the work worthwhile. Generous opportunities, and not rules, are the better solution.`,
goi: ['Đề “Discuss both views”: mỗi bên một đoạn, ý kiến của mình phải rõ ngay từ mở bài.', 'Mỗi đoạn đi từ ý chính tới lí do rồi tới ví dụ cụ thể.', 'Cụm hay: stop short of · sign up for · a box to be ticked · punishes precisely those who · without compulsion'] },

{ id: 'w2a', de: 2, task: 1, ten: 'Quy trình: tái chế chai thuỷ tinh',
p: 'The diagram below shows the process by which used glass bottles are recycled.',
hinh: { loai: 'quytrinh', buoc: ['Used bottles are put in a bottle bank', 'Lorry takes them to a recycling plant', 'Bottles are sorted by colour (clear, green, brown)', 'High-pressure water removes labels and dirt', 'Machine breaks glass into small pieces', 'Furnace at 1,500 °C: recycled glass + sand', 'Liquid glass is shaped in moulds', 'New bottles are filled and sold in shops'], vong: 'After use, bottles return to the bottle bank' },
mau: `The diagram illustrates the stages involved in turning used glass bottles into new ones.

Overall, this is a cyclical process consisting of eight main steps, which fall into three phases: the collection of the bottles, their treatment at a recycling plant, and the manufacture and sale of new containers. It can be repeated, since the new bottles eventually re-enter the system.

To begin with, members of the public deposit their empty bottles in a bottle bank, from which they are transported by lorry to a plant. There, they are sorted according to colour into clear, green and brown glass, and are then washed with water at high pressure so that labels and dirt are removed.

Once clean, the bottles are broken by machine into small pieces. These are mixed with sand and heated in a furnace to a temperature of 1,500 °C, which turns the mixture into a liquid. While still molten, the glass is poured into moulds, where it takes on the shape of new bottles.

In the final phase, the bottles are filled and delivered to shops. After customers have emptied them, they can be returned to a bottle bank, and the cycle begins again.`,
goi: ['Nêu số bước, nói là quy trình khép kín hay có đầu cuối, chia thành các giai đoạn.', 'Dùng bị động, và từ chỉ trình tự đa dạng: to begin with · once clean · while still molten · in the final phase', 'Đừng chép nguyên chữ trên hình: “put in” thành “deposit”, “takes” thành “are transported”.'] },

{ id: 'w2b', de: 2, task: 2, ten: 'Sống một mình',
p: 'In some countries, a growing number of people are choosing to live alone.\n\nWhat are the reasons for this?\nIs this a positive or a negative development?',
mau: `One-person households, once rare, now make up a large share of homes in many cities. This essay will argue that the trend springs mainly from greater prosperity and changing expectations, and that, on balance, it is a welcome one, provided that it is the result of choice.

The most obvious cause is economic. Living alone is expensive, and for most of history few people could afford it. As incomes have risen, and as women in particular have gained access to well-paid work, adults are no longer obliged to stay with their parents or to marry for the sake of security. At the same time, attitudes have softened. A single person of thirty-five who rents a flat is not regarded with pity, as he or she might have been two generations ago. Technology has played a supporting role, since friends and relatives are never more than a message away.

There are certainly drawbacks. Somebody who falls ill may have nobody nearby to help, and older people who have lost a partner can go for days without a conversation. Single households also use more energy and space per person, which pushes up the demand for housing.

Nevertheless, I see the development as largely positive. What it reflects is freedom: people can now leave an unhappy relationship, pursue a demanding career or simply enjoy their own company. Nor should living alone be confused with loneliness. Those who have a home to themselves often make a greater effort to meet friends and to join local groups than couples do. The real difficulties, such as the isolation of the elderly, can be eased by well-designed housing with shared gardens and by regular visits from community workers.

To conclude, more people live by themselves because they are able to and because society allows it. Although governments must pay attention to those who are alone against their will, the trend itself is a sign of progress.`,
goi: ['Đề hai câu hỏi: trả lời đủ cả hai, nói rõ lập trường positive hay negative.', 'Thừa nhận mặt trái trước rồi mới kết luận, lập luận chặt hơn.', 'Cụm hay: springs from · for the sake of security · attitudes have softened · on balance · against their will'] },

{ id: 'w3a', de: 0, task: 1, ten: 'Biểu đồ cột: thời gian rảnh',
p: 'The bar chart below shows the average number of hours per week that people of three age groups in one country spent on four leisure activities in 2022.',
hinh: { loai: 'bar', y: 'hours per week', x: ['Watching television', 'Using social media', 'Reading', 'Sport and exercise'], ds: { '16 to 24': [7, 17, 2, 6], '25 to 54': [12, 9, 3, 4], '55 and over': [24, 4, 7, 3] } },
mau: `The bar chart compares how much time three age groups in a particular country devoted to four leisure pursuits each week in 2022.

Overall, screens accounted for most of people's free time, whatever their age, but the kind of screen differed: younger people favoured social media, while older people preferred television. Reading and exercise took up comparatively little time in every group.

The contrast between the youngest and the oldest was striking. Those aged 55 and over watched television for 24 hours a week, which was twice as long as the middle group and more than three times as long as the 16 to 24s, who averaged only seven hours. For social media, the order was reversed. The youngest group spent 17 hours a week on it, compared with nine hours among 25 to 54-year-olds and a mere four among the over-55s.

Differences were smaller in the remaining categories. Reading became more common with age, rising from two hours in the youngest group to seven in the oldest. Exercise showed the opposite trend, falling from six hours to three. The middle group lay between the other two in all four activities.`,
goi: ['So sánh bội số: twice as long as · more than three times as long as.', 'Nhận xét bao quát một nhóm (“the middle group lay between…”) cho thấy chọn lọc tốt.', 'Cụm hay: devoted … to · accounted for · the order was reversed · a mere four'] },

{ id: 'w3b', de: 0, task: 2, ten: 'Học đại học miễn phí',
p: 'University education should be free for all students, regardless of their family income.\n\nTo what extent do you agree or disagree?',
mau: `Few people would deny that talented students should be able to attend university whatever their background. Whether this means that nobody at all should pay is another matter, and I largely disagree with the proposal.

My main objection concerns who would actually benefit. In most countries, children from comfortable homes are far more likely to enter higher education than those from poor ones, because they have attended better schools and grown up among graduates. If tuition were free for all, taxes paid by cleaners and bus drivers would be used to support the sons and daughters of doctors. It is difficult to describe this as social justice. The same money would achieve more if it were spent on nursery and primary schools in deprived areas, where the gap first opens.

Secondly, funds are limited. Where governments have abolished fees without increasing budgets, universities have tended to respond in one of two ways: they admit fewer students, or they teach them in larger classes with older equipment. Neither outcome helps the young people whom the policy is supposed to serve.

Supporters of free education argue, with some reason, that the fear of debt discourages poorer applicants. However, this problem can be solved more precisely. Full scholarships and living grants could be offered to those from low-income families, while others pay a moderate contribution, ideally after graduation and only when their earnings pass a certain level. Under a system of this kind, nobody is turned away for lack of money, and nobody is ruined if their career is slow to begin.

In conclusion, I agree with the principle behind the statement, which is that money should never prevent a capable person from studying. Nevertheless, making university free for everyone, including those who can easily afford it, would be an expensive and rather unfair means of achieving it.`,
goi: ['Đề “To what extent”: nói rõ mức độ (“I largely disagree”) và giữ nguyên tới cuối bài.', 'Đoạn 4 nêu ý phía bên kia rồi phản bác bằng một giải pháp cụ thể.', 'Cụm hay: whatever their background · where the gap first opens · is supposed to serve · turned away for lack of money'] },

{ id: 'w4a', de: 0, task: 1, ten: 'Bản đồ: thị trấn ven biển',
p: 'The maps below show the seaside town of Penmoor in 1985 and today.',
hinh: { loai: 'bando' },
mau: `The maps show how the seaside town of Penmoor has changed since 1985.

Overall, the town has been transformed from a small fishing community into a holiday destination. The most notable changes are the replacement of farmland and industry with facilities for tourists, and improvements to its transport links.

In 1985, the harbour on the eastern side of the town was used by fishing boats, and a fish market stood directly beside it. Today it has been converted into a marina, and the market has given way to a row of restaurants. The beach to the west has remained in the same position, but a path now runs along the whole of the seafront, linking it with the marina.

There have been equally significant developments inland. The fields that used to lie north-west of the main road have been built on, and the area is now occupied by a large hotel with a car park next to it. To the north-east of the road, the houses are still standing, although a railway station has been constructed beside them. The only other feature to have survived unchanged is the church in the centre of the town.`,
goi: ['Nói vị trí bằng hướng: on the eastern side · to the west · north-west of.', 'Nhắc cả thứ không đổi, không chỉ thứ đã đổi.', 'Cụm hay: has been converted into · has given way to · have been built on · to have survived unchanged'] },

{ id: 'w4b', de: 0, task: 2, ten: 'Quảng cáo nhắm vào trẻ em',
p: 'Companies spend large amounts of money on advertising aimed at children. Some people think that this should be banned.\n\nDo the advantages of such a ban outweigh the disadvantages?',
mau: `From cartoon characters on cereal boxes to games that are really advertisements, children are surrounded by messages urging them to want things. A ban on this kind of marketing would have certain costs, but I am convinced that they are outweighed by the benefits.

The strongest argument for a ban is that young children do not understand what an advertisement is. Adults know that a smiling athlete has been paid to hold a bottle, and they make allowances for it. A six-year-old does not, and tends to accept the claim as a fact. To exploit that trust for profit seems to me plainly wrong. A ban would also be good for public health, given that so many of the products concerned are sweets, soft drinks and fast food. Finally, it would bring some relief to parents, who are worn down by constant requests and who feel guilty if they refuse.

The disadvantages are real but limited. Children's television channels and websites depend on advertising, and some would be forced to close or to charge a fee. Toy manufacturers might find it harder to launch new products, and small firms would suffer more than famous ones. It can also be argued that children have to learn to deal with advertising at some point, and that hiding it from them merely postpones the problem.

These objections, however, can largely be answered. Programmes of real value to children could be supported from public funds, as already happens in several countries. Companies would remain free to address parents, who are in a position to judge whether a product is suitable. As for learning about advertising, this is surely a task for the classroom, where examples can be examined calmly.

In conclusion, while a ban would reduce the income of some businesses, it would protect those who are least able to protect themselves. That is a price worth paying.`,
goi: ['Đề “outweigh”: phải cân hai bên và nói rõ bên nào nặng hơn.', 'Cụm hay: make allowances for · exploit that trust · worn down by · merely postpones the problem · a price worth paying'] },

{ id: 'w5a', de: 0, task: 1, ten: 'Bảng: nước dùng trong nhà',
p: 'The table below shows the average amount of water, in litres per person per day, used for different household purposes in four countries.',
hinh: { loai: 'bang', dau: ['Purpose', 'Country A', 'Country B', 'Country C', 'Country D'], hang: [['Bathing and showering', 98, 52, 45, 18], ['Toilet', 84, 40, 35, 9], ['Washing clothes', 62, 21, 17, 11], ['Cooking and drinking', 20, 14, 12, 10], ['Garden', 96, 8, 6, 2], ['Total', 360, 135, 115, 50]] },
mau: `The table gives information about the quantity of water that the average person used at home each day in four countries, broken down by purpose.

Overall, consumption in Country A was far higher than elsewhere, and more than seven times that of Country D. In all four places, bathing was the largest single use, while the amount needed for cooking and drinking varied relatively little.

A person in Country A used 360 litres a day. Bathing accounted for 98 litres, but almost as much, 96 litres, was used in the garden, a figure that did not exceed eight litres in any of the other countries. Flushing the toilet and washing clothes required a further 84 and 62 litres respectively.

Countries B and C had similar patterns, with totals of 135 and 115 litres. In both cases, bathing and the toilet together made up roughly two thirds of the total.

In Country D, by contrast, each person managed with only 50 litres. Cooking and drinking took up 10 litres of this, half the amount recorded in Country A but a fifth of the country's total, whereas in Country A the proportion was less than 6%.`,
goi: ['Bảng nhiều số: chọn số nổi bật, đừng liệt kê hết.', 'Kiểm lại phép tính trước khi viết “seven times”, “two thirds”.', 'Cụm hay: broken down by · the largest single use · respectively · managed with only'] },

{ id: 'w5b', de: 0, task: 2, ten: 'Làm việc ở nhà',
p: 'More and more people are working from home and no longer travel to an office every day.\n\nWhat problems can this cause?\nWhat can be done to solve them?',
mau: `Working from home has spread rapidly, and many employees say that they would never go back to commuting. The arrangement nevertheless creates difficulties, both for individuals and for the organisations that employ them, and these will not disappear unless they are dealt with deliberately.

Perhaps the most common complaint is that the line between work and private life becomes blurred. When the office is the kitchen table, it is tempting to answer one more message after dinner, and over time this leads to exhaustion. A second problem is isolation. Much of what makes a job enjoyable, such as a joke in the corridor or a word of encouragement after a bad meeting, does not happen by itself on a screen. New recruits suffer most, because they learn largely by watching more experienced colleagues. Finally, conditions are unequal. A senior manager may have a quiet study, while a junior member of staff shares a flat with three other people.

Several steps could be taken. Employers should agree on hours during which staff are expected to be available, and, just as importantly, on hours when nobody is allowed to contact them. France has gone as far as giving workers a legal "right to disconnect". To prevent loneliness, teams could come together in the office on one or two fixed days each week, and use that time for discussion and training, leaving individual tasks for home. As for space and equipment, companies that save money on rent could reasonably be asked to spend part of it on desks and chairs for their employees, or on places in a shared office near their homes.

In conclusion, remote work can damage people's rest, their relationships and their chances of learning. All of these effects can be reduced by clear rules and regular contact, so that the freedom it offers is not lost.`,
goi: ['Đề problem–solution: giải pháp phải khớp từng vấn đề đã nêu.', 'Cụm hay: becomes blurred · a word of encouragement · has gone as far as giving · could reasonably be asked to'] },

{ id: 'w6a', de: 0, task: 1, ten: 'Hai biểu đồ tròn: nguồn điện',
p: 'The pie charts below show the sources of electricity in one country in 2000 and 2020.',
hinh: { loai: 'pie', ds: { '2000': { Coal: 46, 'Natural gas': 24, Nuclear: 22, Renewables: 8 }, '2020': { Coal: 11, 'Natural gas': 33, Nuclear: 18, Renewables: 38 } } },
mau: `The two pie charts compare the sources from which one country obtained its electricity in 2000 and 2020.

Overall, the country moved away from coal and towards renewable energy, which went from being the smallest source to the largest. The shares of natural gas and nuclear power changed to a lesser extent.

In 2000, coal was the dominant source, generating 46% of all electricity, almost as much as the other three combined. Twenty years later, its contribution had collapsed to just 11%, and it had fallen from first place to last.

Renewables took over much of this share. Having provided a mere 8% of the country's power at the beginning of the period, they supplied 38% by the end, which represents an almost fivefold increase.

As for the remaining sources, natural gas grew moderately, from just under a quarter to a third of the total, and kept its position as the second most important source. Nuclear power, on the other hand, slipped by four percentage points to 18%. Taken together, these two accounted for approximately half of all electricity in both years.`,
goi: ['Phân biệt “by four percentage points” với “by 4%”.', 'Gộp hai phần nhỏ để có một nhận xét hay: “Taken together, these two accounted for approximately half”.', 'Cụm hay: had collapsed to · went from being … to · an almost fivefold increase · slipped by'] },

{ id: 'w6b', de: 0, task: 2, ten: 'Bảo tồn nhà cổ',
p: 'Governments should spend money on new housing and not on preserving old buildings.\n\nTo what extent do you agree or disagree?',
mau: `In cities where thousands of families cannot find a decent home, it may seem irresponsible to spend public money on repairing old walls. I accept that housing must come first in an emergency, but I do not agree that preservation should be abandoned.

It is easy to sympathise with the statement. Overcrowding harms children's health and their progress at school, and no carved doorway can make up for that. Where a government truly has to choose between the two, people matter more than stones, and not every building deserves to be saved merely because it is old.

In practice, however, the choice is rarely so simple. To begin with, old buildings can themselves become housing. Disused mills, warehouses and schools have been converted into flats in many countries, often with less waste and pollution than would be caused by demolishing them and starting again. Preservation and construction are in this sense partners and not rivals.

Furthermore, historic districts earn money. Visitors do not cross the world to photograph modern apartment blocks. They come for streets with a character of their own, and the hotels, guides and restaurants that serve them create jobs and pay taxes, which can in turn be used to fund new homes. Hoi An, in Vietnam, would be a far poorer town if its merchants' houses had been pulled down in the name of progress.

There is, finally, a loss that cannot be measured. A new building can be put up at any time, but an old one, once destroyed, is gone for good, and with it goes part of what makes a community feel that it belongs somewhere.

In conclusion, I disagree with the statement for the most part. Governments should certainly build, and build quickly, but the sensible course is to look after what already exists, and to put it to use.`,
goi: ['Đoạn 2 thừa nhận phía kia, ba đoạn sau bảo vệ ý mình: lập trường vẫn rõ.', 'Ví dụ có thật, cụ thể (Hội An) thuyết phục hơn “for example, in my country”.', 'Cụm hay: make up for · in this sense partners and not rivals · in the name of progress · gone for good · put it to use'] }
);

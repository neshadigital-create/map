/* One question per line. Fields are split by | :
   page | question | correct | wrong | wrong | wrong | memory hook | picture | what changed since the guide
   page | statement | T or F | memory hook | picture | what changed
   Picture: a file in i/ without its extension, or map:XX for a province; a leading ? shows it with the question.
   Saved progress is matched by line order: add new questions only at the END of a topic. */
const TOPICS = [
["rights","Rights and responsibilities",`
8|Which document signed in 1215 is at the root of Canada's tradition of ordered liberty?|Magna Carta|The Quebec Act|The Royal Proclamation|The Constitution Act|Magna Carta, 1215, England: also called the Great Charter of Freedoms. An 800-year-old tradition.
8|What does habeas corpus protect?|The right to challenge unlawful detention by the state|The right to a passport and to leave the country|The right to be served in English or in French|The right to vote in secret without being watched|Habeas corpus = "you have the body": the state must justify holding you. It comes from English common law.
8|What was added to the Constitution of Canada in 1982?|The Canadian Charter of Rights and Freedoms|The British North America Act|The Official Languages Act|The Canadian Multiculturalism and Citizenship Act|1982 = Charter. The Queen proclaimed the amended Constitution in Ottawa that year.
8|Which of these is a fundamental freedom in Canada?|Freedom of peaceful assembly|Freedom from paying taxes|Freedom to ignore jury duty|Freedom to break unfair laws|The four groups: conscience and religion; thought, belief, opinion and expression; peaceful assembly; association.
8|What do mobility rights let Canadians do?|Live and work anywhere they choose in Canada|Travel free of charge on public transit|Enter any other country without a visa|Vote in any riding they choose to visit|Mobility = move. Live and work anywhere, enter and leave freely, apply for a passport.
8|The Charter begins by saying Canada is founded on principles that recognize the supremacy of God and what else?|The rule of law|The will of the Prime Minister|The power of the army|The right to property|God and the rule of law: two pillars in the opening words.
8|What does the Charter say about Aboriginal peoples' rights?|It will not adversely affect any treaty or other rights|It replaces every treaty signed before 1982|It gives control of those rights to the provinces|It applies only to people living on reserves|The Charter adds rights, it does not take treaty rights away.
8|Which two languages have equal status in Parliament and throughout the government?|English and French|English and Inuktitut|French and Michif|English and Chinese|These are the official language rights.
8|The guide calls multiculturalism a fundamental characteristic of what?|Canadian heritage and identity|The British legal system|The Canadian Forces|Provincial government only|Canadians respect pluralism and try to live in harmony.
8|Canadian law comes from several sources. Which of these is one of them?|The civil code of France|The constitution of the United States|The laws of ancient Rome|The rulings of the United Nations|Sources: laws passed by Parliament and legislatures, English common law, the French civil code, the unwritten British constitution.
9|Military service is compulsory in Canada.|F|There is no compulsory service. Serving in the regular forces, reserves or Coast Guard is a choice.
9|What are three responsibilities of citizenship?|Obeying the law, serving on a jury, voting in elections|Paying union dues, owning a home, joining the army|Learning both languages, voting, buying Canadian products|Recycling newspapers, going to church, serving on a jury|The six: obey the law, be responsible for yourself and family, serve on a jury, vote, help others, protect heritage and environment.
9|Who is above the law in Canada?|No person or group|Judges|The Prime Minister|Members of Parliament|That is the rule of law: laws, not arbitrary actions, regulate people AND governments.
9|If you are called for jury duty, what must you do?|Serve, because it is legally required|Serve only if you studied law|Choose whether you want to serve|Pay someone to go in your place|A privilege and a legal duty. The system needs impartial juries of citizens.|jury
9|Who sits on juries in Canada?|Citizens|Only lawyers|Police officers|Members of the Senate|Impartial juries are made up of citizens.|jury
9|What is the equality of women and men in Canada?|Men and women are equal under the law|Men and women must do the same jobs|Women vote in separate elections|Equality applies only at work|The guide also says spousal abuse, honour killings, female genital mutilation and forced marriage are crimes, severely punished.
9|Which is an example of helping others in the community?|Volunteering at a food bank|Paying your income tax|Getting a passport|Running a business|Millions of volunteers give their time without pay.
9|Which responsibility means avoiding waste and pollution?|Protecting and enjoying our heritage and environment|Taking responsibility for oneself and one's family|Helping others in the community|Obeying the law|It covers natural, cultural and architectural heritage, for future generations.
9|Getting a job and caring for your family are examples of which responsibility?|Taking responsibility for oneself and one's family|Protecting and enjoying our heritage and environment|Helping others in the community|Serving on a jury|Work contributes to dignity, self-respect and Canada's prosperity.
9|In which elections do citizens have a responsibility to vote?|Federal, provincial or territorial, and local|Federal elections only|Federal and provincial only|Only elections held in their first year|All three levels: the right to vote comes with the responsibility to vote.
9|Young people can learn discipline, responsibility and skills by joining what?|The cadets|The Senate|The Coast Guard|The Canadian Rangers|Cadets are for young people.
2|In the Oath of Citizenship, new citizens promise allegiance to whom?|The Sovereign|The Prime Minister|The flag|The Governor General|Canadians profess loyalty to a person, not a document or a flag. The Sovereign personifies Canada.||The guide prints Queen Elizabeth II's name in the oath. The Sovereign is now King Charles III.
8|Which two key documents contain Canadians' rights and freedoms?|Magna Carta and the Canadian Charter of Rights and Freedoms|The Quebec Act of 1774 and the Official Languages Act|The Canada Health Act and the British North America Act|The Oath of Citizenship and the Canada Yearbook|Magna Carta 1215, Charter 1982. This is one of the guide's own study questions.
8|Which list names four fundamental freedoms?|Religion, expression, peaceful assembly, association|Work, travel, housing, health care|Voting, jury duty, volunteering, taxes|Property, privacy, education, passport|Conscience and religion; thought and expression; peaceful assembly; association.
`],
["who","Who we are",`
10|Who are the three founding peoples of Canada?|Aboriginal, French and British|Inuit, Métis and Acadian|English, Irish and Scottish|French, American and British|Three founding peoples: Aboriginal, French, British.
10|What are the three main groups of Aboriginal peoples?|First Nations, Métis and Inuit|Cree, Haida and Dene|Inuit, Acadian and Métis|Iroquois, Huron and Sioux|First Nations about 65%, Métis 30%, Inuit 4%.
10|Which phrase from the 1867 British North America Act sums up Canada's institutions?|Peace, Order and Good Government|Life, Liberty and Happiness|Liberty, Equality, Fraternity|From Sea to Sea to Sea|Peace, Order, Good Government: "POGG".
10|Which king first guaranteed territorial rights, in the Royal Proclamation of 1763?|King George III|King Charles II|King Francis I|King George V|1763, George III: the basis for negotiating treaties.
10|What was the purpose of residential schools?|To educate and assimilate Aboriginal children|To teach new immigrants English or French|To train soldiers for the First World War|To protect Aboriginal languages|From the 1800s until the 1980s, says the guide. Poorly funded, inflicted hardship, some students were physically abused.||The guide says these schools ran until the 1980s. The last federally funded one, Kivalliq Hall, closed in 1997.
10|In which year did Ottawa formally apologize to former residential school students?|2008|1988|1967|1999|2008: residential schools. 1988: Japanese Canadians. 2006: Chinese Head Tax.
10|About how many First Nations people live on reserve land?|About half|About one in ten|Nearly all|None since the 1970s|Half on reserves in about 600 communities, half off-reserve, mainly in cities.||This is the guide's figure. It comes from older data.
10|From where are the ancestors of Aboriginal peoples believed to have migrated?|Asia|Europe|Africa|South America|Many thousands of years ago.
11|What does the word "Inuit" mean?|The people|Our land|The village|The hunters|Inuit = "the people". Nunavut = "our land". Both Inuktitut.
11|Who are the Métis?|A distinct people of mixed Aboriginal and European ancestry|The descendants of French colonists in the Maritimes|The people who live across the Arctic|Loyalists who came from the United States|Most live in the Prairie provinces.
11|What is the Métis dialect called?|Michif|Inuktitut|Gaelic|Acadian|Métis and Michif both start with M.
11|Where do the majority of the Métis live?|The Prairie provinces|The Atlantic provinces|The northern territories|Vancouver Island|Think Red River, Manitoba.|map:MB
11|Where do the Inuit mainly live?|In small, scattered communities across the Arctic|On large farms across southern Saskatchewan|In fishing villages along the St. Lawrence River|On the coast of British Columbia|Their knowledge of land, sea and wildlife let them adapt.|map:NU
11|Which is the only officially bilingual province?|New Brunswick|Quebec|Ontario|Manitoba|New Brunswick: about one-third of people live and work in French.|map:NB
11|Who are the Acadians?|Descendants of French colonists who settled in the Maritimes from 1604|Descendants of Loyalists who fled the American Revolution|Descendants of Scottish settlers who came to Nova Scotia|Descendants of 8,500 settlers who came to Quebec|1604 is the start date to remember.|acad
11|What was the "Great Upheaval"?|The deportation of more than two-thirds of the Acadians|The rebellion of the Métis at the Red River|The stock market crash of 1929|The arrival of the Loyalists in Nova Scotia|1755 to 1763, during the war between Britain and France.|acad
11|What did the House of Commons recognize in 2006?|That the Quebecois form a nation within a united Canada|That Quebec is the only bilingual province|That French is the only official language|That Quebec could leave Canada|Nation WITHIN a united Canada.|fQC
11|In the guide, about how many Canadians speak English as their first language?|18 million|7 million|34 million|1 million|18 million Anglophones, 7 million Francophones.
11|What is a Francophone?|A person who speaks French as a first language|A person who was born in France or Belgium|Anyone who lives in the province of Quebec|A person who speaks both official languages|Anglophone = English first. Francophone = French first.
12|Since the 1970s, most immigrants to Canada have come from where?|Asian countries|The United States|Western Europe|Latin America|Before that, mostly Europe.
13|What is the largest religious affiliation in Canada?|Catholic|Anglican|Muslim|Hindu|Catholic first, then various Protestant churches.||Still true for a single church: 29.9% were Catholic in the 2021 census. But 34.6% said they had no religion.
13|After English, what is the second most-spoken language at home in Vancouver and Toronto?|Chinese languages|French|South Asian languages|Italian|In the guide: 13% in Vancouver, 7% in Toronto.||Still true: in the 2021 census, Mandarin was the top non-official home language in both cities, and Cantonese was also high in Toronto.
13|Gay and lesbian Canadians have access to civil marriage.|T|They have the full protection of the law and equal treatment under it.
12|The majority of Canadians were born outside Canada.|F|Most were born in Canada, and that has been true since the 1800s, even though it is called a land of immigrants.
10|Canada is the only constitutional monarchy in North America.|T|Others in the world include Denmark, Norway, Japan and Spain, but Canada is the only one in North America.
11|Where do the majority of Francophones live?|Quebec|Ontario|New Brunswick|Manitoba|Another one million live in Ontario, New Brunswick and Manitoba.|map:QC
`],
["early","Early history to 1814",`
14|Why did the first European explorers call the native peoples "Indians"?|They thought they had reached the East Indies|They came from ships named after India|They heard the word kanata|They found spices from India|A mistake of geography.
14|Which group followed the bison herds?|The Sioux|The Huron-Wendat|The Inuit|The West Coast natives|Sioux: nomadic. Huron-Wendat and Iroquois: farmers and hunters. Cree and Dene: hunter-gatherers.
14|Which groups were farmers and hunters?|The Huron-Wendat and the Iroquois|The Cree and the Dene of the Northwest|The Sioux of the Prairies|The Inuit of the Arctic|Great Lakes region = crops.
14|How did West Coast natives preserve fish?|By drying and smoking|By freezing it in ice|By salting it in barrels|By canning it|West Coast = drying and smoking.
14|Why did large numbers of Aboriginal people die after the Europeans arrived?|They lacked immunity to European diseases|They were sent to fight in Europe|The bison disappeared overnight|They moved to Greenland|Still, both formed strong economic, religious and military bonds in the first 200 years.
14|Who reached Labrador and Newfoundland about 1,000 years ago?|The Vikings|The Spanish|The English|The French|Vikings from Iceland who had colonized Greenland.|map:NL
14|What is l'Anse aux Meadows?|The remains of a Viking settlement|The first French fort in Quebec|A battlefield of the War of 1812|The first Loyalist village|In Newfoundland. A World Heritage site.|map:NL
14|Who was the first to draw a map of Canada's East Coast, in 1497?|John Cabot|Jacques Cartier|Samuel de Champlain|Martin Frobisher|Cabot, 1497, for England. An Italian immigrant to England.
14|Between 1534 and 1542, who made three voyages and claimed the land for France?|Jacques Cartier|John Cabot|Samuel de Champlain|Count Frontenac|Cartier: three voyages, King Francis I, St. Lawrence River.|cartier
14|Where does the name "Canada" come from?|Kanata, an Iroquoian word for village|Kanata, an Inuit word for land|Canadien, a French word for settler|Canuck, a Viking word for forest|Cartier heard it from two captured guides. On maps by the 1550s.|cartier
15|Who built a fortress in 1608 at what is now Québec City?|Samuel de Champlain|Jacques Cartier|Jean Talon|James Wolfe|1608: Champlain, Québec City.|qcity
15|In 1604, Pierre de Monts and Champlain set up the first European settlement north of Florida. Where did it start?|St. Croix Island, then Port-Royal|Québec City, then Montreal|Halifax, then Port-Royal|Newfoundland, then Labrador|1604 = Acadia. 1608 = Québec City.
15|What drove the economy of New France?|The fur trade, especially beaver pelts|Gold and silver mining in the mountains|Wheat farming on the western Prairies|Shipbuilding for the king of Spain|Europe wanted beaver pelts.|beaver
15|Which peoples did Champlain ally the colony with?|Algonquin, Montagnais and Huron|Iroquois, Sioux and Cree|Haida, Dene and Inuit|Mohawk, Shawnee and Métis|They were historic enemies of the Iroquois. France and the Iroquois made peace in 1701.
15|In 1670, which company got exclusive trading rights over the land draining into Hudson Bay?|The Hudson's Bay Company|The Canadian Pacific Railway|The North West Mounted Police|The Bank of Canada|Granted by King Charles II of England.|beaver|The Hudson's Bay Company closed its last stores on June 1, 2025, after 355 years.
15|Who were the voyageurs and coureurs des bois?|Fur traders who travelled by canoe|Soldiers who guarded Québec City|Loyalists who fled the United States|Priests who built the first schools|They were based in Montreal and formed strong alliances with First Nations.
15|Which 1759 battle marked the end of France's empire in America?|The Battle of the Plains of Abraham|The Battle of Queenston Heights|The Battle of Châteauguay|The Battle of Beaver Dams|At Québec City. Both commanders, Wolfe (British) and Montcalm (French), were killed.
15|Who commanded the British army at the Plains of Abraham?|Brigadier James Wolfe|The Marquis de Montcalm|Sir Isaac Brock|Sir Guy Carleton|Wolfe = British. Montcalm = French.
15|What did the Quebec Act of 1774 do?|Allowed religious freedom for Catholics and restored French civil law|Divided Quebec into Upper Canada, for the English, and Lower Canada|Abolished slavery in the colony and gave all adults the right to vote|Joined Quebec to the thirteen American colonies|It kept British CRIMINAL law and brought back French CIVIL law.
15|Who were the United Empire Loyalists?|People loyal to the Crown who fled the American Revolution|French settlers who were deported from Acadia by the British|Soldiers who fought for Napoleon in Europe|Workers who came from Asia to build the railway|More than 40,000, to Nova Scotia and Quebec.
15|Who led thousands of Loyalist Mohawks into Canada?|Joseph Brant|Tecumseh|Louis Riel|Gabriel Dumont|Brant = Mohawk, 1776 war. Tecumseh = Shawnee, 1812 war.
15|In 1792, some black Nova Scotians left to found which new colony?|Freetown, Sierra Leone|Kingston, Jamaica|Monrovia, Liberia|Georgetown, British Guiana|They had been given poor land. About 3,000 black Loyalists had come north.
16|Where was the first representative assembly elected, in 1758?|Halifax, Nova Scotia|Québec City, Quebec|Charlottetown, P.E.I.|Kingston, Ontario|1758 Halifax, then P.E.I. 1773, New Brunswick 1785.|map:NS
16|What did the Constitutional Act of 1791 do?|Divided Quebec into Upper Canada and Lower Canada|Joined Upper and Lower Canada into one province|Created the Dominion of Canada|Gave women the right to vote|Upper = later Ontario, English and Protestant. Lower = later Quebec, French and Catholic.
16|What was Upper Canada later called?|Ontario|Quebec|Manitoba|Nova Scotia|"Upper" means up the river, not north.|map:ON
16|Who founded York (now Toronto) and moved Upper Canada toward abolishing slavery in 1793?|John Graves Simcoe|Sir Guy Carleton|Lord Durham|Sir John A. Macdonald|Upper Canada's first Lieutenant Governor. First province in the Empire to move toward abolition.|simcoe
16|In which year was slavery abolished throughout the British Empire?|1833|1793|1807|1867|1793 Upper Canada starts, 1807 buying and selling banned, 1833 abolished by law (in force from 1834).
16|What was the Underground Railroad?|A network that helped slaves escape to Canada|The first railway built under the city of Toronto|A tunnel used by soldiers in the War of 1812|A secret route for smuggling furs|A Christian anti-slavery network. Escaping slaves followed the North Star.
16|Who became the first woman publisher in Canada, in 1853?|Mary Ann Shadd Cary|Laura Secord|Agnes Macphail|Emily Stowe|She helped found and edit The Provincial Freeman, an anti-slavery weekly.|shadd
16|What was Canada's economy mainly based on for centuries?|Farming and exporting fur, fish and timber|Building ships, cars and later aircraft|Banking, insurance and other services|Selling oil and natural gas to Europe|Natural resources, moved by roads, lakes, rivers and canals.
17|Why did the United States invade Canada in 1812?|It resented British interference with its shipping|It wanted to bring the Acadians back to their land|It was asked to by the Métis of the Red River|It wanted control of the Pacific railway|Britain was fighting Napoleon at the time, and the Americans thought Canada would be easy to conquer.
17|Which Shawnee chief supported British soldiers in the War of 1812?|Tecumseh|Joseph Brant|Gabriel Dumont|Poundmaker|He fought alongside Major-General Sir Isaac Brock.
17|Who captured Detroit and was killed at Queenston Heights?|Major-General Sir Isaac Brock|Lieutenant-Colonel Charles de Salaberry|Major-General Robert Ross|Brigadier James Wolfe|1812, near Niagara Falls. The Americans lost the battle.
17|Who turned back 4,000 American invaders at Châteauguay with 460 soldiers?|Charles de Salaberry|Isaac Brock|Louis-Joseph Papineau|James FitzGibbon|1813, south of Montreal. Mostly French Canadiens.
17|What is Laura Secord famous for?|Walking 30 km to warn of a planned American attack|Becoming the first woman Member of Parliament|Founding the women's suffrage movement|Publishing an anti-slavery newspaper|1813. Her warning helped win the Battle of Beaver Dams.
17|What did the War of 1812 ensure?|That Canada would remain independent of the United States|That Quebec would become part of the United States|That Britain would leave North America|That France would get its colonies back|The present border is partly an outcome of the war.
17|After the Americans burned York in 1813, what did the British burn in 1814?|The White House in Washington|The harbour of New York|The city of Boston|The fort at Detroit|Major-General Robert Ross led the expedition from Nova Scotia.
17|Who chose Bytown (Ottawa) as the endpoint of the Rideau Canal?|The Duke of Wellington|Queen Victoria|Lord Durham|Sir John A. Macdonald|Wellington: canal. Queen Victoria: chose Ottawa as the capital in 1857.|rideau
`],
["conf","Confederation and the West",`
17|Why did rebellions break out in Upper and Lower Canada in 1837–38?|Reformers felt progress toward full democracy was too slow|Farmers refused to pay taxes for the new Pacific railway|The British wanted to end the fur trade in both colonies|The Métis were not consulted about their land|Near Montreal and in Toronto. The rebels lacked public support.
17|What did Lord Durham recommend after the rebellions?|Merging Upper and Lower Canada with responsible government|Joining Canada to the United States of America|Splitting Quebec into two separate provinces|Giving Quebec full independence from Britain|He also controversially wanted the Canadiens to assimilate.
18|What is responsible government?|Ministers need the support of a majority of elected representatives|Ministers are chosen directly by the King or Queen|Every citizen votes on every new law that is proposed|The Governor General personally decides on all spending|If the government loses a confidence vote, it must resign.
18|Which colony was the first to get full responsible government, in 1847–48?|Nova Scotia|Upper Canada|New Brunswick|Newfoundland|Joseph Howe worked for it in Nova Scotia.|map:NS
18|Who was the first leader of a responsible government in the Canadas, in 1849?|Sir Louis-Hippolyte La Fontaine|Sir John A. Macdonald|Sir George-Étienne Cartier|Robert Baldwin|He championed democracy and French language rights.|lafontaine
18|Which governor introduced responsible government in United Canada in 1848–49?|Lord Elgin|Lord Durham|Lord Stanley|Lord Grey|Durham recommended it, Elgin introduced it.
18|What is Confederation?|The joining of provinces to make a new country in 1867|The war between Britain and France in 1759|The agreement that ended the War of 1812|The law that created the two official languages|Four provinces formed the Dominion of Canada.
18|Which four provinces formed the Dominion of Canada in 1867?|Ontario, Quebec, Nova Scotia, New Brunswick|Ontario, Quebec, Manitoba, Nova Scotia|Quebec, Prince Edward Island, Ontario, Alberta|New Brunswick, Newfoundland, Quebec, Ontario|Two central (ON, QC) + two Atlantic (NS, NB).
18|On what date was the Dominion of Canada officially born?|July 1, 1867|July 4, 1776|April 9, 1917|June 24, 1834|July 1 was called Dominion Day until 1982. Now it is Canada Day.|flag
18|What was Canada Day called before 1982?|Dominion Day|Confederation Day|Victoria Day|Empire Day|Dominion Day commemorated Canada becoming a self-governing Dominion.
18|Who suggested the name "Dominion of Canada" in 1864?|Sir Leonard Tilley|Sir John A. Macdonald|Sir Étienne-Paschal Taché|Joseph Howe|From New Brunswick, inspired by Psalm 72: "dominion from sea to sea".
18|Which Act of the British Parliament created the Dominion of Canada?|The British North America Act|The Quebec Act|The Constitutional Act|The Canada Act|1867. Now called the Constitution Act, 1867.
18|Which two levels of government did the Fathers of Confederation create?|Federal and provincial|Provincial and municipal|Royal and colonial|Federal and municipal|Provinces got control of areas such as education and health.
19|Who was Canada's first Prime Minister?|Sir John A. Macdonald|Sir Wilfrid Laurier|Sir Robert Borden|Sir George-Étienne Cartier|Born in Scotland, a lawyer in Kingston, Ontario. January 11 is his day.||The guide says he is on the $10 bill. The newer vertical $10 bill shows Viola Desmond.
19|Who was the key architect of Confederation from Quebec?|Sir George-Étienne Cartier|Sir Louis-Hippolyte La Fontaine|Sir Wilfrid Laurier|Jacques Cartier|A railway lawyer from Montreal. Don't mix him up with the explorer Jacques Cartier.
19|Which province joined in 1870, along with the Northwest Territories?|Manitoba|British Columbia|Prince Edward Island|Saskatchewan|1870: Manitoba.|map:MB
19|Which province joined Canada in 1871?|British Columbia|Alberta|Manitoba|Prince Edward Island|1871: B.C., after a promise of a railway.|map:BC
19|Which province joined Canada in 1873?|Prince Edward Island|Newfoundland and Labrador|Nova Scotia|British Columbia|1873: P.E.I. (the conference was there, but it joined six years later).|map:PE
19|Which two provinces were created in 1905?|Alberta and Saskatchewan|Manitoba and Alberta|Yukon and Nunavut|British Columbia and Saskatchewan|1905: the two neighbours.|map:SK
19|Which province was the last to join Canada?|Newfoundland and Labrador|Prince Edward Island|British Columbia|Alberta|1949.|map:NL
19|Which territory was created in 1999?|Nunavut|Yukon|Northwest Territories|Labrador|The newest on the map. Capital: Iqaluit.|map:NU
19|Who led the Métis uprising at the Red River in 1869?|Louis Riel|Gabriel Dumont|Tecumseh|Sam Steele|He seized Fort Garry because the 12,000 Métis were not consulted.
19|What is Louis Riel often called?|The father of Manitoba|The father of Confederation|The father of medicare|The lion of the North|A defender of Métis rights. Executed for high treason after the 1885 rebellion.|fMB
19|Who was the Métis' greatest military leader?|Gabriel Dumont|Louis Riel|Joseph Brant|Sam Steele|Riel = political leader. Dumont = military leader.|dumont
19|Which police force did Macdonald set up in 1873 to pacify the West?|The North West Mounted Police|The Canadian Rangers|The Ontario Provincial Police|The Fort Garry Horse|It became the RCMP, "the Mounties".|rcmp
20|What promise brought British Columbia into Confederation?|A railway to the West Coast|A new capital in Victoria|Free land for farmers|An end to the Head Tax|Joined 1871, last spike 1885.|train
20|When was the last spike of the Canadian Pacific Railway driven?|November 7, 1885|July 1, 1867|November 11, 1918|April 9, 1873|By Donald Smith (Lord Strathcona).|train
20|What did the Canadian Pacific Railway symbolize?|Unity|War|Wealth|Speed|"Ribbons of steel" fulfilled a national dream.|train
20|What was the Head Tax?|A race-based entry fee charged to Chinese immigrants|A tax on every beaver pelt that was sold to Europe|A fee Loyalist families paid to receive farmland|A tax to help pay for the First World War|Ottawa apologized in 2006.|camp
20|Who was the first French-Canadian prime minister since Confederation?|Sir Wilfrid Laurier|Sir George-Étienne Cartier|Sir Louis-Hippolyte La Fontaine|Sir Robert Borden|He encouraged immigration to the West and is on the $5 bill. His day is November 20.||Laurier is still on the $5 bill. Terry Fox will replace him on the next one, which has no release date yet.
20|Which groups settled the West in large numbers before 1914?|Ukrainians and Poles|Vietnamese and Hungarians|Acadians and Loyalists|Portuguese and Greeks|170,000 Ukrainians and 115,000 Poles.
`],
["wars","The world wars and between",`
21|In which war did over 7,000 Canadians volunteer between 1899 and 1902?|The South African (Boer) War|The Crimean War|The Korean War|The First World War|Battles: Paardeberg and Lillefontein, 1900.
21|About how many Canadians served in the First World War?|More than 600,000|About 60,000|More than 1 million|About 8,000|600,000 served, 60,000 killed, 170,000 wounded.
21|Which ridge did the Canadian Corps capture in April 1917?|Vimy Ridge|Hill 70|Juno Ridge|Queenston Heights|10,000 killed or wounded. "The birth of a nation."|vimy
21|On what date is Vimy Day?|April 9|November 11|June 6|July 1|April 9, 1917.|vimy
21|Who commanded the Canadian Corps in 1918 and is called Canada's greatest soldier?|General Sir Arthur Currie|General Sir Isaac Brock|Sir Sam Steele|Captain Billy Bishop|A reserve officer. Led the Corps in the last hundred days.
21|When did the First World War end?|November 11, 1918|May 8, 1945|August 8, 1918|June 28, 1919|The Armistice.|poppy
21|Who founded the women's suffrage movement in Canada?|Dr. Emily Stowe|Agnes Macphail|Thérèse Casgrain|Laura Secord|Also the first Canadian woman to practise medicine in Canada.
21|Which province was first to give women the vote, in 1916?|Manitoba|Quebec|Ontario|Alberta|Manitoba 1916 first. Quebec 1940.|map:MB
21|Who were the first women allowed to vote in federal elections, in 1917?|Nurses at the battle front|Teachers in Manitoba|Farm owners in Ontario|Women doctors in Toronto|Then women related to men in active wartime service. Most women 21 and over: 1918.|nurse
21|In 1918, what did most Canadian women aged 21 and over gain?|The right to vote in federal elections|The right to become a senator|The right to own property|The right to join the army|1917 for some, 1918 for most.
21|Who became the first woman Member of Parliament, in 1921?|Agnes Macphail|Emily Stowe|Thérèse Casgrain|Mary Ann Shadd Cary|A farmer and teacher. MP = MacPhail.
21|In which year did Quebec grant women the vote?|1940|1916|1918|1960|Thanks to Thérèse Casgrain and others.|map:QC
21|What were the "Bluebirds"?|Canadian nurses in the First World War|Pilots trained in Canada|Women who worked in factories|Messenger birds used at Vimy|More than 3,000 nurses, 2,500 of them overseas.|nurse
22|When is Remembrance Day?|November 11|July 1|April 9|December 26|11th hour, 11th day, 11th month.|poppy
22|What is the meaning of the Remembrance Day poppy?|To remember the sacrifice of Canadians who served or died in wars|To celebrate the birth of the Dominion of Canada in 1867|To honour all the prime ministers of Canada who have died|To show loyalty to the Sovereign on the royal birthday|Over a million served, 110,000 gave their lives.|?poppy
22|Who wrote the poem "In Flanders Fields" in 1915?|John McCrae|Robert W. Service|Stephen Leacock|Arthur Currie|Lieutenant-Colonel McCrae was a Canadian medical officer.|poppy
22|What did the British Empire become after the First World War?|The Commonwealth of Nations|The United Nations|The European Union|NATO|A free association of states. Canada, India, Australia and others.
22|What started the Great Depression?|The stock market crash of 1929|The end of the First World War|The invasion of Poland|The closing of the railway|The "Dirty Thirties". Unemployment hit 27% in 1933.
22|Why was the Bank of Canada created in 1934?|To manage the money supply and stabilize the financial system|To lend money at low rates to drought-hit farmers in the West|To pay for the building of the Canadian Pacific Railway|To collect income taxes for Ottawa|A central bank, born in the Depression.
23|How did the Second World War begin in 1939?|Hitler invaded Poland|Japan attacked Hong Kong|Germany attacked Belgium|The Allies landed in Normandy|1914: Belgium and France. 1939: Poland.
23|Which beach did Canadian troops capture on D-Day, June 6, 1944?|Juno Beach|Omaha Beach|Utah Beach|Sword Beach|15,000 Canadian troops. About one in ten Allied soldiers was Canadian.
23|Which country did the Canadian Army liberate in 1944–45?|The Netherlands|Czechoslovakia|Poland|Denmark|The Dutch still send tulips to Ottawa.
23|Where did Canadians fight an unsuccessful defence against Japan in 1941?|Hong Kong|Dieppe|The Aleutian Islands|Singapore|Hong Kong 1941, Dieppe 1942: both losses.
23|What was Dieppe, in 1942?|A failed raid on the coast of France|A naval victory in the Atlantic|A conference of Allied leaders|A training camp in Canada|Nazi-controlled France, two years before D-Day.
23|In which battle did the Royal Canadian Navy protect convoys from German submarines?|The Battle of the Atlantic|The Battle of Britain|The Battle of Amiens|The Battle of Trafalgar|Navy = Atlantic. Air force = Battle of Britain.|navy
23|At the end of the Second World War, how big was Canada's navy?|The third-largest in the world|The largest in the world|The tenth-largest in the world|Smaller than in 1914|Third-largest navy.|navy
23|What did Canada contribute to the Allied air effort?|It trained over 130,000 Allied air crew|It built the first jet fighter|It led every raid over Berlin|It supplied all the fuel|Under the British Commonwealth Air Training Plan.
23|What happened to Canadians of Japanese origin during the Second World War?|They were forcibly relocated and their property was sold|They were asked to serve as interpreters in Asia|They were given farms in the Prairie provinces|They were sent home to Japan by the navy|The government apologized in 1988 and compensated victims.
23|When did the war in Europe end?|May 8, 1945|August 14, 1945|November 11, 1918|June 6, 1944|May 8: Germany. August 14: Japan.
`],
["modern","Modern Canada",`
24|What discovery in Alberta in 1947 began Canada's modern energy industry?|Oil|Gold|Uranium|Coal|1947, Alberta, oil.|oil
24|Which military alliance did Canada help form with other Western democracies?|NATO|The Warsaw Pact|La Francophonie|The Commonwealth|NATO = North Atlantic, many countries. NORAD = only with the United States.
24|With which country does Canada share NORAD?|The United States|The United Kingdom|France|Mexico|North American Aerospace Defence Command.
24|In which war of 1950–53 did Canada take part under the United Nations?|The Korean War|The Vietnam War|The Boer War|The Gulf War|Defending South Korea: 500 dead, 1,000 wounded.
24|What does the Canada Health Act ensure?|Common elements and a basic standard of coverage|Free medicine for everyone over 55|Private insurance for every worker|Hospitals run by the federal government|Provinces deliver health care, the Act sets common standards.
24|What was the Quiet Revolution?|A time of rapid change in Quebec in the 1960s|The rebellion of 1837 near Montreal|The peaceful end of the First World War|The start of free trade with the U.S.A.|1960s, Quebec, no violence needed for the name.|map:QC
24|What does the Official Languages Act of 1969 guarantee?|Federal government services in French and English across Canada|French as the only language used in Quebec schools|English as the language of all courts in Canada|Free language classes for all newcomers to Canada|It came from the Royal Commission on Bilingualism and Biculturalism (1963).
24|What did Canada help found in 1970?|La Francophonie|The United Nations|The Commonwealth|The World Trade Organization|An association of French-speaking countries.
24|What happened in the 1980 and 1995 referendums in Quebec?|Sovereignty was defeated both times|Sovereignty won both times|Sovereignty won only in 1995|The votes were cancelled|Two votes, two defeats. Quebec's autonomy remains a lively topic.|fQC
24|The Constitution was amended in 1982 with the agreement of Quebec.|F|It was amended WITHOUT Quebec's agreement.
25|When were Aboriginal people granted the vote?|1960|1918|1948|1982|In 1960 First Nations people could at last vote federally without giving up their status. 1948: Japanese Canadians.
25|Which group of Asian Canadians was the last to gain the vote, in 1948?|Japanese Canadians|Chinese Canadians|Vietnamese Canadians|Korean Canadians|Most Canadians of Asian descent had been denied the vote.
25|Which refugees did Canada welcome in large numbers in 1956?|Hungarians|Vietnamese|Poles|Ukrainians|37,000 escaped Soviet tyranny in Hungary.
25|From which war did over 50,000 refugees come to Canada after 1975?|The Vietnam War|The Korean War|The Cold War|The Boer War|After the Communist victory of 1975.
25|What is the Group of Seven known for?|Painting rugged wilderness landscapes|Founding seven provinces|Leading industrialized countries|Discovering insulin|Founded in 1920. Emily Carr painted West Coast forests.
25|Who pioneered modern Inuit art?|Kenojuak Ashevak|Emily Carr|Pauline Johnson|Jean-Paul Riopelle|Etchings, prints and soapstone sculptures.
25|Who were Les Automatistes?|Pioneers of modern abstract art in Quebec|Inventors of the snowmobile|A hockey team from Montreal|Workers in the first car factories|1950s, most notably Jean-Paul Riopelle.
26|Who invented basketball, in 1891?|James Naismith|Wayne Gretzky|Terry Fox|Lord Stanley|A Canadian.
26|What did Terry Fox do in 1980?|He began a cross-country run to raise money for cancer research|He circled the globe in a wheelchair for spinal cord research|He won two Olympic gold medals in sprinting events|He scored the winning goal against the Soviet Union|The Marathon of Hope. Rick Hansen did the wheelchair tour in 1985.|fox
26|Who circled the globe in a wheelchair for spinal cord research in 1985?|Rick Hansen|Terry Fox|Chantal Petitclerc|Donovan Bailey|Fox ran, Hansen rolled. Both from B.C.
26|Who scored the winning goal of the 1972 Canada-Soviet Summit Series?|Paul Henderson|Wayne Gretzky|Maurice Richard|Bobby Orr|"The goal heard around the world."
26|Which team did Wayne Gretzky play for from 1979 to 1988?|Edmonton Oilers|Montreal Canadiens|Toronto Maple Leafs|Calgary Flames|One of the greatest hockey players of all time.|gretzky
26|Who became a world record sprinter and double Olympic gold medallist in 1996?|Donovan Bailey|Phil Edwards|Mark Tewksbury|Rick Hansen|Olympic Summer Games, 1996.|bailey
26|What trophy do Canadian Football League teams compete for?|The Grey Cup|The Stanley Cup|The Clarkson Cup|The Vimy Cup|Donated by Governor General Lord Grey in 1909.|football
27|What did Sir Frederick Banting and Charles Best discover?|Insulin|Penicillin|The pacemaker|X-rays|A hormone to treat diabetes. It has saved 16 million lives.|banting
27|Who hit on the idea of the telephone at his summer house in Canada?|Alexander Graham Bell|Reginald Fessenden|Sir Sandford Fleming|Thomas Edison|Bell rings: telephone.
27|What did Sir Sandford Fleming invent?|The system of standard time zones|The first cardiac pacemaker|The light-weight snowmobile|The wireless BlackBerry phone|Fleming: time.
27|Who invented the snowmobile?|Joseph-Armand Bombardier|Matthew Evans|Wilder Penfield|Reginald Fessenden|Bombardier: a light-weight winter vehicle.
27|What did Matthew Evans and Henry Woodward invent?|The first electric light bulb|The first wireless voice radio|The first cardiac pacemaker|The Canadarm|They sold the patent to Thomas Edison.
27|Who sent the first wireless voice message in the world?|Reginald Fessenden|Alexander Graham Bell|Mike Lazaridis|John A. Hopps|He contributed to the invention of radio.
27|What did Dr. John A. Hopps invent?|The first cardiac pacemaker|The insulin treatment|The first electric light bulb|The snowmobile|Hopps: the heart hops.
27|What is the Canadarm?|A robotic arm used in outer space|A hockey stick made in Quebec|A machine for cutting timber|A weapon used at Vimy Ridge|Invented by SPAR Aerospace and the National Research Council.
27|Who was the brain surgeon known as "the greatest living Canadian"?|Dr. Wilder Penfield|Dr. John A. Hopps|Sir Frederick Banting|Dr. Emily Stowe|McGill University, Montreal.
`],
["gov","How Canada is governed",`
28|What are the three key facts about Canada's system of government?|Federal state, parliamentary democracy, constitutional monarchy|Republic, presidential democracy, federal state|Absolute monarchy, federal state, military union|Two-party state, direct democracy, republic|Federal, parliamentary, constitutional.
28|Which matters is the federal government responsible for?|Defence, foreign policy, currency and citizenship|Education, health and highways|Snow removal, firefighting and recycling|Municipal government and natural resources|Federal = national and international matters.
28|Which matters are provinces responsible for?|Education, health and natural resources|Defence, currency and criminal law|Citizenship and foreign policy|Navigation and interprovincial trade|Think schools, hospitals, highways.
28|Which two areas do the federal government and the provinces share?|Agriculture and immigration|Defence and currency|Education and health|Highways and citizenship|Shared: agriculture and immigration (the guide's table adds environment).
28|What are the three parts of Parliament?|The Sovereign, the Senate and the House of Commons|The Prime Minister, the Cabinet and the courts|The Governor General, the Premier and the mayor|The Senate, the Supreme Court and the Cabinet|Sovereign + Senate + House of Commons.|parl
28|Who selects the Cabinet ministers?|The Prime Minister|The Governor General|The Senate|The voters|The Prime Minister picks, and is responsible for government policy.
28|How do senators get their seats?|Appointed by the Governor General on the Prime Minister's advice|Elected by voters in each province every four years|Chosen by the provincial premiers at a yearly meeting|Named by the Supreme Court from a list of lawyers|MPs are elected. Senators are appointed.
28|Until what age may senators serve?|75|65|70|For life|75 for senators.
28|What must happen before a bill becomes law?|Both chambers pass it and it receives royal assent|The Prime Minister signs it in Cabinet|The Supreme Court approves it|The provinces vote on it|House of Commons + Senate + royal assent.
29|What happens at the first reading of a bill?|It is considered read for the first time and printed|Members debate its principle and then vote on it|A committee studies it clause by clause|The Senate votes on it|1 read and print, 2 debate principle, 3 committee, 4 report, 5 debate and vote, 6 Senate, 7 royal assent.
29|What is the last step for a bill to become law?|Royal assent|Third reading|The committee stage|First reading|Step 7 of 7, granted by the Governor General for the Sovereign.
29|Who is Canada's Head of State?|The Sovereign (King or Queen)|The Prime Minister|The Governor General|The Chief Justice|State = Sovereign, both start with S.||The guide names Queen Elizabeth II. Since September 2022 it is King Charles III.
29|Who is Canada's Head of Government?|The Prime Minister|The Sovereign|The Governor General|The Speaker|The Prime Minister actually directs the governing of the country.
29|Who represents the Sovereign in Canada?|The Governor General|The Prime Minister|The Speaker of the House|The Chief Justice|Appointed on the Prime Minister's advice, usually for five years.||The guide shows David Johnston. Louise Arbour became the 31st Governor General on June 8, 2026.
29|Who represents the Sovereign in each province?|The Lieutenant Governor|The Premier|The Commissioner|The Mayor|Governor General = Canada. Lieutenant Governor = province.
29|Who represents the federal government in the three territories?|The Commissioner|The Lieutenant Governor|The Premier|The Governor General|Commissioner = territories only, a ceremonial role.
29|Whose provincial role is similar to the Prime Minister's?|The Premier|The Lieutenant Governor|The Commissioner|The Mayor|Premier : province = Prime Minister : Canada.
29|What are the three branches of government?|Executive, Legislative and Judicial|Federal, Provincial and Municipal|Royal, Military and Civil|Senate, House and Cabinet|BRANCHES are Executive, Legislative, Judicial. LEVELS are federal, provincial or territorial, municipal.
29|What does it mean that Canada is a constitutional monarchy?|The Sovereign reigns in accordance with the Constitution|The Sovereign writes and changes the Constitution|The Prime Minister is chosen by the Royal Family|The Constitution gives all power to one ruler|The rule of law applies to the Crown too.
29|The Sovereign, as Head of the Commonwealth, links Canada to how many other nations, according to the guide?|53|12|27|193|53 other nations.||The Commonwealth has grown since the guide was written and now has 56 members in total.
29|How many judges sit on the Supreme Court of Canada?|Nine|Seven|Twelve|Five|Nine, appointed by the Governor General.
29|What does "MLA" stand for?|Member of the Legislative Assembly|Minister of Laws and Agriculture|Member of the Lower Assembly|Municipal Legal Adviser|MLA, MNA (Quebec), MPP (Ontario), MHA: same job, different names.
33|What are laws passed by a municipal council called?|By-laws|Statutes|Royal assents|Charters|They affect only the local community.
33|What are municipalities normally responsible for?|Snow removal, firefighting and public transit|Defence, currency and foreign policy|Education, health care and highways|Citizenship and criminal justice|Local, everyday services.
33|Who leads a municipal council?|A mayor or reeve|A premier|A commissioner|A senator|With councillors or aldermen.
33|Who has major responsibilities on First Nations reserves, such as housing and schools?|Band chiefs and councillors|The mayor and aldermen|The Lieutenant Governor|The provincial premier|Bands are led by chiefs and councillors.
28|What are the three levels of government in Canada?|Federal, provincial or territorial, and municipal|Executive, legislative, and judicial|Senate, House of Commons, and Cabinet|Sovereign, Governor General, and Premier|LEVELS go from big to small: country, province or territory, town. BRANCHES are executive, legislative, judicial.
29|What is the difference between the Sovereign and the Prime Minister?|The Sovereign is head of state, the Prime Minister is head of government|The Sovereign runs the government, the Prime Minister has a ceremonial role|The Sovereign leads the Senate, the Prime Minister leads the Supreme Court|The Sovereign is elected by voters, the Prime Minister inherits the position|One is the symbol of the country, the other directs the governing of it.
28|Which part of Parliament is elected by the people?|The House of Commons|The Senate|The Sovereign|The Cabinet|House of Commons: elected MPs. Senate: appointed senators.|commons
28|Which level of government is responsible for education?|Provincial|Federal|Municipal only|The Senate|Provinces and territories run schools.
`],
["elect","Federal elections",`
30|When must federal elections be held?|The third Monday in October every four years|The first Monday in September every five years|The second Tuesday in November every four years|The first of July every three years|The Prime Minister may ask the Governor General for an earlier election.
30|According to the guide, into how many electoral districts is Canada divided?|308|105|210|435|Also called ridings or constituencies. Each elects one MP.|commons|There are now 343 districts. The test is based on the guide, so know both numbers.
30|What is another name for an electoral district?|A riding|A ballot|A reserve|A caucus|Riding = constituency = electoral district.
30|How are members of Parliament chosen?|They are elected by voters in their riding|They are appointed by the Prime Minister|They are chosen by provincial premiers|They are named by the Governor General|One MP per riding, the candidate with the most votes.|commons
30|How old must you be to run in a federal election?|18|21|25|30|18 to vote, 18 to run. You must be a citizen.
30|What are the people who run for office called?|Candidates|Electors|Senators|Councillors|Electors vote, candidates run.
30|Who can vote in a federal election?|Citizens aged 18 or over who are on the voters' list|Anyone aged 18 or over who lives in Canada|Citizens and permanent residents aged 21 or over|Citizens aged 16 or over who pay taxes|Three conditions: citizen, 18 on voting day, on the list.
30|Which neutral agency of Parliament produces the voters' lists?|Elections Canada|Statistics Canada|The Supreme Court|The RCMP|From the National Register of Electors.|votercard
30|What does a voter information card tell you?|When and where you vote|Which candidate to choose|How much tax you owe|Who your MP is|Mailed by Elections Canada once an election is called.|?votercard
30|You can still be added to the voters' list on election day.|T|At any time, including election day.
31|Do you have to tell anyone how you voted?|No, the ballot is secret|Yes, your employer if asked|Yes, your union representative|Yes, the police|Secret ballot. Not family, not your boss, not your union.
31|After an election, who is normally invited to form the government?|The leader of the party with the most seats|The leader who won the most debates|The oldest member of Parliament|The Speaker of the Senate|Invited by the Governor General, then becomes Prime Minister.
31|What is a majority government?|The party in power holds at least half of the seats|The party in power holds every seat|The party in power holds less than half the seats|Two parties share power equally|At least half is the guide's wording. In practice a majority means more than half of the seats.
31|What is a minority government?|The party in power holds less than half of the seats|The party in power has lost the election|A government of the smallest provinces|A government chosen by the Senate|It needs support from other parties.
31|What usually happens if a majority of MPs vote against the budget?|The government is defeated and an election is called|The Senate writes a new budget and MPs vote again|The Prime Minister resigns and becomes a senator|The provinces take over federal spending|The budget is a matter of confidence.
31|What is the role of the opposition parties?|To peacefully oppose or try to improve government proposals|To run the federal courts and choose the judges who sit there|To appoint the Governor General and the senators|To count the ballots after an election|The largest is the Official Opposition.
31|What is the Official Opposition?|The opposition party with the most members in the House|All of the senators who voted against the government|The party that won the most seats in the election|A group of provincial premiers|Also called His (Her) Majesty's Loyal Opposition.
31|What does the Cabinet do?|Prepares the budget and proposes most new laws|Judges criminal cases|Prints and counts the ballots|Represents the Sovereign in the provinces|Cabinet = the Prime Minister and the ministers.
31|Which three major parties does the guide name in the House of Commons?|Conservative, New Democratic and Liberal|Republican, Democratic and Green|Liberal, Labour and Reform|Conservative, Labour and National|Conservative, NDP, Liberal.||Other parties, such as the Bloc Québécois, also have MPs.
32|What should you bring to the polling station?|Voter information card and proof of identity and address|Your citizenship certificate, a photo and your tax return|Your passport and your original birth certificate|A letter from your member of Parliament|Card + ID + address.|votercard
32|How do you mark your ballot?|An X in the circle next to the candidate's name|A signature beside the party's name|The candidate's name in capital letters|A number from 1 to 3|X in the circle, behind the screen, then fold it.
32|What can you do if you cannot vote on election day?|Vote at the advance polls or by special ballot|Ask a family member to vote in your place|Vote at any polling station on the day after|Phone the polling station|Dates and place are on your voter card.|votercard
31|When you vote, you elect the Prime Minister directly.|F|You elect your local MP. The leader of the party with the most seats becomes Prime Minister.
`],
["just","The justice system",`
36|What is the presumption of innocence?|Everyone is innocent until proven guilty|Everyone must prove they are innocent|Judges are never wrong|Children cannot be charged|It is the foundation of the judicial system in criminal matters.|justice
36|What is due process?|The government must respect all your legal rights|The police must answer every call within an hour|Court fees must be paid before a trial|Laws must be reviewed every ten years|"Due" = what is owed to you under the law.
36|What does the blindfold on Lady Justice symbolize?|Laws are applied impartially|Judges cannot see the accused|Trials are held in secret|Justice takes time|Blind to all considerations but the facts.|?justice
36|To whom does the law in Canada apply?|Everyone, including judges, politicians and the police|Everyone except politicians and the Royal Family|Only citizens and permanent residents|Only adults|No one is above the law.
36|Who makes the laws in Canada?|Elected representatives|Supreme Court judges|The national police|A council of lawyers|Representatives make them, courts settle disputes, police enforce.
36|What is the role of the courts?|To settle disputes|To enforce the laws|To write new laws|To run elections|Courts settle, police enforce.|justice
37|What is the highest court in Canada?|The Supreme Court of Canada|The Federal Court of Canada|The Court of King's Bench|The provincial court|Supreme = the top.
37|What does the Federal Court of Canada deal with?|Matters concerning the federal government|Traffic tickets and other lesser offences|Divorce and other family disputes|Small sums of money|Federal Court = federal matters.
37|Which court handles civil cases involving small sums of money?|Small claims court|Traffic court|Appeal court|Family court|Small claims = small sums.
37|Which two provinces have their own provincial police forces, according to the guide?|Ontario and Quebec|Alberta and Manitoba|Nova Scotia and Ontario|Quebec and British Columbia|Everywhere else the RCMP serves as provincial police.|police|Newfoundland and Labrador also has the Royal Newfoundland Constabulary, and Alberta is setting up its own service. The guide's answer is still Ontario and Quebec.
37|What does the RCMP do?|Enforces federal laws throughout Canada|Defends Canada's interests overseas|Runs the federal courts and prisons|Appoints judges|Royal Canadian Mounted Police.|rcmp
37|You can question the police about their service or conduct.|T|Almost all forces have a process for concerns.|police
37|What can you do if you cannot pay for a lawyer?|Use legal aid, free or at low cost|Ask the judge to be your lawyer|Wait until you have saved enough|Ask the police to defend you|Available in most communities.
37|What role do prisons have?|Punishing criminals and deterring crime|Training police officers|Settling disputes between citizens|Housing newcomers|Punish and deter.
37|Which list names real types of police in Canada?|RCMP, provincial police, municipal police|RCMP, Coast Guard, Canadian Rangers|Snowbirds, cadets, municipal police|Federal Court, RCMP, Elections Canada|RCMP = federal. Ontario and Quebec have provincial forces. Cities have municipal ones.|police
`],
["sym","Canadian symbols",`
38|For how long has the Crown been a symbol of the state in Canada?|400 years|100 years|150 years|1,000 years|Canada has been a constitutional monarchy in its own right since 1867.
38|When was the new Canadian flag first raised?|1965|1867|1921|1982|1965: red, white, red.|?flag
38|Where does the red-white-red pattern of the flag come from?|The flag of the Royal Military College, Kingston|The flag of the Hudson's Bay Company|The coat of arms of Ontario|The flag of England|Red and white: colours of France and England, national colours since 1921.|flag
38|Which king assigned white and red as Canada's national colours in 1921?|King George V|King George III|King Charles II|King Edward VII|George V, 1921.
38|What was the Canadian flag for about 100 years before 1965?|The Canadian Red Ensign|The Union Jack|The fleur-de-lys|The Maple Leaf|Union Jack in the corner, red field.
38|What is Canada's best-known symbol?|The maple leaf|The beaver|The moose|The totem pole|Adopted by French Canadians in the 1700s, on uniforms since the 1850s.|badge
38|What is the fleur-de-lys?|A lily flower, the symbol of French royalty|A maple leaf carved in stone|A flower worn on Remembrance Day|A trophy for women's hockey|In 1948 Quebec put it on its flag.|?fQC
38|What does Canada's motto, "A mari usque ad mare", mean?|From sea to sea|Strong and free|Peace and order|Land of our ancestors|Latin, from Psalm 72. Mare = sea.
38|Which countries' symbols appear in Canada's coat of arms?|England, France, Scotland and Ireland|England, France, Spain and Portugal|Canada, the U.S.A., Britain and France|Wales, Scotland, England and Germany|Plus red maple leaves.
38|What are the Snowbirds?|An air demonstration squadron|A hockey team|Nurses of the First World War|A flock on the Arctic coast|431 Air Demonstration Squadron.|?snow
39|What does the Peace Tower commemorate?|The First World War|Confederation|The Charter of Rights|The War of 1812|Completed in 1927. It holds the Books of Remembrance.|?peace
39|Which part of the original Centre Block of Parliament survived the fire of 1916?|The Library|The Peace Tower|The Senate chamber|The Centre Block|Iron doors saved the Library. The Centre Block was rebuilt by 1922. The East and West Blocks next door were not destroyed.|parl
39|What is Canada's national winter sport?|Ice hockey|Curling|Lacrosse|Skiing|Winter: hockey. Summer: lacrosse.|habs
39|What is Canada's official summer sport?|Lacrosse|Baseball|Soccer|Canadian football|First played by Aboriginals.
39|Which sport has the most registered players in Canada, according to the guide?|Soccer|Ice hockey|Lacrosse|Curling|Hockey is the most WATCHED, soccer has the most registered PLAYERS.
39|Who donated the Stanley Cup in 1892?|Lord Stanley, the Governor General|Stanley Park, Vancouver|King George V|Lord Grey, the Governor General|Stanley 1892: hockey. Grey 1909: football.|habs
39|What is the Clarkson Cup awarded for?|Women's hockey|Men's curling|Canadian football|Lacrosse|Set up in 2005 by Adrienne Clarkson, 26th Governor General.||The league that played for it closed in 2019. The top professional women's trophy today is the Walter Cup.
39|The beaver was first adopted as a symbol by which company?|The Hudson's Bay Company|The Canadian Pacific Railway|The Bank of Canada|Bombardier|It is on the five-cent coin too.|?beaver
39|On which coin is the beaver?|The five-cent coin|The one-dollar coin|The ten-cent coin|The twenty-five-cent coin|Nickel = beaver.|beaver
40|What is the name of the national anthem?|O Canada|God Save the King|The Maple Leaf Forever|In Flanders Fields|Proclaimed in 1980, first sung in Québec City in 1880.
40|When was "O Canada" proclaimed the national anthem?|1980|1867|1965|1880|First sung 1880, official 1980: exactly 100 years.||The guide prints the old English words. One line was made gender-neutral in 2018.
40|What is the Royal Anthem of Canada?|God Save the King (or Queen)|O Canada|Rule, Britannia|The Maple Leaf Forever|Played when Canadians wish to honour the Sovereign.
40|When did Canada start its own honours system with the Order of Canada?|1967|1867|1982|1945|1967: the centennial of Confederation.|oscar
41|What is the highest honour available to Canadians?|The Victoria Cross|The Order of Canada|The Stanley Cup|The Grey Cup|For bravery in the presence of the enemy. 96 Canadians since 1854.|?vc
41|Who was the first Canadian to receive the Victoria Cross?|Alexander Roberts Dunn|Billy Bishop|William Hall|Paul Triquet|Charge of the Light Brigade, Crimean War, 1854.|vc
41|Who was the first black man to receive the Victoria Cross?|William Hall|Phil Edwards|Filip Konowal|Robert Hampton Gray|Able Seaman from Horton, Nova Scotia. Siege of Lucknow, 1857.|vc
41|What was Billy Bishop?|A First World War flying ace|A Loyalist leader from Nova Scotia|A Stanley Cup champion|A railway builder|Born in Owen Sound, Ontario. Later an honorary Air Marshal.
41|When is Victoria Day?|The Monday before May 25|The first Monday of September|July 1|The second Monday of October|It marks the Sovereign's birthday.
41|When is Thanksgiving in Canada?|The second Monday of October|The fourth Thursday of November|The first Monday of September|December 26|Labour Day: first Monday of September. Thanksgiving: second Monday of October.
41|What is celebrated in Quebec on June 24?|The Fête nationale|Canada Day|Victoria Day|Vimy Day|Feast of St. John the Baptist.|fQC
38|Which two are Canadian symbols?|The maple leaf and the beaver|The bald eagle and the lone star|The lion and the thistle|The kangaroo and the silver fern|Others: the flag, the Crown, the fleur-de-lys, the Parliament Buildings.|beaver
`],
["econ","The economy",`
42|What are the three main types of industry in Canada?|Service, manufacturing and natural resources|Farming, commercial fishing and winter tourism|Banking, oil and gas, and railways|Forestry, mining and retail|Service is the biggest.
42|In which type of industry do more than 75% of working Canadians have jobs?|Service|Manufacturing|Natural resources|Agriculture|Health, education, banking, retail, tourism, government.|toronto
42|Which of these is a natural resources industry?|Forestry|Banking|Tourism|Car making|Forestry, fishing, agriculture, mining, energy.|lumber
42|Which of these is a manufactured product?|Automobiles|Wheat|Health care|Timber|Also paper, aerospace technology, machinery, food, clothing.|cars
42|Who is Canada's largest international trading partner?|The United States|The United Kingdom|China|Mexico|Over three-quarters of exports go there, says the guide.|arch|Still the United States, but the share has dropped: about 67% of goods exports in October 2026.
42|In which year did Canada enact free trade with the United States?|1988|1967|1994|2008|1988 with the U.S.A., 1994 with Mexico too.||The deal was signed in 1988 and took effect on January 1, 1989. For the test, remember 1988.
42|Which country became a partner in NAFTA in 1994?|Mexico|Brazil|Cuba|Japan|Canada + U.S.A. + Mexico.||CUSMA replaced NAFTA in 2020, with the same three countries. It is still in force and is now reviewed every year.
42|According to the guide, Canada belongs to which group of leading industrialized countries?|The G8|The G20|The OPEC group|The Group of Seven painters|U.S.A., Germany, U.K., Italy, France, Japan, Russia and Canada.||Russia is no longer a member, so it is now called the G7.
43|What is the Canada-U.S.A. border traditionally known as?|The world's longest undefended border|The world's oldest continuous border|The Peace Line of North America|The iron border|Millions cross it every year in safety.|arch
43|What does the Peace Arch at Blaine, Washington symbolize?|Close ties between Canada and the United States|The end of the First World War|The joining of British Columbia to Canada|The victory of 1812|Inscribed "children of a common mother".|arch
42|Canada has always been a trading nation.|T|Commerce remains the engine of economic growth.|port
`],
["reg","Regions and geography",`
44|What is the capital of Canada?|Ottawa|Toronto|Montreal|Québec City|On the Ottawa River.|parl
44|Who chose Ottawa as the capital, in 1857?|Queen Victoria|Sir John A. Macdonald|Queen Elizabeth II|The Duke of Wellington|Ten years before Confederation.|parl
44|Which three oceans line Canada's frontiers?|Pacific, Atlantic and Arctic|Pacific, Atlantic and Indian|Atlantic, Arctic and Southern|Pacific, Arctic and Indian|West, east, north.
44|How many provinces and territories does Canada have?|Ten provinces and three territories|Three provinces and ten territories|Twelve provinces and one territory|Nine provinces and four territories|10 + 3 = 13.
44|How many regions does Canada have?|Five|Three|Seven|Ten|Atlantic, Central, Prairies, West Coast, North.
44|How does Canada rank in the world by size?|Second largest|Largest|Third largest|Fifth largest|10 million square kilometres.
44|According to the guide, what is Canada's population?|About 34 million|About 18 million|About 50 million|About 12 million|Most live in cities.||Statistics Canada estimated about 41.9 million on October 1, 2026.
45|Which province is highlighted?|Newfoundland and Labrador|Nova Scotia|New Brunswick|Quebec|Easternmost. Capital: St. John's.|?map:NL
45|Which province is highlighted?|Prince Edward Island|Nova Scotia|New Brunswick|Newfoundland and Labrador|The smallest province. Capital: Charlottetown.|?map:PE
45|Which province is highlighted?|Nova Scotia|New Brunswick|Prince Edward Island|Quebec|Capital: Halifax.|?map:NS
45|Which province is highlighted?|New Brunswick|Nova Scotia|Prince Edward Island|Ontario|Capital: Fredericton. Officially bilingual.|?map:NB
45|Which province is highlighted?|Quebec|Ontario|Manitoba|Newfoundland and Labrador|Capital: Québec City.|?map:QC
45|Which province is highlighted?|Ontario|Quebec|Manitoba|Alberta|Capital: Toronto. It touches the Great Lakes.|?map:ON
45|Which province is highlighted?|Manitoba|Saskatchewan|Alberta|Ontario|Capital: Winnipeg.|?map:MB
45|Which province is highlighted?|Saskatchewan|Manitoba|Alberta|British Columbia|Capital: Regina. The middle Prairie province.|?map:SK
45|Which province is highlighted?|Alberta|Saskatchewan|British Columbia|Manitoba|Capital: Edmonton.|?map:AB
45|Which province is highlighted?|British Columbia|Alberta|Yukon|Ontario|Capital: Victoria, on Vancouver Island.|?map:BC
45|Which territory is highlighted?|Yukon|Nunavut|Northwest Territories|Alberta|Capital: Whitehorse. Next to Alaska.|?map:YT
45|Which territory is highlighted?|Northwest Territories|Nunavut|Yukon|Manitoba|Capital: Yellowknife. The middle one.|?map:NT
45|Which territory is highlighted?|Nunavut|Northwest Territories|Yukon|Quebec|Capital: Iqaluit. The eastern Arctic.|?map:NU
45|What is the capital of Newfoundland and Labrador?|St. John's|Saint John|Halifax|Charlottetown|St. John's (with an s) = Newfoundland. Saint John = New Brunswick.|fNL
45|What is the capital of Prince Edward Island?|Charlottetown|Fredericton|Halifax|St. John's|Named after a queen, on an island named after a prince.|fPE
45|What is the capital of Nova Scotia?|Halifax|Fredericton|Moncton|Charlottetown|Canada's largest naval base.|fNS
45|What is the capital of New Brunswick?|Fredericton|Saint John|Moncton|Halifax|Saint John is the largest city, Fredericton is the capital.|fNB
45|What is the capital of Quebec?|Québec City|Montreal|Ottawa|Gatineau|Montreal is bigger, but Québec City is the capital.|fQC
45|What is the capital of Ontario?|Toronto|Ottawa|Kingston|Hamilton|Ottawa is the capital of CANADA, Toronto is the capital of Ontario.|fON
45|What is the capital of Manitoba?|Winnipeg|Regina|Brandon|Saskatoon|Portage and Main is its famous intersection.|fMB
45|What is the capital of Saskatchewan?|Regina|Saskatoon|Winnipeg|Edmonton|Saskatoon is the largest city, Regina is the capital.|fSK
45|What is the capital of Alberta?|Edmonton|Calgary|Regina|Banff|Not Calgary!|fAB
45|What is the capital of British Columbia?|Victoria|Vancouver|Kelowna|Whitehorse|Not Vancouver! Victoria is headquarters of the navy's Pacific fleet.|fBC
45|What is the capital of Yukon?|Whitehorse|Yellowknife|Iqaluit|Dawson City|W-Y: Whitehorse, Yukon.|fYT
45|What is the capital of the Northwest Territories?|Yellowknife|Whitehorse|Iqaluit|Inuvik|The "diamond capital of North America".|fNT
45|What is the capital of Nunavut?|Iqaluit|Yellowknife|Resolute|Whitehorse|Formerly Frobisher Bay.|fNU
45|Which are the Atlantic provinces?|Newfoundland and Labrador, P.E.I., Nova Scotia, New Brunswick|Quebec, Nova Scotia, Ontario, New Brunswick|P.E.I., Quebec, Manitoba, Nova Scotia|Nova Scotia, Nunavut, Quebec, P.E.I.|Four of them, in the east.
47|Which provinces make up Central Canada?|Ontario and Quebec|Manitoba and Ontario|Saskatchewan and Manitoba|Quebec and New Brunswick|More than half of Canadians live there. They make over three-quarters of manufactured goods.
48|Which are the Prairie provinces?|Manitoba, Saskatchewan and Alberta|Alberta, British Columbia and Yukon|Ontario, Manitoba and Saskatchewan|British Columbia, Alberta and Saskatchewan|East to west: M, S, A.|wheat
46|Which province has its own time zone and is the most easterly point in North America?|Newfoundland and Labrador|Nova Scotia|Prince Edward Island|Quebec|Oldest colony of the British Empire. Fisheries, off-shore oil and gas.|map:NL
46|Which province is the birthplace of Confederation?|Prince Edward Island|Ontario|Nova Scotia|New Brunswick|Also red soil, potatoes and Anne of Green Gables.|gables
56|What does the Confederation Bridge connect?|Prince Edward Island and New Brunswick|Nova Scotia and Newfoundland|Nova Scotia and Prince Edward Island|Vancouver and Victoria|Almost 13 km long.|?bridge
46|The world's highest tides are found where?|The Bay of Fundy|Hudson Bay|The Gulf of St. Lawrence|Lake Superior|Fundy: Nova Scotia and New Brunswick.|fundy
46|Which city is home to Canada's largest naval base?|Halifax|Victoria|Vancouver|St. John's|East coast, deep-water and ice-free.|navy
47|Which province is Canada's main producer of pulp and paper and its largest producer of hydro-electricity?|Quebec|British Columbia|Ontario|Manitoba|Forests + huge supply of fresh water.|dam
47|What is Canada's second largest city, known for its cultural diversity?|Montreal|Vancouver|Ottawa|Calgary|Second largest mainly French-speaking city in the world after Paris.
47|What is the principal Francophone Acadian centre in New Brunswick?|Moncton|Fredericton|Saint John|Halifax|Moncton: Acadian. Saint John: port. Fredericton: capital.
48|Which city is Canada's main financial centre?|Toronto|Montreal|Ottawa|Vancouver|Also the largest city.|toronto
48|What are the five Great Lakes?|Ontario, Erie, Huron, Michigan and Superior|Ontario, Winnipeg, Huron, Erie and Louise|Superior, Hudson, Erie, Michigan and Ontario|Huron, Champlain, Superior, Ontario and Erie|HOMES: Huron, Ontario, Michigan, Erie, Superior.
48|Which is the largest freshwater lake in the world, according to the guide?|Lake Superior|Lake Ontario|Lake Winnipeg|Lake Huron|Superior by name, superior by size.
48|The Niagara region is known for what?|Vineyards, wines and fruit crops|Gold, copper and diamond mines|Vast cattle ranches|Potato farms|Southern Ontario.
48|Which province is called the "breadbasket of the world"?|Saskatchewan|Manitoba|Alberta|Ontario|Largest producer of grains and oilseeds. Also rich in uranium and potash.|wheat
48|Where is the RCMP training academy?|Regina|Ottawa|Edmonton|Winnipeg|Saskatchewan's capital.|rcmp
49|Which province is the largest producer of oil and gas?|Alberta|Saskatchewan|Newfoundland and Labrador|British Columbia|Oil sands in the north. Also cattle ranches.|oil
49|What was Alberta named after?|Princess Louise Caroline Alberta|Prince Albert, husband of Queen Victoria|Lake Louise in the Rocky Mountains|Albert the explorer|Fourth daughter of Queen Victoria. Lake Louise is named after her too.
49|What are the Badlands of Alberta known for?|Prehistoric fossils and dinosaur finds|Gold mines from the 1890s rush|Vineyards and fruit orchards|Totem poles|Some of the world's richest fossil deposits.
49|Which is Canada's largest and busiest port?|Vancouver|Halifax|Montreal|Saint John|Our gateway to the Asia-Pacific.|port
49|About half of all goods produced in British Columbia are what?|Forestry products|Fish products|Fruit and wine|Minerals|Lumber, newsprint, pulp and paper.|lumber|This is an old figure from the guide. Learn it for the test, but do not rely on it as today's number.
49|Which province has the most extensive park system?|British Columbia|Alberta|Ontario|Quebec|About 600 provincial parks.|map:BC
50|Why is the North called the "Land of the Midnight Sun"?|In summer, daylight can last up to 24 hours|In winter, the sun never sets for three months|The northern lights shine all night|The sun rises at midnight all year|In winter it is the reverse: darkness for three months.|lights
50|What is the tundra?|The vast rocky Arctic plain without trees|A thick forest in British Columbia|A type of Prairie farmland|A frozen lake in Ontario|Permanently frozen soil.
50|What brought thousands of people to Yukon in the 1890s?|The Gold Rush|The railway|The oil boom|The fur trade|Celebrated in the poetry of Robert W. Service.
50|What is the highest mountain in Canada?|Mount Logan|Mount Robson|Mount Royal|Mount Columbia|In Yukon, named after geologist Sir William Logan.|?logan
50|Which territory holds the record for the coldest temperature in Canada?|Yukon|Nunavut|Northwest Territories|Labrador|-63°C.|map:YT
50|Which river system is second-longest in North America after the Mississippi?|The Mackenzie|The St. Lawrence|The Fraser|The Ottawa|4,200 km, in the Northwest Territories.|map:NT
51|What does "Nunavut" mean in Inuktitut?|Our land|The people|The village|The North|Nunavut = our land. Inuit = the people.
51|About what share of Nunavut's population is Inuit?|85%|30%|50%|10%|Inuktitut is an official language and the first language in schools.
51|Who are the Canadian Rangers?|Part of the Forces Reserves who patrol the North|Police officers who guard the border|Park wardens in the Rocky Mountains|Soldiers who parade in Ottawa|They travel by snowmobile in winter and all-terrain vehicle in summer.|?ranger
51|Which animal is a symbol of Canada's North?|The caribou|The beaver|The bison|The moose|Also called reindeer, and popular game for hunters.|?caribou
45|Which are Canada's three northern territories?|Yukon, Northwest Territories and Nunavut|Yukon, Labrador and Nunavut|Northwest Territories, Manitoba and Yukon|Alaska, Yukon and Nunavut|West to east: Yukon, Northwest Territories, Nunavut.
48|What are the Prairie provinces known for?|Energy resources and fertile farmland|The world's highest tides|Forestry and ocean ports|Cars and heavy manufacturing|Dry, with cold winters and hot summers.|wheat
`]];
/* Dates: [year, what happened, memory trick, questions that show it]. Also used for the dates practice, so keep the order and add at the end. */
const DATES = [
[1215, "Magna Carta is signed", "Think lunch break, 12:15. The barons make the king sign before he eats.", ["rights1", "rights23"]],
[1497, "John Cabot maps the East Coast", "Columbus sailed in 1492. Add 5 years: Cabot, 1497.", ["early8"]],
[1534, "Jacques Cartier's first voyage", "It ends in 3, 4: Cartier made 3 voyages, starting in '34.", ["early9"]],
[1604, "The French settle in Acadia", "04, then 08. Acadia first, Québec City four years later.", ["who15", "early12"]],
[1608, "Champlain builds a fortress at Québec City", "Picture the 8 as two round towers, one on top of the other: Champlain's fortress.", ["early11"]],
[1670, "The Hudson's Bay Company gets its charter", "Say it out loud: sixteen-seventy, furs a-plenty.", ["early15"]],
[1701, "France and the Iroquois make peace", "New century, new start: 1701.", ["early14"]],
[1755, "The Great Upheaval of the Acadians begins", "55 is two fives: two open hands waving goodbye.", ["who16"]],
[1758, "Halifax elects the first representative assembly", "Rhyme: in '58, Halifax could not wait.", ["early23"]],
[1759, "Battle of the Plains of Abraham", "Rhyme: '59, the end of the French line.", ["early17", "early18"]],
[1763, "The Royal Proclamation of King George III", "George the 3rd, in '63.", ["who4"]],
[1774, "The Quebec Act", "Two years before the American Revolution of 1776. Britain keeps Quebec happy just in time.", ["early19"]],
[1791, "Quebec is divided into Upper and Lower Canada", "Look at the digits: 9 is tall, 1 is thin. One became two different parts.", ["early24"]],
[1792, "Black Nova Scotians found Freetown", "Rhyme: '92, a free town that was new.", ["early22"]],
[1793, "Upper Canada moves to end slavery", "Rhyme: Simcoe in '93 starts to set people free.", ["early26"]],
[1812, "The United States invades Canada", "The war is named after its date. Free point!", ["early31", "early32", "early33"]],
[1813, "Laura Secord walks 30 km to warn the British", "SECORD sounds like SECOND: the second year of the War of 1812.", ["early35", "early34"]],
[1814, "The British burn the White House", "York burns in '13, Washington in '14. Payback takes one year.", ["early37"]],
[1833, "Slavery is abolished in the British Empire", "Rhyme: '33, by law set free.", ["early27"]],
[1837, "Rebellions in Upper and Lower Canada", "Exactly 30 years before Confederation: 37, then 67.", ["conf1"]],
[1847, "Nova Scotia is first with responsible government", "20 years before Confederation: 47, then 67.", ["conf4"]],
[1849, "La Fontaine leads a responsible government", "Rhyme: '49, La Fontaine is next in line.", ["conf5", "conf6"]],
[1853, "Mary Ann Shadd Cary becomes a publisher", "5 + 3 = 8, like the 8 in 18. Her numbers add up.", ["early29"]],
[1857, "Queen Victoria chooses Ottawa as capital", "10 years before Confederation: pick the capital first, then build the country.", ["reg2", "early38"]],
[1864, "Tilley suggests the name Dominion of Canada", "Like parents choosing a name early: 3 years before the birth in '67.", ["conf11"]],
[1867, "Confederation", "Count up: 6, 7. This is your anchor date. Learn it, then hang the others on it.", ["who3", "conf7", "conf8", "conf9", "conf12"]],
[1869, "Louis Riel leads the Red River uprising", "Two years after Confederation: 67, 69.", ["conf22"]],
[1870, "Manitoba joins Canada", "Riel resists in '69, Manitoba joins in '70.", ["conf16", "conf23"]],
[1871, "British Columbia joins Canada", "70, 71: next year, next ocean.", ["conf17", "conf26"]],
[1873, "Prince Edward Island joins Canada", "70, 71, then a gap, 73. The island hosted the first meeting but came late to the party.", ["conf18"]],
[1873, "The North West Mounted Police is created", "Same year as P.E.I.: the Island and the Mounties, '73.", ["conf25"]],
[1885, "The last spike of the Canadian Pacific Railway", "Rhyme: eighteen eighty-five, the trains arrive.", ["conf27"]],
[1891, "James Naismith invents basketball", "9 + 1 = 10, and the hoop is 10 feet high.", ["modern18"]],
[1892, "Lord Stanley donates the Stanley Cup", "Back to back: basketball '91, Stanley Cup '92.", ["sym16"]],
[1899, "Canadians volunteer for the Boer War", "A war across the century: 99 to 02.", ["wars1"]],
[1905, "Alberta and Saskatchewan become provinces", "High five! Two neighbours slap hands in '05.", ["conf19"]],
[1909, "Lord Grey donates the Grey Cup", "Rhyme: nineteen-oh-nine, the scrimmage line.", ["modern24"]],
[1915, "John McCrae writes In Flanders Fields", "The war starts in '14. The poem comes the year after.", ["wars16"]],
[1916, "Manitoba women win the vote", "Sweet sixteen: Manitoba is first.", ["wars8"]],
[1916, "Fire destroys the Centre Block of Parliament", "1 and 6: one library saved in '16.", ["sym12"]],
[1917, "Canadians capture Vimy Ridge (April 9)", "Look at the 7: a flat top and a steep slope, like a ridge.", ["wars3", "wars4"]],
[1917, "Nurses at the front can vote federally", "One step a year: 16 Manitoba, 17 nurses, 18 most women.", ["wars9"]],
[1918, "Most women can vote federally", "One step a year: 16 Manitoba, 17 nurses, 18 most women.", ["wars10"]],
[1918, "The First World War ends (November 11)", "11th hour, 11th day, 11th month: six ones in a row. Then '18.", ["wars6", "wars5", "wars14"]],
[1920, "The Group of Seven is founded", "Painters need 20/20 vision.", ["modern15"]],
[1921, "Agnes Macphail is the first woman MP", "21, the age women voted at: the vote in '18, a seat in '21.", ["wars11"]],
[1921, "Red and white become the national colours", "At 21 you grow up. Canada picks its own colours.", ["sym4"]],
[1927, "The Peace Tower is completed", "Canada turns 60: 1867 + 60.", ["sym11"]],
[1929, "The stock market crashes", "Rhyme: '29, the end of the good time.", ["wars18"]],
[1934, "The Bank of Canada is created", "Crash in '29, and it takes 5 years to fix the money.", ["wars19"]],
[1939, "The Second World War begins", "The last year of the thirties is the last year of peace.", ["wars20"]],
[1940, "Quebec women win the provincial vote", "Manitoba '16, Quebec '40: 24 years later, like the 24 hours in a day.", ["wars12"]],
[1941, "Canadians defend Hong Kong", "41, 42: two losses. 44, 45: two wins.", ["wars23"]],
[1942, "The raid on Dieppe fails", "2 years too early: D-Day works in '44.", ["wars24"]],
[1944, "D-Day, Juno Beach (June 6)", "Doubles: 6/6/44.", ["wars21"]],
[1945, "The war in Europe ends (May 8)", "Land in '44, win in '45.", ["wars29", "wars22"]],
[1947, "Oil is found in Alberta", "Rhyme: forty-seven, oil heaven.", ["modern1"]],
[1948, "Japanese Canadians win the vote", "Vote in '48, apology in '88: 40 years apart.", ["modern12"]],
[1949, "Newfoundland and Labrador joins Canada", "Rhyme: '49, last in line.", ["conf20"]],
[1950, "The Korean War begins", "Halfway through the century: Korea, 50 to 53.", ["modern4"]],
[1956, "Hungarian refugees come to Canada", "Hungary has 7 letters. Count 5, 6, 7: 56 leads you to Hungary.", ["modern13"]],
[1960, "Aboriginal people can vote federally", "The sixties open the door in their very first year.", ["modern11"]],
[1965, "The maple leaf flag is raised", "Get the flag ready 2 years before the big birthday of '67.", ["sym2", "sym5"]],
[1967, "The Order of Canada begins", "Canada blows out 100 candles: 1867 + 100.", ["sym23"]],
[1969, "The Official Languages Act", "Turn a 6 around and you get a 9: two languages, equal shape.", ["modern7"]],
[1970, "Canada helps found La Francophonie", "French at home in '69, French around the world in '70.", ["modern8"]],
[1972, "Paul Henderson's Summit Series goal", "Rhyme: seventy-two, the puck went through.", ["modern21"]],
[1980, "O Canada becomes the national anthem", "First sung in 1880. Officially 100 years later.", ["sym20", "sym21"]],
[1980, "Terry Fox starts the Marathon of Hope", "The same summer O Canada became official. Imagine him running to it.", ["modern19"]],
[1980, "Quebec's first sovereignty referendum", "80 and 95: 15 years apart, the same answer. No.", ["modern9"]],
[1982, "The Charter of Rights and Freedoms", "Rhyme: '82, rights for me and you.", ["rights3", "modern10"]],
[1982, "Dominion Day becomes Canada Day", "New Charter, new name for the party, same year.", ["conf10"]],
[1985, "Rick Hansen begins his world tour", "1885: train wheels cross Canada. 1985: his wheels circle the world.", ["modern20"]],
[1988, "Free trade with the United States", "88: two identical neighbours, side by side.", ["econ6"]],
[1988, "Apology to Japanese Canadians", "Vote in '48, apology in '88: 40 years apart.", ["wars28"]],
[1994, "NAFTA adds Mexico", "88 for two countries. Add 6 years for the third: 94.", ["econ7"]],
[1996, "Donovan Bailey wins double Olympic gold", "Look at 9 and 6: two medals hanging on ribbons.", ["modern23"]],
[1999, "Nunavut is created", "The newest territory arrives just before the new millennium.", ["conf21"]],
[2006, "Apology for the Chinese Head Tax", "Three apologies in order: 88 Japanese Canadians, 06 Head Tax, 08 residential schools.", ["conf29"]],
[2006, "The House recognizes the Quebecois as a nation", "Same year as the Head Tax apology: two big statements in '06.", ["who17"]],
[2008, "Apology to former residential school students", "Three apologies in order: 88, 06, 08. This one is the last.", ["who6"]]
];

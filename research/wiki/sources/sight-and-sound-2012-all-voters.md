# Sight and Sound 2012 all-voters page

Status: KEEP for the row counts on the 5 September 2012 capture. CONTESTED with [[sight-and-sound-2012-poll-landing]] on "a quarter," and with [[sight-and-sound-2012-directors-100]] on 358. Ally Derks's gender is CONTESTED between the 19 August 2012 capture and the two later captures. `raw/` holds no file of this page.

The page is http://explore.bfi.org.uk/sightandsoundpolls/2012/voter . The table read here is the capture of 5 September 2012, 06:55:46, https://web.archive.org/web/20120905065546/http://explore.bfi.org.uk/sightandsoundpolls/2012/voter . The same URL on 28 January 2016, 16:33:55, has the same 1,205 ids. The capture of 19 August 2012, 01:59:36, is an earlier table and is cited only where it differs.

## KEEP

The heading is "All voters". The menu is 2012 poll, Critics top 250, Directors top 100, All films, and All voters. The filters are Poll, Category, Country, and Gender. Poll offers Critic and Director. Category offers Academic, Archivist, Critic, Director, Distributor, Other, and Programmer. Gender offers Female and Male. The pager runs A through Z.

Each row is a `tr` with `data-poll`, `data-category`, `data-gender`, and `data-country`, then four cells: the name, the category, the country, and the gender. The poll value is not a fifth cell. The capture prints 1,205 rows. The voter ids in the links run from 1 through 1205 with no gap and no repeated id. The page does not print 1,205.

`data-poll="Critic"` is on 846 rows. `data-poll="Director"` is on 359. The page does not print either numeral.

On the critic rows the gender attribute is Female on 198, Male on 644, and empty on 4. Those three figures sum to 846. The four empty critic genders are Diego Batlle (voter 661), Ferroni Brigade (611), Jane Lamacraft (506), and Lola Hinojosa (387). Ferroni Brigade has category Critic and country Austria, Germany. The other three have an empty category and an empty country as well.

On the director rows the gender attribute is Female on 51, Male on 307, and empty on 1. Those three figures sum to 359. The empty director gender is Raqs Media Collective (voter 1138), category Director, country India. Every director row has category Director.

Critic rows by category: Academic 137, Archivist 33, Critic 464, Distributor 11, Other 9, Programmer 189, and an empty category on the three rows named above. Those figures sum to 846. Female within those categories is Academic 44, Archivist 6, Critic 83, Distributor 4, Other 4, and Programmer 57, which sum to 198. The one empty gender inside category Critic is Ferroni Brigade.

The 28 January 2016 capture prints the same 1,205 ids and the same gender counts, 198, 644, and 4 on the critic rows and 51, 307, and 1 on the director rows. Seven rows differ in category or country, not in gender. Diego Batlle's country is empty on 5 September and Argentina on 28 January. José Manuel Costa (463) is Critic and Spain, then Archivist and Portugal. Lola Hinojosa's category and country are empty, then Programmer and Spain. Antti Alanen (785) is Finland, Italy, then Finland. Fred Camper (598) has category Critic, then "Critic; www.fredcamper.com". Law Kar (403) is China, then Hong Kong. César Ballester (732) is Czech Republic, then Spain.

Two linked ballots were opened.

Ain-Ling Wong, voter 839, captured 5 September 2012, 00:47:28. The index row is Critic, category Critic, Female, Hong Kong. The ballot header says "Researcher and critic", Hong Kong, and "Voted in the critics poll". It does not print Female. Under "Voted for" the table has ten rows and no rank numeral. The columns are title, year, and director: *Atalante, L'* (1934, Jean Vigo), *Avventura, L'* (1960, Michelangelo Antonioni), *Brighter Summer Day, A* (1991, Edward Yang), *Charulata* (1964, Satyajit Ray), *Faces* (1968, John Cassavetes), *French Cancan* (1955, Jean Renoir), *Late Spring* (1949, Ozu Yasujirô), *Puppetmaster, The* (1993, Hsiao-hsien Hou), *Spring in a Small Town* (1948, Fei Mu), *Vertigo* (1958, Alfred Hitchcock). The *Spring in a Small Town* link is film `4ce2b78d95bbe`, the same id as [[sight-and-sound-2012-spring-film-page]], which names Ain-Ling Wong among the 13 critics.

Raqs Media Collective, voter 1138, captured 7 September 2012, 19:58:36. The header says India and "Voted in the directors poll". It prints no gender. The vote table has ten rows and no rank numeral: *Chronicle of a Summer* (1961), *Golden Thread, The* (1965), *Hour of the Furnaces, The* (1968), *Images of the World and the Inscription of the War* (1988), *Man on Wire* (2007), *Sans Soleil* (1982), *Siddheshwari* (1989), *Story of Qiu Ju, The* (1992), *Teesri Kasam* (1966), *Zidane: a 21st Century Portrait* (2006).

## CONTESTED

[[sight-and-sound-2012-poll-landing]] says "a quarter of our voters were women." This page does not print that phrase, and it does not print a percentage. A quarter of 846 is 211.5, which is not a whole number of rows. The Female attribute on critic rows is 198 on this capture and on the 28 January 2016 capture. 198 is not 211 or 212. Both stay.

The same landing says the 846 lists came from 73 countries. This page does not print 73. Splitting the critic country attribute on commas gives 77 non-empty strings, and three critic rows have an empty country. The page also prints four second spellings: New Zeland beside New Zealand, Switz beside Switzerland, The Netherlands beside Netherlands, and Korea beside South Korea. Dropping those four second spellings leaves 73 strings. Abu Dhabi, Dubai, United Arab Emirates, and Africa are still four of those 73. The page does not say that this is the landing's count. The landing's 73 stays the landing's sentence.

[[sight-and-sound-2012-directors-100]] says the hundred was chosen by 358 directors. The landing prints 358 as well. This page has 359 director rows. 51 Female and 307 Male sum to 358, and Raqs Media Collective is the 359th row. That ballot, opened above, says the directors poll and prints ten titles. 358 and 359 both stay.

The 19 August 2012 capture has no Directors top 100 link and no `data-poll` attribute. It prints 846 rows, and those ids are the critic ids of the 5 September capture. Gender there is Female 197, Male 645, and empty 4. Ally Derks (voter 825) is Male on 19 August and Female on 5 September and on 28 January 2016. The other three critic differences are country strings, not gender: May Adadol Ingawanij is "Thaliand, UK" on 19 August and "Thailand, UK" later; Dmitry Martov is US, then US, Russia; Bill Gosden is Australia, then New Zealand. Ally Derks's two genders stay.

## DROP

A percentage this page does not print.

The other 1,203 ballot pages. Two were opened. A ten-film table on those two is not a rule that every row links to ten titles.

That unread-ballot sentence is superseded for the films. [[sight-and-sound-2012-ballots]] is the other pages, opened 13 December 2026. 845 critic pages have 10 rows. Edna Fainaru has 9. Two director pages have 12.

A rank inside a ballot. The two opened vote tables print a title, a year, and a director, and no rank numeral. The later pass found the same three visible cells. On 49 pages a numbered cell is inside an HTML comment. It is not a visible rank.

Ranks 21 through 250 of the critics' top 250 URL. This page links to that URL and does not print the ranks.

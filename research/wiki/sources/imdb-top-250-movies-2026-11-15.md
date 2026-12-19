# IMDb Top 250 movies, 15 November 2026 capture

Status: KEEP for the 250 ranks, display titles, years, displayed ratings, and exact rating counts on this capture, and for the inclusion sentences in the page footer. The ItemList name matches `originalTitleText`. That string differs from the display title on 53 films. DROP for a calendar date printed by IMDb, for a computed weighted rating, and for the live chart request of 11 November 2026. That empty response is superseded for this capture only. The floor noun on this page is not the noun on [[imdb-ratings-faq]]. `raw/` holds no file of this page.

Opened 2026-11-22.

- Capture: https://web.archive.org/web/20261115080314/https://www.imdb.com/chart/top/
- Wayback timestamp: `20261115080314`, 15 November 2026, 08:03:14 UTC
- Page URL inside the capture: https://www.imdb.com/chart/top/
- The HTML file of that capture was read in full. It does not print 15 November 2026.

## KEEP — heading and footer

The rendered `h1` is "IMDb Top 250 movies". The description under it is "As rated by regular IMDb voters." A `span` reads "250 Titles".

The static text then prints these sort labels, with "Ranking" twice: Ranking, Ranking, IMDb rating, Release date, Number of ratings, Alphabetical, Popularity, Runtime.

The rendered rows run from `#1` through `#25` and then stop. The next text nodes are:

> The top rated movie list only includes feature films.

> Shorts, TV movies, and documentaries are not included

> The list is ranked by a formula which includes the number of ratings each movie received from users, and value of ratings received from regular users

> To be included on the list, a movie must receive ratings from at least 25000 users

The first of those four sentences ends with a period. The next three do not. The following link text is "Learn more about how list ranking is determined."

The footer does not print the Bayesian equation, and it does not print the word "miniseries". [[imdb-ratings-faq]] does both. The numeral 25,000 is on both pages. This page says "25000 users". The FAQ says "currently 25,000" ratings. The pages do not say those are one tally.

## KEEP — the 250, from the two structured lists

The same HTML contains an `ItemList` of 250 `Movie` items and a `chartTitles` array of 250 edges. Ranks in `currentRank` are 1 through 250 once each. Every `titleType.id` is `movie`. For every rank, the ItemList `ratingValue` equals `ratingsSummary.aggregateRating`, and the ItemList `ratingCount` equals `ratingsSummary.voteCount`. The ItemList `name`, after HTML unescape, equals `originalTitleText`. The display title is `titleText.text`.

The rendered rows `#1` through `#25` use that display title. Rank 25 is *The Green Mile* (1999), displayed rating 8.6. The rendered vote text is rounded: rank 1 prints "3.3M" where both structured fields print 3,265,019. The table below uses the integers. Where the structured rating is a whole number, the table prints that number. The rendered row for rank 4 prints "9.0" for the field that both structured lists store as 9.

Rank 1 is *The Shawshank Redemption* (1994), displayed rating 9.3, 3,265,019 ratings. Rank 250 is *Gangs of Wasseypur* (2012), displayed rating 8.2, 116,403 ratings. The smallest count is rank 138, *Woman in the Dunes* (1964), original title *Suna no onna*, displayed rating 8.4, 27,155 ratings. That is above 25,000. The largest count is rank 1.

The displayed rating is not the sort order. Twenty-nine adjacent pairs have a higher displayed rating at the later rank. Rank 33, *The Pianist* (2002), is 8.5 from 1,032,023 ratings. Rank 34, *Kill Bill: The Whole Bloody Affair* (2004), is 8.7 from 69,822 ratings. Rank 72, *The Odyssey* (2026), is 8.4 from 568,389 ratings. Rank 73, *12th Fail* (2023), is 8.7 from 179,868 ratings. Rank 249, *The Passion of Joan of Arc* (1928), is 8.1 from 69,793 ratings. Rank 250 is 8.2. No weighted rating was calculated. The page does not print C.

On 53 films the original title differs from the display title. The table gives the original only in that case. Rank 20's display title is *Seven* and its original title is *Se7en*. Rank 11's display title is *The Good, the Bad and the Ugly* and its original title is *Il buono, il brutto, il cattivo*.

| Rank | Display title | Year | Displayed rating | Ratings | Original title, if different |
| --- | --- | --- | --- | --- | --- |
| 1 | The Shawshank Redemption | 1994 | 9.3 | 3,265,019 |  |
| 2 | The Godfather | 1972 | 9.2 | 2,272,552 |  |
| 3 | The Dark Knight | 2008 | 9.1 | 3,250,816 |  |
| 4 | The Godfather Part II | 1974 | 9 | 1,524,096 |  |
| 5 | The Lord of the Rings: The Return of the King | 2003 | 9 | 2,208,078 |  |
| 6 | 12 Angry Men | 1957 | 9 | 1,012,174 |  |
| 7 | Schindler's List | 1993 | 9 | 1,613,668 |  |
| 8 | The Lord of the Rings: The Fellowship of the Ring | 2001 | 8.9 | 2,252,546 |  |
| 9 | Pulp Fiction | 1994 | 8.8 | 2,483,641 |  |
| 10 | The Lord of the Rings: The Two Towers | 2002 | 8.8 | 1,997,164 |  |
| 11 | The Good, the Bad and the Ugly | 1966 | 8.8 | 906,896 | Il buono, il brutto, il cattivo |
| 12 | Forrest Gump | 1994 | 8.8 | 2,553,394 |  |
| 13 | Inception | 2010 | 8.8 | 2,889,818 |  |
| 14 | Fight Club | 1999 | 8.8 | 2,683,839 |  |
| 15 | Star Wars: Episode V - The Empire Strikes Back | 1980 | 8.7 | 1,533,422 |  |
| 16 | The Matrix | 1999 | 8.7 | 2,294,250 |  |
| 17 | Interstellar | 2014 | 8.7 | 2,634,588 |  |
| 18 | GoodFellas | 1990 | 8.7 | 1,423,902 |  |
| 19 | One Flew Over the Cuckoo's Nest | 1975 | 8.6 | 1,174,004 |  |
| 20 | Seven | 1995 | 8.6 | 2,077,744 | Se7en |
| 21 | It's a Wonderful Life | 1946 | 8.6 | 563,441 |  |
| 22 | The Silence of the Lambs | 1991 | 8.6 | 1,766,772 |  |
| 23 | Saving Private Ryan | 1998 | 8.6 | 1,673,148 |  |
| 24 | Seven Samurai | 1954 | 8.6 | 407,943 | Shichinin no samurai |
| 25 | The Green Mile | 1999 | 8.6 | 1,597,652 |  |
| 26 | City of God | 2002 | 8.6 | 887,479 | Cidade de Deus |
| 27 | Life Is Beautiful | 1997 | 8.6 | 827,997 | La vita è bella |
| 28 | Terminator 2: Judgment Day | 1991 | 8.6 | 1,310,845 |  |
| 29 | Back to the Future | 1985 | 8.5 | 1,487,767 |  |
| 30 | Star Wars: Episode IV - A New Hope | 1977 | 8.6 | 1,598,174 | Star Wars |
| 31 | Spirited Away | 2001 | 8.6 | 993,804 | Sen to Chihiro no kamikakushi |
| 32 | Gladiator | 2000 | 8.5 | 1,894,993 |  |
| 33 | The Pianist | 2002 | 8.5 | 1,032,023 |  |
| 34 | Kill Bill: The Whole Bloody Affair | 2004 | 8.7 | 69,822 |  |
| 35 | Parasite | 2019 | 8.5 | 1,209,228 | Gisaengchung |
| 36 | Grave of the Fireflies | 1988 | 8.5 | 401,443 | Hotaru no haka |
| 37 | Harakiri | 1962 | 8.6 | 95,640 | Seppuku |
| 38 | The Lion King | 1994 | 8.5 | 1,285,737 |  |
| 39 | Psycho | 1960 | 8.5 | 800,140 |  |
| 40 | The Departed | 2006 | 8.5 | 1,590,546 |  |
| 41 | Whiplash | 2014 | 8.5 | 1,193,017 |  |
| 42 | The Prestige | 2006 | 8.5 | 1,641,543 |  |
| 43 | American History X | 1998 | 8.5 | 1,293,256 |  |
| 44 | Spider-Man: Across the Spider-Verse | 2023 | 8.5 | 562,731 |  |
| 45 | Cinema Paradiso | 1988 | 8.5 | 322,933 | Nuovo Cinema Paradiso |
| 46 | Léon: The Professional | 1994 | 8.5 | 1,373,546 | Léon |
| 47 | Casablanca | 1942 | 8.5 | 664,355 |  |
| 48 | The Intouchables | 2011 | 8.5 | 1,049,073 | Intouchables |
| 49 | The Usual Suspects | 1995 | 8.5 | 1,262,593 |  |
| 50 | Django Unchained | 2012 | 8.5 | 1,926,829 |  |
| 51 | Alien | 1979 | 8.4 | 1,083,585 |  |
| 52 | Rear Window | 1954 | 8.4 | 576,967 |  |
| 53 | Modern Times | 1936 | 8.5 | 289,211 |  |
| 54 | Once Upon a Time in the West | 1968 | 8.5 | 389,477 | C'era una volta il West |
| 55 | WALL·E | 2008 | 8.4 | 1,350,036 |  |
| 56 | City Lights | 1931 | 8.5 | 219,248 |  |
| 57 | Apocalypse Now | 1979 | 8.4 | 782,228 |  |
| 58 | Avengers: Infinity War | 2018 | 8.4 | 1,424,594 |  |
| 59 | Memento | 2000 | 8.4 | 1,467,276 |  |
| 60 | Dune: Part Two | 2024 | 8.4 | 806,579 |  |
| 61 | Raiders of the Lost Ark | 1981 | 8.4 | 1,125,878 |  |
| 62 | Spider-Man: Into the Spider-Verse | 2018 | 8.4 | 824,881 |  |
| 63 | The Lives of Others | 2006 | 8.4 | 449,128 | Das Leben der Anderen |
| 64 | Sunset Boulevard | 1950 | 8.4 | 265,152 |  |
| 65 | Witness for the Prosecution | 1957 | 8.4 | 166,065 |  |
| 66 | Paths of Glory | 1957 | 8.4 | 244,149 |  |
| 67 | Inglourious Basterds | 2009 | 8.4 | 1,830,534 |  |
| 68 | The Shining | 1980 | 8.4 | 1,254,245 |  |
| 69 | The Great Dictator | 1940 | 8.4 | 261,449 |  |
| 70 | Aliens | 1986 | 8.4 | 852,766 |  |
| 71 | High and Low | 1963 | 8.4 | 74,543 | Tengoku to jigoku |
| 72 | The Odyssey | 2026 | 8.4 | 568,389 |  |
| 73 | 12th Fail | 2023 | 8.7 | 179,868 |  |
| 74 | Avengers: Endgame | 2019 | 8.4 | 1,508,514 |  |
| 75 | Good Will Hunting | 1997 | 8.4 | 1,253,876 |  |
| 76 | Coco | 2017 | 8.4 | 735,357 |  |
| 77 | Toy Story | 1995 | 8.3 | 1,207,191 |  |
| 78 | The Dark Knight Rises | 2012 | 8.4 | 2,038,771 |  |
| 79 | Amadeus | 1984 | 8.3 | 475,932 |  |
| 80 | Your Name. | 2016 | 8.4 | 410,277 | Kimi no na wa. |
| 81 | 3 Idiots | 2009 | 8.4 | 492,805 |  |
| 82 | Braveheart | 1995 | 8.3 | 1,177,156 |  |
| 83 | Das Boot | 1981 | 8.3 | 291,738 |  |
| 84 | Princess Mononoke | 1997 | 8.3 | 494,561 | Mononoke-hime |
| 85 | Oldboy | 2003 | 8.3 | 738,727 | Oldeuboi |
| 86 | Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb | 1964 | 8.3 | 557,137 |  |
| 87 | Attack on Titan: The Last Attack | 2024 | 8.9 | 40,735 | Shingeki no Kyojin: The Last Attack |
| 88 | American Beauty | 1999 | 8.3 | 1,292,888 |  |
| 89 | Wildwood | 2026 | 8.6 | 29,066 |  |
| 90 | Capernaum | 2018 | 8.4 | 128,138 | Capharnaüm |
| 91 | Singin' in the Rain | 1952 | 8.3 | 287,350 |  |
| 92 | Once Upon a Time in America | 1984 | 8.3 | 414,318 | C'era una volta in America |
| 93 | Joker | 2019 | 8.3 | 1,737,253 |  |
| 94 | Toy Story 3 | 2010 | 8.3 | 996,709 |  |
| 95 | Star Wars: Episode VI - Return of the Jedi | 1983 | 8.3 | 1,229,790 |  |
| 96 | Come and See | 1985 | 8.3 | 128,182 | Idi i smotri |
| 97 | Requiem for a Dream | 2000 | 8.3 | 990,053 |  |
| 98 | Incendies | 2010 | 8.3 | 263,271 |  |
| 99 | Ikiru | 1952 | 8.3 | 104,743 |  |
| 100 | The Hunt | 2012 | 8.3 | 422,832 | Jagten |
| 101 | Eternal Sunshine of the Spotless Mind | 2004 | 8.3 | 1,202,819 |  |
| 102 | The Apartment | 1960 | 8.3 | 224,454 |  |
| 103 | Lawrence of Arabia | 1962 | 8.3 | 348,365 |  |
| 104 | Heat | 1995 | 8.3 | 824,711 |  |
| 105 | Scarface | 1983 | 8.3 | 1,042,635 |  |
| 106 | Up | 2009 | 8.3 | 1,263,621 |  |
| 107 | Reservoir Dogs | 1992 | 8.2 | 1,187,581 |  |
| 108 | 2001: A Space Odyssey | 1968 | 8.3 | 797,317 |  |
| 109 | Double Indemnity | 1944 | 8.3 | 184,197 |  |
| 110 | Like Stars on Earth | 2007 | 8.3 | 237,860 | Taare Zameen Par |
| 111 | North by Northwest | 1959 | 8.2 | 373,418 |  |
| 112 | Full Metal Jacket | 1987 | 8.2 | 864,567 |  |
| 113 | I Swear | 2025 | 8.3 | 74,464 |  |
| 114 | A Separation | 2011 | 8.3 | 281,743 | Jodaeiye Nader az Simin |
| 115 | Die Hard | 1988 | 8.2 | 1,044,893 |  |
| 116 | M | 1931 | 8.3 | 185,281 | M - Eine Stadt sucht einen Mörder |
| 117 | Indiana Jones and the Last Crusade | 1989 | 8.2 | 875,434 |  |
| 118 | To Kill a Mockingbird | 1962 | 8.2 | 354,557 |  |
| 119 | Amélie | 2001 | 8.2 | 850,387 | Le fabuleux destin d'Amélie Poulain |
| 120 | Citizen Kane | 1941 | 8.2 | 498,648 |  |
| 121 | Vertigo | 1958 | 8.2 | 465,093 |  |
| 122 | The Sting | 1973 | 8.2 | 308,244 |  |
| 123 | The Truman Show | 1998 | 8.2 | 1,419,349 |  |
| 124 | The Wolf of Wall Street | 2013 | 8.2 | 1,838,995 |  |
| 125 | A Clockwork Orange | 1971 | 8.2 | 949,869 |  |
| 126 | 1917 | 2019 | 8.2 | 792,492 |  |
| 127 | Metropolis | 1927 | 8.2 | 204,128 |  |
| 128 | Snatch | 2000 | 8.2 | 990,737 |  |
| 129 | Shutter Island | 2010 | 8.2 | 1,698,035 |  |
| 130 | Downfall | 2004 | 8.2 | 405,804 | Der Untergang |
| 131 | L.A. Confidential | 1997 | 8.2 | 666,896 |  |
| 132 | Green Book | 2018 | 8.2 | 711,940 |  |
| 133 | Dangal | 2016 | 8.3 | 250,330 |  |
| 134 | Bicycle Thieves | 1948 | 8.2 | 194,282 | Ladri di biciclette |
| 135 | Judgment at Nuremberg | 1961 | 8.3 | 99,113 |  |
| 136 | Jurassic Park | 1993 | 8.2 | 1,206,643 |  |
| 137 | Batman Begins | 2005 | 8.2 | 1,754,543 |  |
| 138 | Woman in the Dunes | 1964 | 8.4 | 27,155 | Suna no onna |
| 139 | Oppenheimer | 2023 | 8.2 | 1,112,631 |  |
| 140 | For a Few Dollars More | 1965 | 8.2 | 305,607 | Per qualche dollaro in più |
| 141 | There Will Be Blood | 2007 | 8.2 | 724,082 |  |
| 142 | Hamilton | 2020 | 8.3 | 144,227 |  |
| 143 | Some Like It Hot | 1959 | 8.2 | 308,855 |  |
| 144 | Taxi Driver | 1976 | 8.2 | 1,048,851 |  |
| 145 | The Father | 2020 | 8.2 | 252,150 |  |
| 146 | The Sixth Sense | 1999 | 8.2 | 1,177,966 |  |
| 147 | All About Eve | 1950 | 8.2 | 151,237 |  |
| 148 | The Kid | 1921 | 8.2 | 147,844 |  |
| 149 | Ran | 1985 | 8.2 | 156,047 |  |
| 150 | The Thing | 1982 | 8.2 | 542,842 |  |
| 151 | Casino | 1995 | 8.2 | 631,894 |  |
| 152 | No Country for Old Men | 2007 | 8.2 | 1,222,723 |  |
| 153 | Prisoners | 2013 | 8.2 | 969,121 |  |
| 154 | Top Gun: Maverick | 2022 | 8.2 | 913,512 |  |
| 155 | Kill Bill: Vol. 1 | 2003 | 8.2 | 1,332,812 |  |
| 156 | Pan's Labyrinth | 2006 | 8.2 | 757,333 | El laberinto del fauno |
| 157 | Unforgiven | 1992 | 8.2 | 475,094 |  |
| 158 | A Beautiful Mind | 2001 | 8.2 | 1,068,723 |  |
| 159 | Howl's Moving Castle | 2004 | 8.2 | 525,862 | Hauru no ugoku shiro |
| 160 | The Treasure of the Sierra Madre | 1948 | 8.2 | 143,374 |  |
| 161 | Finding Nemo | 2003 | 8.2 | 1,231,802 |  |
| 162 | Klaus | 2019 | 8.2 | 245,082 |  |
| 163 | Project Hail Mary | 2026 | 8.2 | 602,941 |  |
| 164 | Yojimbo | 1961 | 8.2 | 145,502 | Yôjinbô |
| 165 | The Elephant Man | 1980 | 8.2 | 286,391 |  |
| 166 | Demon Slayer: Kimetsu No Yaiba Infinity Castle | 2025 | 8.3 | 90,467 | Gekijô-ban Kimetsu no Yaiba Mugen Jô-hen |
| 167 | The Great Escape | 1963 | 8.2 | 281,609 |  |
| 168 | Monty Python and the Holy Grail | 1975 | 8.1 | 610,301 |  |
| 169 | Dial M for Murder | 1954 | 8.1 | 208,266 |  |
| 170 | The Secret in Their Eyes | 2009 | 8.2 | 246,959 | El secreto de sus ojos |
| 171 | Gone with the Wind | 1939 | 8.2 | 360,387 |  |
| 172 | Lock, Stock and Two Smoking Barrels | 1998 | 8.1 | 657,046 |  |
| 173 | Catch Me If You Can | 2002 | 8.1 | 1,274,584 |  |
| 174 | Chinatown | 1974 | 8.1 | 382,222 |  |
| 175 | V for Vendetta | 2005 | 8.1 | 1,262,055 |  |
| 176 | Dead Poets Society | 1989 | 8.1 | 676,438 |  |
| 177 | Inside Out | 2015 | 8.1 | 939,123 |  |
| 178 | Harry Potter and the Deathly Hallows: Part 2 | 2011 | 8.1 | 1,069,886 |  |
| 179 | The Best of Youth | 2003 | 8.4 | 29,092 | La meglio gioventù |
| 180 | Trainspotting | 1996 | 8.1 | 778,133 |  |
| 181 | Three Billboards Outside Ebbing, Missouri | 2017 | 8.1 | 620,446 |  |
| 182 | The Bridge on the River Kwai | 1957 | 8.1 | 253,044 |  |
| 183 | Rashomon | 1950 | 8.1 | 199,763 | Rashômon |
| 184 | Barry Lyndon | 1975 | 8.1 | 210,307 |  |
| 185 | Ben-Hur | 1959 | 8.1 | 274,739 |  |
| 186 | The Wild Robot | 2024 | 8.1 | 242,697 |  |
| 187 | Hacksaw Ridge | 2016 | 8.1 | 703,200 |  |
| 188 | Warrior | 2011 | 8.1 | 535,847 |  |
| 189 | Ratatouille | 2007 | 8.1 | 973,913 |  |
| 190 | Mad Max: Fury Road | 2015 | 8.1 | 1,227,639 |  |
| 191 | Million Dollar Baby | 2004 | 8.1 | 777,194 |  |
| 192 | Children of Heaven | 1997 | 8.2 | 91,924 | Bacheha-ye aseman |
| 193 | Fargo | 1996 | 8.1 | 802,836 |  |
| 194 | My Neighbor Totoro | 1988 | 8.1 | 443,414 | Tonari no Totoro |
| 195 | Gran Torino | 2008 | 8.1 | 874,057 |  |
| 196 | How to Train Your Dragon | 2010 | 8.1 | 914,401 |  |
| 197 | 12 Years a Slave | 2013 | 8.1 | 798,302 |  |
| 198 | Raging Bull | 1980 | 8.1 | 416,479 |  |
| 199 | Memories of Murder | 2003 | 8.1 | 278,930 | Salinui chueok |
| 200 | The Grand Budapest Hotel | 2014 | 8.1 | 992,409 |  |
| 201 | Monsters, Inc. | 2001 | 8.1 | 1,098,197 |  |
| 202 | Before Sunrise | 1995 | 8.1 | 387,004 |  |
| 203 | Blade Runner | 1982 | 8.1 | 897,202 |  |
| 204 | Gone Girl | 2014 | 8.1 | 1,195,948 |  |
| 205 | Ford v Ferrari | 2019 | 8.1 | 592,566 |  |
| 206 | Jaws | 1975 | 8.1 | 754,507 |  |
| 207 | Chainsaw Man - The Movie: Reze Arc | 2025 | 8.3 | 73,209 | Gekijô-ban Chensô Man Reze-hen |
| 208 | In the Name of the Father | 1993 | 8.1 | 205,773 |  |
| 209 | Spider-Man: No Way Home | 2021 | 8.1 | 1,088,697 |  |
| 210 | Wild Tales | 2014 | 8.1 | 243,129 | Relatos salvajes |
| 211 | A Silent Voice: The Movie | 2016 | 8.2 | 153,367 | Koe no katachi |
| 212 | The Gold Rush | 1925 | 8.1 | 129,734 |  |
| 213 | Mary and Max | 2009 | 8.1 | 204,297 | Mary and Max. |
| 214 | Sherlock Jr. | 1924 | 8.1 | 67,603 |  |
| 215 | Pirates of the Caribbean: The Curse of the Black Pearl | 2003 | 8.1 | 1,353,611 |  |
| 216 | Rocky | 1976 | 8.1 | 707,880 |  |
| 217 | Logan | 2017 | 8.1 | 947,336 |  |
| 218 | The Deer Hunter | 1978 | 8.1 | 391,724 |  |
| 219 | The Wages of Fear | 1953 | 8.1 | 74,827 | Le salaire de la peur |
| 220 | The General | 1926 | 8.1 | 106,765 |  |
| 221 | Mr. Smith Goes to Washington | 1939 | 8.1 | 131,035 |  |
| 222 | Maharaja | 2024 | 8.3 | 87,422 |  |
| 223 | Tokyo Story | 1953 | 8.1 | 79,389 | Tôkyô monogatari |
| 224 | Jai Bhim | 2021 | 8.6 | 237,478 |  |
| 225 | The Sound of Music | 1965 | 8.1 | 297,182 |  |
| 226 | La haine | 1995 | 8.1 | 234,081 |  |
| 227 | Spotlight | 2015 | 8.1 | 543,571 |  |
| 228 | The Terminator | 1984 | 8.1 | 1,024,942 |  |
| 229 | The Best Years of Our Lives | 1946 | 8.1 | 77,613 |  |
| 230 | Wild Strawberries | 1957 | 8.1 | 126,454 | Smultronstället |
| 231 | On the Waterfront | 1954 | 8.1 | 182,707 |  |
| 232 | The Third Man | 1949 | 8.1 | 198,314 |  |
| 233 | The Incredibles | 2004 | 8 | 923,270 |  |
| 234 | The Big Lebowski | 1998 | 8.1 | 928,216 |  |
| 235 | Hachi: A Dog's Tale | 2009 | 8.1 | 350,694 |  |
| 236 | Before Sunset | 2004 | 8.1 | 321,587 |  |
| 237 | The Iron Giant | 1999 | 8.1 | 267,754 |  |
| 238 | The Exorcist | 1973 | 8.1 | 509,981 |  |
| 239 | Room | 2015 | 8.1 | 486,957 |  |
| 240 | Hotel Rwanda | 2004 | 8.1 | 396,198 |  |
| 241 | Platoon | 1986 | 8 | 479,614 |  |
| 242 | The Seventh Seal | 1957 | 8.1 | 219,189 | Det sjunde inseglet |
| 243 | Rush | 2013 | 8.1 | 570,080 |  |
| 244 | The Battle of Algiers | 1966 | 8.1 | 77,635 | La battaglia di Algeri |
| 245 | Stand by Me | 1986 | 8.1 | 498,426 |  |
| 246 | The Wizard of Oz | 1939 | 8.1 | 475,051 |  |
| 247 | My Father and My Son | 2005 | 8.2 | 102,864 | Babam ve Oglum |
| 248 | Drishyam | 2015 | 8.2 | 112,697 |  |
| 249 | The Passion of Joan of Arc | 1928 | 8.1 | 69,793 | La passion de Jeanne d'Arc |
| 250 | Gangs of Wasseypur | 2012 | 8.2 | 116,403 |  |

## Adversarial check

The check is the ItemList against `chartTitles`, and the first 25 rendered rows against the display titles.

The two structured lists agree on order, displayed rating, and exact count for all 250. They do not agree on the title string for 53 films, and that disagreement is the original-title field against the display-title field, not two ranks. The rendered titles through *The Green Mile* follow the display title, including *Seven* at 20 and *The Good, the Bad and the Ugly* at 11.

The footer says the list is ranked by a formula, and the sort labels put "Ranking" and "IMDb rating" in separate places. The 29 inversions are what that split predicts. They are not a second chart. [[imdb-ratings-faq]] says the rank formula is not the weighting used for the displayed rating, and it leaves C unprinted. This capture does not supply C, so the inversions are not turned into a worked example of the equation.

## DROP

A chart date printed by IMDb. The capture time is the archive timestamp above. It is not a line on the page.

The rounded vote strings in the rendered rows, such as "3.3M" and "907K", as exact counts. The exact counts are the integers in the table.

A weighted rating for any title. C is not on this page.

The live request of 11 November 2026. https://www.imdb.com/chart/top/ and https://m.imdb.com/chart/top/ returned no list that day, as recorded on [[imdb-ratings-faq]]. That drop stands for that request. It is superseded for the capture opened here.

The Top 250 TV chart. This page is the movie chart. Its navigation names "Top 250 TV shows" and does not print that chart.

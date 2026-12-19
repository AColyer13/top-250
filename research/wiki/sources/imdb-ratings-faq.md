# IMDb Ratings FAQ

Status: KEEP for the method this page states. DROP for the live Top 250 order, which this page does not print and which the chart URL did not return.

Opened at the publisher URL on 2026-11-11. An empty `raw/` directory is not a gate.

- Publisher: IMDb Help
- URL: https://help.imdb.com/article/imdb/ratings/imdb-top-250/G67Y87TFYYP6TWAV
- Page heading: Ratings FAQ
- Page date: Updated 9-February-2026
- Retrieved: 2026-11-11

This is IMDb's own scoring note. It distinguishes the rating shown on a title page from the formula used to rank the Top 250.

## KEEP — title-page rating

Under "How do you calculate the IMDb rating displayed on a title page?", the page says registered users' ratings are aggregated into one rating, and that IMDb does not use the arithmetic mean for the rating displayed on a title page, although the mean is displayed on the ratings breakdown. The displayed rating is a weighted average.

Under "What does weighted average mean?", the page says not all ratings have the same impact on the final rating. When unusual rating activity is detected, a different weighting calculation may be applied. It then says: "To ensure our rating mechanism remains effective, we don't disclose the exact method used to generate the rating."

Under "Why are certain titles missing an IMDb user rating?", the minimum number of ratings before a rating is displayed "is currently five."

Under "How often are IMDb's ratings updated?", the weighted average "is updated numerous times per day."

## KEEP — who counts, and the Top 250 formula

Under "According to the rating, a title should be included in the Top 250 Movies/Top 250 TV Shows. Why isn't it included?":

- Only ratings from regular IMDb users are considered for the Top 250 Movies and Top 250 TV Shows.
- A title must have received a minimum number of ratings, "currently 25,000."
- The Top 250 Movies chart "only includes theatrical feature films. Shorts, TV movies, miniseries and documentaries are not included."
- IMDb does not disclose the criteria for counting a user as a regular user.

Under "How do you calculate the rank of movies and TV shows on the Top 250 Movies and Top 250 TV Show charts?", the page prints this formula and calls it a true "Bayesian estimate":

> weighted rating (WR) = (v ÷ (v+m)) x R + (m ÷ (v+m)) x C

> R = average for the title (mean) = (rating)

> v = number of ratings for the title = (ratings)

> m = minimum ratings required to be listed in the Top Rated 250 chart (currently 25,000)

> C= the mean rating across the whole report

The same section says the Top 250 Movies chart includes feature films only, and that the Top 250 TV Shows chart includes TV series, not TV episodes or movies. The page does not print a numeric value for C.

## DROP — live chart order

https://www.imdb.com/chart/top/ timed out on retrieval. A second request returned HTTP 202 and an empty body. https://m.imdb.com/chart/top/ also returned HTTP 202 and an empty body. No current rank, vote count, or title order from the movie chart is kept. The FAQ does not print the 250 titles.

https://www.imdb.com/chart/toptv/ returned HTTP 202 and an empty body on the same day. No current TV rank is kept. The FAQ's rule for that chart is the one in the formula section above: TV series, not episodes or movies.

The movie-chart sentence is superseded for one later capture. [[imdb-top-250-movies-2026-11-15]] is the chart page as archived at 15 November 2026, 08:03:14 UTC. It prints 250 movies. The TV chart is still unopened. The FAQ's "currently 25,000" is a count of ratings. The chart page's floor is "at least 25000 users". Both numerals are kept. The pages do not say the nouns are one tally.

That TV-chart sentence is superseded for one later capture. [[imdb-top-250-tv-2026-11-10]] is the chart page as archived at 10 November 2026, 01:10:41 UTC. It prints 250 titles. Its footer says at least 10000 users. A re-read of this FAQ on 22 November 2026, same URL, still says Updated 9-February-2026 and still says currently 25,000. The inclusion answer also says: "For details on how these charts are determined, please navigate to the chart and scroll to the bottom." The chart's "Learn more" link returns this article. The 25,000 figure and the TV page's 10000 figure stay CONTESTED. The movie page's 25000 is a third printing.

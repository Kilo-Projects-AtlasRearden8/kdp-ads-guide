# Reading Amazon Ads Reports for KDP Authors

Amazon Ads provides reports that show how your campaigns are performing. The interface can feel overwhelming at first. This guide explains the reports that matter most for a beginner KDP author, what each number means, and how to make decisions from them without needing a marketing degree.

## Where to find reports

Sign in to advertising.amazon.com and go to Campaign Manager. From the top menu, choose Reports or Measurement, then choose the report you want. You can set a date range and download the report as a CSV file, which opens in Excel, Google Sheets, or any spreadsheet program.

The reports most useful to beginners are:

1. Campaign performance report
2. Ad group performance report
3. Search term report
4. Advertised product report

## Campaign performance report

This report shows one row per campaign with high-level numbers:

- **Impressions:** How many times your ad was shown.
- **Clicks:** How many times shoppers clicked your ad.
- **CTR (Click-Through Rate):** Clicks divided by impressions, as a percentage. If 1,000 impressions produced 10 clicks, your CTR is 1%. A low CTR (under 0.3%) often means your ad is not relevant to the searches it is matching, or your book cover and title are not compelling in the ad slot.
- **Spend:** How much you were charged.
- **Sales:** How much in book sales shoppers made after clicking your ad (attributed sales).
- **ACOS (Advertising Cost of Sales):** Spend divided by attributed sales, as a percentage. If you spent $50 and generated $200 in sales, your ACOS is 25%. Lower ACOS means you are spending less to earn each sale dollar.
- **Orders:** How many books were ordered after clicks.
- **CPC (Cost Per Click):** Spend divided by clicks. If you spent $20 for 40 clicks, your CPC is $0.50.

### How to read campaign performance

Do not judge a campaign after one day. Amazon Ads data is delayed by up to 48 hours, and early data is noisy. Wait at least seven days, preferably fourteen, before making changes based on campaign performance.

Questions to ask when you open this report:

- Is the campaign spending close to its daily budget? If it is spending far less, your bids may be too low or your keywords too narrow.
- Is ACOS reasonable? There is no universal "good" ACOS. Many beginner authors aim for ACOS under 100% while learning, meaning ad spend is less than the revenue those ads generated. Break-even ACOS depends on your royalty per sale.
- Are there sales at all? If there are impressions and clicks but zero sales after several weeks, the problem is usually your book's detail page (cover, blurb, reviews, price), not the ads themselves.

## Ad group performance report

This report breaks performance down by ad group within each campaign. It is useful when one campaign has multiple ad groups (for example, one ad group for exact-match title keywords and another for broad-match topic keywords).

Use this report to answer: which ad group is pulling its weight? If the broad-match ad group spends 80% of your budget but generates 0% of your sales, pause or lower bids in that group and shift budget to the group that sells.

## Search term report

The Search Term Report shows the actual phrases shoppers typed into Amazon when they saw and clicked your ad. This is the most valuable report for a beginner because it reveals real customer behavior.

Columns include:
- **Search term:** The exact phrase the shopper searched.
- **Impressions, clicks, spend, sales, orders, ACOS:** Same metrics as above, but for this search term only.
- **Match type:** Which of your keywords matched this search (broad, phrase, exact, or close variation).

### How to use the search term report

Download this report weekly. Sort by spend, then look at each high-spend term:

1. **Term generated sales.** Add it as a keyword in a manual campaign, using exact or phrase match. Consider raising its bid slightly.
2. **Term got clicks but no sales after 10–20 clicks.** Add it as a negative keyword so you stop paying for it.
3. **Term got almost no impressions.** It may be too specific or your bid too low. You can ignore it or try a broader related keyword.

Example: You advertise an AI book. The search term report shows `best ai book for beginners` generated two sales at $0.40 per click. You add that as an exact-match keyword. The same report shows `free ai course online` got 15 clicks and zero sales. You add `free` and `course` as negative keywords.

## Advertised product report

This report shows performance by the individual book you are advertising. It matters most if you advertise multiple books in one campaign or ad group. It tells you which book is selling and which is not, so you can shift budget toward the stronger performer.

If you advertise only one book, this report will have one row and is less critical.

## Key metrics cheat sheet

| Metric | What it means | Beginner rule of thumb |
|--------|---------------|------------------------|
| Impressions | Times your ad was shown | Low impressions = bids too low or keywords too narrow |
| Clicks | Times shoppers clicked | More clicks than sales = check your book page or negative keywords |
| CTR | Clicks ÷ impressions | Under 0.3% may mean weak relevance or unappealing ad |
| Spend | Amount charged | Compare against your daily budget and monthly cap |
| Sales | Revenue from attributed sales | The number that ultimately matters |
| Orders | Books ordered after clicks | One order can lead to more sales through Kindle Unlimited pages read |
| ACOS | Spend ÷ sales × 100 | Lower is better; break-even depends on your royalty |
| CPC | Spend ÷ clicks | Lower is better, but do not bid so low you get no impressions |

## Making decisions from reports

Use this simple weekly routine:

1. Open Campaign Manager and set the date range to the last 14 days.
2. Download the Campaign performance report and the Search term report.
3. Note total spend, total sales, and ACOS.
4. Identify the search terms that sold books. Add them to your manual campaign.
5. Identify the search terms that clicked but did not sell. Add them as negative keywords.
6. Note any campaign spending far above or below its daily budget. Adjust bids or budgets accordingly.
7. Record the numbers in your campaign planner (printable planner in the static site) so you can see trends over time.

## What the reports cannot tell you

Amazon Ads reports show attributed sales: sales that happened after a shopper clicked your ad. They do not show:

- Organic sales (people who found your book without clicking an ad).
- Kindle Unlimited pages read from readers who discovered your book through ads.
- Long-term sales from readers who bought your book today and buy your next book later.

Ads can still be worthwhile even if ACOS looks high, because a new reader may buy your other books later. Keep that in mind before you pause a campaign based on one week of numbers.

## Common report mistakes

- **Checking daily.** Data is delayed and noisy. Review weekly.
- **Pausing after three days with no sales.** Give a campaign two to four weeks before judging it.
- **Chasing a low ACOS at all costs.** Very low bids can mean zero impressions and zero sales. Some spend is necessary to learn.
- **Ignoring the search term report.** This is where the actionable insights live. Download it weekly.

Your next step is to put this into practice: set a budget, choose keywords, launch one campaign, and review it after two weeks.

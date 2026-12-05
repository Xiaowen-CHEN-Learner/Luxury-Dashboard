# Avenue Ledger | New York Luxury Dashboard

[Open the live dashboard](https://xiaowen-chen-learner.github.io/Luxury-Dashboard/)

Start with a Manhattan boutique and follow the brand back to the company that reports its sales. In the December 4, 2026 edition, I cover 21 selected boutiques across 11 houses and six listed parent groups. Four houses started in New York: Tiffany & Co., Ralph Lauren, Coach, and Kate Spade New York.

| View | What you can do |
| --- | --- |
| [Overview](https://xiaowen-chen-learner.github.io/Luxury-Dashboard/#overview) | Switch between asking rent and availability by corridor, rank groups by quarterly sales growth, and read local retail news. |
| [Brand directory](https://xiaowen-chen-learner.github.io/Luxury-Dashboard/#houses) | Filter houses by origin, category, and owner. Follow a house into its products, stores, or financials. |
| [NYC stores](https://xiaowen-chen-learner.github.io/Luxury-Dashboard/#stores) | Look up boutiques along Fifth Avenue, Madison Avenue, in SoHo, and in the Meatpacking District. Open official listings and map directions. |
| [Product comparison](https://xiaowen-chen-learner.github.io/Luxury-Dashboard/#products) | Compare signature products within a family. Quoted U.S. prices apply to specific variants. |
| [Financials](https://xiaowen-chen-learner.github.io/Luxury-Dashboard/#financials) | Explore three years of group revenue, September 2026 quarter results, issuer filings, and a reporting question for each company. |
| [Sources and method](https://xiaowen-chen-learner.github.io/Luxury-Dashboard/#sources) | Inspect company filings, official product and boutique pages, and Cushman & Wakefield’s Manhattan data. |

## Data and updates

The store counts cover only the boutiques listed here. The revenue figures cover each parent group’s worldwide sales at reported exchange rates. Each annual series retains its reporting currency, fiscal year-end, and any relevant changes in scope. Rent is gross asking rent in dollars per square foot per year.

Update the corresponding records in `brands.js`, `groups.js`, or `market.js` and retain links to the original releases. Dates are displayed in the masthead and research notes. Changes pushed to `main` publish from the repository root with GitHub Pages.

Run `node tools/check.cjs` to validate the data and cross-references. Open `index.html` locally or run `python -m http.server 8000` from the project directory. The dashboard requires no build step, API keys, or third-party scripts.

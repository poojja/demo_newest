# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example.spec.ts >> Partial Search
- Location: tests\example.spec.ts:61:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: undefined
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link [ref=e5] [cursor=pointer]:
        - /url: ""
        - img "DataTables logo" [ref=e6]
      - generic [ref=e8]:
        - generic: 
        - textbox "" [ref=e9]:
          - /placeholder: Search...
      - generic [ref=e10]:
        - generic [ref=e11]:
          - link "Login" [ref=e12] [cursor=pointer]:
            - /url: account/login?next=%2F
          - text: "|"
          - link "Register" [ref=e13] [cursor=pointer]:
            - /url: account/register?next=%2F
        - generic [ref=e16] [cursor=pointer]
      - navigation [ref=e18]:
        - list [ref=e19]:
          - listitem [ref=e20]:
            - link "Plus" [ref=e21] [cursor=pointer]:
              - /url: plus/
          - listitem [ref=e22]:
            - link "Manual" [ref=e23] [cursor=pointer]:
              - /url: manual/
          - listitem [ref=e24]:
            - link "Examples" [ref=e25] [cursor=pointer]:
              - /url: examples/
          - listitem [ref=e26]:
            - link "Reference" [ref=e27] [cursor=pointer]:
              - /url: ref/
          - listitem [ref=e28]:
            - link "Download" [ref=e29] [cursor=pointer]:
              - /url: download/
        - list [ref=e30]:
          - listitem [ref=e31]:
            - link "Blog" [ref=e32] [cursor=pointer]:
              - /url: blog/
          - listitem [ref=e33]:
            - link "Community" [ref=e34] [cursor=pointer]:
              - /url: forums/
          - listitem [ref=e35]:
            - link "Support" [ref=e36] [cursor=pointer]:
              - /url: support/
  - main [ref=e39]:
    - generic [ref=e40]:
      - heading [level=1] [ref=e41]:
        - text: DataTables -
        - emphasis [ref=e42]: The
        - text: Javascript Table Solution
      - heading "A dependency free, open source first, software suite for creating advanced data grids for your HTML tables. AI tooling. medical records. HTML tables. network monitors. IT systems. logging systems. inventory lists. monitoring data. Cloud data. HR team. data collections. internal data. CRM. finance data. support system." [level=2] [ref=e43]:
        - text: A dependency free, open source first, software suite for creating advanced data grids for your
        - generic [ref=e44]: HTML tables.
        - generic [ref=e47]:
          - generic [ref=e48]: AI tooling.
          - generic [ref=e49]: medical records.
          - generic [ref=e50]: HTML tables.
          - generic [ref=e51]: network monitors.
          - generic [ref=e52]: IT systems.
          - generic [ref=e53]: logging systems.
          - generic [ref=e54]: inventory lists.
          - generic [ref=e55]: monitoring data.
          - generic [ref=e56]: Cloud data.
          - generic [ref=e57]: HR team.
          - generic [ref=e58]: data collections.
          - generic [ref=e59]: internal data.
          - generic [ref=e60]: CRM.
          - generic [ref=e61]: finance data.
          - generic [ref=e62]: support system.
      - generic [ref=e63]:
        - heading "Install and run DataTables in just 60 seconds" [level=3] [ref=e64]
        - generic [ref=e65]:
          - link "CDN / Download" [ref=e66] [cursor=pointer]:
            - /url: manual/core/quick-start/cdn
          - link [ref=e68] [cursor=pointer]:
            - /url: manual/core/quick-start/modules
            - img "ES Modules icon" [ref=e69]
            - text: ES Modules / Bundlers
          - link [ref=e70] [cursor=pointer]:
            - /url: manual/components/react/quick-start
            - img "React logo" [ref=e71]
            - text: React
          - link [ref=e72] [cursor=pointer]:
            - /url: manual/components/vue/quick-start
            - img "Vue logo" [ref=e73]
            - text: Vue
      - generic [ref=e74]:
        - generic [ref=e75]:
          - generic [ref=e76]: Easily create new records
          - generic [ref=e77]: User controllable multi-column sorting
          - generic [ref=e78]: Locale based date rendering
        - generic [ref=e80]:
          - generic [ref=e81]:
            - generic [ref=e83]:
              - button "New" [ref=e84] [cursor=pointer]
              - button "Edit" [disabled] [ref=e85]
              - button "Delete" [disabled] [ref=e86]
              - button "Export▼" [ref=e87] [cursor=pointer]
              - button "View▼" [ref=e88] [cursor=pointer]
            - generic [ref=e90]:
              - text: "Search:"
              - searchbox "Search:" [active] [ref=e91]: Account
          - table [ref=e94]:
            - rowgroup [ref=e104]:
              - row [ref=e105]:
                - columnheader "Select all rows" [ref=e106]:
                  - checkbox "Select all rows" [ref=e108]
                - columnheader [ref=e109]
                - columnheader "Name Toggle ordering More..." [ref=e110] [cursor=pointer]:
                  - generic [ref=e111]:
                    - generic [ref=e112]: Name
                    - generic [ref=e113]:
                      - button "Toggle ordering" [ref=e114]
                      - button "More..." [ref=e118]
                - columnheader "Position Toggle ordering More..." [ref=e121] [cursor=pointer]:
                  - generic [ref=e122]:
                    - generic [ref=e123]: Position
                    - generic [ref=e124]:
                      - button "Toggle ordering" [ref=e125]
                      - button "More..." [ref=e130]
                - columnheader "Office Toggle ordering More..." [ref=e133] [cursor=pointer]:
                  - generic [ref=e134]:
                    - generic [ref=e135]: Office
                    - generic [ref=e136]:
                      - button "Toggle ordering" [ref=e137]
                      - button "More..." [ref=e142]
                - columnheader "Extn. Toggle ordering More..." [ref=e145] [cursor=pointer]:
                  - generic [ref=e146]:
                    - generic [ref=e147]: Extn.
                    - generic [ref=e148]:
                      - button "Toggle ordering" [ref=e149]
                      - button "More..." [ref=e154]
                - columnheader "Start date Toggle ordering More..." [ref=e157] [cursor=pointer]:
                  - generic [ref=e158]:
                    - generic [ref=e159]: Start date
                    - generic [ref=e160]:
                      - button "Toggle ordering" [ref=e161]
                      - button "More..." [ref=e166]
                - columnheader "Salary Toggle ordering More..." [ref=e169] [cursor=pointer]:
                  - generic [ref=e170]:
                    - generic [ref=e171]: Salary
                    - generic [ref=e172]:
                      - button "Toggle ordering" [ref=e173]
                      - button "More..." [ref=e178]
            - rowgroup [ref=e181]:
              - row [ref=e182]:
                - cell [ref=e183]:
                  - checkbox "Select row" [ref=e184]
                - cell [ref=e185]
                - cell "Airi Satou" [ref=e187]
                - cell "Accountant" [ref=e188]
                - cell "Tokyo" [ref=e189]
                - cell [ref=e191]:
                  - link "5407" [ref=e192] [cursor=pointer]:
                    - /url: tel:5407
                - cell "11/28/2008" [ref=e193]
                - cell "$162,700" [ref=e194]
              - row [ref=e195]:
                - cell [ref=e196]:
                  - checkbox "Select row" [ref=e197]
                - cell [ref=e198]
                - cell "Garrett Winters" [ref=e200]
                - cell "Accountant" [ref=e201]
                - cell "Tokyo" [ref=e202]
                - cell [ref=e204]:
                  - link "8422" [ref=e205] [cursor=pointer]:
                    - /url: tel:8422
                - cell "7/25/2011" [ref=e206]
                - cell "$170,750" [ref=e207]
            - rowgroup [ref=e208]:
              - row [ref=e209]:
                - columnheader [ref=e210]
                - columnheader [ref=e211]
                - columnheader "Name" [ref=e212]
                - columnheader "Position" [ref=e215]
                - columnheader "Office" [ref=e218]
                - columnheader "Extn." [ref=e221]
                - columnheader "Start date" [ref=e224]
                - columnheader "Salary" [ref=e227]
          - generic [ref=e230]:
            - status [ref=e232]: Showing 1 to 2 of 2 staff members (filtered from 57 total staff members)
            - navigation "pagination" [ref=e235]:
              - link "First" [disabled] [ref=e236]: «
              - link "Previous" [disabled] [ref=e237]: ‹
              - link "1" [ref=e238] [cursor=pointer]
              - link "Next" [disabled] [ref=e239]: ›
              - link "Last" [disabled] [ref=e240]: »
        - generic [ref=e241]:
          - generic [ref=e242]: Complete control of element placement
          - generic [ref=e243]: Load data from Ajax, HTML or locally
          - generic [ref=e244]: Responsive paging control
      - heading "Modern Data Grids - Battle-Tested Reliability" [level=2] [ref=e245]
      - paragraph [ref=e246]: Built for developers, proven at scale, and used by millions daily.
      - heading "Get started" [level=2] [ref=e247]
      - generic [ref=e248]:
        - generic [ref=e249]:
          - heading "Install DataTables" [level=3] [ref=e250]
          - paragraph [ref=e251]:
            - text: For
            - emphasis [ref=e252]: NPM
            - text: ":"
          - code [ref=e254]: npm install datatables.net-dt
          - paragraph [ref=e255]: "Or, browser include:"
          - code [ref=e257]:
            - generic [ref=e258]: <link href="https://cdn.datatables.net/v/dt/dt-3.1.8/datatables.min.css" rel="stylesheet">
            - generic [ref=e259]: <script src="https://cdn.datatables.net/v/dt/dt-3.1.8/datatables.min.js" >
            - generic [ref=e260]: </script>
        - generic [ref=e261]:
          - heading "Initialise" [level=3] [ref=e262]
          - paragraph [ref=e263]:
            - text: Import (if using
            - emphasis [ref=e264]: NPM
            - text: "/ ESM):"
          - code [ref=e266]: import DataTable from 'datatables.net-dt';
          - paragraph [ref=e267]: "And run on your table:"
          - code [ref=e269]: "const table = new DataTable('#myTable', { // Configuration options });"
        - generic [ref=e270]:
          - heading "Learn" [level=3] [ref=e271]
          - paragraph [ref=e272]: "This is just the start! There is a lot to explore in DataTables including how to integrate its styling with your site, make use of its API, extensions, editable and responsive tables, plus much more! Continue your journey with DataTables:"
          - paragraph [ref=e273]:
            - link "Manual" [ref=e274] [cursor=pointer]:
              - /url: manual
            - link "Examples" [ref=e275] [cursor=pointer]:
              - /url: examples
            - link "Download" [ref=e276] [cursor=pointer]:
              - /url: download
      - paragraph [ref=e277]:
        - text: DataTables is built upon the foundation of progressive enhancement, easily adding advanced interactive features to your HTML tables. Completely configurable, and with
        - link "comprehensive documentation" [ref=e278] [cursor=pointer]:
          - /url: manual
        - text: ", DataTables has the following features (among many more):"
      - generic [ref=e279]:
        - generic [ref=e280]:
          - generic [ref=e282]: Pagination
          - generic [ref=e283]: Previous, next and page navigation.
        - generic [ref=e284]:
          - generic [ref=e286]: Instant search
          - generic [ref=e287]: Filter results by text search.
        - generic [ref=e288]:
          - generic [ref=e290]: Multi-column ordering
          - generic [ref=e291]: Sort data by multiple columns at once.
        - generic [ref=e292]:
          - generic [ref=e294]: Use your preferred framework
          - generic [ref=e295]:
            - text: Integrations for
            - link "React" [ref=e296] [cursor=pointer]:
              - /url: manual/react
            - text: and
            - link "Vue" [ref=e297] [cursor=pointer]:
              - /url: manual/vue
            - text: .
        - generic [ref=e298]:
          - generic [ref=e300]: Easily theme-able
          - generic [ref=e301]:
            - link "DataTables default" [ref=e302] [cursor=pointer]:
              - /url: examples/basic_init/zero_configuration.html
            - text: ", Bootstrap"
            - link "3" [ref=e303] [cursor=pointer]:
              - /url: examples/styling/bootstrap
            - text: /
            - link "4" [ref=e304] [cursor=pointer]:
              - /url: examples/styling/bootstrap4
            - text: /
            - link "5" [ref=e305] [cursor=pointer]:
              - /url: examples/styling/bootstrap5
            - text: ","
            - link "Bulma" [ref=e306] [cursor=pointer]:
              - /url: examples/styling/bulma
            - text: and
            - link "Semantic UI" [ref=e307] [cursor=pointer]:
              - /url: examples/styling/semanticui
            - text: .
        - generic [ref=e308]:
          - generic [ref=e310]:
            - text: Wide variety of
            - link "extensions:" [ref=e311] [cursor=pointer]:
              - /url: extensions
          - generic [ref=e312]:
            - link "Editor" [ref=e313] [cursor=pointer]:
              - /url: manual/extensions/editor
            - text: ","
            - link "Buttons" [ref=e314] [cursor=pointer]:
              - /url: manual/extensions/buttons/
            - text: ","
            - link "Responsive" [ref=e315] [cursor=pointer]:
              - /url: manual/extensions/responsive/
            - text: and
            - link "more" [ref=e316] [cursor=pointer]:
              - /url: manual/extensions/
            - text: .
        - generic [ref=e317]:
          - generic [ref=e319]: Mobile friendly
          - generic [ref=e320]: Tables adapt to the viewport size.
        - generic [ref=e321]:
          - generic [ref=e323]: Fully internationalisable
          - generic [ref=e324]:
            - text: Easily
            - link "translate DataTables" [ref=e325] [cursor=pointer]:
              - /url: plug-ins/i18n/
            - text: into multiple languages.
        - generic [ref=e326]:
          - generic [ref=e328]: Open source software
          - generic [ref=e329]:
            - text: DataTables Core is
            - link "MIT licensed" [ref=e330] [cursor=pointer]:
              - /url: license/mit
            - text: .
            - link "Commercial support" [ref=e331] [cursor=pointer]:
              - /url: support
            - text: is available.
      - link "And more - see the full set of examples..." [ref=e333] [cursor=pointer]:
        - /url: examples
      - generic [ref=e334]:
        - blockquote [ref=e336]:
          - heading "This is going to save me literally weeks of work on building applications and I can put people on other projects" [level=4] [ref=e337]
          - paragraph [ref=e338]:
            - text: John Hawkins,
            - link "VegasGeek" [ref=e339] [cursor=pointer]:
              - /url: https://vegasgeek.com/
        - blockquote [ref=e341]:
          - heading "DataTables Editor out of the box looks professional, even with all the default settings - this is a serious piece of software." [level=4] [ref=e342]
          - paragraph [ref=e343]: Mark, Birders Online
      - heading "You're in great company" [level=2] [ref=e344]
      - paragraph [ref=e345]: "DataTables is used by millions of people around the world every dayincluding developers at these fine companies:"
      - img "Company logos" [ref=e346]
      - generic [ref=e347]:
        - heading [level=2] [ref=e348]:
          - text: Create customised, editable tables in minutes with
          - link "Editor for DataTables" [ref=e349] [cursor=pointer]:
            - /url: manual/extensions/editor
        - paragraph [ref=e350]: Save your time writing yet another CRUD application - Editor is a premium extension created to produce complex, fully editable tables that take full advantage of all of the features of DataTables. Editor is part of the DataTables Plus suite - a set of premium extensions of DataTables that add extra capabilities.
        - paragraph [ref=e351]:
          - link "Learn More About DataTables Plus" [ref=e352] [cursor=pointer]:
            - /url: plus
      - heading "What's new?" [level=2] [ref=e353]
      - paragraph [ref=e354]: The latest news from the DataTables blog and around the web.
      - generic [ref=e355]:
        - link [ref=e357] [cursor=pointer]:
          - /url: blog/2026/vue-updates
          - heading "Vue DataTables updates" [level=4] [ref=e358]
          - heading "4th Nov 2026" [level=5] [ref=e359]
          - paragraph [ref=e360]: With the recent updates to the React component to introduce a <Column> component for easy configuration of the table in JSX, I wanted to bring that capability to the Vue ...
        - link [ref=e362] [cursor=pointer]:
          - /url: blog/2026/nextjs
          - heading "Next.js and DataTables" [level=4] [ref=e363]
          - heading "7th Oct 2026" [level=5] [ref=e364]
          - paragraph [ref=e365]: Over the course of the last few weeks, I've been working on updating DataTables and all of its extensions to load in a window-less environment. DataTables 3.1 introduced this ability, ...
        - link [ref=e367] [cursor=pointer]:
          - /url: blog/2026/staterestore-2
          - heading "StateRestore 2" [level=4] [ref=e368]
          - heading "11th Sep 2026" [level=5] [ref=e369]
          - paragraph [ref=e370]: StateRestore 2.0 is here! This extension adds state management controls to DataTables, with an easy-to-use UI for the end user, letting them select between different table states with a simple ...
        - link [ref=e372] [cursor=pointer]:
          - /url: blog/2026/datatables-3
          - heading "DataTables 3 release" [level=4] [ref=e373]
          - heading "24th Jul 2026" [level=5] [ref=e374]
          - paragraph [ref=e375]: Tagging up a major software release and making it available for download is, at the same time, a massive release of pent up energy, but also very stressful. That's where ...
        - link [ref=e377] [cursor=pointer]:
          - /url: blog/2026/datatables-3-nightly
          - heading "DataTables 3 promoted to nightly" [level=4] [ref=e378]
          - heading "7th May 2026" [level=5] [ref=e379]
          - paragraph [ref=e380]: It has been a month since the initial beta release of DataTables 3, and it has been well received so far. Many thanks to everyone who has installed, used and provided ...
        - link [ref=e382] [cursor=pointer]:
          - /url: blog/2026/datatables-3-nightly
          - heading "DataTables 3 promoted to nightly" [level=4] [ref=e383]
          - heading "7th May 2026" [level=5] [ref=e384]
          - paragraph [ref=e385]: It has been a month since the initial beta release of DataTables 3, and it has been well received so far. Many thanks to everyone who has installed, used and ...
        - link [ref=e387] [cursor=pointer]:
          - /url: blog/2026/datatables-3-beta
          - heading "DataTables 3 beta!" [level=4] [ref=e388]
          - heading "8th Apr 2026" [level=5] [ref=e389]
          - paragraph [ref=e390]: It is with real pleasure that I announce the release of the first beta of DataTables 3. DataTables is one of the most popular Javascript table enhancing libraries on the ...
        - link [ref=e392] [cursor=pointer]:
          - /url: blog/2025/survey-results
          - heading "Survey Results" [level=4] [ref=e393]
          - heading "21st Oct 2025" [level=5] [ref=e394]
          - paragraph [ref=e395]: If you visited this site during the period 19th September to 6th October, you'll have seen a banner at the top of each page asking you to take part in ...
        - link [ref=e397] [cursor=pointer]:
          - /url: manual/styling/kits
          - heading "Themes with DataTables" [level=4] [ref=e398]
          - paragraph [ref=e399]: If you are looking for a quick way of creating stylish looking tables, integrated with the rest of your site, then there are a number of styling kits available which use DataTables.
      - paragraph [ref=e400]:
        - link "DataTables Blog" [ref=e401] [cursor=pointer]:
          - /url: blog
        - link "Around The Web" [ref=e402] [cursor=pointer]:
          - /url: news
      - paragraph [ref=e403]:
        - link [ref=e404] [cursor=pointer]:
          - /url: feeds/releases.xml
          - img "RSS icon" [ref=e405]
          - text: Releases (RSS)
        - link [ref=e406] [cursor=pointer]:
          - /url: feeds/blog.xml
          - img "RSS icon" [ref=e407]
          - text: Blog (RSS)
        - link [ref=e408] [cursor=pointer]:
          - /url: github.com/DataTables/DataTablesSrc/
          - img "GitHub" [ref=e409]
          - text: GitHub
        - link [ref=e410] [cursor=pointer]:
          - /url: https://bsky.app/profile/datatables.net
          - img "BlueSky icon" [ref=e411]
          - text: BlueSky
  - contentinfo [ref=e413]:
    - generic [ref=e414]:
      - paragraph [ref=e415]:
        - img "DataTables logo" [ref=e416]
        - text: Designed and created by
        - link "SpryMedia Ltd" [ref=e417] [cursor=pointer]:
          - /url: https://sprymedia.co.uk/
        - text: "| SC456502."
      - paragraph [ref=e418]:
        - text: © 2007-2026
        - link "Privacy policy" [ref=e419] [cursor=pointer]:
          - /url: privacy
        - text: "|"
        - link "Sponsors" [ref=e420] [cursor=pointer]:
          - /url: supporters
        - text: Engineered in 🏴󠁧󠁢󠁳󠁣󠁴󠁿 | Made for the World
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | test('Find name and delete that row', async ({ page }) => {
  4   |   await page.goto('https://demoqa.com/webtables');
  5   | 
  6   |   const row = page.getByRole("table").locator("tbody").locator("tr");
  7   |   const row_count = await row.count();
  8   | 
  9   |   for (let index = 0; index < await row_count; index++) {
  10  | 
  11  |     const name = await row.nth(index).locator("td").nth(0).textContent();
  12  | 
  13  |     if (name === "Kierra") {
  14  |       await row.nth(index).locator("td").last().getByTitle("Delete").click();
  15  |     }
  16  |   }
  17  | 
  18  | });
  19  | 
  20  | test('Search row and perform action', async ({ page }) => {
  21  |   await page.goto("https://demoqa.com/webtables");
  22  |   const expectedValue = "Alden";
  23  |   const searchBox = page.locator("#searchBox");
  24  |   await searchBox.click();
  25  |   await searchBox.fill(expectedValue);
  26  | 
  27  |   const row = page.locator("table").locator("tbody").locator("tr");
  28  |   const actualValue = await row.locator("td").nth(0).textContent();
  29  |   //const actualValue = await actualValueRow.
  30  |   let rowFetchData
  31  | 
  32  |   if (expectedValue === actualValue) {
  33  |     rowFetchData = await row.locator("td").nth(3).innerText();
  34  |   }
  35  | 
  36  |   console.log(rowFetchData);
  37  | 
  38  | })
  39  | 
  40  | test("Verify that all names are sorted alphabetically", async ({ page }) => {
  41  |   await page.goto("https://datatables.net/");
  42  | 
  43  |   let names = await page.locator("#example tbody tr td:first-child").allTextContents();
  44  |   let sortNames = names.sort();
  45  | 
  46  |   await expect(names).toEqual(sortNames);
  47  | })
  48  | 
  49  | test("Verify Descending Sort", async ({ page }) => {
  50  |   await page.goto("https://datatables.net/");
  51  | 
  52  |   await page.getByRole("columnheader", { name: 'Name Toggle ordering More...' }).click();
  53  | 
  54  |   let names = await page.locator("#example tbody tr td:first-child").allTextContents();
  55  |   let sortNames = names.sort();
  56  | 
  57  | 
  58  |   await expect(names).toEqual(sortNames);
  59  | })
  60  | 
  61  | test("Partial Search", async ({ page }) => {
  62  |   await page.goto("https://datatables.net/");
  63  |   const searchBox = page.locator("#dt-search-0");
  64  |   await searchBox.click();
  65  |   await searchBox.fill("Account");
  66  |   const table = page.locator("#example tbody tr");
  67  |   const rows = await table.count();
  68  |   console.log("row count " + rows);
  69  |   const colums = await page.locator("#example thead tr:first-child th").count();
  70  |   let found ;
  71  |   console.log("total colm" + colums);
  72  | 
  73  |   for (let i = 0; i < rows; i++) {
  74  |        found = false;
  75  |     for (let j = 0; j < colums; j++) {
  76  |       const expectedValue = await table.nth(i).locator("td").nth(j).innerText();
  77  |       if (expectedValue.includes("Account")) {
  78  |         found = true;
  79  |         break;
  80  |       }
  81  | 
  82  |     }
  83  | 
  84  |   }
  85  | 
  86  |  
> 87  |  expect(found).toBeTruthy();
      |                ^ Error: expect(received).toBeTruthy()
  88  | 
  89  | 
  90  |   //await expect(values).toContain("Account");
  91  | 
  92  | })
  93  | 
  94  | test("duplicate value", async({page})=>{
  95  |   const str = "hi, hi i am pooja";
  96  | 
  97  | const words = str.split(" ");
  98  | const seen = new Set();
  99  | const duplicates = new Set();
  100 | 
  101 | for (const word of words) {
  102 |     if (seen.has(word)) {
  103 |         duplicates.add(word);
  104 |     } else {
  105 |         seen.add(word);
  106 |     }
  107 | }
  108 | 
  109 | console.log(duplicates);
  110 | })
  111 | 
```
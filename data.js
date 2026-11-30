/* =========================================================
   THE COMMERCE QUEST – all study content lives in this file
   ========================================================= */

/* ---------- Official SJCC admission details (Phase 1) ---------- */
const EXAM = {
  name: "SMAT",
  fullName: "St. Joseph's Management Aptitude Test",
  applicationDeadline: "2026-12-06",
  examStart: "2026-12-10T14:00:00",
  timeline: [
    { date: "2026-12-06", icon: "📝", label: "Last date for application", time: "Sunday, 6 December 2026" },
    { date: "2026-12-08", icon: "🎫", label: "Download e-admit card for SMAT", time: "Tuesday, 8 December 2026" },
    { date: "2026-12-10", icon: "✍️", label: "Round 1: Offline entrance exam (SMAT)", time: "Thursday, 10 December 2026 · 2:00 pm – 3:00 pm" },
    { date: "2026-12-11", icon: "🗣️", label: "Round 2: Subject knowledge interview", time: "Friday, 11 December 2026 · 2:00 pm – 4:00 pm" },
    { date: "2026-12-12", icon: "🤵", label: "Round 3: Personal interview and document verification", time: "Saturday, 12 December 2026 · 2:00 pm – 4:00 pm" }
  ]
};

/* ---------- Day-by-day plan up to exam day ---------- */
const STUDY_PLAN = [
  { date: "2026-11-29", task: "Session 1: Accounting fundamentals and journal entries" },
  { date: "2026-11-30", task: "Session 2: Percentages, ratios, equations and interest" },
  { date: "2026-12-01", task: "Session 3: Contract Act, offer, acceptance and consideration" },
  { date: "2026-12-02", task: "Session 4: Demand, supply, elasticity and market structures" },
  { date: "2026-12-03", task: "Session 5: Accounting calculations, BRS and depreciation" },
  { date: "2026-12-04", task: "Session 6: Statistics, probability and logical reasoning" },
  { date: "2026-12-05", task: "Session 7: Business law revision and economics" },
  { date: "2026-12-06", task: "Session 8: Full 60-question mock test · ⚠️ Last day to submit the application" },
  { date: "2026-12-07", task: "Review every mock-test mistake · Interview prep: Mathematics (Class 11–12)" },
  { date: "2026-12-08", task: "Download the e-admit card · Second mock test · Interview prep: Statistics" },
  { date: "2026-12-09", task: "Light revision (flashcards and formulas) · Get documents and formal clothes ready · Sleep early" },
  { date: "2026-12-10", task: "🎯 SMAT exam, 2:00–3:00 pm · Evening: skim the Round 2 interview questions" },
  { date: "2026-12-11", task: "Round 2 interview, 2:00–4:00 pm (if shortlisted) · Evening: Round 3 checklist and personal questions" }
];

const SUBJECTS = {

  /* ===================== ACCOUNTING ===================== */
  accounting: {
    name: "Accounting", short: "Accounting", icon: "📒", color: "#7c5cff", section: "I",
    tagline: "Transactions and puzzles",
    topics: [
      { n: "Introduction to Accounting", d: "Meaning, objectives, users, branches of accounting", p: "HIGH" },
      { n: "Accounting Principles", d: "Concepts, conventions, business entity, going concern, consistency", p: "HIGH" },
      { n: "Accounting Standards", d: "Theoretical framework, accounting policies, contingent liabilities, AS and Ind AS", p: "MEDIUM" },
      { n: "Accounting Equation", d: "Assets = Liabilities + Capital", p: "HIGH" },
      { n: "Debit and Credit", d: "Golden rules, types of accounts", p: "HIGH" },
      { n: "Journal Entries", d: "Recording transactions, narration", p: "HIGH" },
      { n: "Subsidiary Books", d: "Purchases, sales and returns books, journal proper", p: "MEDIUM" },
      { n: "Ledger", d: "Posting and balancing ledger accounts", p: "HIGH" },
      { n: "Trial Balance", d: "Purpose, preparation, errors", p: "HIGH" },
      { n: "Rectification of Errors", d: "Types of errors, rectification entries", p: "HIGH" },
      { n: "Suspense Account", d: "Opening and clearing a suspense account", p: "MEDIUM" },
      { n: "Cash Book", d: "Single, double and triple column basics", p: "MEDIUM" },
      { n: "Bank Reconciliation", d: "Causes of differences, BRS calculations", p: "HIGH" },
      { n: "Depreciation", d: "Straight-line and written-down value methods", p: "HIGH" },
      { n: "Capital and Revenue", d: "Capital vs revenue expenditure and receipts", p: "HIGH" },
      { n: "Inventory", d: "FIFO, weighted average, inventory valuation", p: "MEDIUM" },
      { n: "Final Accounts", d: "Trading account, P&L account, balance sheet", p: "HIGH" },
      { n: "Outstanding and Prepaid Expenses", d: "Year-end adjustments in final accounts", p: "HIGH" },
      { n: "Accrued and Unearned Income", d: "Year-end adjustments in final accounts", p: "HIGH" },
      { n: "Bad Debts and Provision for Doubtful Debts", d: "Writing off bad debts, creating a provision", p: "HIGH" },
      { n: "Provisions and Reserves", d: "Differences, types of reserves", p: "MEDIUM" },
      { n: "Bills of Exchange", d: "Parties, acceptance, maturity, dishonour", p: "MEDIUM" },
      { n: "Partnership Accounts", d: "Profit sharing, goodwill, admission basics", p: "EXTRA" },
      { n: "Not-for-Profit Organisations", d: "Receipts & payments, income & expenditure account", p: "EXTRA" },
      { n: "Incomplete Records", d: "Single entry system, statement of affairs", p: "EXTRA" },
      { n: "Company Accounts", d: "Shares, issue at par and premium, forfeiture basics", p: "EXTRA" }
    ],
    lessons: [
      {
        title: "Introduction & Accounting Principles",
        explain: "Accounting is the process of identifying, measuring, recording, classifying, summarising and communicating financial information. Its users are internal (owners, managers, employees) and external (investors, lenders, tax authorities, government). The main branches are financial accounting, cost accounting and management accounting. Accounts follow accepted concepts and conventions so that they are reliable and comparable.",
        terms: [
          "<b>Business entity:</b> the business is separate from its owner, so the owner's capital is a liability of the business.",
          "<b>Going concern:</b> the business is assumed to continue for the foreseeable future.",
          "<b>Consistency:</b> use the same accounting methods year after year.",
          "<b>Prudence (conservatism):</b> anticipate no profit, but provide for all possible losses.",
          "<b>Accrual & matching:</b> record income and expenses when earned or incurred, and match expenses with the revenue of the same period.",
          "<b>Money measurement:</b> only transactions measurable in money are recorded."
        ],
        examples: [
          { q: "The owner takes ₹5,000 from the business for personal use. Why is this recorded as drawings and not as a business expense?", a: "Because of the <b>business entity concept</b>: the owner and the business are separate. Money taken by the owner reduces capital (drawings). It is not a business expense." },
          { q: "Closing stock cost ₹40,000, but its market value has fallen to ₹35,000. At what value should it be shown?", a: "<b>₹35,000.</b> Under prudence, stock is valued at cost or net realisable value, whichever is lower." }
        ]
      },
      {
        title: "Accounting Standards & Theoretical Framework",
        explain: "Accounting Standards are written rules issued by an expert body so that every business prepares its accounts in the same way. This makes financial statements reliable and comparable. In India, the Accounting Standards Board of the ICAI formulates Accounting Standards (AS), and the Central Government notifies them for companies. The theoretical framework also covers how items are measured, which accounting policies a business chooses, and how uncertain items such as contingent liabilities are treated.",
        terms: [
          "<b>Fundamental accounting assumptions (AS 1):</b> going concern, consistency and accrual. If they are followed, no disclosure is needed. If any one is not followed, this must be disclosed",
          "<b>Accounting policies:</b> the specific methods a business chooses, e.g. SLM or WDV for depreciation, FIFO or weighted average for inventory. Main considerations when choosing them: prudence, substance over form and materiality",
          "<b>Accounting estimates:</b> judgements about uncertain amounts, e.g. the useful life of an asset or the provision for doubtful debts",
          "<b>Measurement bases:</b> historical cost, current cost, realisable (settlement) value and present value",
          "<b>Contingent liability:</b> a possible obligation that depends on an uncertain future event (e.g. a pending lawsuit, a guarantee given). It is shown as a note to the accounts, not recorded. <b>Contingent assets</b> are not recognised in the accounts",
          "<b>IFRS</b> are global standards issued by the IASB. <b>Ind AS</b> are India's IFRS-converged standards, followed by listed and larger companies; other entities follow AS",
          "Well-known standards: AS 1 (Disclosure of Accounting Policies), AS 2 (Valuation of Inventories), AS 10 (Property, Plant and Equipment), AS 29 (Provisions, Contingent Liabilities and Contingent Assets)"
        ],
        examples: [
          { q: "A customer has sued the company for ₹2,00,000. The case is still in court and the outcome is uncertain. How is it treated?", a: "It is a <b>contingent liability</b>. It is not recorded as a liability in the books; it is disclosed as a note to the accounts." },
          { q: "A business changes its inventory method from FIFO to weighted average every year without any good reason. Which concept does this break?", a: "<b>Consistency.</b> A policy should be changed only if a law or Accounting Standard requires it, or if the change gives a more appropriate presentation. Any change and its effect must be disclosed." }
        ]
      },
      {
        title: "The Accounting Equation",
        explain: "Every transaction has two sides (the dual aspect concept). Whatever the business owns (assets) is financed either by outsiders (liabilities) or by the owner (capital). That is why the two sides always balance.",
        terms: [
          "Assets = Liabilities + Capital",
          "Capital = Assets − Liabilities",
          "Profit increases capital; losses and drawings reduce capital",
          "Closing capital = Opening capital + Additional capital + Profit − Drawings"
        ],
        examples: [
          { q: "Riya starts a business with ₹50,000 cash, then buys furniture on credit for ₹10,000. Show the equation.", a: "Assets: Cash ₹50,000 + Furniture ₹10,000 = ₹60,000. Liabilities: Creditor ₹10,000. Capital: ₹50,000. Check: ₹60,000 = ₹10,000 + ₹50,000 ✔" },
          { q: "Total assets are ₹2,00,000 and liabilities are ₹70,000. What is capital?", a: "Capital = ₹2,00,000 − ₹70,000 = <b>₹1,30,000</b>" }
        ]
      },
      {
        title: "Debit, Credit & Journal Entries",
        explain: "A journal entry records which accounts are debited and which are credited. First classify each account, then apply the golden rule. Total debits always equal total credits. Every entry ends with a short narration that explains it.",
        terms: [
          "<b>Personal account</b> (people, firms, banks): Debit the receiver, credit the giver.",
          "<b>Real account</b> (assets such as cash, machinery, furniture): Debit what comes in, credit what goes out.",
          "<b>Nominal account</b> (expenses, losses, incomes, gains): Debit all expenses and losses, credit all incomes and gains.",
          "<b>Modern rule:</b> an increase in assets or expenses is a debit; an increase in liabilities, capital or income is a credit."
        ],
        examples: [
          { q: "Paid rent of ₹5,000 in cash.", a: "Rent A/c Dr ₹5,000<br>&nbsp;&nbsp;&nbsp;To Cash A/c ₹5,000<br>(Being rent paid in cash.) Rent is an expense (nominal: debit) and cash goes out (real: credit)." },
          { q: "Bought goods on credit from Ravi for ₹12,000.", a: "Purchases A/c Dr ₹12,000<br>&nbsp;&nbsp;&nbsp;To Ravi ₹12,000<br>(Being goods bought on credit.) Goods come in, and Ravi is the giver, so he is credited." }
        ]
      },
      {
        title: "Subsidiary Books & Cash Book",
        explain: "In a large business, writing every transaction in one journal is slow. So similar transactions are recorded in separate books called subsidiary books (special journals). The total of each book is posted to the ledger periodically, which saves time and allows the work to be divided among different people.",
        terms: [
          "<b>Purchases book:</b> only credit purchases of goods meant for resale",
          "<b>Sales book:</b> only credit sales of goods",
          "<b>Purchases returns (returns outward) book:</b> goods returned to suppliers, supported by a debit note",
          "<b>Sales returns (returns inward) book:</b> goods returned by customers, supported by a credit note",
          "<b>Bills receivable book</b> and <b>bills payable book:</b> bills received and bills accepted",
          "<b>Cash book:</b> all cash receipts and payments. Single column (cash only), double column (cash and bank, or cash and discount), triple column (cash, bank and discount). It works as both a journal and a ledger. An entry that affects both cash and bank (e.g. cash deposited into the bank) is a <b>contra entry</b>, marked 'C'",
          "<b>Journal proper:</b> anything that doesn't fit the other books: opening, closing, adjustment and rectification entries, and credit purchase or sale of assets",
          "Trade discount is not recorded in the books; cash discount is recorded (in the cash book)"
        ],
        examples: [
          { q: "Where is each recorded? (a) Goods bought for cash ₹5,000 (b) Goods bought on credit from Mohan ₹8,000 (c) Machinery bought on credit from Ajay ₹20,000", a: "(a) <b>Cash book</b> (it is a cash transaction). (b) <b>Purchases book</b> (credit purchase of goods). (c) <b>Journal proper</b> (machinery is an asset, not goods for resale)." },
          { q: "Goods with a list price of ₹10,000 are sold on credit to Neha at 10% trade discount. What amount is entered in the sales book?", a: "<b>₹9,000.</b> Trade discount is deducted on the invoice itself and is not recorded separately in the books." }
        ]
      },
      {
        title: "Ledger & Trial Balance",
        explain: "After journalising, each entry is posted to the ledger, where all transactions of one account are collected in one place. Each account is then balanced. The trial balance lists all these balances to check that total debits equal total credits. A trial balance that agrees does NOT guarantee that there are no errors.",
        terms: [
          "Journal = book of original (prime) entry; Ledger = principal book of accounts",
          "Asset and expense accounts usually have debit balances",
          "Liability, capital and income accounts usually have credit balances",
          "Errors <b>not</b> revealed by a trial balance: complete omission, errors of principle, compensating errors, errors of original entry, and posting to the correct side of the wrong account"
        ],
        examples: [
          { q: "A furniture purchase of ₹8,000 was debited to Purchases A/c. Will the trial balance agree?", a: "Yes. Both the debit and the credit were recorded with equal amounts. This is an <b>error of principle</b> (capital expenditure treated as revenue expenditure), which a trial balance cannot detect." },
          { q: "Cash A/c: debits total ₹45,000 and credits total ₹32,000. What is the balance?", a: "A <b>debit balance of ₹13,000</b>. It is written as 'By Balance c/d' on the smaller (credit) side so that both sides become equal." }
        ]
      },
      {
        title: "Rectification of Errors & Suspense Account",
        explain: "Errors found in the books are corrected by passing a rectification entry, never by erasing or overwriting. Some errors stop the trial balance from agreeing; others don't. If the trial balance doesn't agree and the errors can't be found immediately, the difference is put into a temporary account called the suspense account, so that the final accounts can still be prepared. When the errors are found and corrected, the suspense account closes.",
        terms: [
          "<b>Types of errors:</b> omission (complete or partial), commission (wrong amount, wrong account, wrong side, wrong totalling or balancing), principle and compensating",
          "<b>One-sided errors</b> affect only one account (e.g. wrong totalling, posting to one side only). They make the trial balance disagree and are rectified <b>through the suspense account</b>",
          "<b>Two-sided errors</b> affect two accounts (e.g. error of principle, posting to the wrong account). They don't affect the trial balance and are rectified without the suspense account",
          "Method: (1) What entry was made? (2) What entry should have been made? (3) Pass an entry that cancels the wrong part and records the correct part",
          "If the debit side of the trial balance is short, the suspense account is shown on the debit side, and vice versa"
        ],
        examples: [
          { q: "Furniture bought for ₹5,000 was debited to Purchases A/c. Rectify it.", a: "Furniture A/c Dr ₹5,000<br>&nbsp;&nbsp;&nbsp;To Purchases A/c ₹5,000<br>(Being furniture wrongly debited to Purchases A/c, now corrected.) This is an error of principle, so no suspense account is needed." },
          { q: "The sales book was overcast (totalled too high) by ₹1,000. Rectify it.", a: "Sales A/c Dr ₹1,000<br>&nbsp;&nbsp;&nbsp;To Suspense A/c ₹1,000<br>(Being sales book overcast, now corrected.) Sales A/c was credited ₹1,000 too much, so we debit it. Only one account was wrong, so the other side goes to the suspense account." }
        ]
      },
      {
        title: "Bank Reconciliation Statement (BRS)",
        explain: "The cash book (our records) and the pass book (the bank's records) often show different balances. This happens because of timing differences and items that one side has not yet recorded. A BRS explains the difference. A debit balance in the cash book means there is money in the bank (favourable balance).",
        terms: [
          "Starting with the cash book (Dr) balance: <b>ADD</b> cheques issued but not yet presented, and amounts credited directly by the bank (interest, direct deposits)",
          "<b>LESS</b> cheques deposited but not yet cleared, and amounts debited by the bank (bank charges, direct payments)",
          "If you start with the pass book balance, do the opposite"
        ],
        examples: [
          { q: "Cash book balance ₹20,000. Cheques issued but not presented ₹3,000. Cheques deposited but not cleared ₹5,000. Bank charges ₹200. Find the pass book balance.", a: "₹20,000 + ₹3,000 − ₹5,000 − ₹200 = <b>₹17,800</b>" },
          { q: "Why do we ADD cheques issued but not presented?", a: "We reduced our cash book when we wrote the cheque, but the bank has not paid it yet. So the bank's balance is still higher than ours." }
        ]
      },
      {
        title: "Depreciation",
        explain: "Depreciation is the gradual fall in the value of a fixed asset due to use, wear and tear, or the passage of time. It is a non-cash expense charged to the Profit & Loss Account.",
        terms: [
          "<b>Straight Line Method (SLM):</b> Annual depreciation = (Cost − Scrap value) ÷ Useful life. The same amount every year.",
          "<b>Written Down Value (WDV):</b> Depreciation = Rate × Opening book value. The amount falls every year.",
          "Cost includes purchase price + installation + carriage",
          "Book value = Cost − Accumulated depreciation"
        ],
        examples: [
          { q: "A machine costs ₹1,00,000, has a scrap value of ₹10,000 and a life of 5 years. Find the SLM depreciation.", a: "(₹1,00,000 − ₹10,000) ÷ 5 = <b>₹18,000 per year</b>" },
          { q: "The same machine is depreciated at 10% WDV. What is its book value after 2 years?", a: "Year 1: 10% of ₹1,00,000 = ₹10,000 → ₹90,000. Year 2: 10% of ₹90,000 = ₹9,000 → <b>₹81,000</b>" }
        ]
      },
      {
        title: "Capital & Revenue Expenditure and Receipts",
        explain: "Every expense and receipt must be classified correctly as capital or revenue. Capital items affect the balance sheet; revenue items go to the Trading or P&L Account. A wrong classification is an error of principle, and it makes both the profit and the asset values wrong.",
        terms: [
          "<b>Capital expenditure:</b> buys or improves a fixed asset, or increases earning capacity. The benefit lasts more than one year (e.g. buying machinery, its installation, carriage on a new machine, extending a building)",
          "<b>Revenue expenditure:</b> day-to-day running costs. The benefit is used up within the year (e.g. wages, rent, repairs, carriage on goods)",
          "<b>Deferred revenue expenditure:</b> a large revenue expense whose benefit may last several years (e.g. a heavy advertising campaign). Under current Accounting Standards, such amounts are usually written off in the year they are incurred",
          "<b>Capital receipts:</b> do not arise from normal business operations (e.g. capital introduced, loans taken, sale of a fixed asset). They affect the balance sheet",
          "<b>Revenue receipts:</b> arise from normal operations (e.g. sale of goods, commission, interest or rent received). They are credited to the Trading or P&L Account",
          "Repairs that only maintain an asset are revenue; overhauling a second-hand machine before its first use is capital"
        ],
        examples: [
          { q: "A machine is bought for ₹1,00,000. ₹4,000 is paid for carriage and ₹6,000 for installation. A year later, ₹3,000 is spent on repairs. Classify each.", a: "Capital expenditure = 1,00,000 + 4,000 + 6,000 = <b>₹1,10,000</b> (the cost of the machine). Repairs of <b>₹3,000</b> are revenue expenditure (they only maintain the machine)." },
          { q: "A trader receives ₹50,000 from selling old furniture and ₹80,000 from selling goods. Classify each receipt.", a: "₹50,000 from furniture is a <b>capital receipt</b> (sale of a fixed asset). ₹80,000 from goods is a <b>revenue receipt</b> (normal business operations)." }
        ]
      },
      {
        title: "Final Accounts",
        explain: "Final accounts show the results and the financial position of a business. The Trading Account calculates gross profit, the Profit & Loss Account calculates net profit, and the Balance Sheet shows assets, liabilities and capital on a particular date.",
        terms: [
          "Cost of goods sold (COGS) = Opening stock + Purchases + Direct expenses − Closing stock",
          "Gross profit = Net sales − COGS",
          "Net profit = Gross profit + Other incomes − Indirect expenses",
          "Direct expenses (Trading A/c): carriage inwards, wages, freight. Indirect expenses (P&L A/c): salaries, rent, advertising"
        ],
        examples: [
          { q: "Opening stock ₹10,000, purchases ₹50,000, carriage inwards ₹2,000, closing stock ₹12,000, sales ₹80,000. Find the gross profit.", a: "COGS = 10,000 + 50,000 + 2,000 − 12,000 = ₹50,000. Gross profit = 80,000 − 50,000 = <b>₹30,000</b>" },
          { q: "Continuing: salaries ₹8,000, rent ₹4,000, commission received ₹1,000. Find the net profit.", a: "30,000 + 1,000 − 8,000 − 4,000 = <b>₹19,000</b>" }
        ]
      },
      {
        title: "Adjustments: Outstanding, Prepaid, Accrued & Unearned",
        explain: "Under the accrual concept, the P&L Account must show only the expenses and incomes that belong to the current year, whether or not the cash has been paid or received. So at the year end, expenses and incomes are adjusted. Each adjustment affects two places: the P&L Account and the balance sheet.",
        terms: [
          "<b>Outstanding expense</b> (due but not paid): add to the expense in the P&L; show as a current liability. Entry: Expense A/c Dr, To Outstanding Expense A/c",
          "<b>Prepaid expense</b> (paid in advance): deduct from the expense in the P&L; show as a current asset. Entry: Prepaid Expense A/c Dr, To Expense A/c",
          "<b>Accrued income</b> (earned but not received): add to the income in the P&L; show as a current asset. Entry: Accrued Income A/c Dr, To Income A/c",
          "<b>Unearned income</b> (received in advance): deduct from the income in the P&L; show as a current liability. Entry: Income A/c Dr, To Income Received in Advance A/c",
          "Memory tip: outstanding expenses and unearned income are liabilities; prepaid expenses and accrued income are assets"
        ],
        examples: [
          { q: "Rent is ₹2,000 per month. Only ₹20,000 was paid during the year. Show the adjustment.", a: "Annual rent = 12 × 2,000 = ₹24,000, so ₹4,000 is outstanding. P&L A/c: rent <b>₹24,000</b> (20,000 + 4,000). Balance sheet: outstanding rent <b>₹4,000</b> as a current liability." },
          { q: "On 1 October, insurance of ₹12,000 is paid for one year. The accounting year ends on 31 March. Show the adjustment.", a: "Only 6 months (October to March) belong to this year, which is ₹6,000. Prepaid insurance = <b>₹6,000</b> (a current asset). P&L A/c: insurance <b>₹6,000</b>." }
        ]
      },
      {
        title: "Bad Debts, Provisions & Reserves",
        explain: "Some customers never pay. An amount that definitely cannot be recovered is a bad debt and is written off as a loss. Following prudence, a business also creates a provision for debts that may become bad in future. Provisions are charges against profit; reserves are parts of profit kept aside to strengthen the business.",
        terms: [
          "<b>Bad debts written off:</b> Bad Debts A/c Dr, To Debtor's A/c. Then transferred to the P&L A/c",
          "<b>Bad debts recovered</b> (after being written off): Cash A/c Dr, To Bad Debts Recovered A/c (an income), because the debtor's account is already closed",
          "<b>Provision for doubtful debts (PDD):</b> usually a % of debtors <b>after</b> deducting further bad debts. Shown in the balance sheet as a deduction from debtors",
          "P&L charge = Bad debts (trial balance + further) + New provision − Old provision. If the result is negative, it is credited to the P&L A/c",
          "<b>Provision:</b> a charge against profit for a known liability or loss whose amount is uncertain (e.g. depreciation, doubtful debts, tax). It is made even if there is a loss",
          "<b>Reserve:</b> an appropriation of profit (e.g. general reserve, capital reserve, revenue reserve, secret reserve). It is made only when there is a profit"
        ],
        examples: [
          { q: "Debtors ₹52,000; further bad debts ₹2,000; create a provision of 5% on debtors; old provision ₹1,500. Find the P&L charge and the debtors shown in the balance sheet.", a: "New provision = 5% of (52,000 − 2,000) = ₹2,500. P&L charge = 2,000 + 2,500 − 1,500 = <b>₹3,000</b>. Balance sheet: debtors 52,000 − 2,000 − 2,500 = <b>₹47,500</b>." },
          { q: "Is depreciation a provision or a reserve?", a: "A <b>provision</b>. It is a charge against profit and must be made whether the business earns a profit or not." }
        ]
      },
      {
        title: "Inventory & Bills of Exchange",
        explain: "Inventory (stock) must be valued correctly because it affects both profit and the balance sheet. A bill of exchange is a written, unconditional order by one person (the drawer) to another (the drawee) to pay a fixed amount to a specified person (the payee).",
        terms: [
          "<b>FIFO:</b> the first goods bought are the first sold, so closing stock is valued at the latest prices",
          "<b>Weighted average:</b> total cost ÷ total units",
          "Parties to a bill: drawer (makes it), drawee (accepts and pays), payee (receives payment)",
          "Due date = Date of bill + Period + 3 days of grace"
        ],
        examples: [
          { q: "Bought 100 units @ ₹10, then 100 units @ ₹12. Sold 150 units. Value the closing stock under FIFO.", a: "The first 150 units sold are 100 @ ₹10 and 50 @ ₹12. The 50 units left were bought @ ₹12, so closing stock = 50 × 12 = <b>₹600</b>" },
          { q: "A bill is dated 1 January and payable 2 months after date. What is the due date?", a: "1 January + 2 months = 1 March, + 3 days of grace = <b>4 March</b>" }
        ]
      },
      {
        title: "Basics: NPOs, Incomplete Records & Company Accounts",
        explain: "These are large chapters, but SMAT questions are likely to test only the basic ideas. Not-for-profit organisations (clubs, schools, charities) exist to serve their members or society, not to earn profit. Incomplete records are kept by small traders who don't follow full double entry. Companies raise capital by issuing shares.",
        terms: [
          "<b>Receipts & Payments A/c</b> (NPO): a summary of cash and bank (a real account). It starts with the opening cash balance and includes capital and revenue items of any year",
          "<b>Income & Expenditure A/c</b> (NPO): like a P&L (a nominal account). It includes only revenue items of the current year. The result is a <b>surplus</b> (income more than expenditure) or a <b>deficit</b>. The NPO's capital is called the <b>capital fund</b>",
          "Legacies and donations for a specific purpose are capitalised (not treated as income)",
          "<b>Incomplete records (single entry system):</b> usually only cash and personal accounts are kept. Profit is found using a statement of affairs: Capital = Assets − Liabilities",
          "Profit = Closing capital − Opening capital + Drawings − Additional capital introduced",
          "<b>Company:</b> share capital is divided into equity and preference shares. Stages: authorised, issued, subscribed, called-up and paid-up capital",
          "Shares can be issued at par or at a premium (the premium is credited to the Securities Premium A/c). Issue at a discount is not allowed under the Companies Act, 2013 (except sweat equity shares)",
          "<b>Forfeiture:</b> shares are cancelled for non-payment of calls; the amount already received is credited to the Share Forfeiture A/c",
          "Debenture holders are creditors (they get interest); shareholders are owners (they get dividends)"
        ],
        examples: [
          { q: "A club received ₹50,000 as subscriptions this year, including ₹4,000 for last year and ₹3,000 for next year. ₹2,000 for this year is still due. What subscription income goes to the Income & Expenditure A/c?", a: "50,000 − 4,000 − 3,000 + 2,000 = <b>₹45,000</b>" },
          { q: "Opening capital ₹80,000; closing capital ₹1,00,000; drawings ₹15,000; additional capital ₹10,000. Find the profit.", a: "1,00,000 − 80,000 + 15,000 − 10,000 = <b>₹25,000</b>" },
          { q: "1,000 shares of ₹10 each are issued at ₹12 each, with the full amount received. Show the entry (simplified).", a: "Bank A/c Dr ₹12,000<br>&nbsp;&nbsp;&nbsp;To Share Capital A/c ₹10,000<br>&nbsp;&nbsp;&nbsp;To Securities Premium A/c ₹2,000<br>(Being 1,000 shares of ₹10 each issued at ₹12.) In practice, the money is usually received in stages: application, allotment and calls." }
        ]
      }
    ],
    mcqs: [
      { q: "Which of these is the accounting equation?", options: ["Assets = Liabilities − Capital", "Assets = Liabilities + Capital", "Capital = Assets + Liabilities", "Liabilities = Assets + Capital"], answer: 1, explain: "Everything the business owns (assets) is financed by outsiders (liabilities) or by the owner (capital)." },
      { q: "Salary of ₹10,000 is paid in cash. Which account is debited?", options: ["Cash A/c", "Capital A/c", "Salary A/c", "Bank A/c"], answer: 2, explain: "Salary is an expense (nominal account): debit all expenses and losses. Cash is credited." },
      { q: "Goods withdrawn by the owner for personal use: Drawings A/c Dr, To ______?", options: ["Sales A/c", "Purchases A/c", "Cash A/c", "Capital A/c"], answer: 1, explain: "Goods taken out reduce the goods purchased, so Purchases A/c is credited." },
      { q: "A machine costs ₹50,000, scrap value ₹5,000, life 5 years. SLM depreciation per year is:", options: ["₹10,000", "₹9,000", "₹11,000", "₹5,000"], answer: 1, explain: "(50,000 − 5,000) ÷ 5 = ₹9,000." },
      { q: "An asset costing ₹1,00,000 is depreciated at 20% WDV. Its book value at the end of year 2 is:", options: ["₹60,000", "₹64,000", "₹80,000", "₹72,000"], answer: 1, explain: "Year 1: 1,00,000 − 20,000 = 80,000. Year 2: 80,000 − 16,000 = ₹64,000." },
      { q: "The concept that treats a business as separate from its owner is:", options: ["Going concern", "Money measurement", "Business entity", "Matching"], answer: 2, explain: "Business entity concept: the owner and the business are two separate entities." },
      { q: "The assumption that a business will continue for the foreseeable future is:", options: ["Going concern", "Consistency", "Accrual", "Prudence"], answer: 0, explain: "Going concern: assets are valued on the basis that the business will keep operating." },
      { q: "Which error does NOT affect the agreement of the trial balance?", options: ["Wrong totalling of an account", "Posting only the debit side", "Error of principle", "Wrong balancing of an account"], answer: 2, explain: "In an error of principle, equal debits and credits are still recorded, so the trial balance still agrees." },
      { q: "Cash book shows a debit balance of ₹15,000. Cheques issued but not presented ₹2,000; bank charges ₹100 not yet recorded. Pass book balance?", options: ["₹16,900", "₹13,100", "₹17,100", "₹12,900"], answer: 0, explain: "15,000 + 2,000 (cheques not presented) − 100 (bank charges) = ₹16,900." },
      { q: "Opening stock ₹20,000, purchases ₹60,000, closing stock ₹15,000, sales ₹90,000. Gross profit is:", options: ["₹25,000", "₹35,000", "₹10,000", "₹30,000"], answer: 0, explain: "COGS = 20,000 + 60,000 − 15,000 = 65,000. GP = 90,000 − 65,000 = ₹25,000." },
      { q: "Capital is ₹80,000 and liabilities are ₹30,000. Total assets are:", options: ["₹50,000", "₹1,10,000", "₹80,000", "₹30,000"], answer: 1, explain: "Assets = Liabilities + Capital = 30,000 + 80,000 = ₹1,10,000." },
      { q: "Which of these is a real account?", options: ["Rent A/c", "Furniture A/c", "Ram's A/c", "Commission Received A/c"], answer: 1, explain: "Real accounts relate to assets. Furniture is an asset." },
      { q: "Under FIFO, closing stock is valued at:", options: ["The earliest purchase prices", "The latest purchase prices", "The average price", "The selling price"], answer: 1, explain: "The oldest goods are sold first, so the remaining goods are the most recently purchased ones." },
      { q: "The person who draws (makes) a bill of exchange is the:", options: ["Drawee", "Payee", "Drawer", "Endorsee"], answer: 2, explain: "The drawer makes the bill; the drawee accepts it; the payee receives the payment." },
      { q: "'Anticipate no profit, but provide for all possible losses' describes:", options: ["Consistency", "Materiality", "Prudence (conservatism)", "Full disclosure"], answer: 2, explain: "This is the prudence (conservatism) convention." },
      { q: "Credit purchase of goods for resale is recorded in the:", options: ["Cash book", "Purchases book", "Journal proper", "Sales book"], answer: 1, explain: "The purchases book records only credit purchases of goods meant for resale." },
      { q: "Furniture bought on credit is recorded in the:", options: ["Purchases book", "Cash book", "Journal proper", "Bills payable book"], answer: 2, explain: "Furniture is an asset, not goods for resale, so a credit purchase of furniture goes to the journal proper." },
      { q: "The sales book was overcast by ₹1,000. The rectification entry is:", options: ["Suspense A/c Dr, To Sales A/c", "Sales A/c Dr, To Suspense A/c", "Sales A/c Dr, To Debtors A/c", "Debtors A/c Dr, To Sales A/c"], answer: 1, explain: "Sales A/c was credited ₹1,000 too much, so it is debited. It is a one-sided error, so the other side goes to the suspense account." },
      { q: "A trial balance shows debits of ₹75,000 and credits of ₹74,200. The suspense account will show:", options: ["A debit balance of ₹800", "A credit balance of ₹800", "A debit balance of ₹1,49,200", "No balance"], answer: 1, explain: "The credit side is short by ₹800, so the suspense account is placed on the credit side." },
      { q: "Wages paid for installing a new machine are:", options: ["Revenue expenditure", "Capital expenditure", "Deferred revenue expenditure", "A capital receipt"], answer: 1, explain: "Installation costs are part of the cost of the machine, so they are capital expenditure." },
      { q: "Which of these is a capital receipt?", options: ["Sale of goods", "Commission received", "Loan taken from a bank", "Interest received"], answer: 2, explain: "A loan does not arise from normal business operations, so it is a capital receipt." },
      { q: "Under AS 1, the fundamental accounting assumptions are:", options: ["Prudence, materiality, substance over form", "Going concern, consistency, accrual", "Business entity, money measurement, cost", "Matching, realisation, dual aspect"], answer: 1, explain: "AS 1 lists going concern, consistency and accrual as the fundamental accounting assumptions." },
      { q: "A pending lawsuit against a company, whose outcome is uncertain, is a:", options: ["Current liability", "Provision", "Contingent liability", "Reserve"], answer: 2, explain: "It is a possible obligation depending on an uncertain future event, so it is disclosed as a note (contingent liability)." },
      { q: "Debtors are ₹40,000. A provision for doubtful debts of 5% is to be created. The provision is:", options: ["₹2,000", "₹4,000", "₹200", "₹1,000"], answer: 0, explain: "5% of ₹40,000 = ₹2,000." },
      { q: "A reserve is:", options: ["A charge against profit", "An appropriation of profit", "A liability to outsiders", "An expense"], answer: 1, explain: "A reserve is kept aside out of profit. A provision is a charge against profit." },
      { q: "Bad debts recovered (written off in an earlier year) are credited to:", options: ["The debtor's personal account", "Bad Debts Recovered A/c", "Provision for Doubtful Debts A/c", "Capital A/c"], answer: 1, explain: "The debtor's account was closed when the debt was written off, so the recovery is credited to Bad Debts Recovered A/c, an income." },
      { q: "Annual rent is ₹36,000, but only ₹33,000 has been paid. Outstanding rent is:", options: ["₹3,000", "₹33,000", "₹36,000", "₹6,000"], answer: 0, explain: "36,000 − 33,000 = ₹3,000. It is added to rent in the P&L and shown as a current liability." },
      { q: "Income received in advance is shown in the balance sheet as a:", options: ["Current asset", "Current liability", "Fixed asset", "Part of capital"], answer: 1, explain: "The business still owes the service for that income, so it is a current liability." },
      { q: "In a not-for-profit organisation, the excess of income over expenditure is called:", options: ["Net profit", "Surplus", "Gross profit", "Capital fund"], answer: 1, explain: "The Income & Expenditure A/c shows a surplus (or a deficit), not a profit." },
      { q: "Opening capital ₹50,000, closing capital ₹70,000, drawings ₹10,000, no additional capital. Profit is:", options: ["₹20,000", "₹30,000", "₹10,000", "₹80,000"], answer: 1, explain: "70,000 − 50,000 + 10,000 = ₹30,000." },
      { q: "Under the Companies Act, 2013, shares generally cannot be issued:", options: ["At par", "At a premium", "At a discount", "For cash"], answer: 2, explain: "Issue of shares at a discount is not allowed, except for sweat equity shares." },
      { q: "The premium received on the issue of shares is credited to:", options: ["Share Capital A/c", "Securities Premium A/c", "P&L A/c", "General Reserve"], answer: 1, explain: "The extra amount over face value is credited to the Securities Premium A/c." }
    ],
    flashcards: [
      { q: "Golden rule for a personal account?", a: "Debit the receiver, credit the giver." },
      { q: "Golden rule for a real account?", a: "Debit what comes in, credit what goes out." },
      { q: "Golden rule for a nominal account?", a: "Debit all expenses and losses, credit all incomes and gains." },
      { q: "What is the journal also called?", a: "The book of original (prime) entry." },
      { q: "What is the ledger also called?", a: "The principal book of accounts." },
      { q: "Formula for SLM depreciation?", a: "(Cost − Scrap value) ÷ Useful life" },
      { q: "Formula for cost of goods sold?", a: "Opening stock + Purchases + Direct expenses − Closing stock" },
      { q: "Name the three parties to a bill of exchange.", a: "Drawer, drawee and payee." },
      { q: "What does the purchases book record?", a: "Only credit purchases of goods meant for resale." },
      { q: "What is a suspense account?", a: "A temporary account that holds the trial balance difference until the errors are found and corrected." },
      { q: "Which errors are rectified through the suspense account?", a: "One-sided errors (affecting only one account), such as wrong totalling or posting to one side only." },
      { q: "Capital vs revenue expenditure?", a: "Capital: benefit lasts more than one year (an asset). Revenue: benefit used up within the year (an expense)." },
      { q: "Fundamental accounting assumptions (AS 1)?", a: "Going concern, consistency and accrual." },
      { q: "What is a contingent liability?", a: "A possible obligation that depends on an uncertain future event. It is shown as a note, not recorded." },
      { q: "Provision vs reserve?", a: "A provision is a charge against profit; a reserve is an appropriation of profit." },
      { q: "Treatment of outstanding and prepaid expenses?", a: "Outstanding: add to the expense, show as a current liability. Prepaid: deduct from the expense, show as a current asset." },
      { q: "Profit under the statement of affairs method?", a: "Closing capital − Opening capital + Drawings − Additional capital." },
      { q: "Receipts & Payments A/c vs Income & Expenditure A/c?", a: "R&P: a summary of cash (real account, all receipts and payments). I&E: like a P&L (nominal account, only revenue items of the current year)." }
    ],
    cases: [
      {
        title: "The Café Challenge",
        scenario: "Priya opens a café. Here are her first transactions:<ol><li>Started the business with ₹1,00,000 cash.</li><li>Bought a coffee machine for ₹40,000 cash.</li><li>Bought supplies on credit from Fresh Farms for ₹10,000 (all used during the month).</li><li>Cash sales of ₹15,000.</li><li>Paid rent of ₹5,000.</li><li>Paid Fresh Farms ₹6,000.</li></ol>",
        questions: ["Which accounts are debited and credited in each transaction?", "What is the cash balance at the end?", "What are the total assets, liabilities and capital?", "Does the accounting equation balance?"],
        answer: "<b>Journal entries:</b><br>1. Cash A/c Dr 1,00,000 / To Capital A/c<br>2. Coffee Machine A/c Dr 40,000 / To Cash A/c<br>3. Purchases (Supplies) A/c Dr 10,000 / To Fresh Farms<br>4. Cash A/c Dr 15,000 / To Sales A/c<br>5. Rent A/c Dr 5,000 / To Cash A/c<br>6. Fresh Farms Dr 6,000 / To Cash A/c<br><br><b>Cash:</b> 1,00,000 − 40,000 + 15,000 − 5,000 − 6,000 = ₹64,000<br><b>Profit:</b> Sales 15,000 − Supplies 10,000 − Rent 5,000 = ₹0<br><b>Assets:</b> Cash 64,000 + Machine 40,000 = ₹1,04,000<br><b>Liabilities:</b> Fresh Farms 10,000 − 6,000 = ₹4,000<br><b>Capital:</b> 1,00,000 + 0 profit = ₹1,00,000<br>✔ 1,04,000 = 4,000 + 1,00,000. The equation balances!"
      },
      {
        title: "The Mismatched Bank Balance",
        scenario: "On 31 March, the cash book shows a bank balance of ₹25,000 (debit). The pass book shows a different figure. You find that:<ul><li>Cheques issued of ₹4,000 have not yet been presented.</li><li>Cheques deposited of ₹6,000 have not yet been cleared.</li><li>The bank credited interest of ₹500.</li><li>The bank charged ₹150 as fees.</li></ul>",
        questions: ["Which items should be added?", "Which items should be subtracted?", "What should the pass book balance be?"],
        answer: "Start with the cash book balance: ₹25,000<br><b>Add:</b> cheques not presented ₹4,000 + interest credited ₹500<br><b>Less:</b> cheques not cleared ₹6,000 + bank charges ₹150<br>25,000 + 4,000 + 500 − 6,000 − 150 = <b>₹23,350</b> (pass book balance)"
      }
    ]
  },

  /* ===================== BUSINESS LAWS ===================== */
  laws: {
    name: "Business Laws", short: "Laws", icon: "⚖️", color: "#ff7a59", section: "II",
    tagline: "Cases and courtroom",
    topics: [
      { n: "Indian Regulatory Framework", d: "RBI, SEBI, MCA, Ministry of Finance", p: "HIGH" },
      { n: "Indian Contract Act", d: "Meaning and essentials of a contract", p: "HIGH" },
      { n: "Offer and Acceptance", d: "Valid offer, acceptance, communication", p: "HIGH" },
      { n: "Consideration", d: "Meaning, rules and exceptions", p: "HIGH" },
      { n: "Capacity to Contract", d: "Minor, sound mind, disqualification", p: "HIGH" },
      { n: "Free Consent", d: "Coercion, undue influence, fraud, misrepresentation, mistake", p: "HIGH" },
      { n: "Void and Voidable Agreements", d: "Differences and examples", p: "HIGH" },
      { n: "Performance of Contract", d: "Who must perform, time and place", p: "MEDIUM" },
      { n: "Breach of Contract", d: "Remedies and damages", p: "HIGH" },
      { n: "Indemnity and Guarantee", d: "Parties and differences", p: "MEDIUM" },
      { n: "Bailment and Pledge", d: "Meaning, rights and duties", p: "MEDIUM" },
      { n: "Agency", d: "Principal, agent, authority", p: "MEDIUM" },
      { n: "Sale of Goods Act", d: "Sale versus agreement to sell", p: "HIGH" },
      { n: "Conditions and Warranties", d: "Differences and examples", p: "HIGH" },
      { n: "Unpaid Seller", d: "Rights of an unpaid seller", p: "MEDIUM" },
      { n: "Partnership", d: "Meaning, essentials, rights and duties", p: "MEDIUM" },
      { n: "LLP and Companies", d: "Basic characteristics and differences", p: "EXTRA" },
      { n: "Negotiable Instruments", d: "Cheques, bills of exchange, promissory notes", p: "EXTRA" }
    ],
    lessons: [
      {
        title: "Indian Regulatory Framework",
        explain: "Different bodies regulate different parts of India's economy and business world. Knowing who regulates what is a common source of easy MCQs.",
        terms: [
          "<b>RBI (Reserve Bank of India):</b> central bank; regulates banks, controls money supply and monetary policy, issues currency",
          "<b>SEBI:</b> regulates the securities (stock) market and protects investors",
          "<b>MCA (Ministry of Corporate Affairs):</b> administers the Companies Act, 2013 and the LLP Act, 2008",
          "<b>Ministry of Finance:</b> government finances, taxation and the Union Budget"
        ],
        examples: [
          { q: "A company wants to issue shares to the public. Which regulator mainly oversees the issue?", a: "<b>SEBI</b>, because it regulates the securities market." },
          { q: "Who decides the repo rate?", a: "The <b>RBI</b> (through its Monetary Policy Committee)." }
        ]
      },
      {
        title: "Essentials of a Valid Contract",
        explain: "The Indian Contract Act, 1872 governs contracts. Section 2(h) defines a contract as an agreement enforceable by law. So every contract is an agreement, but not every agreement is a contract. For example, a promise to go to the cinema with a friend is a social agreement, not a contract.",
        terms: [
          "Contract = Agreement + Enforceability by law",
          "Agreement = Offer + Acceptance",
          "Essentials (Section 10): free consent, competent parties, lawful consideration, lawful object, not expressly declared void",
          "Also required: an intention to create legal relations, certainty of meaning and possibility of performance"
        ],
        examples: [
          { q: "A father promises his son ₹500 pocket money. The son sues when it isn't paid. Is there a contract?", a: "<b>No.</b> This is a domestic or social arrangement. There is no intention to create legal relations (Balfour v. Balfour)." },
          { q: "A agrees to pay B ₹10,000 to beat up C. Is it a contract?", a: "<b>No.</b> The object is unlawful, so the agreement is void." }
        ]
      },
      {
        title: "Offer and Acceptance",
        explain: "An offer (proposal) is a willingness to do or not do something, made to obtain the other person's consent. An offer becomes a promise once it is accepted. An offer must be distinguished from an invitation to offer, such as price lists, goods displayed in a shop, or catalogues.",
        terms: [
          "A <b>general offer</b> is made to the public at large (Carlill v. Carbolic Smoke Ball Co.)",
          "You cannot accept an offer you don't know about (Lalman Shukla v. Gauri Dutt)",
          "Acceptance must be <b>absolute and unqualified</b>. A counter-offer rejects the original offer",
          "Communication of acceptance is complete against the proposer when it is put in the course of transmission",
          "An offer can be revoked at any time before the communication of acceptance is complete against the proposer"
        ],
        examples: [
          { q: "A shop displays a phone tagged at ₹15,000. Can a customer force the shop to sell it at that price?", a: "<b>No.</b> Goods displayed with prices are only an <b>invitation to offer</b>. The customer makes the offer, and the shop may accept or reject it." },
          { q: "A offers to sell his car for ₹3 lakh. B replies, 'I'll buy it for ₹2.5 lakh.' A refuses. B then says, 'Fine, ₹3 lakh.' Is A bound?", a: "<b>No.</b> B's counter-offer ended the original offer. B's later reply is a fresh offer, which A may accept or reject." }
        ]
      },
      {
        title: "Consideration",
        explain: "Consideration is the price for a promise: something done, not done, or promised in return, at the desire of the promisor (Section 2(d)). The general rule is 'no consideration, no contract' (Section 25), with some important exceptions.",
        terms: [
          "It must move at the <b>desire of the promisor</b>",
          "In India, it may move from the promisee <b>or any other person</b> (Chinnaya v. Ramayya)",
          "It may be past, present or future",
          "It need <b>not be adequate</b>, but it must have some value in the eyes of the law",
          "Exceptions: natural love and affection (written, registered, near relatives); compensation for past voluntary services; a written, signed promise to pay a time-barred debt; completed gifts; agency (Section 185)"
        ],
        examples: [
          { q: "A sells his ₹50,000 bike to B for ₹5,000, with free consent. Is the contract valid?", a: "<b>Yes.</b> Inadequate consideration does not make a contract void if consent is free, though a court may look at it as evidence of whether consent was free." },
          { q: "A promises in writing to pay a debt that is time-barred. Is this enforceable?", a: "<b>Yes</b>, if it is written and signed. This is an exception under Section 25(3)." }
        ]
      },
      {
        title: "Capacity & Free Consent",
        explain: "Section 11 says a person is competent to contract if they are a major (18 or over), of sound mind, and not disqualified by law. Consent must be free (Section 14): not caused by coercion, undue influence, fraud, misrepresentation or mistake.",
        terms: [
          "An agreement with a minor is <b>void ab initio</b> (Mohori Bibee v. Dharmodas Ghose)",
          "A minor can be a beneficiary. For necessaries supplied to a minor, the supplier is reimbursed from the minor's property (Section 68)",
          "<b>Coercion (Sec 15):</b> committing or threatening an act forbidden by the Indian Penal Code (now the Bharatiya Nyaya Sanhita), or unlawfully detaining property",
          "<b>Undue influence (Sec 16):</b> one party dominates the other's will and uses that position unfairly",
          "Coercion, undue influence, fraud and misrepresentation make a contract <b>voidable</b>",
          "A bilateral mistake of an essential fact makes the agreement <b>void</b> (Sec 20)"
        ],
        examples: [
          { q: "A threatens to shoot B unless B sells his house to A. B agrees. Status of the contract?", a: "<b>Voidable</b> at B's option, because B's consent was obtained by coercion." },
          { q: "A agrees to buy B's horse, but unknown to both, the horse had died. Status?", a: "<b>Void.</b> Both parties are mistaken about an essential fact (the existence of the subject matter)." }
        ]
      },
      {
        title: "Void, Voidable & Breach of Contract",
        explain: "It's important to know the difference between these terms. When a contract is broken, the injured party has remedies. The main remedy is compensation (damages) under Section 73.",
        terms: [
          "<b>Void agreement (Sec 2(g)):</b> not enforceable from the start",
          "<b>Voidable contract (Sec 2(i)):</b> enforceable at the option of one party only",
          "<b>Void contract (Sec 2(j)):</b> valid when made, but later becomes unenforceable",
          "Expressly void: restraint of marriage (Sec 26), restraint of trade (Sec 27), wagering agreements (Sec 30)",
          "Remedies: damages, rescission, specific performance, injunction, quantum meruit",
          "Hadley v. Baxendale: damages only for losses that arise naturally or were in the contemplation of both parties. Remote losses are not compensated"
        ],
        examples: [
          { q: "A bets B ₹1,000 that India will win a match. India wins but B refuses to pay. Can A sue?", a: "<b>No.</b> Wagering agreements are void under Section 30." },
          { q: "A carrier delays delivering a broken mill shaft. The mill owner claims lost profits that the carrier never knew about. Recoverable?", a: "<b>No.</b> These are remote damages that were not in the contemplation of both parties (Hadley v. Baxendale)." }
        ]
      },
      {
        title: "Indemnity, Guarantee, Bailment, Pledge & Agency",
        explain: "These are special contracts in the Contract Act. Questions often focus on the number of parties and on definitions.",
        terms: [
          "<b>Indemnity (Sec 124):</b> one party promises to save the other from loss. Two parties: indemnifier and indemnity holder",
          "<b>Guarantee (Sec 126):</b> a promise to perform or discharge a third person's liability if they default. Three parties: surety, principal debtor, creditor",
          "<b>Bailment (Sec 148):</b> delivery of goods for a purpose, to be returned afterwards. Bailor gives, bailee receives",
          "<b>Pledge (Sec 172):</b> bailment of goods as security for a debt. Pawnor and pawnee",
          "<b>Agent (Sec 182):</b> a person employed to act on behalf of another (the principal)"
        ],
        examples: [
          { q: "Ravi gives his watch to a repairer. What contract is this?", a: "<b>Bailment.</b> Ravi is the bailor and the repairer is the bailee." },
          { q: "C lends to D, and E promises to repay if D defaults. Name the parties.", a: "C = creditor, D = principal debtor, E = surety. This is a <b>contract of guarantee</b>." }
        ]
      },
      {
        title: "Sale of Goods Act, 1930",
        explain: "This Act deals with contracts for the sale of goods. The key distinctions are sale versus agreement to sell, and condition versus warranty.",
        terms: [
          "<b>Sale:</b> ownership passes immediately (an executed contract)",
          "<b>Agreement to sell:</b> ownership passes in the future or when conditions are met (an executory contract)",
          "<b>Condition:</b> essential to the main purpose. Breach allows the buyer to reject the goods (repudiate)",
          "<b>Warranty:</b> collateral to the main purpose. Breach allows a claim for damages only",
          "<b>Caveat emptor:</b> let the buyer beware (subject to exceptions)",
          "Unpaid seller's rights against the goods: lien, stoppage in transit, resale. Against the buyer: suit for price, damages"
        ],
        examples: [
          { q: "A buys a car specifically for racing, and the dealer knows this. The car can't exceed 60 km/h. Remedy?", a: "Fitness for the stated purpose is a <b>condition</b>, so A can <b>reject the car</b> and claim a refund." },
          { q: "A car is sold with a promise that the stereo works, but the stereo fails. Remedy?", a: "This is a <b>warranty</b> (collateral term), so the buyer can claim <b>damages</b> only, not return the car." }
        ]
      },
      {
        title: "Partnership, LLP, Companies & Negotiable Instruments",
        explain: "These are the basics of business forms and instruments. A partnership is the relation between persons who agree to share the profits of a business carried on by all or any of them acting for all (Partnership Act, 1932, Section 4).",
        terms: [
          "Partnership: agreement, business, sharing of profits, mutual agency. Partners have unlimited liability",
          "LLP (LLP Act, 2008): a separate legal entity with limited liability for partners",
          "Company (Companies Act, 2013): a separate legal entity, perpetual succession, limited liability (usually)",
          "Negotiable Instruments Act, 1881: promissory note, bill of exchange, cheque",
          "A cheque is a bill of exchange drawn on a specified banker and payable on demand"
        ],
        examples: [
          { q: "Can partners of an ordinary partnership firm lose their personal property for firm debts?", a: "<b>Yes.</b> Partners have unlimited liability. In an LLP, liability is limited." },
          { q: "Which instrument is a PROMISE to pay, not an order?", a: "A <b>promissory note</b>. A bill of exchange and a cheque are orders to pay." }
        ]
      }
    ],
    mcqs: [
      { q: "Under Section 2(h) of the Indian Contract Act, a contract is:", options: ["Any promise", "An agreement enforceable by law", "A social agreement", "An offer"], answer: 1, explain: "Section 2(h): an agreement enforceable by law is a contract." },
      { q: "A price list displayed in a shop is:", options: ["An offer", "An acceptance", "An invitation to offer", "A contract"], answer: 2, explain: "Displays, catalogues and price lists invite customers to make offers." },
      { q: "An agreement with a minor is:", options: ["Valid", "Voidable", "Void ab initio", "Illegal"], answer: 2, explain: "Mohori Bibee v. Dharmodas Ghose: an agreement with a minor is void from the beginning." },
      { q: "In India, consideration may move from:", options: ["The promisee only", "The promisee or any other person", "The promisor only", "The court"], answer: 1, explain: "Section 2(d) and Chinnaya v. Ramayya: it may move from the promisee or any other person." },
      { q: "A contract caused by coercion is:", options: ["Void", "Valid", "Voidable at the option of the party coerced", "Illegal"], answer: 2, explain: "Section 19: consent caused by coercion makes the contract voidable at the option of the aggrieved party." },
      { q: "When both parties are mistaken about a fact essential to the agreement, the agreement is:", options: ["Valid", "Voidable", "Void", "Enforceable"], answer: 2, explain: "Section 20: a bilateral mistake of essential fact makes the agreement void." },
      { q: "How many parties are there in a contract of guarantee?", options: ["Two", "Three", "Four", "One"], answer: 1, explain: "Surety, principal debtor and creditor." },
      { q: "Bailment of goods as security for payment of a debt is called:", options: ["Indemnity", "Pledge", "Agency", "Guarantee"], answer: 1, explain: "Section 172 defines a pledge." },
      { q: "Breach of a warranty entitles the buyer to:", options: ["Reject the goods", "Claim damages only", "Cancel the contract", "Nothing"], answer: 1, explain: "A warranty is collateral, so only damages can be claimed." },
      { q: "In an 'agreement to sell', ownership passes:", options: ["Immediately", "Never", "At a future time or when conditions are fulfilled", "Only on payment in cash"], answer: 2, explain: "An agreement to sell is executory. Ownership passes later." },
      { q: "Which of these is NOT a right of the unpaid seller against the goods?", options: ["Lien", "Stoppage in transit", "Resale", "Suit for price"], answer: 3, explain: "A suit for price is a right against the buyer personally, not against the goods." },
      { q: "The leading case on remoteness of damages is:", options: ["Carlill v. Carbolic Smoke Ball Co.", "Hadley v. Baxendale", "Balfour v. Balfour", "Mohori Bibee v. Dharmodas Ghose"], answer: 1, explain: "Hadley v. Baxendale set out the rules for ordinary versus remote damages." },
      { q: "The regulator of India's securities market is:", options: ["RBI", "SEBI", "MCA", "IRDAI"], answer: 1, explain: "SEBI regulates the securities market and protects investors." },
      { q: "An agreement in restraint of marriage (of a person other than a minor) is:", options: ["Valid", "Voidable", "Void", "Valid if in writing"], answer: 2, explain: "Section 26 declares such agreements void." },
      { q: "Carlill v. Carbolic Smoke Ball Co. is related to:", options: ["General offer", "Minor's agreement", "Consideration", "Breach of contract"], answer: 0, explain: "It established that a general offer to the public can be accepted by anyone who performs its conditions." }
    ],
    flashcards: [
      { q: "Contract = ?", a: "Agreement + Enforceability by law (Section 2(h))" },
      { q: "At what age does a person become a major in India?", a: "18 years. An agreement with a minor is void ab initio." },
      { q: "Name three exceptions to 'no consideration, no contract'.", a: "Natural love and affection; past voluntary service; a promise to pay a time-barred debt (others: gifts, agency)." },
      { q: "Condition vs warranty?", a: "Condition = essential, so breach allows rejection. Warranty = collateral, so breach allows damages only." },
      { q: "Parties to a guarantee?", a: "Surety, principal debtor and creditor." },
      { q: "What does 'caveat emptor' mean?", a: "Let the buyer beware." },
      { q: "Void agreement vs voidable contract?", a: "Void = never enforceable. Voidable = enforceable at the option of one party." },
      { q: "What does SEBI regulate?", a: "The securities (stock) market." }
    ],
    cases: [
      {
        title: "The Laptop Dispute",
        scenario: "A promises to sell B a laptop for ₹30,000. B accepts. Before the sale, A discovers that the laptop is worth ₹50,000 and refuses to sell.",
        questions: ["Was there an offer?", "Was there acceptance?", "Was there consideration?", "Can A simply withdraw?"],
        answer: "<b>1. Offer:</b> Yes. A proposed to sell the laptop for ₹30,000.<br><b>2. Acceptance:</b> Yes. B accepted absolutely, so a binding contract was formed.<br><b>3. Consideration:</b> Yes. ₹30,000 in exchange for the laptop. Consideration need not be adequate, so it doesn't matter that the laptop is worth more.<br><b>4. Can A withdraw?</b> No. An offer can only be revoked before acceptance. Discovering a better price is not a legal excuse. If A refuses, it is a <b>breach of contract</b> and B can claim damages under Section 73."
      },
      {
        title: "The Minor's Loan",
        scenario: "Rohan, aged 16, lies about his age and borrows ₹50,000 from a moneylender, signing a promissory note. He later refuses to repay.",
        questions: ["Is the agreement valid?", "Can the lender use Rohan's lie about his age to enforce it?", "What can the lender do?"],
        answer: "<b>1.</b> No. An agreement with a minor is <b>void ab initio</b> (Mohori Bibee v. Dharmodas Ghose).<br><b>2.</b> No. A minor's misrepresentation of age does not make the agreement enforceable. There is no estoppel against a minor.<br><b>3.</b> The lender cannot sue for repayment. Where a minor obtains property by fraud and it can still be traced, a court may order the specific property to be returned (restitution), but the loan contract itself cannot be enforced."
      }
    ]
  },

  /* ===================== QUANTITATIVE APTITUDE ===================== */
  quant: {
    name: "Quantitative Aptitude", short: "Quant", icon: "🧮", color: "#18b5a4", section: "III",
    tagline: "Maths and logic games",
    topics: [
      { g: "Business Mathematics", n: "Percentages", d: "Percentage change, successive changes", p: "HIGH" },
      { g: "Business Mathematics", n: "Ratio and Proportion", d: "Direct and inverse proportion, business applications", p: "HIGH" },
      { g: "Business Mathematics", n: "Indices and Logarithms", d: "Laws of exponents, logarithm basics", p: "MEDIUM" },
      { g: "Business Mathematics", n: "Equations", d: "Linear, simultaneous and quadratic equations", p: "HIGH" },
      { g: "Business Mathematics", n: "Linear Inequalities", d: "Solving inequalities", p: "MEDIUM" },
      { g: "Business Mathematics", n: "Mathematics of Finance", d: "Simple and compound interest", p: "HIGH" },
      { g: "Business Mathematics", n: "Present and Future Value", d: "Basic financial calculations", p: "MEDIUM" },
      { g: "Business Mathematics", n: "Permutations and Combinations", d: "Counting arrangements and selections", p: "MEDIUM" },
      { g: "Business Mathematics", n: "Sequences and Series", d: "Arithmetic and geometric progressions", p: "MEDIUM" },
      { g: "Business Mathematics", n: "Sets and Functions", d: "Sets, relations, functions", p: "MEDIUM" },
      { g: "Business Mathematics", n: "Calculus", d: "Basic limits, differentiation and integration", p: "EXTRA" },
      { g: "Logical Reasoning", n: "Number Series", d: "Find the missing number", p: "HIGH" },
      { g: "Logical Reasoning", n: "Odd One Out", d: "Identify patterns", p: "HIGH" },
      { g: "Logical Reasoning", n: "Coding and Decoding", d: "Letter and number patterns", p: "HIGH" },
      { g: "Logical Reasoning", n: "Direction Sense", d: "Movement and orientation", p: "HIGH" },
      { g: "Logical Reasoning", n: "Blood Relations", d: "Family relationship puzzles", p: "HIGH" },
      { g: "Logical Reasoning", n: "Seating Arrangements", d: "Linear and circular arrangements", p: "MEDIUM" },
      { g: "Statistics", n: "Data Presentation", d: "Tables, charts, frequency distributions", p: "HIGH" },
      { g: "Statistics", n: "Mean, Median and Mode", d: "Calculations and interpretation", p: "HIGH" },
      { g: "Statistics", n: "Measures of Dispersion", d: "Range, variance, standard deviation", p: "MEDIUM" },
      { g: "Statistics", n: "Probability", d: "Basic probability rules", p: "HIGH" },
      { g: "Statistics", n: "Theoretical Distributions", d: "Basic probability distributions", p: "EXTRA" },
      { g: "Statistics", n: "Correlation", d: "Positive, negative and zero correlation", p: "MEDIUM" },
      { g: "Statistics", n: "Regression", d: "Basic interpretation", p: "EXTRA" },
      { g: "Statistics", n: "Index Numbers", d: "Price and quantity index basics", p: "MEDIUM" },
      { g: "Statistics", n: "Sampling", d: "Population, sample, sampling methods", p: "MEDIUM" }
    ],
    lessons: [
      {
        title: "Percentages",
        explain: "A percentage means 'per hundred'. Business questions often involve percentage increases, decreases and successive changes (one change after another).",
        terms: [
          "% change = (New − Old) ÷ Old × 100",
          "Successive changes of a% and b%: net change = a + b + (a × b ÷ 100). Use negative numbers for decreases",
          "An increase of x% means multiplying by (1 + x/100)"
        ],
        examples: [
          { q: "A price rises by 20% and then falls by 20%. What is the net change?", a: "20 + (−20) + (20 × −20 ÷ 100) = −4 → a <b>4% decrease</b>" },
          { q: "A salary goes from ₹40,000 to ₹46,000. What is the percentage increase?", a: "(46,000 − 40,000) ÷ 40,000 × 100 = <b>15%</b>" }
        ]
      },
      {
        title: "Ratio and Proportion",
        explain: "A ratio compares two quantities of the same kind. Four numbers are in proportion when a : b = c : d.",
        terms: [
          "If a : b = c : d, then a × d = b × c (product of extremes = product of means)",
          "Mean proportional of a and b = √(a × b)",
          "To divide an amount in the ratio a : b : c, each share = amount × (its part ÷ total parts)",
          "Inverse proportion: when one quantity increases, the other decreases (e.g. more workers → fewer days)"
        ],
        examples: [
          { q: "Divide ₹12,000 in the ratio 2 : 3 : 5.", a: "Total parts = 10. Shares: ₹2,400, ₹3,600 and ₹6,000." },
          { q: "Find the mean proportional of 4 and 9.", a: "√(4 × 9) = √36 = <b>6</b>" }
        ]
      },
      {
        title: "Simple & Compound Interest",
        explain: "Simple interest is calculated only on the original principal. Compound interest is calculated on the principal plus the interest already added, so it grows faster.",
        terms: [
          "SI = P × R × T ÷ 100",
          "Compound amount A = P(1 + R/100)ⁿ, and CI = A − P",
          "For 2 years: CI − SI = P(R/100)²",
          "Future value = PV(1 + r)ⁿ; Present value = FV ÷ (1 + r)ⁿ"
        ],
        examples: [
          { q: "₹10,000 at 10% per annum for 2 years. Find the SI and the CI.", a: "SI = 10,000 × 10 × 2 ÷ 100 = <b>₹2,000</b>. A = 10,000 × 1.1² = 12,100, so CI = <b>₹2,100</b>" },
          { q: "Check the difference using the shortcut.", a: "CI − SI = 10,000 × (0.1)² = <b>₹100</b> ✔" }
        ]
      },
      {
        title: "Equations & Inequalities",
        explain: "An equation shows that two expressions are equal. Linear equations have the variable raised to the power 1. Quadratic equations have the form ax² + bx + c = 0.",
        terms: [
          "Quadratic formula: x = [−b ± √(b² − 4ac)] ÷ 2a",
          "Sum of roots = −b/a; product of roots = c/a",
          "Simultaneous equations: solve by substitution or elimination",
          "Inequalities: when you multiply or divide by a negative number, flip the sign (< becomes >)"
        ],
        examples: [
          { q: "Solve x² − 5x + 6 = 0.", a: "Factorise: (x − 2)(x − 3) = 0, so <b>x = 2 or x = 3</b>. Check: sum 5 = −(−5)/1 ✔, product 6 = 6/1 ✔" },
          { q: "Solve x + y = 10 and x − y = 4.", a: "Add the equations: 2x = 14, so x = 7 and <b>y = 3</b>" }
        ]
      },
      {
        title: "Indices & Logarithms",
        explain: "Indices (powers) show repeated multiplication. A logarithm is the reverse of a power: if aˣ = N, then logₐN = x.",
        terms: [
          "aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1; a⁻ⁿ = 1/aⁿ",
          "log(m × n) = log m + log n; log(m ÷ n) = log m − log n",
          "log(mⁿ) = n log m; logₐa = 1; log 1 = 0",
          "Change of base: logₐb = log b ÷ log a"
        ],
        examples: [
          { q: "Simplify 2³ × 2⁴ ÷ 2⁵.", a: "2³⁺⁴⁻⁵ = 2² = <b>4</b>" },
          { q: "Find log₂ 32.", a: "2⁵ = 32, so log₂32 = <b>5</b>" }
        ]
      },
      {
        title: "Permutations, Combinations & Sequences",
        explain: "In a permutation, order matters (arrangements). In a combination, order does not matter (selections). Sequences follow a pattern: an AP adds a fixed number each time, and a GP multiplies by a fixed number each time.",
        terms: [
          "n! = n × (n − 1) × … × 1; 0! = 1",
          "ⁿPᵣ = n! ÷ (n − r)!; ⁿCᵣ = n! ÷ [r!(n − r)!]",
          "Arrangements with repeated letters: n! ÷ (p! × q! …)",
          "AP: tₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d]",
          "GP: tₙ = arⁿ⁻¹; Sₙ = a(rⁿ − 1) ÷ (r − 1)"
        ],
        examples: [
          { q: "In how many ways can a team of 2 be chosen from 5 people?", a: "⁵C₂ = 5! ÷ (2! × 3!) = <b>10</b>" },
          { q: "Find the 10th term of the AP 3, 7, 11, …", a: "a = 3, d = 4: t₁₀ = 3 + 9 × 4 = <b>39</b>" }
        ]
      },
      {
        title: "Logical Reasoning",
        explain: "Reasoning questions test pattern spotting. Look for differences between terms, squares and cubes, alternating patterns and letter positions (A = 1 … Z = 26).",
        terms: [
          "<b>Number series:</b> check differences, then differences of differences, then multiplication patterns",
          "<b>Coding:</b> compare letter positions between the word and its code",
          "<b>Directions:</b> draw a quick sketch. Use Pythagoras for the straight-line distance",
          "<b>Blood relations:</b> draw a family tree. Use + for male, − for female"
        ],
        examples: [
          { q: "Find the next number: 2, 6, 12, 20, 30, ?", a: "Differences: 4, 6, 8, 10, so the next difference is 12 → <b>42</b> (pattern n × (n + 1))" },
          { q: "A walks 3 km north and then 4 km east. How far is A from the start?", a: "√(3² + 4²) = √25 = <b>5 km</b>" }
        ]
      },
      {
        title: "Statistics: Averages & Dispersion",
        explain: "Measures of central tendency (mean, median, mode) describe the centre of the data. Measures of dispersion (range, variance, standard deviation) describe how spread out the data is.",
        terms: [
          "Mean = Sum ÷ Number of items",
          "Median = middle value of the sorted data (for an even count, the average of the two middle values)",
          "Mode = the most frequent value; empirical relation: Mode = 3 Median − 2 Mean",
          "Range = Highest − Lowest; Variance = average of the squared deviations from the mean; SD = √Variance",
          "Correlation (r) lies between −1 and +1"
        ],
        examples: [
          { q: "Find the mean and median of 4, 8, 6, 2, 10.", a: "Mean = 30 ÷ 5 = <b>6</b>. Sorted: 2, 4, 6, 8, 10 → Median = <b>6</b>" },
          { q: "Find the standard deviation of the same data.", a: "Deviations: −2, 2, 0, −4, 4 → squares 4, 4, 0, 16, 16 = 40. Variance = 40 ÷ 5 = 8. SD = √8 ≈ <b>2.83</b>" }
        ]
      },
      {
        title: "Probability",
        explain: "Probability measures how likely an event is, on a scale from 0 (impossible) to 1 (certain).",
        terms: [
          "P(E) = Favourable outcomes ÷ Total outcomes",
          "P(not E) = 1 − P(E)",
          "P(A or B) = P(A) + P(B) − P(A and B)",
          "Two dice have 36 outcomes; two coins have 4; one card is drawn from 52"
        ],
        examples: [
          { q: "Two dice are thrown. What is the probability that the sum is 7?", a: "Pairs: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1) = 6 outcomes. 6 ÷ 36 = <b>1/6</b>" },
          { q: "A card is drawn from a deck. What is the probability of a king or a heart?", a: "4/52 + 13/52 − 1/52 = 16/52 = <b>4/13</b>" }
        ]
      }
    ],
    mcqs: [
      { q: "A price increases by 20% and then decreases by 20%. The net effect is:", options: ["No change", "4% increase", "4% decrease", "2% decrease"], answer: 2, explain: "20 − 20 + (20 × −20)/100 = −4%." },
      { q: "₹1,200 is divided in the ratio 1 : 2 : 3. The largest share is:", options: ["₹400", "₹600", "₹500", "₹800"], answer: 1, explain: "Total parts 6, so 1,200 × 3/6 = ₹600." },
      { q: "Simple interest on ₹5,000 at 8% per annum for 3 years is:", options: ["₹1,000", "₹1,200", "₹1,400", "₹1,300"], answer: 1, explain: "5,000 × 8 × 3 ÷ 100 = ₹1,200." },
      { q: "Compound interest on ₹10,000 at 10% per annum for 2 years is:", options: ["₹2,000", "₹2,100", "₹2,200", "₹1,100"], answer: 1, explain: "10,000 × 1.1² = 12,100, so CI = ₹2,100." },
      { q: "The roots of x² − 7x + 12 = 0 are:", options: ["2 and 6", "3 and 4", "−3 and −4", "1 and 12"], answer: 1, explain: "(x − 3)(x − 4) = 0." },
      { q: "log 1 (to any valid base) equals:", options: ["1", "0", "10", "Undefined"], answer: 1, explain: "a⁰ = 1 for any base a, so log 1 = 0." },
      { q: "The value of ⁵C₂ is:", options: ["20", "10", "5", "25"], answer: 1, explain: "5! ÷ (2! × 3!) = 120 ÷ 12 = 10." },
      { q: "In how many ways can the letters of the word BOOK be arranged?", options: ["24", "12", "6", "16"], answer: 1, explain: "4! ÷ 2! (O repeats) = 24 ÷ 2 = 12." },
      { q: "The 10th term of the AP 3, 7, 11, … is:", options: ["39", "43", "40", "35"], answer: 0, explain: "3 + (10 − 1) × 4 = 39." },
      { q: "Find the next number: 2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "36"], answer: 1, explain: "Differences increase by 2: 4, 6, 8, 10, 12 → 30 + 12 = 42." },
      { q: "If CAT is coded as DBU, then DOG is coded as:", options: ["EPH", "CNF", "EPI", "FQI"], answer: 0, explain: "Each letter moves forward by 1: D→E, O→P, G→H." },
      { q: "A man walks 6 km north, turns right and walks 8 km. How far is he from the start?", options: ["14 km", "10 km", "2 km", "12 km"], answer: 1, explain: "√(6² + 8²) = √100 = 10 km." },
      { q: "A is the brother of B. B is the daughter of C. How is A related to C?", options: ["Brother", "Father", "Son", "Nephew"], answer: 2, explain: "A and B are siblings and children of C. A is male, so A is C's son." },
      { q: "The median of 2, 9, 4, 7, 5 is:", options: ["4", "5", "7", "5.4"], answer: 1, explain: "Sorted: 2, 4, 5, 7, 9. The middle value is 5." },
      { q: "Two dice are thrown. The probability of getting a sum of 7 is:", options: ["1/6", "1/12", "7/36", "1/9"], answer: 0, explain: "6 favourable outcomes out of 36 = 1/6." }
    ],
    flashcards: [
      { q: "Simple interest formula?", a: "SI = P × R × T ÷ 100" },
      { q: "Compound amount formula?", a: "A = P(1 + R/100)ⁿ" },
      { q: "ⁿPᵣ formula?", a: "n! ÷ (n − r)!" },
      { q: "ⁿCᵣ formula?", a: "n! ÷ [r! × (n − r)!]" },
      { q: "nth term of an AP?", a: "tₙ = a + (n − 1)d" },
      { q: "Empirical relation between mean, median and mode?", a: "Mode = 3 Median − 2 Mean" },
      { q: "Range of the correlation coefficient?", a: "From −1 to +1" },
      { q: "P(A or B) = ?", a: "P(A) + P(B) − P(A and B)" }
    ],
    cases: [
      {
        title: "The Mini Stock Market",
        scenario: "You both buy 100 shares of 'ChaiCo' at ₹200 each. In week 1 the price rises 10%. In week 2 it falls 10%.",
        questions: ["What is the price after week 1?", "What is the price after week 2?", "What is your total profit or loss?", "Why isn't the answer 'no change'?"],
        answer: "Week 1: 200 × 1.10 = <b>₹220</b><br>Week 2: 220 × 0.90 = <b>₹198</b><br>Value: 100 × 198 = ₹19,800 versus a cost of ₹20,000, so a <b>loss of ₹200 (1%)</b><br>The 10% fall is calculated on a bigger number (₹220), so it removes more than the 10% rise added. Successive change: 10 − 10 + (10 × −10)/100 = −1%."
      },
      {
        title: "The Class Marks Detective",
        scenario: "Seven students scored these marks out of 25: 12, 15, 11, 18, 15, 20, 14.",
        questions: ["Find the mean.", "Find the median.", "Find the mode.", "Find the range."],
        answer: "Sum = 105, so <b>Mean = 105 ÷ 7 = 15</b><br>Sorted: 11, 12, 14, 15, 15, 18, 20 → <b>Median = 15</b> (4th value)<br><b>Mode = 15</b> (appears twice)<br><b>Range = 20 − 11 = 9</b><br>Mean = median = mode here, which suggests the data is fairly symmetrical."
      }
    ]
  },

  /* ===================== BUSINESS ECONOMICS ===================== */
  economics: {
    name: "Business Economics", short: "Economics", icon: "📈", color: "#f5b700", section: "IV",
    tagline: "Market simulations",
    topics: [
      { n: "Introduction to Economics", d: "Microeconomics, macroeconomics, scarcity and choice", p: "HIGH" },
      { n: "Basic Economic Problems", d: "What, how and for whom to produce", p: "HIGH" },
      { n: "Demand", d: "Law of demand, demand curve, determinants", p: "HIGH" },
      { n: "Elasticity of Demand", d: "Price, income and cross elasticity", p: "HIGH" },
      { n: "Consumer Behaviour", d: "Utility, marginal utility, consumer equilibrium", p: "MEDIUM" },
      { n: "Supply", d: "Law of supply, determinants, supply curve", p: "HIGH" },
      { n: "Market Equilibrium", d: "Demand and supply interaction, price determination", p: "HIGH" },
      { n: "Production", d: "Factors of production, production function", p: "MEDIUM" },
      { n: "Cost", d: "Fixed, variable, average and marginal costs", p: "HIGH" },
      { n: "Market Structures", d: "Perfect competition, monopoly, oligopoly, monopolistic competition", p: "HIGH" },
      { n: "Business Cycles", d: "Boom, recession, depression, recovery", p: "MEDIUM" },
      { n: "National Income", d: "GDP, GNP, NNP, national income calculation", p: "HIGH" },
      { n: "Public Finance", d: "Government revenue, expenditure, fiscal policy", p: "MEDIUM" },
      { n: "Money and Banking", d: "Functions of money, RBI, monetary policy", p: "HIGH" },
      { n: "International Trade", d: "Imports, exports, exchange rates, trade restrictions", p: "MEDIUM" },
      { n: "Indian Economy", d: "Broad structure and major economic sectors", p: "MEDIUM" }
    ],
    lessons: [
      {
        title: "Introduction & Basic Economic Problems",
        explain: "Economics studies how people make choices when resources are scarce but wants are unlimited. Microeconomics looks at individual units (a consumer, a firm or a market). Macroeconomics looks at the whole economy (national income, inflation, unemployment).",
        terms: [
          "<b>Scarcity</b> is the root of all economic problems",
          "<b>Opportunity cost:</b> the value of the next best alternative given up",
          "Central problems: <b>what</b> to produce, <b>how</b> to produce and <b>for whom</b> to produce",
          "Economic systems: capitalist (market), socialist (state) and mixed. India is a mixed economy"
        ],
        examples: [
          { q: "You spend your evening studying instead of working a ₹500 shift. What is your opportunity cost?", a: "The <b>₹500</b> you gave up (the next best alternative)." },
          { q: "Is the study of India's inflation rate micro or macro?", a: "<b>Macroeconomics</b>, because it concerns the whole economy." }
        ]
      },
      {
        title: "Demand",
        explain: "Demand is the quantity of a good that consumers are willing and able to buy at different prices. The law of demand says that, other things being equal, price and quantity demanded are inversely related.",
        terms: [
          "Determinants: price, income, prices of related goods, tastes, expectations, population",
          "<b>Movement along</b> the curve: caused by a change in the good's own price (expansion or contraction)",
          "<b>Shift</b> of the curve: caused by other factors (increase or decrease in demand)",
          "Exceptions: Giffen goods, Veblen (status) goods, expectation of future price rises",
          "<b>Normal good:</b> demand rises with income. <b>Inferior good:</b> demand falls as income rises"
        ],
        examples: [
          { q: "Incomes rise and people buy more cars at the same price. Movement or shift?", a: "A <b>rightward shift</b> (increase in demand), because the cause is income, not price." },
          { q: "Why do people buy more gold when they expect its price to rise further?", a: "<b>Expectations</b> of future price rises are an exception to the law of demand." }
        ]
      },
      {
        title: "Elasticity of Demand",
        explain: "Elasticity measures how strongly quantity demanded responds to a change in price, income or the price of another good.",
        terms: [
          "Price elasticity Ep = % change in Qd ÷ % change in price (ignore the minus sign)",
          "Ep > 1 elastic; Ep < 1 inelastic; Ep = 1 unitary; Ep = 0 perfectly inelastic; Ep = ∞ perfectly elastic",
          "Income elasticity: positive for normal goods, <b>negative for inferior goods</b>",
          "Cross elasticity: <b>positive for substitutes</b> (tea and coffee), <b>negative for complements</b> (car and petrol)",
          "If demand is elastic, a price cut increases total expenditure"
        ],
        examples: [
          { q: "Price rises by 10% and quantity demanded falls by 20%. Find Ep.", a: "20 ÷ 10 = <b>2 → elastic</b>" },
          { q: "Salt's price doubles but people buy almost the same amount. What type of elasticity?", a: "<b>Highly inelastic</b>. Salt is a necessity, has no close substitutes, and takes a tiny share of the budget." }
        ]
      },
      {
        title: "Supply & Market Equilibrium",
        explain: "Supply is the quantity producers are willing to sell at different prices. The law of supply says that price and quantity supplied are directly related. The market reaches equilibrium where quantity demanded equals quantity supplied.",
        terms: [
          "Determinants of supply: price, cost of inputs, technology, taxes and subsidies, prices of other goods",
          "Equilibrium: Qd = Qs",
          "Excess demand (shortage) pushes the price up; excess supply (surplus) pushes the price down",
          "Demand rises → price and quantity both rise. Supply rises → price falls, quantity rises"
        ],
        examples: [
          { q: "Qd = 100 − 2P and Qs = 20 + 2P. Find the equilibrium.", a: "100 − 2P = 20 + 2P → 4P = 80 → <b>P = 20</b>, Q = 100 − 40 = <b>60</b>" },
          { q: "A drought destroys half the onion crop. What happens to onion prices?", a: "Supply falls (shifts left), so the <b>price rises</b> and the quantity traded falls." }
        ]
      },
      {
        title: "Consumer Behaviour & Production",
        explain: "Utility is the satisfaction a consumer gets from consuming a good. Production theory explains how inputs are turned into output.",
        terms: [
          "<b>Law of diminishing marginal utility:</b> each extra unit gives less additional satisfaction",
          "Total utility is at its maximum when marginal utility = 0",
          "Consumer equilibrium (two goods): MUx ÷ Px = MUy ÷ Py",
          "Factors of production: land (rent), labour (wages), capital (interest), entrepreneur (profit)",
          "<b>Law of variable proportions:</b> increasing, then diminishing, then negative returns to a variable factor (short run)",
          "<b>Returns to scale:</b> all inputs change together (long run)"
        ],
        examples: [
          { q: "The first glass of water gives 10 utils, the 2nd gives 6 and the 3rd gives 2. Total utility and the trend?", a: "TU = 18. MU is falling, which illustrates <b>diminishing marginal utility</b>." },
          { q: "Which factor of production earns profit?", a: "The <b>entrepreneur</b>." }
        ]
      },
      {
        title: "Cost",
        explain: "Costs are the expenses of production. In the short run, some costs are fixed (they don't change with output) and some are variable.",
        terms: [
          "TC = TFC + TVC",
          "AC = TC ÷ Q; AFC = TFC ÷ Q (keeps falling as output rises)",
          "MC = TCₙ − TCₙ₋₁ (the extra cost of one more unit)",
          "The MC curve cuts the AC curve at AC's minimum point",
          "Examples: rent is a fixed cost; raw materials are a variable cost"
        ],
        examples: [
          { q: "TC at 10 units = ₹500 and at 11 units = ₹540. Find the MC of the 11th unit.", a: "540 − 500 = <b>₹40</b>" },
          { q: "TFC = ₹1,000. What is AFC at 50 units and at 100 units?", a: "₹20 and ₹10. <b>AFC keeps falling</b> as output increases." }
        ]
      },
      {
        title: "Market Structures",
        explain: "Markets are classified by the number of sellers, the type of product and how much control firms have over price. For every firm, profit is maximised where MR = MC (with MC rising).",
        terms: [
          "<b>Perfect competition:</b> many sellers, homogeneous product, free entry; the firm is a price taker; AR = MR = Price",
          "<b>Monopoly:</b> a single seller, no close substitutes, barriers to entry; the firm is a price maker",
          "<b>Monopolistic competition:</b> many sellers, differentiated products, selling costs (advertising)",
          "<b>Oligopoly:</b> a few sellers who are interdependent (e.g. the kinked demand curve)",
          "Price discrimination: charging different prices to different buyers for the same product"
        ],
        examples: [
          { q: "Shampoo brands compete with packaging and ads. Which market structure?", a: "<b>Monopolistic competition</b> (differentiated products, selling costs)." },
          { q: "Indian telecom has a few big firms that react to each other's tariffs. Which structure?", a: "<b>Oligopoly.</b> The key feature is interdependence." }
        ]
      },
      {
        title: "National Income & Business Cycles",
        explain: "National income measures the total value of goods and services produced by a country's residents. Business cycles are the recurring ups and downs in economic activity.",
        terms: [
          "GDP = value of final goods and services produced within the domestic territory",
          "GNP = GDP + Net factor income from abroad (NFIA)",
          "NNP = GNP − Depreciation",
          "National income (NNP at factor cost) = NNP at market price − Indirect taxes + Subsidies",
          "Methods: product (value added), income and expenditure",
          "Phases of the cycle: expansion → peak (boom) → contraction (recession) → trough (depression) → recovery"
        ],
        examples: [
          { q: "GDP = ₹1,000 cr and NFIA = −₹20 cr. Find GNP.", a: "1,000 + (−20) = <b>₹980 cr</b>" },
          { q: "In which phase are unemployment highest and demand lowest?", a: "<b>Trough (depression).</b>" }
        ]
      },
      {
        title: "Money, Banking & Public Finance",
        explain: "Money removes the problems of barter. The RBI uses monetary policy to control the money supply and inflation. The government uses fiscal policy (taxes and spending) to influence the economy.",
        terms: [
          "Barter's main problem: lack of a double coincidence of wants",
          "Functions of money: medium of exchange, measure of value, store of value, standard of deferred payments",
          "RBI tools: repo rate, reverse repo rate, CRR, SLR, open market operations (OMO)",
          "<b>Raising the repo rate</b> → loans become costlier → money supply contracts → inflation is controlled",
          "Fiscal deficit = Total expenditure − Total receipts excluding borrowings",
          "Direct tax (e.g. income tax) versus indirect tax (e.g. GST)"
        ],
        examples: [
          { q: "Inflation is high. Should the RBI raise or lower the repo rate?", a: "<b>Raise it.</b> This makes borrowing costlier, reduces spending and controls inflation." },
          { q: "Is GST a direct or indirect tax?", a: "<b>Indirect.</b> Its burden can be shifted to the final consumer." }
        ]
      },
      {
        title: "International Trade & the Indian Economy",
        explain: "Countries trade because of differences in resources and costs (comparative advantage). Exchange rates link currencies. India's economy has three sectors: primary (agriculture), secondary (industry) and tertiary (services). Services contribute the largest share of GDP.",
        terms: [
          "Trade restrictions: tariffs (taxes on imports), quotas (limits on quantity), subsidies",
          "<b>Rupee depreciation:</b> Indian exports become cheaper for foreigners; imports become costlier",
          "Balance of trade = exports − imports of goods",
          "WTO: the international body for trade rules",
          "1991 reforms: liberalisation, privatisation, globalisation (LPG)"
        ],
        examples: [
          { q: "The rupee falls from ₹80 to ₹85 per dollar. Is this good or bad for Indian IT exporters?", a: "<b>Good.</b> They earn more rupees for each dollar, and their services become cheaper for foreign buyers." },
          { q: "A government limits imports of steel to 1 million tonnes. What is this called?", a: "A <b>quota</b>." }
        ]
      }
    ],
    mcqs: [
      { q: "The central problem of economics is:", options: ["Inflation", "Scarcity", "Unemployment", "Taxation"], answer: 1, explain: "Unlimited wants and scarce resources create the need to choose." },
      { q: "The law of demand states that price and quantity demanded are:", options: ["Directly related", "Inversely related", "Unrelated", "Always equal"], answer: 1, explain: "Other things being equal, a higher price means a lower quantity demanded." },
      { q: "Price falls by 10% and quantity demanded rises by 25%. Demand is:", options: ["Inelastic", "Unitary elastic", "Elastic", "Perfectly inelastic"], answer: 2, explain: "Ep = 25 ÷ 10 = 2.5 > 1, so demand is elastic." },
      { q: "Income elasticity of demand for an inferior good is:", options: ["Positive", "Zero", "Negative", "Infinite"], answer: 2, explain: "As income rises, demand for an inferior good falls." },
      { q: "Cross elasticity of demand between tea and coffee is:", options: ["Positive", "Negative", "Zero", "Always 1"], answer: 0, explain: "They are substitutes. If coffee's price rises, demand for tea rises." },
      { q: "A change in demand caused by a change in consumer income results in:", options: ["Movement along the curve", "A shift of the demand curve", "No change", "A change in supply"], answer: 1, explain: "Factors other than the good's own price shift the demand curve." },
      { q: "Qd = 100 − 2P and Qs = 40 + 4P. The equilibrium price is:", options: ["10", "20", "15", "60"], answer: 0, explain: "100 − 2P = 40 + 4P → 6P = 60 → P = 10 (Q = 80)." },
      { q: "Under perfect competition, an individual firm is a:", options: ["Price maker", "Price taker", "Price discriminator", "Monopolist"], answer: 1, explain: "Many sellers and a homogeneous product mean the firm accepts the market price." },
      { q: "A firm maximises profit where:", options: ["AR = AC", "MR = MC", "TR = TC", "AC is minimum"], answer: 1, explain: "Profit is maximised where marginal revenue equals marginal cost (with MC rising)." },
      { q: "TC at 10 units = ₹500 and TC at 11 units = ₹540. The MC of the 11th unit is:", options: ["₹40", "₹50", "₹49", "₹540"], answer: 0, explain: "MC = 540 − 500 = ₹40." },
      { q: "A market with a few sellers who are interdependent is called:", options: ["Monopoly", "Perfect competition", "Oligopoly", "Monopolistic competition"], answer: 2, explain: "Interdependence among a few sellers is the defining feature of oligopoly." },
      { q: "GNP equals:", options: ["GDP − Depreciation", "GDP + Net factor income from abroad", "NNP + Indirect taxes", "GDP − Subsidies"], answer: 1, explain: "GNP = GDP + NFIA." },
      { q: "When the RBI increases the repo rate, it generally:", options: ["Increases money supply", "Makes borrowing cheaper", "Helps control inflation", "Reduces taxes"], answer: 2, explain: "Costlier borrowing reduces spending and the money supply, which helps control inflation." },
      { q: "The main drawback of the barter system is:", options: ["High taxes", "Lack of double coincidence of wants", "Inflation", "Too much money"], answer: 1, explain: "Barter requires each person to want exactly what the other has." },
      { q: "When the rupee depreciates against the dollar, Indian exports become:", options: ["Costlier for foreigners", "Cheaper for foreigners", "Banned", "Unaffected"], answer: 1, explain: "Foreign buyers get more rupees per dollar, so Indian goods become cheaper for them." }
    ],
    flashcards: [
      { q: "What is opportunity cost?", a: "The value of the next best alternative given up." },
      { q: "When is demand elastic?", a: "When Ep > 1 (quantity demanded changes by a larger % than price)." },
      { q: "What is a Giffen good?", a: "An inferior good whose demand rises when its price rises (an exception to the law of demand)." },
      { q: "Profit maximisation condition?", a: "MR = MC (with MC rising)." },
      { q: "GNP = ?", a: "GDP + Net factor income from abroad." },
      { q: "National income (NNP at factor cost) = ?", a: "NNP at market price − Indirect taxes + Subsidies." },
      { q: "What is the repo rate?", a: "The rate at which the RBI lends short-term funds to commercial banks." },
      { q: "Four phases of a business cycle?", a: "Expansion (boom), peak, contraction (recession), trough (depression), followed by recovery." }
    ],
    cases: [
      {
        title: "Run a Business: The Juice Shop",
        scenario: "You both start a mango-juice shop with ₹1 lakh. Then four things happen, one after another:<ol><li>Mango prices rise sharply.</li><li>A competitor across the road cuts its prices.</li><li>A summer heatwave hits the city.</li><li>The RBI increases interest rates.</li></ol>",
        questions: ["For each event, predict the effect on your costs, demand, price and profit.", "Which events affect the demand side and which affect the supply side?"],
        answer: "<b>1. Mango prices rise:</b> input costs rise, your supply curve shifts left, and you may raise prices. Profit margins shrink. (Supply side)<br><b>2. Competitor cuts prices:</b> your juice has a close substitute. Positive cross elasticity means demand for your juice falls. You may need to match prices or differentiate (better taste, service). (Demand side)<br><b>3. Heatwave:</b> demand for cold drinks shifts right, so you can sell more and possibly at a higher price. Profit rises. (Demand side)<br><b>4. RBI raises rates:</b> loans for expansion become costlier, and customers may spend less overall. Expansion plans slow and demand may soften slightly. (Both: cost of capital and consumer spending)"
      },
      {
        title: "The National Income Calculator",
        scenario: "A country's data (₹ crore): GDP at market price = 1,000; Net factor income from abroad = −20; Depreciation = 50; Indirect taxes = 80; Subsidies = 10.",
        questions: ["Find GNP at market price.", "Find NNP at market price.", "Find national income (NNP at factor cost)."],
        answer: "<b>GNP (MP)</b> = 1,000 + (−20) = ₹980 cr<br><b>NNP (MP)</b> = 980 − 50 = ₹930 cr<br><b>NNP (FC) = National income</b> = 930 − 80 + 10 = <b>₹860 cr</b>"
      }
    ]
  }
};

/* ===================== INTERVIEW PREP (Rounds 2 & 3) ===================== */
const INTERVIEW = {
  round2: [
    {
      subject: "Accounting", icon: "📒",
      prompts: [
        { q: "What is the difference between capital expenditure and revenue expenditure?", a: "<b>Capital expenditure</b> gives a benefit for more than one year, such as buying or improving a fixed asset like machinery. It is shown in the balance sheet. <b>Revenue expenditure</b> gives a benefit only within the current year, such as rent, wages and repairs. It is charged to the Trading or P&L Account." },
        { q: "If the trial balance agrees, does that mean the accounts are correct?", a: "<b>No.</b> A trial balance only checks that total debits equal total credits. It cannot catch errors of complete omission, errors of principle, compensating errors, errors of original entry, or posting to the correct side of the wrong account." },
        { q: "Why do we charge depreciation when no cash is paid?", a: "Because the asset is used up to earn revenue (the matching concept). Without depreciation, profit would be overstated and the asset would be shown at more than its real value. Charging it also keeps profits inside the business to help replace the asset later." },
        { q: "What is the difference between a provision and a reserve?", a: "A <b>provision</b> is a charge against profit for a known liability or loss whose exact amount is uncertain (e.g. provision for doubtful debts). A <b>reserve</b> is an appropriation of profit, kept aside to strengthen the business's financial position (e.g. general reserve)." },
        { q: "Explain the accounting equation using an example of your own.", a: "Assets = Liabilities + Capital. Example: I start a business with ₹1,00,000 cash, so Assets ₹1,00,000 = Capital ₹1,00,000. Then I take a bank loan of ₹50,000: Assets ₹1,50,000 = Loan ₹50,000 + Capital ₹1,00,000. Every transaction keeps both sides equal (the dual aspect concept)." }
      ]
    },
    {
      subject: "Business Economics", icon: "📈",
      prompts: [
        { q: "Explain opportunity cost with an example from your own life.", a: "Opportunity cost is the value of the next best alternative given up. Example: if I spend Sunday studying instead of attending a paid workshop, the opportunity cost of studying is what I would have gained from the workshop." },
        { q: "Why does the demand curve slope downwards?", a: "Because of the law of diminishing marginal utility (each extra unit gives less satisfaction), the income effect (a lower price makes buyers effectively richer), the substitution effect (the good becomes cheaper than its substitutes), and new buyers entering the market when the price falls." },
        { q: "What is the difference between a movement along the demand curve and a shift of the demand curve?", a: "A <b>movement along</b> the curve happens when only the good's own price changes (expansion or contraction of demand). A <b>shift</b> happens when another factor changes, such as income, tastes or the prices of related goods (increase or decrease in demand)." },
        { q: "How does the RBI control inflation?", a: "Through monetary policy: <b>raising the repo rate</b> (loans become costlier), raising the CRR (banks have less money to lend) and selling government securities through open market operations. All of these reduce the money supply and spending, which brings prices down." },
        { q: "What is the difference between GDP and GNP?", a: "<b>GDP</b> is the value of final goods and services produced <b>within</b> the country, by anyone. <b>GNP</b> = GDP + net factor income from abroad. It adds income that Indian residents earn abroad and removes income that foreigners earn in India." }
      ]
    },
    {
      subject: "Business Law", icon: "⚖️",
      prompts: [
        { q: "'All contracts are agreements, but not all agreements are contracts.' Explain.", a: "Contract = agreement + enforceability by law (Section 2(h)). An agreement becomes a contract only if it meets the Section 10 essentials: free consent, competent parties, lawful consideration and object, and not expressly declared void. Social agreements, such as a dinner invitation or Balfour v. Balfour, have no intention to create legal relations, so they are not contracts." },
        { q: "What is the difference between a void agreement and a voidable contract? Give examples.", a: "A <b>void agreement</b> is never enforceable, e.g. a wagering agreement or an agreement with a minor. A <b>voidable contract</b> is valid until the aggrieved party chooses to cancel it, e.g. a contract where consent was obtained by coercion or fraud." },
        { q: "Why is an agreement with a minor void?", a: "Section 11 requires parties to be majors (18+). The law protects minors from being exploited. In Mohori Bibee v. Dharmodas Ghose (1903), the Privy Council held that an agreement with a minor is void ab initio. A minor cannot ratify it after becoming a major." },
        { q: "What is the difference between a condition and a warranty?", a: "A <b>condition</b> is essential to the main purpose of the contract. If it is breached, the buyer can reject the goods. A <b>warranty</b> is collateral to the main purpose. If it is breached, the buyer can only claim damages. A breach of condition can be treated as a breach of warranty, but not the other way round." },
        { q: "How is a contract of indemnity different from a contract of guarantee?", a: "Indemnity has <b>two</b> parties (indemnifier and indemnity holder) and protects against loss. The indemnifier's liability is primary. Guarantee has <b>three</b> parties (surety, principal debtor and creditor) and covers a third person's debt. The surety's liability is secondary: it arises only if the principal debtor defaults." }
      ]
    },
    {
      subject: "Mathematics (Class 11–12)", icon: "📐",
      prompts: [
        { q: "What is the difference between a relation and a function?", a: "A <b>relation</b> from set A to set B is any set of ordered pairs (a subset of A × B). A <b>function</b> is a special relation where every element of A has <b>exactly one</b> image in B. Example: f(x) = x² from {1, 2, 3} to {1, 4, 9} is a function." },
        { q: "What does a derivative represent? Give a business example.", a: "A derivative is the rate of change of one quantity with respect to another (the slope of the tangent to a curve). In business, if C(x) is total cost, dC/dx is the <b>marginal cost</b>: roughly the cost of producing one more unit." },
        { q: "For f(x) = x³ − 6x² + 9x, where are the maximum and minimum points?", a: "f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3) = 0, so x = 1 or x = 3. f″(x) = 6x − 12. At x = 1, f″ = −6 < 0, so there is a <b>maximum</b> (f = 4). At x = 3, f″ = 6 > 0, so there is a <b>minimum</b> (f = 0)." },
        { q: "When can two matrices be multiplied? Is AB always equal to BA?", a: "A × B is possible only when the number of <b>columns of A equals the number of rows of B</b>. An (m × n) matrix times an (n × p) matrix gives an (m × p) matrix. Matrix multiplication is generally <b>not commutative</b>: AB ≠ BA in general." },
        { q: "What is integration, and how is it used in business?", a: "Integration is the reverse of differentiation (finding the anti-derivative). A definite integral gives the area under a curve. ∫xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C (n ≠ −1). In business, integrating the marginal cost function gives the total cost function." },
        { q: "Explain the difference between a permutation and a combination with an example.", a: "In a permutation order matters; in a combination it doesn't. Choosing a captain and vice-captain from 5 players: ⁵P₂ = 20 (the order of the roles matters). Choosing any 2 players from 5: ⁵C₂ = 10 (order doesn't matter)." }
      ]
    },
    {
      subject: "Statistics (Class 11–12)", icon: "📊",
      prompts: [
        { q: "When is the median a better average than the mean?", a: "When the data has extreme values (outliers) or is skewed. Example: incomes of ₹20k, ₹25k, ₹30k, ₹35k and ₹10 lakh. The mean (₹2.22 lakh) is misleading, but the median (₹30k) shows the typical income." },
        { q: "What does standard deviation measure, and why is it better than the range?", a: "Standard deviation measures how much the values are spread around the mean. The range uses only the two extreme values, but SD uses every value. A lower SD means more consistency. To compare consistency between groups, use the coefficient of variation = SD ÷ Mean × 100." },
        { q: "What is the difference between correlation and regression?", a: "<b>Correlation</b> measures the strength and direction of the relationship between two variables (r lies between −1 and +1). <b>Regression</b> goes further and estimates the value of one variable from the other using a regression equation." },
        { q: "Does correlation prove causation?", a: "<b>No.</b> Two variables can move together because of a third factor. Example: ice-cream sales and drowning cases both rise in summer. Hot weather drives both, but ice cream doesn't cause drowning." },
        { q: "What is an index number, and why is the base year set at 100?", a: "An index number measures the relative change in prices or quantities compared with a base period. Setting the base at 100 lets you read changes as percentages directly: an index of 112 means a 12% rise over the base year. Examples: CPI and WPI, used to measure inflation." },
        { q: "What is the difference between mutually exclusive events and independent events?", a: "<b>Mutually exclusive</b> events cannot happen together: P(A and B) = 0 (e.g. heads and tails on one toss). <b>Independent</b> events don't affect each other: P(A and B) = P(A) × P(B) (e.g. the results of two separate coin tosses)." }
      ]
    }
  ],
  round3Questions: [
    { q: "Tell us about yourself.", tip: "Keep it to about one minute: your school and stream, a subject you enjoy, one interest outside studies, and why you're choosing commerce and CA. Don't just recite your marks." },
    { q: "Why do you want to become a Chartered Accountant?", tip: "Give a genuine reason, and show you know what CAs actually do: auditing, taxation, financial advice and business strategy. A personal story (a family member or an experience) works well." },
    { q: "Why this B.Com (Accounting and Taxation) – CA Integrated programme at St. Joseph's?", tip: "Read the programme page on the college website beforehand and mention one or two specific things you learned there. Avoid generic answers like 'it's a good college'." },
    { q: "Will you register and appear for CA Foundation in May 2027?", tip: "The college states it prefers students who will register for and appear in CA Foundation, May 2027. Decide honestly with your parents before the interview, since they will be there. If the answer is yes, check the registration deadlines on the ICAI website so you can speak confidently." },
    { q: "How will you manage college and CA preparation together?", tip: "Describe a realistic routine, such as fixed daily study hours, weekend revision and limiting distractions. Specific plans sound more convincing than 'I will work hard'." },
    { q: "Tell us about a recent business or economic news item that interested you.", tip: "This week, pick one topic (an RBI policy decision, the Union Budget or a GST change) and read about it. Be ready to explain it in 2–3 sentences and say why it matters." },
    { q: "What are your strengths and weaknesses?", tip: "Choose a real strength with a short example. For the weakness, pick something genuine but manageable, and explain what you're doing to improve it." }
  ],
  documents: [
    "Printout of the filled-in online application form",
    "Valid ID (updated Aadhaar)",
    "Class X marks card",
    "Class XI marks card",
    "Class XII marks card (if available)",
    "Caste certificate (if applicable)",
    "Parish priest letter (if Catholic)",
    "E-admit card"
  ],
  reminders: [
    "Bring the <b>original AND a photocopy</b> of every document.",
    "Parents must attend the personal interview with the candidate.",
    "Formal attire for the candidate and the parents.",
    "Only shortlisted candidates are emailed after each round, so check your inbox (and spam folder) on the evenings of 10 and 11 December.",
    "Arrive early. Round 3 runs from 2:00 to 4:00 pm on Saturday, 12 December."
  ]
};

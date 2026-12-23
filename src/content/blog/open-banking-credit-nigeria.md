---
title: 'Nigeria Learned to Move Money. Next It Has to Learn to Lend.'
description: "Fintech made sending money effortless, but borrowing is still hard. How open banking could turn Nigerians' transaction histories into fair, affordable credit, and what could go wrong."
date: 2026-12-23
tags: [open-banking, credit, financial-inclusion]
---

Meet Amaka. She sells provisions in a busy Lagos market, and her phone buzzes all day with transfers: ₦4,500 for a bag of rice, ₦12,000 for a carton of noodles, a bulk order from a regular customer. Her bank account shows steady business, month after month.

In November she applies for a small loan to stock up before the Christmas rush. She gets turned down.

Amaka isn't a bad risk. To a lender, she just looks invisible. She has no payslip, no collateral and almost nothing in her credit file. The evidence that she's a reliable businesswoman does exist, but it sits inside her bank, where no other lender can see it.

Millions of Nigerians are in the same position, and it shows where our fintech story has got to. The first wave of fintech made it easy to hold and move money. It hasn't made it much easier to borrow.

I think the next wave will close that gap by joining two things: **open banking** and **credit**. Here's how it works in simple terms:

- You agree to share your financial history.
- A lender judges you on how money actually moves through your account.
- Repayments come out automatically, on dates you agreed to.

It's a big opportunity, but it comes with two caveats. As of this writing, I found no notice that open banking has launched in Nigeria. And better data won't make a loan safe if the borrower can't afford it.

---

## Banked, But Still Locked Out

_Most Nigerians now have a bank account. Very few can get a loan from a bank._

Most adults in Nigeria have made it into the formal financial system. Very few can borrow from it.

According to the 2026 EFInA survey, as reported at the National Consumer Credit Summit, 73% of adults are formally financially included, but only 10% use formal credit. That 10% is about 11.9 million people, up from 6% in 2023. It's progress, but slow.

**Figure 1: The inclusion–credit gap**

| Measure                       | Share of adults     |
| ----------------------------- | ------------------- |
| Formally financially included | 73%                 |
| Using formal credit (2026)    | 10% (≈11.9 million) |
| Using formal credit (2023)    | 6%                  |

Lending is going the wrong way. The Central Bank of Nigeria (CBN) reported that outstanding consumer credit fell 7.52% to ₦2.93 trillion in July 2026. Meanwhile, the Nigerian Consumer Credit Corporation (CREDICORP) estimates that about three million qualified Nigerians are waiting for credit, with roughly ₦1.3 trillion in pending requests.

So people want to borrow and qualify to borrow, and still can't get the money.

---

## So What Is Open Banking, Really?

_Your financial history, going wherever you choose to take it._

Strip away the jargon and open banking is simple. It lets you tell your bank: _"Share my account information with this other licensed company"_, or _"let them start a payment for me."_ Banks and fintechs connect through standard digital links called APIs.

Nigeria has had the rules on paper for a while. The framework came out in February 2021 and the operational guidelines followed in March 2023. They set up a central registry run by NIBSS, with tiered, consent-based access tied to your Bank Verification Number (BVN).

For someone like Amaka, it could change four things:

- **Her income becomes visible.** How much money comes in, how often and how steadily can do the job of a payslip she never had.
- **Lenders can see what she can afford.** Her spending and existing debts show how big a monthly repayment she can realistically manage.
- **Small loans become worth offering.** Automatic data is cheaper to check than emailed PDF statements, and much harder to fake.
- **Lenders compete for her.** Her history goes with her, so her own bank is no longer the only lender that can judge her fairly.

---

## How a Lender Would Actually Use It

_Open banking provides the data. Lenders still have to make the decision and collect the money._

A lending business built on open banking needs three parts working together:

1. **Consent and data.** The borrower grants time-limited access to their transaction history and can take it back whenever they like.
2. **Decision.** A model estimates income, affordability and the chance the borrower won't repay. It's best to start with something simple and explainable, like a scorecard, and only move to more complex methods once they've been tested against it.
3. **Collection.** Repayment comes out by direct debit, timed to the days the borrower actually gets paid. If things go wrong, the CBN's Global Standing Instruction (GSI) already gives lenders a safety net: eligible lenders can recover principal and accrued interest, but not penalty charges, from a defaulter's accounts at other banks.

Direct debit deserves special attention. Every payment that goes through, or bounces, shows how someone really behaves with money. Over time those records can build a credit profile that starts with small amounts and grows into bigger limits. Each repayment makes the next decision better, and that loop is the real asset.

---

## This Isn't Theory. It's Already Happening.

_In Nigeria and around the world, lenders are already lending on transaction data._

Before the examples, one distinction is worth knowing. Some of these lenders share data between institutions with the customer's permission, which is true open banking. Others lend using data they already hold about their own customers. Only the first kind lets your history go with you to a different lender.

### Lenders here at home

In Nigeria, the building blocks are already working. **Renmoney** collects bank statements through Mono to automate its credit checks. A case study published by Mono reports 70% more statements collected and 30% faster underwriting. Lenders on **Lendsqr** can pull a borrower's transaction history through Mono with consent, which helps a great deal when there's no credit bureau record.

Repayment is covered too. Through **Mono Direct Debit**, lenders collect scheduled repayments from customers' bank accounts under an authorised mandate. Renmoney is one of its users.

Then there are the merchant lenders. **Moniepoint**'s microfinance bank disbursed more than ₦1 trillion to small businesses in 2025, based on transaction and payment histories instead of collateral. That's Moniepoint's own data, not open banking, but it shows how much cash-flow data can unlock. **FairMoney** says loans to merchants whose payment data it can see perform better than loans where it can't.

### What the rest of the world shows

**India** offers the clearest picture of open data at national scale. Its consent-based Account Aggregator network supported an estimated ₹3.82 trillion across 36.8 million loans in 2025–26, which is 8.4% of all retail and small-business lending by value. The repayment results are encouraging: two-wheeler loans made through the network had 0.5% serious delinquency, compared with 5.3% for other loans. For personal loans the gap was much smaller, 2.0% against 2.2%.

**Figure 2: Serious delinquency, India Account Aggregator vs. other loans**

| Loan type   | Via Account Aggregator | Other loans |
| ----------- | ---------------------- | ----------- |
| Two-wheeler | 0.5%                   | 5.3%        |
| Personal    | 2.0%                   | 2.2%        |

In **Brazil**, an OECD paper cites an extra R$12 billion in credit supported by Open Finance-enhanced credit engines in the first half of 2025.

In the **United Kingdom**, the community lender **Salad** has lent £164 million to more than 112,000 customers by reading their bank transactions through open banking, with loans of £500 to £2,000. **Experian Boost** lets people connect their current account so that payments like rent count towards their credit score. Experian reported that 71% of 113,259 existing users assessed with its updated product saw a higher score, not counting those with too little data.

**Kenya** offers a reminder to be careful. **Fuliza**, Safaricom's in-wallet overdraft, lent KES 1.16 trillion to 17.2 million borrowers in the six months to September 2026, with repayments equal to 99.6% of what was lent. It runs on wallet data and automatic deductions rather than open banking. But reporting also shows people relying on it for food and rent.

### What we can learn

- **Nigeria doesn't need to wait.** Statement sharing and direct debit are already in commercial use today.
- **Seeing the money and collecting it is a strong combination.** Right now, whoever holds your data has the advantage. Open banking could let smaller lenders compete for the same customer.
- **Repaying isn't the same as doing well.** High repayment through automatic deductions doesn't show that borrowers are better off.
- **Providers can disappear.** Flutterwave acquired Mono in January 2026, after its rival Okra shut down in 2025. Lenders shouldn't depend on a single provider.

---

## Why Now?

_Government policy, regulators and the courts are all moving in the same direction._

The government wants more Nigerians borrowing. CREDICORP, set up in 2024, reports that 502,177 Nigerians had obtained credit through its partners by October 2026, with more than ₦65 billion facilitated. The official target is consumer credit for half of all working Nigerians by 2030. CREDICORP's chief executive has been clear that banks and private lenders will have to do most of that lending.

The rules protecting borrowers are getting stronger too. The FCCPC's 2025 digital lending regulations were suspended during a court challenge, then upheld by the Federal High Court in July 2026. For responsible lenders, that's good news. It means less competition from lenders who don't follow the rules.

---

## What Could Go Wrong

_The same tools that open doors can also do damage._

Any honest case for open-banking credit has to look at the risks:

- **The launch keeps slipping.** The August 2025 go-live date was missed, later targets pointed to 2026, and a November 2026 review reported no new publicly committed date. Any business that needs open banking to survive today is taking a big risk.
- **Cash doesn't show up in the data.** Bank data misses cash income, so thin or patchy records could shut out the very people this model is meant to help.
- **Easy credit can become a debt trap.** Faster loans make it easier to pile one debt on top of another. CREDICORP's report shows the share of people borrowing mainly to cope or for everyday consumption rising from 31.7% to 40.8% between 2023 and 2026.
- **Collection can go wrong.** A debit mandate can't collect from an empty account, and badly timed or repeated debits destroy trust.
- **More data means more fraud targets.** And if borrowers click "I agree" without understanding what they're agreeing to, their consent protects them very little.
- **Models can learn old biases.** A model trained on past approvals can repeat past exclusion, for example against people whose income is irregular.

**Figure 3: Why Nigerians take formal loans**

| Year | Share borrowing mainly for coping or consumption |
| ---- | ------------------------------------------------ |
| 2023 | 31.7%                                            |
| 2026 | 40.8%                                            |

---

## Where Smart Lenders Should Start

_Start narrow, start small and learn from every repayment._

The best early opportunities are focused ones:

- **Salary earners and gig workers** who get paid regularly
- **Merchants** whose sales go through digital channels
- **Asset finance**, such as solar systems or phones, where the loan pays for something specific

The sensible approach is to start now with uploaded bank statements and direct debit mandates. Lend small amounts, watch how people repay, and connect to open banking APIs once they go live. Any lender or scoring provider should also check its licensing position with a qualified lawyer before starting.

Most importantly, don't measure success by how much money goes out. Measure it by:

- default rates across different groups of borrowers
- how many first-time formal borrowers you reach
- how many people repay without any recovery action
- whether borrowers actually end up better off

---

## What Everyone Needs to Do

- **The CBN** should publish a dated, step-by-step launch plan and report progress against it.
- **Banks and fintechs** should build reliable APIs and clear consent screens, and make withdrawing consent as easy as giving it.
- **Lenders** should check affordability before approving loans, report accurately to credit bureaus, and give borrowers an easy way to dispute errors.
- **Credit bureaus and CREDICORP** should help repayment history go with the borrower, including good records, and support risk sharing for people with thin credit files.

---

## The Bottom Line

Payments gave millions of Nigerians a financial footprint. Open banking can let them put it to use, and credit is where that footprint starts to make a real economic difference.

Think back to Amaka. She doesn't need another bank account. She needs a lender who can see what her current one already shows, and who will lend her an amount she can comfortably repay.

The winners in this next wave won't be the lenders who wait for perfect infrastructure, or who assume the technology will make lending decisions for them. They'll be the ones who start now, lend responsibly and learn from every repayment.

---

_Olumide writes about fintech, credit and financial infrastructure in Nigeria._

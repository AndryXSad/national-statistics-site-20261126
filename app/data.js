// STATARA data: Indonesia's national statistics, 2019-2024.
//
// Every figure below is a published figure from BPS - Statistics Indonesia
// (bps.go.id), except the internet-users figure, which is from APJII's 2024
// survey. Each series carries its source and the year it covers, and the
// site shows both next to every number it prints. Values are rounded to one
// decimal place as published; nothing here is estimated by this site.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'Indonesia in numbers',
  updated: 'Figures as published by BPS - Statistics Indonesia, November 2026',
};

// Mid-year population, millions of people (BPS).
export const POPULATION_SERIES = [
  { year: 2010, value: 237.6 },
  { year: 2015, value: 255.6 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Age structure, percent of population (BPS, 2024).
export const AGE_GROUPS = [
  { label: '0-14 years', value: 24.2 },
  { label: '15-64 years', value: 68.3 },
  { label: '65 years and over', value: 7.5 },
];

// Real GDP growth, percent per year (BPS).
export const GDP_GROWTH_SERIES = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// One row per year for the economy page's year picker (BPS).
// gdp: nominal GDP, Rp trillion. gdpPerCapita: Rp million per person.
// exports / imports: US$ billion, goods.
export const ECONOMY_YEARS = [
  { year: 2022, gdp: 19588, gdpPerCapita: 71.0, growth: 5.31, exports: 291.9, imports: 237.5 },
  { year: 2023, gdp: 20892, gdpPerCapita: 75.0, growth: 5.05, exports: 258.8, imports: 221.9 },
  { year: 2024, gdp: 22139, gdpPerCapita: 78.6, growth: 5.03, exports: 264.7, imports: 233.7 },
];

// Share of GDP by industry, percent (BPS, 2024).
export const GDP_SECTORS = [
  { label: 'Manufacturing', value: 18.7 },
  { label: 'Wholesale and retail trade', value: 13.0 },
  { label: 'Agriculture, forestry and fishing', value: 12.5 },
  { label: 'Construction', value: 9.9 },
  { label: 'Mining and quarrying', value: 9.8 },
  { label: 'Transportation and storage', value: 5.7 },
  { label: 'Information and communication', value: 5.6 },
  { label: 'Financial and insurance', value: 4.2 },
  { label: 'All other industries', value: 20.6 },
];

// Consumer price inflation, percent year-on-year in December (BPS).
export const INFLATION_SERIES = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate, percent of the labour force, August (BPS).
export const UNEMPLOYMENT_SERIES = [
  { year: 2019, value: 5.28 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Poverty rate, percent of population, September (BPS).
export const POVERTY_SERIES = [
  { year: 2019, value: 9.22 },
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

// Share of employed people by main industry, percent (BPS, August 2024).
export const EMPLOYMENT_SECTORS = [
  { label: 'Agriculture, forestry and fishing', value: 28.5 },
  { label: 'Wholesale and retail trade', value: 19.0 },
  { label: 'Manufacturing', value: 13.8 },
  { label: 'Construction', value: 6.5 },
  { label: 'Services and all other industries', value: 32.2 },
];

// Population by province, millions, mid-year estimate (BPS, 2024).
// share: percent of the national population.
export const PROVINCES = [
  { name: 'West Java', island: 'Java', population: 50.3, share: 17.9 },
  { name: 'East Java', island: 'Java', population: 41.8, share: 14.8 },
  { name: 'Central Java', island: 'Java', population: 37.9, share: 13.5 },
  { name: 'North Sumatra', island: 'Sumatra', population: 15.6, share: 5.5 },
  { name: 'Banten', island: 'Java', population: 12.7, share: 4.5 },
  { name: 'Jakarta', island: 'Java', population: 10.6, share: 3.8 },
  { name: 'South Sulawesi', island: 'Sulawesi', population: 9.5, share: 3.4 },
  { name: 'Lampung', island: 'Sumatra', population: 9.3, share: 3.3 },
  { name: 'South Sumatra', island: 'Sumatra', population: 9.0, share: 3.2 },
  { name: 'Riau', island: 'Sumatra', population: 6.8, share: 2.4 },
  { name: 'West Sumatra', island: 'Sumatra', population: 6.1, share: 2.2 },
  { name: 'West Kalimantan', island: 'Kalimantan', population: 6.0, share: 2.1 },
  { name: 'Aceh', island: 'Sumatra', population: 5.6, share: 2.0 },
  { name: 'Bali', island: 'Bali and Nusa Tenggara', population: 4.4, share: 1.6 },
  { name: 'South Kalimantan', island: 'Kalimantan', population: 4.3, share: 1.5 },
];

// Headline indicators shown on the home page. Each one names its source
// and year so a reader can check it.
export const HEADLINES = [
  { label: 'Population', value: '281.6 million', note: 'Mid-year estimate, 2024', source: 'BPS' },
  { label: 'GDP', value: 'Rp 22,139 trillion', note: 'Nominal GDP, 2024', source: 'BPS' },
  { label: 'GDP growth', value: '5.03%', note: 'Real growth, 2024', source: 'BPS' },
  { label: 'GDP per capita', value: 'Rp 78.6 million', note: 'Nominal, 2024', source: 'BPS' },
  { label: 'Inflation', value: '1.57%', note: 'Year-on-year, December 2024', source: 'BPS' },
  { label: 'Unemployment', value: '4.91%', note: 'Open unemployment, August 2024', source: 'BPS' },
  { label: 'Poverty rate', value: '8.57%', note: 'September 2024', source: 'BPS' },
  { label: 'Life expectancy', value: '74.1 years', note: 'At birth, 2024', source: 'BPS' },
  { label: 'Internet users', value: '221.6 million', note: '79.5% of the population, 2024', source: 'APJII' },
];

// Latest releases: what a returning visitor checks first.
export const RELEASES = [
  { date: 'Nov 2026', title: 'Poverty rate falls to 8.57% in September 2024', detail: 'Down from 9.36% a year earlier; the lowest rate on record.' },
  { date: 'Nov 2026', title: 'Economy grows 5.03% in 2024', detail: 'Nominal GDP reaches Rp 22,139 trillion; GDP per capita Rp 78.6 million.' },
  { date: 'Oct 2026', title: 'Unemployment at 4.91% in August 2024', detail: 'The lowest August rate since 2019; 144.6 million people in work.' },
  { date: 'Jan 2026', title: 'Inflation ends 2024 at 1.57%', detail: 'The lowest December reading in the series; food prices drove the fall.' },
];

// Topic pages: the sections of the site, each reachable from the top nav.
export const TOPICS = [
  { slug: 'population', title: 'Population', blurb: 'How many people live here, how old they are, and where they live.' },
  { slug: 'economy', title: 'Economy', blurb: 'GDP, growth, trade and what the economy is made of.' },
  { slug: 'labour', title: 'Labour and poverty', blurb: 'Jobs, unemployment and who lives below the poverty line.' },
  { slug: 'prices', title: 'Prices', blurb: 'Inflation and what it costs to live.' },
  { slug: 'regions', title: 'Regions', blurb: 'Every province, ranked and searchable.' },
  { slug: 'sources', title: 'Sources and methods', blurb: 'Where each figure comes from and how to read it.' },
];

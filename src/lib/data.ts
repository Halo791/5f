export const userProfile = {
  memberId: 'CM-12345',
  joinDate: '2020-01-15',
  address: '123 Growth Lane, Prosperity City, 12345',
  phone: '555-0101',
};

export const savings = {
  balance: 12540.75,
  history: [
    { date: '2024-07-01', amount: 250.00, type: 'Contribution' },
    { date: '2024-06-01', amount: 250.00, type: 'Contribution' },
    { date: '2024-05-01', amount: 250.00, type: 'Contribution' },
    { date: '2024-04-01', amount: 250.00, type: 'Contribution' },
    { date: '2024-03-01', amount: 250.00, type: 'Contribution' },
    { date: '2024-02-01', amount: 250.00, type: 'Contribution' },
  ],
  growth: [
      { month: 'Jan', savings: 11290.75 },
      { month: 'Feb', savings: 11540.75 },
      { month: 'Mar', savings: 11790.75 },
      { month: 'Apr', savings: 12040.75 },
      { month: 'May', savings: 12290.75 },
      { month: 'Jun', savings: 12540.75 },
  ]
};

export const loans = [
  {
    id: 'L-9876',
    type: 'Personal Loan',
    principal: 15000.00,
    balance: 7820.50,
    interestRate: 5.5,
    nextPaymentDate: '2024-08-15',
    nextPaymentAmount: 450.00,
    history: [
      { date: '2024-07-15', amount: 450.00, principal: 415.83, interest: 34.17 },
      { date: '2024-06-15', amount: 450.00, principal: 413.92, interest: 36.08 },
      { date: '2024-05-15', amount: 450.00, principal: 412.01, interest: 37.99 },
    ],
  },
];

export const transactions = [
  { id: 'T001', date: '2024-07-15', description: 'Loan Payment (L-9876)', amount: -450.00, type: 'Loan' },
  { id: 'T002', date: '2024-07-01', description: 'Savings Contribution', amount: 250.00, type: 'Savings' },
  { id: 'T003', date: '2024-06-15', description: 'Loan Payment (L-9876)', amount: -450.00, type: 'Loan' },
  { id: 'T004', date: '2024-06-03', description: 'Dividend Payout', amount: 150.25, type: 'Income' },
  { id: 'T005', date: '2024-06-01', description: 'Savings Contribution', amount: 250.00, type: 'Savings' },
  { id: 'T006', date: '2024-05-15', description: 'Loan Payment (L-9876)', amount: -450.00, type: 'Loan' },
  { id: 'T007', date: '2024-05-01', description: 'Savings Contribution', amount: 250.00, type: 'Savings' },
  { id: 'T008', date: '2024-04-10', description: 'Withdrawal', amount: -500.00, type: 'Withdrawal' },
];

export const announcements = [
  {
    id: 'A01',
    title: 'Annual General Meeting Announcement',
    date: '2024-07-20',
    content: 'The Annual General Meeting will be held on August 25, 2024. All members are encouraged to attend.',
  },
  {
    id: 'A02',
    title: 'New Loan Products Available',
    date: '2024-07-10',
    content: 'We are excited to introduce new loan products with competitive interest rates. Check the loans section for more details.',
  },
  {
    id: 'A03',
    title: 'System Maintenance on July 30th',
    date: '2024-07-05',
    content: 'The CoopManager Pro portal will be temporarily unavailable on July 30th from 2 AM to 4 AM for scheduled maintenance.',
  },
];

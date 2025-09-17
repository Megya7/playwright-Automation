import { TableComponent } from '@playwright-utils/utils/components/table-component';
import { components, pageComponents } from 'test-setup/locator-templates';

export const accountSummaryPageTitle = pageComponents.cloud.pageTitle(
  'Account Summary: ',
  'page title: Account Summary',
  true,
);

export const openPolicyTransactionsTable = new TableComponent(
  components.getByCSS(`div[id$=OpenPolicyTransactionsAccountListViewTile_LV] table`),
  'open policy transactions table',
);

export const openPolicyTransactionstableHeaders = {
  transactionNumber: 'Transaction #',
  transEffDate: 'Trans Eff Date',
  type: 'Type',
  status: 'Status',
  policyNumber: 'Policy #',
  product: 'Product',
  namedInsured: 'Named Insured',
};

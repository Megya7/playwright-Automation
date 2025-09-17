import { xcenters } from '@apps/xcenter-pages';
import { test } from '@pagesetup';
import { wait } from '@playwright-utils';
import { assertSteps } from '@playwright-utils/steps';
import { getAccountData } from '@tests/testdata/policyCenter/pcData';
import { AccountData } from '@tests/testdata/types/pc-types';
import { roles } from 'tests/config/users';

test.describe.configure({ mode: 'parallel' });

const pc = xcenters.pcOnPrem;

test.describe('Policy Center Login Logout Test', () => {
  test('Policy Center Login @smoke', async () => {
    //Login to application
    await pc.loginToPCApp(roles.superuser);
    await wait(5000);

    //Logout of application
    await pc.logoutOfPCApp();
  });

  test('Create account', { tag: '@smoke' }, async () => {
    const accountData: AccountData = await getAccountData('TC1');

    //Login to application
    await pc.loginToPCApp(roles.superuser);

    //Create account
    await pc.accountHelper.createAccount(accountData);
  });

  test('Table util sample', { tag: '@smoke' }, async () => {
    const accountData: AccountData = await getAccountData('TC1');

    //Login to application
    await pc.loginToPCApp(roles.superuser);

    //Open Account
    await pc.topmenu.searchAccount('4598842093');
    await assertSteps.expectElementToBeVisible(pc.accountSummary.accountSummaryPageTitle);

    //Get table data
    const tableDataInMap = await pc.accountSummary.openPolicyTransactionsTable.getTableContent();
    console.log(`full table data : \n ${JSON.stringify(tableDataInMap, null, 2)}`);
    console.log(
      `transaction number from 1st row: ${tableDataInMap[0][pc.accountSummary.openPolicyTransactionstableHeaders.transactionNumber]}`,
    );
    const rowLocator = await pc.accountSummary.openPolicyTransactionsTable.getRowByIndex(0);
    const columnLocatorByName = await pc.accountSummary.openPolicyTransactionsTable.getColumnByName(
      rowLocator!,
      pc.accountSummary.openPolicyTransactionstableHeaders.policyNumber,
    );
    console.log(columnLocatorByName);
  });
});

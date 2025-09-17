import { xcenters } from '@apps/xcenter-pages';
import { test } from '@pagesetup';
import { assertSteps } from '@playwright-utils/steps';
import { AccountData } from '@tests/testdata/types/pc-types';
import { getAccountData } from '@tests/testdata/policyCenter/pcData';
import { roles } from 'tests/config/users';

test.describe.configure({ mode: 'parallel' });

const pc = xcenters.pcCloud;

test.describe('Policy Center Suite', () => {
  test('Policy Center Login', { tag: '@smoke' }, async () => {
    //Login to application
    await pc.loginToPCApp(roles.superuser);

    //Logout of application
    await pc.logoutOfPCApp();
  });

  test('Create account', { tag: '@smoke' }, async () => {
    const accountData: AccountData = await getAccountData('TC1');

    //Login to application
    await pc.loginToPCApp(roles.superuser);

    //Create account
    await pc.accountHelper.createAccount(accountData);
    await assertSteps.expectElementToBeVisible(pc.accountSummary.accountSummaryPageTitle);
  });
});

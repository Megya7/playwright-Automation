import * as pc from '@apps/policy-center/on-prem/index';
import { test } from '@pagesetup';
import { steps } from '@playwright-utils/steps';
import { AccountData } from '@tests/testdata/types/pc-types';
import { pageComponents } from 'test-setup/locator-templates';

export const update = pageComponents.cloud.button('Update', 'update');

export async function clickUpdate() {
  await steps.click(update);
}

export async function enterCreateAccountDetails(accountData: AccountData) {
  await test.step(`Enter create account details`, async () => {
    await pc.contact.enterContactDetails(accountData.contactData!);
    await pc.organization.enterOrganizationDetails(accountData.organizationData!);
  });
}

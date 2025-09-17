import * as pc from '@apps/policy-center/on-prem/index';
import { steps } from '@playwright-utils/steps';
import test from '@playwright/test';
import { AccountData } from '@tests/testdata/types/pc-types';
import { pageComponents } from 'test-setup/locator-templates';

export const createNewAccount = pageComponents.onprem.button('Create New Account', 'create new account');
export const newPerson = pageComponents.shared.menuItem('Person', 'person');
export const company = pageComponents.shared.menuItem('Company', 'company');

export async function enterAccountInformationDetails(enterAccountInformationData: AccountData) {
  await test.step(`Enter account information details`, async () => {
    switch (enterAccountInformationData.contactData!.contactType) {
      case 'New Person':
      case 'Person':
        await steps.typeText(pc.contact.firstName, enterAccountInformationData.contactData!.firstName);
        await steps.typeText(pc.contact.lastName, enterAccountInformationData.contactData!.lastName);
        break;
      case 'New Company':
        await steps.typeText(pc.contact.companyName, enterAccountInformationData.contactData!.companyName);
        break;
    }
    await pc.navigate.clickSearch();
    await steps.click(createNewAccount);

    switch (enterAccountInformationData.contactData!.contactType) {
      case 'New Person':
      case 'Person':
        await steps.click(newPerson);
        break;
      case 'New Company':
        await steps.click(company);
        break;
    }
  });
}

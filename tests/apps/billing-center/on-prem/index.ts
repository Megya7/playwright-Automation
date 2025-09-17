import * as appHelpers from 'tests/apps/helpers/app-helper';
import { doLogout, loginToApplication } from 'tests/apps/shared/on-prem/login';
import { APP } from 'tests/config/env-config';

export * as loginPage from 'tests/apps/shared/on-prem/login';

export async function loginToBCApp(role: string) {
  await appHelpers.navigateToApp(APP.billingCenter);
  await loginToApplication(APP.billingCenter, role);
}

export async function logoutOfBCApp() {
  await doLogout(APP.billingCenter);
}

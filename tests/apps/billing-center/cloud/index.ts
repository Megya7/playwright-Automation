import * as appHelpers from 'tests/apps/helpers/app-helper';
import { doLogout, loginToApplication } from 'tests/apps/shared/cloud/login';
import { APP } from 'tests/config/env-config';
export * as loginPage from 'tests/apps/shared/cloud/login';

export async function loginToBCApp(role: string) {
  await appHelpers.navigateToApp(APP.billingCenter);
  await loginToApplication(APP.policyCenter, role);
}

export async function logoutOfPCApp() {
  await doLogout(APP.billingCenter);
}

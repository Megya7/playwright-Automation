import * as appHelpers from 'tests/apps/helpers/app-helper';
import { doLogout, loginToApplication } from 'tests/apps/shared/cloud/login';
import { APP } from 'tests/config/env-config';

//Shared
export * as topmenu from 'tests/apps/shared/cloud/top-menu';
export * as contact from 'tests/apps/shared/cloud/contact';
export * as address from 'tests/apps/shared/cloud/address';
export * as organization from 'tests/apps/shared/cloud/organization';
export * as navigate from 'tests/apps/shared/cloud/navigation';

//pages
export * as enterAccountInformation from '@apps/policy-center/cloud/account/enter-account-information';
export * as createAccount from '@apps/policy-center/cloud/account/create-account';
export * as newSubmission from '@apps/policy-center/cloud/quote/new-submission';
export * as accountSummary from '@apps/policy-center/cloud/account/account-summary';

//Helpers
export * as accountHelper from '@apps/helpers/cloud/account-helper';

//constants
export * as cloudConstants from '@tests/constants/cloud/cloud-constants';

//Login and logout of application
export async function loginToPCApp(role: string) {
  await appHelpers.navigateToApp(APP.policyCenter);
  await loginToApplication(APP.policyCenter, role);
}

export async function logoutOfPCApp() {
  await doLogout(APP.policyCenter);
}

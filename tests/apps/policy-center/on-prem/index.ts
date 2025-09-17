import * as appHelpers from 'tests/apps/helpers/app-helper';
import { doLogout, loginToApplication } from 'tests/apps/shared/on-prem/login';
import { APP } from 'tests/config/env-config';

// export * as topmenu from 'tests/apps/shared/on-prem/top-menu';
// export * as enterAccountInformation from '@apps/policy-center/on-prem/account/enter-account-information';

//Shared
export * as address from 'tests/apps/shared/on-prem/address';
export * as contact from 'tests/apps/shared/on-prem/contact';
export * as navigate from 'tests/apps/shared/on-prem/navigation';
export * as organization from 'tests/apps/shared/on-prem/organization';
export * as topmenu from 'tests/apps/shared/on-prem/top-menu';

//pages
export * as accountSummary from '@apps/policy-center/on-prem/account/account-summary';
export * as createAccount from '@apps/policy-center/on-prem/account/create-account';
export * as enterAccountInformation from '@apps/policy-center/on-prem/account/enter-account-information';
export * as newSubmission from '@apps/policy-center/on-prem/quote/new-submission';

//Helpers
export * as accountHelper from '@apps/helpers/on-prem/account-helper';

//constants
export * as onpremConstants from '@tests/constants/on-prem/on-prem-constants';

export async function loginToPCApp(role: string) {
  await appHelpers.navigateToApp(APP.policyCenter);
  await loginToApplication(APP.policyCenter, role);
}

export async function logoutOfPCApp() {
  await doLogout(APP.policyCenter);
}

import { test } from '@pagesetup';
import { steps } from '@playwright-utils/steps';
import { pageComponents } from 'test-setup/locator-templates';

export const search = pageComponents.onprem.link('earch', 'Search');
export const cancel = pageComponents.onprem.button('Cancel', 'cancel');

export async function clickSearch() {
  await steps.click(search);
}

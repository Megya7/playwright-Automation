import { getLocator, getLocatorByLabel, getLocatorByRole, getLocatorByTestId, getLocatorByText } from '@locator-utils';
import { GetByRoleOptions, GetByRoleTypes } from '@parameter-types';
import { component } from '@playwright-utils';

export const components = {
  getByTestId: (testId: string | RegExp, alias?: string, attributeName?: string) => {
    return component(() => getLocatorByTestId(testId, attributeName), alias);
  },
  getByLabel: (label: string | RegExp, alias?: string, options?: GetByRoleOptions) => {
    return component(() => getLocatorByLabel(label, options), alias);
  },
  getByXpath: (xpath: string, alias?: string) => {
    return component(xpath, alias);
  },
  getByCSS: (css: string, alias?: string) => {
    return component(css, alias);
  },
  getByRole: (role: GetByRoleTypes, options?: GetByRoleOptions, alias?: string) => {
    return component(() => getLocatorByRole(role, options), alias);
  },
  getByText: (role: GetByRoleTypes, options?: GetByRoleOptions, alias?: string) => {
    return component(() => getLocatorByText(role, options), alias);
  },
};

export const pageComponents = {
  onprem: {
    input: (label: string | RegExp, alias?: string) => {
      return component(() => getLocatorByLabel(label, { exact: true }).locator('//input'), alias);
    },
    textInput: (label: string | RegExp, alias?: string) => {
      return component(() => getLocatorByLabel(label).locator(`//*[@class='gw-vw--value']//input`), alias);
    },
    link: (label: string | RegExp, alias?: string) => {
      return component(() => getLocatorByRole('link', { name: `${label}` }), alias);
    },
    button: (label: string | RegExp, alias?: string) => {
      return component(() => getLocatorByRole('button', { name: `${label}` }), alias);
    },
    topMenuDropdown: (label: string | RegExp, alias?: string) => {
      return component(() => getLocator(`//*[text()='${label}']/../../*[@class='gw-action--expand-button']`), alias);
    },
    dropdown: (label: string | RegExp, alias?: string) => {
      return component(() => getLocatorByLabel(`${label}`).locator(`//*[@class='gw-vw--value']//select`), alias);
    },
  },

  cloud: {
    pageTitle: (label: string, alias?: string, useContains = false) => {
      if (useContains)
        return component(() => getLocatorByRole('heading').locator(`//../*[contains(text(),'${label}')]`), alias);
      return component(() => getLocatorByRole('heading', { name: label }), alias);
    },
    button: (label: string | RegExp, alias?: string) => {
      return component(() => getLocatorByRole('button', { name: label, exact: true }), alias);
    },
    input: (label: string | RegExp, alias?: string, useExact = true) => {
      return component(() => getLocatorByLabel(label, { exact: useExact }), alias);
    },
    textInput: (label: string | RegExp, alias?: string) => {
      return component(() => getLocatorByLabel(label).locator('//input'), alias);
    },
    dropdown: (label: string | RegExp, alias?: string) => {
      return component(() => getLocatorByText(`${label}`).locator('..//select'), alias);
    },
    topMenuDropdown: (label: string | RegExp, alias?: string) => {
      return component(
        () => getLocator(`//*[@aria-label='${label}']/../../*[@class='gw-action--expand-button']`),
        alias,
      );
    },
    alert: () => {
      return component(
        () => getLocatorByRole('alert').locator(`//../div[@aria-roledescription='tooltip']`),
        'alert/popup',
      );
    },
  },

  shared: {
    menuItem: (label: string, alias?: string) => {
      return component(() => getLocatorByRole('menuitem').locator(`//*[contains(text(),'${label}')]/..`), alias);
    },
    searchIcon: (label: string, alias?: string) => {
      return component(() => getLocatorByLabel(`${label}`).getByRole(`button`), alias);
    },
  },
};

// export const locators = {
//   getByTestId: (testId: string | RegExp, attributeName?: string) => {
//     return () => getLocatorByTestId(testId, attributeName);
//   },
//   getByLabel: (label: string | RegExp, options?: GetByRoleOptions) => {
//     return () => getLocatorByLabel(label, options);
//   },
// };

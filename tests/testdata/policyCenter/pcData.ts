import { isEmpty } from 'lodash';
import { Address, Contact } from '../types/common-types';
import { createRandomString } from '@tests/utilities/general/commons';
import { AccountData, PCSubmissionData } from '../types/pc-types';
import { getDataByID } from '@tests/utilities/general/data-utils';
import { dataFilePaths } from '@tests/constants/cloud/cloud-constants';

export async function getPolicyData(testCaseID: string) {
  const data: PCSubmissionData = {
    accountData: await getAccountData(testCaseID),
  };
  return data;
}

export async function getAccountData(testCaseID: string) {
  //TODO: @Bhanu need to fix
  const excelData = await getDataByID(dataFilePaths.policyCenterData, 'accountData', testCaseID);
  if (isEmpty(excelData)) throw new Error(`unable to fetch quote data using id ${testCaseID}`);
  const data: { [x: string]: any } = excelData[0];
  const contactDetails: Contact = getContactDetails(data);
  const accountData: AccountData = {
    contactData: contactDetails,
    organizationData: {
      organizationName: data['organizationName'],
      producerCode: data['producerCode'],
    },
  };
  return accountData;
}

export function getAddress(data: { [x: string]: any }) {
  const address: Address = {
    address1: data['address1'],
    address2: data['address2'],
    address3: data['address3'],
    city: data['city'],
    state: data['state'],
    zipCode: data['zipCode'],
    addressType: data['addressType'],
    addressDescription: data['addressDescription'],
    country: data['country'],
    county: data['county'],
  };
  return address;
}

export function getContactDetails(data: { [x: string]: any }) {
  const adress: Address = getAddress(data);
  const contactData: Contact = {
    contactType: data['contactType'],
    address: adress,
    firstName: data['firstName'],
    lastName: data['lastName'] || createRandomString(5),
    primaryPhone: data['primaryPhone'],
    mobilePhone: data['mobilePhone'],
    primaryEmail: data['primaryEmail'],
    relationShip: data['relationShip'],
    companyName: data['companyName'],
    middleName: data['middleName'],
    suffix: data['suffix'],
    dateOfBirth: data['dateOfBirth'],
    maritalStatus: data['maritalStatus'],
    homePhone: data['homePhone'],
    workPhone: data['workPhone'],
    faxPhone: data['faxPhone'],
    officePhone: data['officePhone'],
    fax: data['fax'],
    secondaryEmail: data['secondaryEmail'],
    ssn: data['ssn'],
    fein: data['fein'],
    organizationType: data['organizationType'],
  };
  return contactData;
}

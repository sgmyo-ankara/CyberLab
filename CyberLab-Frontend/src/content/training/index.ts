import { bruteForce } from './bruteForce';
import { sqlInjection } from './sqlInjection';
import {xss} from './xss'
import { malware } from './malware';
import { zeroTrust } from './zeroTrust';
import { accessControlIdor } from './accessControlIdor'
import { csrfSsrf } from './csrfSsrf';
import { cryptographyMfa } from './cryptographyMfa';
import { socialEngineering } from './socialEngineering';

export const trainingContent = [
  bruteForce,
  sqlInjection,
  xss,
  malware,
  zeroTrust,
  accessControlIdor,
  csrfSsrf,
  cryptographyMfa,
  socialEngineering
];

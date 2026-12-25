import type { MailAccount } from '../components/AddAccountModal';
import { t } from '../i18n';

export interface AppPasswordGuide {
  summary: string;
  message: string;
  steps: string[];
  url: string;
  urlLabel: string;
  fallbackNote?: string;
  oauthNote?: string;
  /** Se `false`, il riquadro collassabile parte chiuso (es. quando la 2FA è opzionale). */
  defaultOpen?: boolean;
}

export interface AdminConsentGuide {
  heading: string;
  description: string;
  approveLabel: string;
  copyLabel: string;
  copiedLabel: string;
  buildConsentUrl: (clientId: string) => string;
  buildMessage: (clientId: string, email: string) => string;
}

export interface OAuthGuide {
  waitingTitle: string;
  waitingHint: string;
  adminConsent?: AdminConsentGuide;
  helpUrl?: string;
  helpLabel?: string;
}

export interface ProviderConfig {
  id: MailAccount['provider'];
  label: string;
  badge: string;
  color: string;
  defaultIncoming: string;
  defaultOutgoing: string;
  defaultOutgoingPort: number;
  /** Metodo di autenticazione proposto di default (altrimenti `password`). */
  defaultAuth?: 'password' | 'oauth2';
  /** Avvertenza mostrata nel passo di configurazione. */
  hint?: string;
  /** Guida interattiva per generare una password per le app. */
  appPasswordGuide?: AppPasswordGuide;
  /** Contenuti della schermata di attesa durante l'accesso OAuth2 nel browser. */
  oauthGuide?: OAuthGuide;
}

export const providers = (): ProviderConfig[] => [
  {
    id: 'icloud',
    label: 'iCloud',
    badge: '☁',
    color: '#0a84ff',
    defaultIncoming: 'imap.mail.me.com',
    defaultOutgoing: 'smtp.mail.me.com',
    defaultOutgoingPort: 587,
    hint: t('account.icloudRequiresAnAppSpecific'),
    appPasswordGuide: {
      summary: t('account.howDoICreateAn3'),
      message: t('account.useAnAppleAppSpecific'),
      steps: [
        t('account.openYourAppleAccountPage2'),
        t('account.goToSignInAnd'),
        t('account.copyTheGeneratedPasswordFormat'),
      ],
      url: 'https://account.apple.com',
      urlLabel: t('account.openYourAppleAccountPage'),
      fallbackNote:
        t('account.ifYouDontSeeApp'),
    },
  },
  {
    id: 'exchange',
    label: 'Microsoft Exchange',
    badge: 'E',
    color: '#0078d4',
    defaultIncoming: 'outlook.office365.com',
    defaultOutgoing: 'smtp.office365.com',
    defaultOutgoingPort: 587,
    defaultAuth: 'oauth2',
    hint: t('account.microsoft365OftenDisablesPassword'),
    oauthGuide: {
      waitingTitle: t('account.theMicrosoftSignInPage'),
      waitingHint:
        t('account.ifNoBrowserOpenedCheck'),
      adminConsent: {
        heading: t('account.ifThatPageSaysAdministrator'),
        description:
          t('account.inYourOrganizationOnlyAn'),
        approveLabel: t('account.imAnAdministratorApproveIt'),
        copyLabel: t('account.copyAMessageForThe'),
        copiedLabel: t('account.messageCopiedToTheClipboard'),
        buildConsentUrl: (clientId) =>
          `https://login.microsoftonline.com/common/adminconsent?client_id=${encodeURIComponent(clientId.trim())}`,
        buildMessage: (clientId, email) => {
          const url = `https://login.microsoftonline.com/common/adminconsent?client_id=${encodeURIComponent(clientId.trim())}`;
          return t('account.helloToConnectMyAccount', { email, clientId: clientId.trim(), url });
        },
      },
      helpUrl: 'https://learn.microsoft.com/entra/identity-platform/user-and-admin-consent-overview',
      helpLabel: t('account.moreInformation'),
    },
  },
  {
    id: 'google',
    label: 'Google',
    badge: 'G',
    color: '#ea4335',
    defaultIncoming: 'imap.gmail.com',
    defaultOutgoing: 'smtp.gmail.com',
    defaultOutgoingPort: 465,
    hint: t('account.googleRequiresAnAppPassword'),
    oauthGuide: {
      waitingTitle: t('account.theGoogleSignInPage'),
      waitingHint:
        t('account.ifNoBrowserOpenedCheck'),
    },
    appPasswordGuide: {
      summary: t('account.howDoICreateAn'),
      message: t('account.useAGoogleAppPassword'),
      steps: [
        t('account.turnOn2StepVerification'),
        t('account.openGooglesAppPasswordsPage2'),
        t('account.copyThe16LetterPassword'),
      ],
      url: 'https://myaccount.google.com/apppasswords',
      urlLabel: t('account.openGooglesAppPasswordsPage'),
      fallbackNote:
        t('account.ifGooglesPageSaysThe'),
      oauthNote:
        t('account.oauth2SignInWithGoogle'),
    },
  },
  {
    id: 'yahoo',
    label: 'Yahoo!',
    badge: 'Y!',
    color: '#720e9e',
    defaultIncoming: 'imap.mail.yahoo.com',
    defaultOutgoing: 'smtp.mail.yahoo.com',
    defaultOutgoingPort: 465,
    hint: t('account.yahooRequiresAnAppPassword'),
    appPasswordGuide: {
      summary: t('account.howDoICreateA'),
      message: t('account.useAYahooAppPassword'),
      steps: [
        t('account.openTheYahooAccountSecurity'),
        t('account.findTheAppPasswordsSection'),
        t('account.copyThePasswordGeneratedBy2'),
      ],
      url: 'https://login.yahoo.com/account/security',
      urlLabel: t('account.openTheYahooSecurityPage'),
      fallbackNote:
        t('account.ifTheAppPasswordsOption'),
    },
  },
  {
    id: 'aol',
    label: 'Aol',
    badge: 'A',
    color: '#3949ab',
    defaultIncoming: 'imap.aol.com',
    defaultOutgoing: 'smtp.aol.com',
    defaultOutgoingPort: 465,
    hint: t('account.aolRequiresAnAppPassword'),
    appPasswordGuide: {
      summary: t('account.howDoICreateAn2'),
      message: t('account.useAnAolAppPassword'),
      steps: [
        t('account.openTheAolAccountSecurity'),
        t('account.findTheAppPasswordsSection'),
        t('account.copyThePasswordGeneratedBy'),
      ],
      url: 'https://login.aol.com/account/security',
      urlLabel: t('account.openTheAolSecurityPage'),
      fallbackNote:
        t('account.aolDoesNotAcceptThe'),
    },
  },
  {
    id: 'aruba',
    label: 'Aruba',
    badge: 'Ar',
    color: '#f36f21',
    // Caselle su dominio proprio; per @aruba.it e @technet.it vedi ARUBA_FREE_SERVERS.
    defaultIncoming: 'imaps.aruba.it',
    defaultOutgoing: 'smtps.aruba.it',
    defaultOutgoingPort: 465,
    hint: t('account.with2StepVerificationYou'),
    appPasswordGuide: {
      summary: t('account.doYouHave2Step'),
      message:
        t('account.enterTheMailboxPasswordIf'),
      steps: [
        t('account.signInToArubaWebmail'),
        t('account.goToSettingsAccountAnd'),
        t('account.pressGeneratePasswordAuthorizeWith'),
      ],
      url: 'https://webmail.aruba.it',
      urlLabel: t('account.openArubaWebmail'),
      fallbackNote:
        t('account.forArubaPecMailboxesManage'),
      defaultOpen: false,
    },
  },
  {
    id: 'other',
    label: t('account.otherMailAccountEllipsis'),
    badge: '@',
    color: '#8e8e93',
    defaultIncoming: 'imap.esempio.com',
    defaultOutgoing: 'smtp.esempio.com',
    defaultOutgoingPort: 587,
  },
];
